import { z } from "zod";

export const MAX_EVALUATION_BODY_BYTES = 32_768;
export const RATE_LIMIT_WINDOW_MS = 60_000;
export const RATE_LIMIT_MAX_REQUESTS = 10;
export const DAILY_QUOTA_WINDOW_MS = 86_400_000;
export const DAILY_QUOTA_MAX_REQUESTS = 60;
const AUTH_VERIFY_TIMEOUT_MS = 8_000;

export interface AuthenticatedUser {
  id: string;
  email?: string;
}

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
  reason?: "burst" | "daily_quota";
}

const SupabaseUserSchema = z.object({
  id: z.string().trim().min(1),
  email: z.string().email().optional(),
});

const burstBuckets = new Map<string, number[]>();
const dailyBuckets = new Map<string, number[]>();

export function resetRateLimitStore(): void {
  burstBuckets.clear();
  dailyBuckets.clear();
}

export function checkAndConsumeUserQuota(
  userId: string,
  nowMs = Date.now()
): RateLimitDecision {
  const burstCutoff = nowMs - RATE_LIMIT_WINDOW_MS;
  const recentBurst = (burstBuckets.get(userId) ?? []).filter(
    (ts) => ts > burstCutoff
  );
  if (recentBurst.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recentBurst[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000)
    );
    burstBuckets.set(userId, recentBurst);
    return { allowed: false, retryAfterSeconds, reason: "burst" };
  }

  const dailyCutoff = nowMs - DAILY_QUOTA_WINDOW_MS;
  const recentDaily = (dailyBuckets.get(userId) ?? []).filter(
    (ts) => ts > dailyCutoff
  );
  if (recentDaily.length >= DAILY_QUOTA_MAX_REQUESTS) {
    const oldest = recentDaily[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + DAILY_QUOTA_WINDOW_MS - nowMs) / 1000)
    );
    dailyBuckets.set(userId, recentDaily);
    return { allowed: false, retryAfterSeconds, reason: "daily_quota" };
  }

  recentBurst.push(nowMs);
  recentDaily.push(nowMs);
  burstBuckets.set(userId, recentBurst);
  dailyBuckets.set(userId, recentDaily);

  return { allowed: true, retryAfterSeconds: 0 };
}

export function extractBearerToken(
  headers?: Record<string, string | string[] | undefined>
): string | null {
  if (!headers) return null;
  const raw = headers.authorization ?? headers.Authorization;
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value !== "string") return null;
  const match = value.match(/^Bearer\s+([^\s]+)$/i);
  return match?.[1]?.trim() || null;
}

export function getRequestBodySizeBytes(
  body: unknown,
  headers?: Record<string, string | string[] | undefined>
): number {
  if (headers) {
    const rawLength = headers["content-length"] ?? headers["Content-Length"];
    const headerVal = Array.isArray(rawLength) ? rawLength[0] : rawLength;
    if (typeof headerVal === "string") {
      const parsed = Number.parseInt(headerVal, 10);
      if (Number.isFinite(parsed) && parsed >= 0) {
        return parsed;
      }
    }
  }

  if (typeof body === "string") {
    return Buffer.byteLength(body, "utf8");
  }
  if (body === undefined || body === null) {
    return 0;
  }
  try {
    return Buffer.byteLength(JSON.stringify(body), "utf8");
  } catch {
    return MAX_EVALUATION_BODY_BYTES + 1;
  }
}

export async function verifySupabaseSessionToken(
  token: string,
  fetchImpl: typeof fetch = fetch
): Promise<
  | { ok: true; user: AuthenticatedUser }
  | { ok: false; status: 401 | 503; error: string }
> {
  const supabaseUrl = (
    process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL
  )?.trim();
  const supabaseApiKey = (
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY
  )?.trim();

  if (!supabaseUrl || !supabaseApiKey) {
    return {
      ok: false,
      status: 503,
      error: "Autenticación del servidor no configurada.",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AUTH_VERIFY_TIMEOUT_MS);

  try {
    const response = await fetchImpl(
      `${supabaseUrl.replace(/\/+$/, "")}/auth/v1/user`,
      {
        method: "GET",
        headers: {
          apikey: supabaseApiKey,
          Authorization: `Bearer ${token}`,
        },
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      return {
        ok: false,
        status: 401,
        error: "Sesión inválida o expirada. Inicia sesión nuevamente.",
      };
    }

    const parsed = SupabaseUserSchema.safeParse(await response.json());
    if (!parsed.success) {
      return {
        ok: false,
        status: 401,
        error: "No se pudo validar la identidad del usuario.",
      };
    }

    return { ok: true, user: parsed.data };
  } catch {
    return {
      ok: false,
      status: 503,
      error: "No se pudo verificar la sesión en este momento.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
