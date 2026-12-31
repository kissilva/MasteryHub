import { describe, expect, it } from "vitest";
import {
  applyEnglishMasteryAttempt,
  detectRecurringErrorConcepts,
  ENG_B1_0_REQUIRED_SUBCOMPETENCIES,
  ENGLISH_MASTERY_CYCLE_STAGES,
  evaluateDelayedRetentionCheck,
  getSinglePendingEnglishTopic,
  resumeProgressAfterInactivity,
  selectFreshReassessmentExercise,
} from "@/lib/english-mastery-engine";
import type { TrackProgress } from "@/types/learning";

function makeInitialEnglishProgress(): TrackProgress {
  return {
    trackId: "english-progressive",
    estimatedLevel: "B1",
    diagnosticCompleted: true,
    diagnosticSummary: "Past Simple vs. Past Continuous pending",
    diagnosticScore: 72,
    diagnosticLevelBreakdown: [],
    masteredModuleIds: ["eng-a2-1", "eng-a2-2", "eng-a2-3"],
    unlockedModuleIds: ["eng-a2-1", "eng-a2-2", "eng-a2-3", "eng-b1-0"],
    activeModuleId: "eng-b1-0",
    activeRemediation: null,
    srsCards: [],
    gapLog: [],
    attemptHistory: [],
    generatedModules: {},
    lastActivityAt: "2026-12-30T10:00:00.000Z",
  };
}

