import { describe, expect, it } from "vitest";
import { aiForQaTrack } from "@/tracks/ai-for-qa-roadmap";
import { englishProgressiveTrack } from "@/tracks/english-progressive";
import { LEARNING_TRACKS } from "@/tracks";
import {
  buildCompetencyGraphForTrack,
  buildInitialDiagnosticRecord,
  COMPETENCY_CONTENT_VERSION,
  computeTrackProgression,
  createEmptyTrackCompetencyState,
  evaluateMasteryGate,
  measureCompetencyRetention,
  migrateLegacyMasteryToCompetencyState,
  recordCompetencyAttempt,
} from "@/lib/competency-engine";
import {
  createDefaultLearningState,
  mergeLearningState,
} from "@/lib/mastery-repo";
import type { SrsCard } from "@/types/learning";

describe("Competency-Based Learning Engine", () => {
  it("1. construye un grafo de competencias completo con ID único, padre, prerrequisitos y allowPassiveCompletion=false", () => {
    const graph = buildCompetencyGraphForTrack(aiForQaTrack);
    expect(graph).toHaveLength(5);

    const ids = new Set(graph.map((c) => c.id));
    expect(ids.size).toBe(5);

    for (let i = 0; i < graph.length; i++) {
      const obj = graph[i];
      expect(obj.description.length).toBeGreaterThan(5);
      expect(obj.parentCompetencyId).toBeTruthy();
      expect(obj.cognitiveLevel).toBeTruthy();
      expect(obj.assessmentMethod).toBeTruthy();
      expect(obj.masteryCriteria.allowPassiveCompletion).toBe(false);
      expect(obj.masteryCriteria.minWeightedScore).toBe(80);
      expect(obj.contentVersion).toBe(COMPETENCY_CONTENT_VERSION);
      if (i === 0) {
        expect(obj.prerequisiteIds).toEqual([]);
      } else {
        expect(obj.prerequisiteIds).toEqual([graph[i - 1].id]);
      }
    }
  });

  it("2. impide saltar prerrequisitos obligatorios y explica exactamente por qué está bloqueada cada competencia", () => {
    const progression = computeTrackProgression(aiForQaTrack, undefined, []);
    expect(progression.nodes[0].unlocked).toBe(true);
    expect(progression.nodes[1].unlocked).toBe(false);
    expect(progression.nodes[1].blockedBy).toHaveLength(1);
    expect(progression.nodes[1].blockedBy[0].reason).toContain(
      "Requiere dominar previamente"
    );
    expect(progression.recommendedNext?.objective.id).toBe(
      progression.nodes[0].objective.id
    );
  });

  it("3. compuerta de dominio rechaza aprobación sin evidencia práctica o con criterio crítico < 70%", () => {
    const graph = buildCompetencyGraphForTrack(aiForQaTrack);
    const m1 = graph[0];
    const critIds = m1.masteryCriteria.criticalCriterionIds;

    // Missing practical evidence even with score 90
    const noPractical = evaluateMasteryGate(
      m1,
      {
        weightedScore: 90,
        criterionScores: critIds.map((id) => ({
          criterionId: id,
          score: 90,
          evidence: "ok",
        })),
      },
      false
    );
    expect(noPractical.passed).toBe(false);
    expect(noPractical.reasons.some((r) => r.includes("práctico"))).toBe(true);

    // Weighted score >= 80, practical submitted, but one critical criterion is 60 (< 70)
    const lowCritical = evaluateMasteryGate(
      m1,
      {
        weightedScore: 84,
        criterionScores: [
          { criterionId: critIds[0], score: 95, evidence: "ok" },
          { criterionId: critIds[1], score: 95, evidence: "ok" },
          { criterionId: critIds[2], score: 60, evidence: "débil" },
        ],
      },
      true
    );
    expect(lowCritical.passed).toBe(false);
    expect(lowCritical.reasons.some((r) => r.includes(critIds[2]))).toBe(true);

    // All criteria >= 70, weighted >= 80, practical submitted -> PASS
    const fullPass = evaluateMasteryGate(
      m1,
      {
        weightedScore: 85,
        criterionScores: critIds.map((id) => ({
          criterionId: id,
          score: 85,
          evidence: "evidencia verificada",
        })),
      },
      true
    );
    expect(fullPass.passed).toBe(true);
    expect(fullPass.reasons).toHaveLength(0);
  });

  it("4. persiste historial completo de intentos, desbloquea siguiente competencia y programa reevaluación diferida (+14d)", () => {
    const graph = buildCompetencyGraphForTrack(aiForQaTrack);
    const m1 = graph[0];
    const critIds = m1.masteryCriteria.criticalCriterionIds;
    const t0 = new Date("2026-12-01T12:00:00.000Z");

    // First attempt fails (score 72)
    const failRun = recordCompetencyAttempt({
      trackState: undefined,
      objective: m1,
      kind: "initial",
      weightedScore: 72,
      criterionScores: critIds.map((id) => ({
        criterionId: id,
        score: 72,
        evidence: "parcial",
      })),
      errors: ["Concept drift omitido"],
      remediationSummary: "Reforzar diferencia data vs concept drift.",
      practicalEvidenceSubmitted: true,
      practicalEvidenceNote: "PR #12",
      now: t0,
    });
    expect(failRun.gate.passed).toBe(false);
    expect(failRun.nextState.attempts).toHaveLength(1);
    expect(failRun.nextState.evidenceByCompetency[m1.id].status).toBe("in_progress");

    // Second attempt passes (score 88) -> preserves both attempts and unlocks m2
    const t1 = new Date("2026-12-02T12:00:00.000Z");
    const passRun = recordCompetencyAttempt({
      trackState: failRun.nextState,
      objective: m1,
      kind: "remediation",
      weightedScore: 88,
      criterionScores: critIds.map((id) => ({
        criterionId: id,
        score: 88,
        evidence: "completo",
      })),
      errors: [],
      remediationSummary: null,
      practicalEvidenceSubmitted: true,
      practicalEvidenceNote: "Suite Vitest verde",
      now: t1,
    });
    expect(passRun.gate.passed).toBe(true);
    expect(passRun.nextState.attempts).toHaveLength(2);
    expect(passRun.nextState.evidenceByCompetency[m1.id].masteringAttemptId).toBe(
      passRun.attempt.id
    );
    expect(
      passRun.nextState.evidenceByCompetency[m1.id].delayedReassessmentDueAt
    ).toBe("2026-12-16");

    const nextProgression = computeTrackProgression(
      aiForQaTrack,
      passRun.nextState,
      []
    );
    expect(nextProgression.nodes[0].status).toBe("mastered");
    expect(nextProgression.nodes[1].unlocked).toBe(true);
    expect(nextProgression.nodes[2].unlocked).toBe(false);
  });

  it("5. mide retención independientemente: flashcards en Caja 5 NO otorgan dominio; reevaluación y transferencia se evalúan aparte", () => {
    const graph = buildCompetencyGraphForTrack(aiForQaTrack);
    const m1 = graph[0];
    const critIds = m1.masteryCriteria.criticalCriterionIds;

    const box5Card: SrsCard = {
      id: "srs-1",
      trackId: aiForQaTrack.id,
      moduleId: m1.moduleId,
      moduleTitle: "M1",
      concept: "Recall",
      front: "Q",
      back: "A",
      box: 5,
      nextReviewAt: "2027-01-20",
      lastReviewedAt: "2026-12-20T00:00:00.000Z",
      createdAt: "2026-11-01T00:00:00.000Z",
      reviewCount: 6,
      lapses: 0,
    };

    // Even with a Box 5 flashcard, without mastery evidence retention is "unverified"
    const unverified = measureCompetencyRetention(
      m1,
      null,
      [box5Card],
      "2026-12-29"
    );
    expect(unverified.srsStrongCardsBox45).toBe(1);
    expect(unverified.retentionState).toBe("unverified");

    // After mastery on Dec 1, by Dec 20 delayed reassessment (+14d = Dec 15) is due
    const mastered = recordCompetencyAttempt({
      trackState: undefined,
      objective: m1,
      kind: "initial",
      weightedScore: 90,
      criterionScores: critIds.map((id) => ({
        criterionId: id,
        score: 90,
        evidence: "ok",
      })),
      errors: [],
      remediationSummary: null,
      practicalEvidenceSubmitted: true,
      now: new Date("2026-12-01T12:00:00.000Z"),
    });

    const due = measureCompetencyRetention(
      m1,
      mastered.nextState.evidenceByCompetency[m1.id],
      [box5Card],
      "2026-12-20"
    );
    expect(due.retentionState).toBe("due_reassessment");

    // Passing a transfer exercise marks retention as "retained"
    const transfer = recordCompetencyAttempt({
      trackState: mastered.nextState,
      objective: m1,
      kind: "transfer_exercise",
      weightedScore: 86,
      criterionScores: critIds.map((id) => ({
        criterionId: id,
        score: 86,
        evidence: "nuevo escenario",
      })),
      errors: [],
      remediationSummary: null,
      practicalEvidenceSubmitted: true,
      now: new Date("2026-12-20T12:00:00.000Z"),
    });
    const retained = measureCompetencyRetention(
      m1,
      transfer.nextState.evidenceByCompetency[m1.id],
      [box5Card],
      "2026-12-20"
    );
    expect(retained.retentionState).toBe("retained");
    expect(retained.transferExercisePassed).toBe(true);
  });

  it("6. aísla tracks entre sí, guarda diagnóstico inicial y migra progreso legado sin perder compatibilidad", () => {
    const diag = buildInitialDiagnosticRecord({
      track: englishProgressiveTrack,
      knownConcepts: ["Present Perfect"],
      knowledgeGaps: ["Conditionals"],
      practicalWeaknesses: ["Executive BLUF"],
      confidenceLevel: 3,
      previousAttemptCount: 1,
    });
    expect(diag.trackId).toBe(englishProgressiveTrack.id);
    expect(diag.confidenceLevel).toBe(3);

    // Legacy masteredTrackModules only in ai-for-qa-roadmap -> NEVER contaminates english-progressive
    const migrated = migrateLegacyMasteryToCompetencyState(
      LEARNING_TRACKS,
      { "ai-for-qa-roadmap": ["ai-qa-m1-nondeterministic"] },
      {}
    );
    const aiProg = computeTrackProgression(
      aiForQaTrack,
      migrated["ai-for-qa-roadmap"],
      []
    );
    const engProg = computeTrackProgression(
      englishProgressiveTrack,
      migrated["english-progressive"],
      []
    );
    expect(aiProg.masteredIds).toHaveLength(1);
    expect(aiProg.nodes[1].unlocked).toBe(true);
    expect(engProg.masteredIds).toHaveLength(0);

    // Backward-compatible state merge preserves legacy fields & adds competencyStateByTrack
    const hydrated = mergeLearningState({
      ...createDefaultLearningState(),
      competencyStateByTrack: {
        [englishProgressiveTrack.id]: {
          ...createEmptyTrackCompetencyState(englishProgressiveTrack.id),
          diagnostic: diag,
        },
      },
    });
    expect(
      hydrated.competencyStateByTrack?.[englishProgressiveTrack.id]?.diagnostic
        ?.confidenceLevel
    ).toBe(3);
  });
});
