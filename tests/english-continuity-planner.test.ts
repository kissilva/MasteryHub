import { describe, expect, it } from "vitest";
import {
  buildEnglishContinuitySession,
  completeEnglishContinuitySession,
  countDueEnglishSrsCards,
  pauseEnglishSessionWithoutPenalty,
} from "@/lib/english-continuity-planner";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import type { SrsCard, TrackProgress } from "@/types/learning";

function makeProgress(activeModuleId = "eng-b1-0"): TrackProgress {
  return {
    trackId: "english-progressive",
    estimatedLevel: "B1",
    diagnosticCompleted: true,
    diagnosticSummary: null,
    diagnosticScore: 70,
    diagnosticLevelBreakdown: [],
    masteredModuleIds: ["eng-a2-1", "eng-a2-2", "eng-a2-3"],
    unlockedModuleIds: ["eng-a2-1", "eng-a2-2", "eng-a2-3", "eng-b1-0"],
    activeModuleId,
    activeRemediation: null,
    srsCards: [],
    gapLog: [],
    attemptHistory: [],
    generatedModules: {},
    lastActivityAt: "2026-12-01T10:00:00.000Z",
  };
}

function makeDueCard(id: string): SrsCard {
  return {
    id,
    trackId: "english-progressive",
    moduleId: "eng-b1-0",
    moduleTitle: "Past Simple vs. Past Continuous",
    concept: "Past Continuous",
    front: "Corrige: was ran",
    back: "was running",
    box: 1,
    nextReviewAt: "2026-12-30",
    lastReviewedAt: null,
    createdAt: "2026-12-29T10:00:00.000Z",
    reviewCount: 0,
    lapses: 0,
  };
}

describe("Prompt 7 — English Adherence & Continuity Planner (10/20/30 min)", () => {
  it("1. genera sesiones exactas de 10, 20 y 30 min priorizando recuperación activa (>= 75%) sobre consumo pasivo", () => {
    const progress = makeProgress();
    const adaptive = createDefaultEnglishAdaptiveState();
    const cards = [makeDueCard("srs-1"), makeDueCard("srs-2")];
    const now = new Date("2026-12-31T10:00:00.000Z");

    expect(countDueEnglishSrsCards(cards, now)).toBe(2);

    for (const duration of [10, 20, 30] as const) {
      const plan = buildEnglishContinuitySession({
        durationMinutes: duration,
        progress,
        adaptiveState: adaptive,
        srsCards: cards,
        now,
      });

      const totalMinutes = plan.blocks.reduce((sum, b) => sum + b.minutes, 0);
      expect(totalMinutes).toBe(duration);
      expect(plan.pendingModuleId).toBe("eng-b1-0");
      expect(plan.dueSrsCount).toBe(2);
      expect(plan.activeRecallRatio).toBeGreaterThanOrEqual(75);
      expect(plan.streakPenaltyApplied).toBe(false);
    }
  });

  it("2. recuerda errores recurrentes y evita ejercicios repetitivos usando usedPromptIds", () => {
    const progress = makeProgress();
    const adaptive = createDefaultEnglishAdaptiveState();
    adaptive.recurringErrors.past_continuous_past_verb = {
      patternId: "past_continuous_past_verb",
      occurrences: 3,
      remediatedCount: 0,
      lastSeenAt: "2026-12-30T10:00:00.000Z",
      sampleSnippet: "I was ran the suite",
    };

    const plan1 = buildEnglishContinuitySession({
      durationMinutes: 10,
      progress,
      adaptiveState: adaptive,
      srsCards: [],
      usedPromptIds: [],
    });
    expect(plan1.recurringErrorReminders.length).toBeGreaterThanOrEqual(1);
    const firstPromptId = plan1.blocks.find((b) => b.exercisePromptId)?.exercisePromptId;
    expect(firstPromptId).toBeDefined();

    // Passing firstPromptId in usedPromptIds guarantees a different fresh exercise
    const plan2 = buildEnglishContinuitySession({
      durationMinutes: 10,
      progress,
      adaptiveState: adaptive,
      srsCards: [],
      usedPromptIds: [firstPromptId!],
    });
    const secondPromptId = plan2.blocks.find((b) => b.exercisePromptId)?.exercisePromptId;
    expect(secondPromptId).toBeDefined();
    expect(secondPromptId).not.toBe(firstPromptId);
  });

  it("3. permite pausar sin penalización y recuperar sesión incompleta tras 45 días de inactividad", () => {
    const progress = makeProgress("eng-b1-0");
    const baseState = createDefaultEnglishAdaptiveState();

    const pausedState = pauseEnglishSessionWithoutPenalty(baseState, {
      sessionId: "sess-001",
      durationMinutes: 20,
      moduleId: "eng-b1-0",
      completedBlockIds: ["eng-b1-0-20-srs"],
      usedPromptIds: ["b1-0-app1"],
      pausedAt: "2026-12-31T10:00:00.000Z",
    });

    // 45 days later -> resumes seamlessly on eng-b1-0 with zero streak penalty
    const resumedPlan = buildEnglishContinuitySession({
      durationMinutes: 20,
      progress,
      adaptiveState: pausedState,
      srsCards: [makeDueCard("srs-1")],
      now: new Date("2027-02-14T10:00:00.000Z"),
    });

    expect(resumedPlan.resumedFromIncomplete).toBe(true);
    expect(resumedPlan.pendingModuleId).toBe("eng-b1-0");
    expect(resumedPlan.streakPenaltyApplied).toBe(false);
    // Must not repeat the already-used prompt b1-0-app1
    expect(
      resumedPlan.blocks.every((b) => b.exercisePromptId !== "b1-0-app1")
    ).toBe(true);

    const completedState = completeEnglishContinuitySession(pausedState);
    expect(completedState.incompleteSession).toBeNull();
  });
});