describe("Prompt 5 — English Mastery Learning & Remediation Engine (english-progressive)", () => {
  it("1. define el ciclo de 10 pasos y las 5 subcompetencias de eng-b1-0 (Past Simple vs. Past Continuous)", () => {
    expect(ENGLISH_MASTERY_CYCLE_STAGES).toHaveLength(10);
    expect(ENG_B1_0_REQUIRED_SUBCOMPETENCIES).toEqual([
      "completed_actions",
      "ongoing_actions",
      "interruptions",
      "simultaneous_actions",
      "spontaneous_narration",
    ]);
  });

  it("2. fallo en eng-b1-0 bloquea desbloqueo, mantiene 1 solo tema pendiente, registra Gap/SRS y selecciona variante NUEVA sin repetir", () => {
    const initial = makeInitialEnglishProgress();
    expect(getSinglePendingEnglishTopic(initial)).toBe("eng-b1-0");

    const attempt1 = applyEnglishMasteryAttempt(initial, {
      moduleId: "eng-b1-0",
      moduleTitle: "Past Simple vs. Past Continuous",
      score: 95,
      criticalErrors: [
        {
          criterionId: "b1-0-c1",
          category: "Past Continuous (was/were + V-ing)",
          explanation: "Usaste 'was ran' en lugar de 'was running'.",
          correction: "While I was running the Appium suite, the API crashed.",
        },
      ],
      gaps: [
        {
          concept: "Past Continuous (was/were + V-ing)",
          explanation: "Nunca combines was/were con verbo en pasado simple.",
          correction: "While I was running the Appium suite, the API crashed.",
          flashcardFront: "Corrige: 'While I was ran the Appium suite...'",
          flashcardBack: "While I was running the Appium suite...",
        },
      ],
      failedSubCompetencies: ["interruptions"],
      polishedResponse: "While I was running the Appium suite, the API crashed.",
      nuanceNotes: "Trabaja únicamente interrupciones con was/were + V-ing.",
      usedPromptIds: [],
      now: new Date("2026-12-31T10:00:00.000Z"),
    });

    expect(attempt1.passed).toBe(false);
    expect(attempt1.masteryGranted).toBe(false);
    expect(attempt1.stage).toBe("remediation");
    expect(attempt1.unlockedNextModuleId).toBeNull();
    expect(attempt1.nextProgress.masteredModuleIds).not.toContain("eng-b1-0");
    expect(attempt1.nextProgress.activeRemediation?.moduleId).toBe("eng-b1-0");
    expect(attempt1.nextProgress.activeRemediation?.attempts).toBe(1);
    expect(attempt1.nextProgress.gapLog).toHaveLength(1);
    expect(attempt1.nextProgress.srsCards).toHaveLength(1);
    expect(attempt1.nextProgress.srsCards[0].box).toBe(1);
    expect(attempt1.nextProgress.attemptHistory).toHaveLength(1);
    expect(attempt1.freshReassessmentVariant).not.toBeNull();
    expect(getSinglePendingEnglishTopic(attempt1.nextProgress)).toBe("eng-b1-0");

    // Second failure with first prompt ID already used -> MUST pick a DIFFERENT exercise & flag recurring error
    const firstVariantId = attempt1.freshReassessmentVariant!.id;
    const secondVariant = selectFreshReassessmentExercise(
      "eng-b1-0",
      [firstVariantId],
      ["interruptions"]
    );
    expect(secondVariant).not.toBeNull();
    expect(secondVariant!.id).not.toBe(firstVariantId);

    const attempt2 = applyEnglishMasteryAttempt(attempt1.nextProgress, {
      moduleId: "eng-b1-0",
      moduleTitle: "Past Simple vs. Past Continuous",
      score: 90,
      criticalErrors: [],
      gaps: [
        {
          concept: "Past Continuous (was/were + V-ing)",
          explanation: "Error recurrente en interrupción.",
          correction: "I was testing checkout when staging timed out.",
          flashcardFront: "Interrupción en pasado",
          flashcardBack: "was/were + V-ing ... when + Past Simple",
        },
      ],
      failedSubCompetencies: ["interruptions"],
      polishedResponse: "I was testing checkout when staging timed out.",
      nuanceNotes: "Refuerzo dirigido.",
      usedPromptIds: [firstVariantId],
      now: new Date("2026-12-31T11:00:00.000Z"),
    });

    expect(attempt2.freshReassessmentVariant?.id).not.toBe(firstVariantId);
    expect(detectRecurringErrorConcepts(attempt2.nextProgress)).toContain(
      "Past Continuous (was/were + V-ing)"
    );
  });

  it("3. aprobar reevaluación al 100/100 sin críticos (ignorando notas fuera de objetivo) desbloquea siguiente módulo y agenda retención diferida", () => {
    const initial = makeInitialEnglishProgress();
    const failed = applyEnglishMasteryAttempt(initial, {
      moduleId: "eng-b1-0",
      moduleTitle: "Past Simple vs. Past Continuous",
      score: 85,
      criticalErrors: [],
      gaps: [
        {
          concept: "Simultaneous past actions",
          explanation: "Falta 'while' + Past Continuous en ambas cláusulas.",
          correction: "While QA was validating, DevOps was monitoring.",
          flashcardFront: "Acciones simultáneas en pasado",
          flashcardBack: "While + Past Continuous, Past Continuous",
        },
      ],
      polishedResponse: "While QA was validating, DevOps was monitoring.",
      nuanceNotes: "Solo practicar simultáneas.",
      now: new Date("2026-12-31T10:00:00.000Z"),
    });

    const passed = applyEnglishMasteryAttempt(failed.nextProgress, {
      moduleId: "eng-b1-0",
      moduleTitle: "Past Simple vs. Past Continuous",
      score: 100,
      criticalErrors: [],
      gaps: [],
      acceptedNaturalEquivalent: true,
      outOfScopeNotes: ["Could use more C1 executive vocabulary (out of scope for B1 past tense)."],
      polishedResponse: "While QA was validating the hotfix, DevOps was monitoring Crashlytics.",
      nuanceNotes: "Dominio completo sin brechas en el objetivo.",
      isRemediation: true,
      now: new Date("2026-12-31T12:00:00.000Z"),
    });

    expect(passed.passed).toBe(true);
    expect(passed.masteryGranted).toBe(true);
    expect(passed.stage).toBe("unlocked");
    expect(passed.outOfScopeNotesIgnoredForPenalty).toHaveLength(1);
    expect(passed.nextProgress.masteredModuleIds).toContain("eng-b1-0");
    expect(passed.unlockedNextModuleId).toBe("eng-b1-oct5");
    expect(passed.nextProgress.unlockedModuleIds).toContain("eng-b1-oct5");
    expect(passed.nextProgress.activeRemediation).toBeNull();
    expect(passed.nextProgress.gapLog.every((g) => g.resolved)).toBe(true);
    expect(passed.nextProgress.attemptHistory).toHaveLength(2);
    expect(passed.delayedRetention?.scheduledFor).toBe("2027-01-07");
    expect(getSinglePendingEnglishTopic(passed.nextProgress)).toBe("eng-b1-oct5");
  });

  it("4. inactividad prolongada (90 días) NO borra progreso y activa retención diferida correctamente", () => {
    const initial = makeInitialEnglishProgress();
    const passed = applyEnglishMasteryAttempt(initial, {
      moduleId: "eng-b1-0",
      moduleTitle: "Past Simple vs. Past Continuous",
      score: 100,
      criticalErrors: [],
      gaps: [],
      polishedResponse: "While I was testing, the API crashed.",
      nuanceNotes: "Impecable.",
      now: new Date("2026-12-31T12:00:00.000Z"),
    });

    const resumed = resumeProgressAfterInactivity(
      passed.nextProgress,
      [passed.delayedRetention!],
      new Date("2027-03-31T12:00:00.000Z") // 90 days inactive
    );

    expect(resumed.preservedProgress.masteredModuleIds).toContain("eng-b1-0");
    expect(resumed.preservedProgress.attemptHistory).toHaveLength(1);
    expect(resumed.dueRetentionModuleIds).toEqual(["eng-b1-0"]);
    expect(resumed.pendingTopicId).toBe("eng-b1-oct5");

    // Passing delayed retention confirms it without erasing history
    const retentionConfirmed = evaluateDelayedRetentionCheck(
      resumed.preservedProgress,
      passed.delayedRetention!,
      {
        moduleId: "eng-b1-0",
        moduleTitle: "Past Simple vs. Past Continuous",
        score: 100,
        criticalErrors: [],
        gaps: [],
        polishedResponse: "While we were driving to the airport, it started raining.",
        nuanceNotes: "Retención confirmada.",
        now: new Date("2027-03-31T12:30:00.000Z"),
      }
    );
    expect(retentionConfirmed.retained).toBe(true);
    expect(retentionConfirmed.nextSchedule.status).toBe("confirmed");
    expect(retentionConfirmed.nextProgress.attemptHistory).toHaveLength(2);
  });
});
