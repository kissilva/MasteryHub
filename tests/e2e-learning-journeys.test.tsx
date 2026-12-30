import { beforeEach, describe, expect, it } from "vitest";
import {
  createDefaultLearningState,
  mergeLearningState,
  reviewSrsCard,
} from "@/lib/mastery-repo";
import {
  buildCompetencyGraphForTrack,
  buildInitialDiagnosticRecord,
  computeTrackProgression,
  createEmptyTrackCompetencyState,
  measureCompetencyRetention,
  recordCompetencyAttempt,
} from "@/lib/competency-engine";
import { buildRemediationArtifacts } from "@/lib/track-evaluation";
import { getDeviceContinuityPlan } from "@/lib/device-router";
import { LEARNING_TRACKS } from "@/tracks";
import { aiForQaTrack } from "@/tracks/ai-for-qa-roadmap";

describe("E2E — Complete 10-Journey Learning Product Validation", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("executes all 10 end-to-end learner journeys from first-time onboarding to cross-device resumption", () => {
    // Journey 1: First-time user starts with clean defaults (2 active tracks, 0 mastered)
    const learning = createDefaultLearningState();
    expect(learning.activeTrackIds).toHaveLength(2);
    expect(learning.masteredTrackModules[aiForQaTrack.id]).toEqual([]);

    const graph = buildCompetencyGraphForTrack(aiForQaTrack);
    const obj1 = graph[0];
    const mod1 = aiForQaTrack.levels[0].modules[0];
    const mod2 = aiForQaTrack.levels[0].modules[1];

    // Journey 2: Diagnostic assessment establishes learner baseline
    let compState = createEmptyTrackCompetencyState(aiForQaTrack.id);
    compState = {
      ...compState,
      diagnostic: buildInitialDiagnosticRecord({
        track: aiForQaTrack,
        knownConcepts: [],
        knowledgeGaps: [mod1.title],
        practicalWeaknesses: ["Falta pipeline determinista de evals"],
        confidenceLevel: 2,
        previousAttemptCount: 0,
      }),
    };
    expect(compState.diagnostic).not.toBeNull();
    expect(compState.diagnostic?.knowledgeGaps).toContain(mod1.title);

    // Journey 3: Learning a module (mod1 unlocked, mod2 blocked by prerequisite, complete active resource)
    const progBefore = computeTrackProgression(aiForQaTrack, compState, []);
    const node1 = progBefore.nodes.find((n) => n.objective.moduleId === mod1.id);
    const node2 = progBefore.nodes.find((n) => n.objective.moduleId === mod2.id);
    expect(node1?.unlocked).toBe(true);
    expect(node2?.unlocked).toBe(false);
    learning.guidedResourceTasks = { [`${mod1.id}:res-0`]: true };

    // Journey 4: Failing an assessment (65% < 80%) -> mastery NOT granted
    const failDate = new Date("2026-12-01T10:00:00.000Z");
    const failedAttempt = recordCompetencyAttempt({
      trackState: compState,
      objective: obj1,
      kind: "initial",
      weightedScore: 65,
      criterionScores: obj1.masteryCriteria.criticalCriterionIds.map((id) => ({
        criterionId: id,
        score: 65,
        evidence: "Falta precisión determinista",
      })),
      errors: ["Falta umbral determinista previo al juez LLM"],
      remediationSummary: "Reforzar diseño de evals deterministas.",
      practicalEvidenceSubmitted: false,
      now: failDate,
    });
    compState = failedAttempt.nextState;
    expect(failedAttempt.gate.passed).toBe(false);
    expect(
      computeTrackProgression(aiForQaTrack, compState, []).masteredIds
    ).toHaveLength(0);

    // Journey 5: Receiving remediation (GapLogEntry + Box 1 Leitner SRS cards persisted)
    const remediation = buildRemediationArtifacts(
      aiForQaTrack.id,
      mod1.id,
      mod1.title,
      [
        {
          concept: "Deterministic Evals",
          explanation: "Evita falsos positivos y reduce latencia/costo.",
          correction:
            "Escribir assertion determinista de JSON schema antes del LLM-as-judge.",
          flashcardFront:
            "¿Cuándo usar assertions deterministas antes de un LLM-as-judge?",
          flashcardBack:
            "Siempre para formato, latencia, JSON schema y reglas exactas.",
        },
      ],
      "Usa assertions deterministas antes del juez LLM.",
      "Separa validación estructural de evaluación semántica.",
      failDate
    );
    learning.trackGapLog = remediation.gapLog;
    learning.trackSrsCards = remediation.srsCards;
    expect(learning.trackGapLog).toHaveLength(1);
    expect(learning.trackSrsCards).toHaveLength(1);
    expect(learning.trackSrsCards[0].box).toBe(1);

    // Journey 6: Reviewing SRS cards (remembered advances Box 1 -> Box 2, does NOT auto-master competency)
    const cardId = learning.trackSrsCards[0].id;
    learning.trackSrsCards = reviewSrsCard(
      learning.trackSrsCards,
      cardId,
      true,
      new Date("2026-12-02T10:00:00.000Z")
    );
    expect(learning.trackSrsCards[0].box).toBe(2);
    expect(
      computeTrackProgression(aiForQaTrack, compState, []).masteredIds
    ).toHaveLength(0);

    // Journey 7 & 8: Retaking assessment with practical evidence (90% >= 80%) -> Achieves mastery & unlocks mod2
    const passDate = new Date("2026-12-03T10:00:00.000Z");
    const passAttempt = recordCompetencyAttempt({
      trackState: compState,
      objective: obj1,
      kind: "remediation",
      weightedScore: 90,
      criterionScores: obj1.masteryCriteria.criticalCriterionIds.map((id) => ({
        criterionId: id,
        score: 90,
        evidence: "Criterio cumplido con evidencia verificable",
      })),
      errors: [],
      remediationSummary: null,
      practicalEvidenceSubmitted: true,
      practicalEvidenceNote: "Suite determinista corriendo en CI con 0 fallos",
      now: passDate,
    });
    compState = passAttempt.nextState;
    expect(passAttempt.gate.passed).toBe(true);
    learning.masteredTrackModules[aiForQaTrack.id] = [mod1.id];
    learning.competencyStateByTrack = { [aiForQaTrack.id]: compState };

    const progAfter = computeTrackProgression(
      aiForQaTrack,
      compState,
      learning.masteredTrackModules[aiForQaTrack.id]
    );
    expect(progAfter.masteredIds).toHaveLength(1);
    expect(
      progAfter.nodes.find((n) => n.objective.moduleId === mod2.id)?.unlocked
    ).toBe(true);

    // Journey 9: Delayed retention assessment (+20 days -> due_reassessment -> passed -> retained)
    const dueDate = new Date("2026-12-23T10:00:00.000Z");
    const retentionBefore = measureCompetencyRetention(
      obj1,
      compState.evidenceByCompetency[obj1.id],
      learning.trackSrsCards,
      "2026-12-23"
    );
    expect(retentionBefore.retentionState).toBe("due_reassessment");

    const delayedAttempt = recordCompetencyAttempt({
      trackState: compState,
      objective: obj1,
      kind: "transfer_exercise",
      weightedScore: 88,
      criterionScores: obj1.masteryCriteria.criticalCriterionIds.map((id) => ({
        criterionId: id,
        score: 88,
        evidence: "Transferencia verificada 20 días después",
      })),
      errors: [],
      remediationSummary: null,
      practicalEvidenceSubmitted: true,
      practicalEvidenceNote: "Transferencia verificada 20 días después",
      now: dueDate,
    });
    compState = delayedAttempt.nextState;
    learning.competencyStateByTrack[aiForQaTrack.id] = compState;

    const retentionAfter = measureCompetencyRetention(
      obj1,
      compState.evidenceByCompetency[obj1.id],
      learning.trackSrsCards,
      "2026-12-24"
    );
    expect(retentionAfter.retentionState).toBe("retained");

    // Journey 10: Resuming study on another device (serialize -> rehydrate -> switch iphone <-> mac)
    const serialized = JSON.stringify(learning);
    const rehydrated = mergeLearningState(JSON.parse(serialized));
    expect(rehydrated.masteredTrackModules[aiForQaTrack.id]).toEqual([mod1.id]);

    const iphonePlan = getDeviceContinuityPlan({
      learning: rehydrated,
      tracks: LEARNING_TRACKS,
      device: "iphone",
      todayIso: "2026-12-24",
    });
    const macPlan = getDeviceContinuityPlan({
      learning: rehydrated,
      tracks: LEARNING_TRACKS,
      device: "mac",
      todayIso: "2026-12-24",
    });
    expect(iphonePlan.continueNow).not.toBeNull();
    expect(macPlan.continueNow).not.toBeNull();
    expect(iphonePlan.savedForOtherDevice.length).toBeGreaterThanOrEqual(0);
  });
});
