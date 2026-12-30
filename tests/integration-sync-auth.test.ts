import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { User } from "@supabase/supabase-js";
import * as supabaseModule from "@/lib/supabase";
import {
  createDefaultLearningState,
  loadLocalWorkspaceState,
  loadSupabaseWorkspaceState,
  saveLearningStateToSupabase,
  saveLocalWorkspaceState,
  syncCatalogSeedToSupabase,
} from "@/lib/mastery-repo";
import {
  buildCompetencyGraphForTrack,
  computeTrackProgression,
  createEmptyTrackCompetencyState,
  recordCompetencyAttempt,
} from "@/lib/competency-engine";
import { LEARNING_TRACKS } from "@/tracks";
import { aiForQaTrack } from "@/tracks/ai-for-qa-roadmap";

const MOCK_SEED_PAYLOAD = {
  books: [
    {
      id: "seed-book-1",
      title: "Designing Data-Intensive Applications",
      author: "Martin Kleppmann",
      area: "Arquitectura",
      format: "EPUB",
      category: "Tech",
      reason: "Core",
      action: "Leer",
      status: "Por leer",
      source: "Seed",
      priority: "Alta",
      filename: "",
      note: "",
      tags: [],
      isPhysical: false,
    },
    {
      id: "seed-book-2",
      title: "Clean Architecture",
      author: "Robert C. Martin",
      area: "Arquitectura",
      format: "EPUB",
      category: "Tech",
      reason: "Core",
      action: "Leer",
      status: "Por leer",
      source: "Seed",
      priority: "Media",
      filename: "",
      note: "",
      tags: [],
      isPhysical: false,
    },
  ],
  works: [],
  routes: [
    {
      id: "R1",
      titulo: "Ruta QA Architect",
      area: "QA",
      motivo: "Base",
      accion: "Leer",
      momento: "Q1",
      idioma: "EN",
      fuente: "Seed",
      bookId: "seed-book-1",
    },
  ],
};

describe("Integration — Supabase Auth, Local-to-Cloud Sync, Conflict Resolution & Cross-Track Isolation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => MOCK_SEED_PAYLOAD,
      }))
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("no-ops cloud mutations gracefully when unauthenticated and falls back to local workspace", async () => {
    vi.spyOn(supabaseModule, "getMasterySupabase").mockReturnValue(null);

    await expect(
      saveLearningStateToSupabase(null, createDefaultLearningState())
    ).resolves.toBeUndefined();

    const ws = await loadSupabaseWorkspaceState();
    expect(ws.books.length).toBeGreaterThanOrEqual(2);
    expect(ws.learning.activeTrackIds).toHaveLength(2);
  });

  it("merges remote Supabase data with local seed catalog without losing new seed entries (conflict resolution)", async () => {
    const upsertCalls: Array<{ table: string; onConflict?: string }> = [];

    const mockSupabase = {
      from: (table: string) => ({
        select: () => ({
          order: () => ({
            range: async () => ({
              data:
                table === "books"
                  ? [
                      {
                        external_id: "seed-book-1",
                        title: "Designing Data-Intensive Applications",
                        author: "Martin Kleppmann",
                        area: "Arquitectura",
                        format: "EPUB",
                        category: "Tech",
                        reason: "Core",
                        action: "Leer",
                        status: "Leyendo", // Remote modified status!
                        source: "Cloud",
                        priority: "Alta",
                        filename: "",
                        note: "Cap 3 en progreso",
                        tags: ["sync"],
                        is_physical: false,
                        updated_at: "2026-12-29T10:00:00.000Z",
                      },
                    ]
                  : [],
              error: null,
            }),
            then: (resolve: (v: { data: unknown[]; error: null }) => void) =>
              resolve({ data: [], error: null }),
          }),
          maybeSingle: async () => ({
            data:
              table === "learning_state"
                ? {
                    state: {
                      masteredTrackModules: {
                        "ai-for-qa-roadmap": ["aiqa-m1"],
                      },
                    },
                  }
                : null,
            error: null,
          }),
        }),
        upsert: async (_payload: unknown, opts?: { onConflict?: string }) => {
          upsertCalls.push({ table, onConflict: opts?.onConflict });
          return { error: null };
        },
      }),
    };

    vi.spyOn(supabaseModule, "getMasterySupabase").mockReturnValue(
      mockSupabase as never
    );

    const cloudState = await loadSupabaseWorkspaceState();

    // Remote status for seed-book-1 is preserved
    const remoteBook = cloudState.books.find((b) => b.id === "seed-book-1");
    expect(remoteBook?.status).toBe("Leyendo");
    // New seed book not yet in cloud is merged without data loss
    const newSeedBook = cloudState.books.find((b) => b.id === "seed-book-2");
    expect(newSeedBook).toBeDefined();
    // Remote mastered modules are preserved
    expect(cloudState.learning.masteredTrackModules["ai-for-qa-roadmap"]).toEqual([
      "aiqa-m1",
    ]);

    // Syncing back to Supabase uses deterministic conflict keys
    const fakeUser = { id: "user-sync-123" } as User;
    const syncRes = await syncCatalogSeedToSupabase(fakeUser, cloudState);
    expect(syncRes.booksSynced).toBe(cloudState.books.length);
    expect(upsertCalls.some((c) => c.table === "books" && c.onConflict === "user_id,external_id")).toBe(true);
    expect(upsertCalls.some((c) => c.table === "learning_state" && c.onConflict === "user_id")).toBe(true);
  });

  it("persists local workspace across reloads and isolates competency mastery strictly per track", async () => {
    const initial = await loadLocalWorkspaceState();

    // Record mastery in AI for QA track
    const aiMod = aiForQaTrack.levels[0].modules[0];
    const aiObj = buildCompetencyGraphForTrack(aiForQaTrack)[0];
    let aiState = createEmptyTrackCompetencyState(aiForQaTrack.id);
    aiState = recordCompetencyAttempt({
      trackState: aiState,
      objective: aiObj,
      kind: "initial",
      weightedScore: 90,
      criterionScores: aiObj.masteryCriteria.criticalCriterionIds.map((id) => ({
        criterionId: id,
        score: 90,
        evidence: "Verified deterministic evaluation",
      })),
      errors: [],
      remediationSummary: null,
      practicalEvidenceSubmitted: true,
      practicalEvidenceNote: "Evaluador determinista ejecutado en repo",
    }).nextState;

    initial.learning.competencyStateByTrack = {
      [aiForQaTrack.id]: aiState,
    };
    initial.learning.masteredTrackModules[aiForQaTrack.id] = [aiMod.id];
    saveLocalWorkspaceState(initial);

    // Reload from localStorage
    const reloaded = await loadLocalWorkspaceState();
    const otherTrack = LEARNING_TRACKS.find((t) => t.id !== aiForQaTrack.id)!;
    const aiProg = computeTrackProgression(
      aiForQaTrack,
      reloaded.learning.competencyStateByTrack?.[aiForQaTrack.id],
      reloaded.learning.masteredTrackModules[aiForQaTrack.id]
    );
    const otherProg = computeTrackProgression(
      otherTrack,
      reloaded.learning.competencyStateByTrack?.[otherTrack.id],
      reloaded.learning.masteredTrackModules[otherTrack.id]
    );

    expect(aiProg.masteredIds).toHaveLength(1);
    expect(otherProg.masteredIds).toHaveLength(0);
  });
});
