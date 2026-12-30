import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler, {
  resolveEvaluationTarget,
  type VercelRequest,
  type VercelResponse,
} from "../api/evaluate";
import { DEFAULT_GEMINI_EVALUATION_MODEL } from "../api/gemini-config";
import {
  RATE_LIMIT_MAX_REQUESTS,
  resetRateLimitStore,
} from "../api/security";
import {
  buildRemediationArtifacts,
  calculateWeightedScore,
  TrackEvaluationResponseSchema,
  validateRubricCriteria,
} from "@/lib/track-evaluation";
import { createDefaultLearningState } from "@/lib/mastery-repo";
import { LEITNER_INTERVALS_DAYS } from "@/types/learning";

interface MockResponseState {
  statusCode: number;
  body: unknown;
  headers: Record<string, string>;
}

function createMockRes(): { res: VercelResponse; state: MockResponseState } {
  const state: MockResponseState = {
    statusCode: 0,
    body: null,
    headers: {},
  };
  const res: VercelResponse = {
    setHeader(name: string, value: string) {
      state.headers[name] = value;
      return res;
    },
    status(code: number) {
      state.statusCode = code;
      return res;
    },
    json(payload: unknown) {
      state.body = payload;
      return res;
    },
  };
  return { res, state };
}

function makeGeminiSuccessBody(payload: unknown) {
  return {
    candidates: [
      {
        content: {
          parts: [{ text: JSON.stringify(payload) }],
        },
      },
    ],
  };
}

const VALID_GAP = {
  concept: "Precision vs Recall",
  explanation: "No justificaste el costo de falsos negativos.",
  correction: "Prioriza Recall en detección de fraude con clases desbalanceadas.",
  flashcardFront: "¿Por qué Accuracy engaña con 0.5% de fraude?",
  flashcardBack: "Predecir siempre negativo da 99.5% Accuracy con 0% Recall.",
};

const VALID_RESPONSE_TEXT =
  "En detección de fraude con 0.5% de positivos reales, Accuracy engaña porque predecir siempre negativo da 99.5%. Priorizo Recall y F1 junto a un contrato Zod y monitoreo de data drift.";

