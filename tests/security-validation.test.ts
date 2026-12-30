import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../api/evaluate";
import { resetRateLimitStore } from "../api/security";
import { aiForQaTrack } from "../src/tracks/ai-for-qa-roadmap";

const VALID_MODULE_ID = aiForQaTrack.levels[0].modules[0].id;

interface MockApiRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface MockApiResponse {
  setHeader(name: string, value: string): MockApiResponse;
  status(code: number): MockApiResponse;
  json(payload: unknown): MockApiResponse;
}

function createMockRes() {
  let statusCode = 200;
  let body: unknown = undefined;
  const headers: Record<string, string> = {};
  const res: MockApiResponse = {
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
      return res;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      body = payload;
      return res;
    },
  };
  return {
    res,
    getStatus: () => statusCode,
    getBody: () => body as Record<string, unknown>,
    getHeaders: () => headers,
  };
}

describe("Security — Auth Bypass, RLS Contracts, API Abuse, Input Validation & Secret Hygiene", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    resetRateLimitStore();
    process.env.VITE_SUPABASE_URL = "https://sec-test.supabase.co";
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test_key";
    process.env.GEMINI_API_KEY = "SUPER_SECRET_GEMINI_KEY_DO_NOT_LEAK";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("blocks authentication bypass attempts (missing token, malformed scheme, forged JWT, non-POST)", async () => {
    // Non-POST method rejected
    const getMock = createMockRes();
    await handler({ method: "GET", headers: {} }, getMock.res);
    expect(getMock.getStatus()).toBe(405);

    // Missing Authorization header
    const noAuth = createMockRes();
    await handler(
      { method: "POST", headers: {}, body: { moduleId: VALID_MODULE_ID, response: "A".repeat(40) } },
      noAuth.res
    );
    expect(noAuth.getStatus()).toBe(401);

    // Malformed Basic scheme instead of Bearer
    const basicAuth = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Basic dXNlcjpwYXNz" },
        body: { moduleId: VALID_MODULE_ID, response: "A".repeat(40) },
      },
      basicAuth.res
    );
    expect(basicAuth.getStatus()).toBe(401);

    // Forged JWT rejected by Supabase Auth
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: false,
        status: 401,
        json: async () => ({ message: "Invalid JWT" }),
      }))
    );
    const forgedJwt = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer forged.jwt.token" },
        body: { moduleId: VALID_MODULE_ID, response: "A".repeat(40) },
      },
      forgedJwt.res
    );
    expect(forgedJwt.getStatus()).toBe(401);
  });

  it("blocks prototype-pollution module IDs, oversized payloads (>32KB) and never leaks API keys in errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string | URL) => {
        if (String(url).includes("/auth/v1/user")) {
          return {
            ok: true,
            status: 200,
            json: async () => ({ id: "sec-user-1" }),
          };
        }
        // Simulate upstream failure containing sensitive text
        return {
          ok: false,
          status: 500,
          text: async () => "Internal error with SUPER_SECRET_GEMINI_KEY_DO_NOT_LEAK",
        };
      })
    );

    // Prototype pollution moduleId
    const protoMock = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-token" },
        body: { moduleId: "__proto__", response: "A".repeat(40) },
      },
      protoMock.res
    );
    expect([400, 404]).toContain(protoMock.getStatus());

    // Oversized payload > 32KB
    const bigReq: MockApiRequest = {
      method: "POST",
      headers: { authorization: "Bearer valid-token" },
      body: { moduleId: VALID_MODULE_ID, response: "X".repeat(35_000) },
    };
    const bigMock = createMockRes();
    await handler(bigReq, bigMock.res);
    expect(bigMock.getStatus()).toBe(413);

    // Upstream failure must NOT expose GEMINI_API_KEY
    const errMock = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-token" },
        body: {
          moduleId: VALID_MODULE_ID,
          response: "Deterministic test evaluation response with enough length to pass validation.",
        },
      },
      errMock.res
    );
    expect(errMock.getStatus()).toBe(502);
    expect(JSON.stringify(errMock.getBody())).not.toContain(
      "SUPER_SECRET_GEMINI_KEY_DO_NOT_LEAK"
    );
  });

  it("enforces Supabase RLS policy contracts in SQL migrations and prevents frontend secret exposure", () => {
    const migrationSql = fs.readFileSync(
      path.resolve(
        __dirname,
        "../supabase/migrations/20261229_competency_engine.sql"
      ),
      "utf-8"
    );
    expect(migrationSql).toContain("ENABLE ROW LEVEL SECURITY");
    expect(migrationSql).toContain("USING (auth.uid() = user_id)");
    expect(migrationSql).toContain("WITH CHECK (auth.uid() = user_id)");

    // Ensure GEMINI_API_KEY is never referenced in frontend src/
    const srcRoot = path.resolve(__dirname, "../src");
    const stack = [srcRoot];
    while (stack.length > 0) {
      const dir = stack.pop()!;
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          stack.push(full);
        } else if (/\.(ts|tsx)$/.test(entry.name)) {
          const content = fs.readFileSync(full, "utf-8");
          expect(content).not.toContain("GEMINI_API_KEY");
        }
      }
    }
  });
});