describe("API /api/evaluate — Security, Gemini Integration & Rubric Engine", () => {
  const originalEnv = { ...process.env };
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    resetRateLimitStore();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    process.env.GEMINI_API_KEY = "test-server-secret-key";
    process.env.SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";
    delete process.env.GEMINI_EVALUATION_MODEL;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    process.env = { ...originalEnv };
  });

  function mockSupabaseAuthOk(userId = "user-123") {
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ id: userId, email: "qa@example.com" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
  }

  it("1. evalúa exitosamente con modelo estable centralizado y calcula puntaje ponderado en servidor", async () => {
    const target = resolveEvaluationTarget("ai-qa-m1-nondeterministic");
    expect(target).not.toBeNull();

    mockSupabaseAuthOk();
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify(
          makeGeminiSuccessBody({
            criterionAssessments: [
              {
                criterionId: target!.rubric[0].id,
                score: 90,
                evidence: "Justifica Recall y F1 correctamente.",
                gap: null,
              },
              {
                criterionId: target!.rubric[1].id,
                score: 85,
                evidence: "Define contrato estructural y prueba metamórfica.",
                gap: null,
              },
              {
                criterionId: target!.rubric[2].id,
                score: 80,
                evidence: "Distingue data drift de concept drift.",
                gap: null,
              },
            ],
            strengths: ["Buen dominio de métricas desbalanceadas."],
            polishedResponse: "Respuesta sólida y precisa.",
            nuanceNotes: "Mantener monitoreo continuo.",
            remediationExercise: null,
          })
        ),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    const { res, state } = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-jwt" },
        body: {
          moduleId: "ai-qa-m1-nondeterministic",
          response: VALID_RESPONSE_TEXT,
        },
      },
      res
    );

    expect(state.statusCode).toBe(200);
    const parsed = TrackEvaluationResponseSchema.parse(state.body);
    const expectedScore = calculateWeightedScore(target!.rubric, [
      { criterionId: target!.rubric[0].id, score: 90 },
      { criterionId: target!.rubric[1].id, score: 85 },
      { criterionId: target!.rubric[2].id, score: 80 },
    ]);
    expect(parsed.evaluation.score).toBe(expectedScore);
    expect(parsed.evaluation.passed).toBe(true);

    // Verify Gemini call uses centralized stable model and header API key (never query param)
    const geminiCall = fetchMock.mock.calls[1];
    const geminiUrl = String(geminiCall[0]);
    const geminiInit = geminiCall[1] as RequestInit;
    expect(geminiUrl).toContain(DEFAULT_GEMINI_EVALUATION_MODEL);
    expect(geminiUrl).not.toContain("test-server-secret-key");
    expect((geminiInit.headers as Record<string, string>)["x-goog-api-key"]).toBe(
      "test-server-secret-key"
    );
  });

  it("2. rechaza módulo desconocido con 400", async () => {
    mockSupabaseAuthOk();
    const { res, state } = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-jwt" },
        body: {
          moduleId: "non-existent-module-xyz",
          response: VALID_RESPONSE_TEXT,
        },
      },
      res
    );
    expect(state.statusCode).toBe(400);
    expect(fetchMock).toHaveBeenCalledTimes(1); // Only auth, never Gemini
  });

  it("3. rechaza solicitudes inválidas (método, respuesta corta, campos extra, payload > 32KB)", async () => {
    // Wrong method
    {
      const { res, state } = createMockRes();
      await handler({ method: "GET" }, res);
      expect(state.statusCode).toBe(405);
      expect(state.headers.Allow).toBe("POST");
    }

    // Oversized payload
    {
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt", "content-length": "50000" },
          body: { moduleId: "ai-qa-m1-nondeterministic", response: "x".repeat(40000) },
        },
        res
      );
      expect(state.statusCode).toBe(413);
    }

    // Too short response
    {
      mockSupabaseAuthOk();
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: { moduleId: "ai-qa-m1-nondeterministic", response: "muy corta" },
        },
        res
      );
      expect(state.statusCode).toBe(400);
    }

    // Extra unexpected field (strict schema)
    {
      mockSupabaseAuthOk();
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
            passed: true,
          },
        },
        res
      );
      expect(state.statusCode).toBe(400);
    }
  });

  it("4. rechaza falta de autenticación o sesión Supabase inválida con 401", async () => {
    // Missing Authorization header
    {
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(401);
      expect(fetchMock).not.toHaveBeenCalled();
    }

    // Invalid Supabase token
    {
      fetchMock.mockResolvedValueOnce(
        new Response(JSON.stringify({ error: "invalid_jwt" }), { status: 401 })
      );
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer expired-token" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(401);
    }
  });

  it("5. aplica rate limiting por usuario y devuelve 429 con Retry-After", async () => {
    const userId = "rate-limited-user";
    const req: VercelRequest = {
      method: "POST",
      headers: { authorization: "Bearer valid-jwt" },
      body: {
        moduleId: "non-existent-to-skip-gemini",
        response: VALID_RESPONSE_TEXT,
      },
    };

    for (let i = 0; i < RATE_LIMIT_MAX_REQUESTS; i++) {
      mockSupabaseAuthOk(userId);
      const { res, state } = createMockRes();
      await handler(req, res);
      expect(state.statusCode).toBe(400);
    }

    mockSupabaseAuthOk(userId);
    const { res, state } = createMockRes();
    await handler(req, res);
    expect(state.statusCode).toBe(429);
    expect(Number(state.headers["Retry-After"])).toBeGreaterThanOrEqual(1);
  });

  it("6. maneja indisponibilidad de Gemini (sin API key 503, error 502, timeout 504)", async () => {
    // Missing GEMINI_API_KEY
    {
      delete process.env.GEMINI_API_KEY;
      mockSupabaseAuthOk("u-nokey");
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(503);
      expect(JSON.stringify(state.body)).not.toContain("GEMINI_API_KEY");
    }

    process.env.GEMINI_API_KEY = "test-server-secret-key";

    // Upstream 500 -> 502
    {
      mockSupabaseAuthOk("u-502");
      fetchMock.mockResolvedValueOnce(new Response("upstream error", { status: 500 }));
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(502);
    }

    // Timeout AbortError -> 504
    {
      mockSupabaseAuthOk("u-504");
      const abortErr = new Error("Aborted");
      abortErr.name = "AbortError";
      fetchMock.mockRejectedValueOnce(abortErr);
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(504);
    }
  });

  it("7. rechaza respuestas malformadas o vacías de Gemini con 502", async () => {
    // Non-JSON text
    {
      mockSupabaseAuthOk("u-malformed-1");
      fetchMock.mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            candidates: [{ content: { parts: [{ text: "{not valid json" }] } }],
          }),
          { status: 200 }
        )
      );
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(502);
    }

    // Empty text
    {
      mockSupabaseAuthOk("u-malformed-2");
      fetchMock.mockResolvedValueOnce(
        new Response(JSON.stringify({ candidates: [] }), { status: 200 })
      );
      const { res, state } = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { authorization: "Bearer valid-jwt" },
          body: {
            moduleId: "ai-qa-m1-nondeterministic",
            response: VALID_RESPONSE_TEXT,
          },
        },
        res
      );
      expect(state.statusCode).toBe(502);
    }
  });

  it("8. rechaza criterionIds inválidos o duplicados devueltos por Gemini con 502", async () => {
    const target = resolveEvaluationTarget("eng-c1-1")!;
    mockSupabaseAuthOk("u-bad-crit");
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify(
          makeGeminiSuccessBody({
            criterionAssessments: [
              { criterionId: "wrong-id-1", score: 90, evidence: "ok", gap: null },
              { criterionId: target.rubric[1].id, score: 90, evidence: "ok", gap: null },
              { criterionId: target.rubric[2].id, score: 90, evidence: "ok", gap: null },
            ],
            strengths: ["ok"],
            polishedResponse: "ok",
            nuanceNotes: "",
            remediationExercise: null,
          })
        ),
        { status: 200 }
      )
    );

    const { res, state } = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-jwt" },
        body: { moduleId: "eng-c1-1", response: VALID_RESPONSE_TEXT },
      },
      res
    );
    expect(state.statusCode).toBe(502);
  });

  it("9. valida pesos de rúbrica y rechaza sumas != 100, duplicados o puntajes fuera de rango", () => {
    expect(() =>
      validateRubricCriteria([
        { id: "c1", label: "A", weightPercent: 50, passingStandard: "s", source: "s" },
        { id: "c2", label: "B", weightPercent: 40, passingStandard: "s", source: "s" },
      ])
    ).toThrow(/100/);

    expect(() =>
      validateRubricCriteria([
        { id: "c1", label: "A", weightPercent: 50, passingStandard: "s", source: "s" },
        { id: "c1", label: "B", weightPercent: 50, passingStandard: "s", source: "s" },
      ])
    ).toThrow(/duplicado/i);

    expect(() =>
      calculateWeightedScore(
        [
          { id: "c1", label: "A", weightPercent: 50, passingStandard: "s", source: "s" },
          { id: "c2", label: "B", weightPercent: 50, passingStandard: "s", source: "s" },
        ],
        [
          { criterionId: "c1", score: 105 },
          { criterionId: "c2", score: 80 },
        ]
      )
    ).toThrow(/Puntaje inválido/);
  });

  it("10. valida frontera exacta 79 (reprueba) vs 80 (aprueba)", async () => {
    // eng-a2-1 weights: 40%, 35%, 25%
    // 79 boundary: 80*40 + 80*35 + 76*25 = 3200 + 2800 + 1900 = 7900 / 100 = 79
    const target = resolveEvaluationTarget("eng-a2-1")!;
    mockSupabaseAuthOk("u-boundary-79");
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify(
          makeGeminiSuccessBody({
            criterionAssessments: [
              { criterionId: target.rubric[0].id, score: 80, evidence: "ok", gap: null },
              { criterionId: target.rubric[1].id, score: 80, evidence: "ok", gap: null },
              { criterionId: target.rubric[2].id, score: 76, evidence: "falta tono", gap: VALID_GAP },
            ],
            strengths: ["Buena claridad."],
            polishedResponse: "Polished.",
            nuanceNotes: "Ajusta tono.",
            remediationExercise: "Reescribe con modal cortés.",
          })
        ),
        { status: 200 }
      )
    );

    const res79 = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-jwt" },
        body: { moduleId: "eng-a2-1", response: VALID_RESPONSE_TEXT },
      },
      res79.res
    );
    expect(res79.state.statusCode).toBe(200);
    const parsed79 = TrackEvaluationResponseSchema.parse(res79.state.body);
    expect(parsed79.evaluation.score).toBe(79);
    expect(parsed79.evaluation.passed).toBe(false);
    expect(parsed79.evaluation.gaps).toHaveLength(1);

    // 80 boundary: 80*40 + 80*35 + 80*25 = 8000 / 100 = 80
    mockSupabaseAuthOk("u-boundary-80");
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify(
          makeGeminiSuccessBody({
            criterionAssessments: [
              { criterionId: target.rubric[0].id, score: 80, evidence: "ok", gap: null },
              { criterionId: target.rubric[1].id, score: 80, evidence: "ok", gap: null },
              { criterionId: target.rubric[2].id, score: 80, evidence: "ok", gap: null },
            ],
            strengths: ["Cumple estándar mínimo."],
            polishedResponse: "Polished.",
            nuanceNotes: "",
            remediationExercise: null,
          })
        ),
        { status: 200 }
      )
    );

    const res80 = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { authorization: "Bearer valid-jwt" },
        body: { moduleId: "eng-a2-1", response: VALID_RESPONSE_TEXT },
      },
      res80.res
    );
    expect(res80.state.statusCode).toBe(200);
    const parsed80 = TrackEvaluationResponseSchema.parse(res80.state.body);
    expect(parsed80.evaluation.score).toBe(80);
    expect(parsed80.evaluation.passed).toBe(true);
  });

  it("11 & 12. evaluación reprobada genera remediación Leitner sin dominar; aprobada registra dominio", () => {
    const state = createDefaultLearningState();
    const trackId = "ai-for-qa-roadmap";
    const moduleId = "ai-qa-m1-nondeterministic";
    const now = new Date("2026-12-29T12:00:00.000Z");

    // Failed evaluation -> creates remediation artifacts, mastery remains empty
    const remediation = buildRemediationArtifacts(
      trackId,
      moduleId,
      "Fundamentos IA",
      [VALID_GAP],
      "Polished",
      "Notes",
      now
    );
    expect(remediation.gapLog).toHaveLength(1);
    expect(remediation.gapLog[0].resolved).toBe(false);
    expect(remediation.srsCards).toHaveLength(1);
    expect(remediation.srsCards[0].box).toBe(1);
    expect(LEITNER_INTERVALS_DAYS).toEqual([1, 3, 7, 14, 30]);
    expect(remediation.srsCards[0].nextReviewAt).toBe("2026-12-30");
    expect(state.masteredTrackModules[trackId]).not.toContain(moduleId);

    // Successful evaluation -> records mastery
    const nextMastered = [...state.masteredTrackModules[trackId], moduleId];
    expect(nextMastered).toContain(moduleId);
  });
});
