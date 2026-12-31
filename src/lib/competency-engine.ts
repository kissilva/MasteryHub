import { getAllTrackModules } from "@/tracks";
import { getTrackEvaluationPolicy } from "@/lib/track-evaluation";
import { createClientId } from "@/lib/utils";
import type {
  AssessmentMethod,
  CompetencyAttemptRecord,
  CompetencyCognitiveLevel,
  CompetencyDiagnosticRecord,
  CompetencyEvidenceRecord,
  CompetencyObjective,
  LearningTrack,
  SrsCard,
  TrackCompetencyState,
} from "@/types/learning";

export const COMPETENCY_CONTENT_VERSION = "2026.12.2";
export const CRITICAL_CRITERION_MIN_SCORE = 70;
export const DELAYED_REASSESSMENT_DAYS = 14;

export function makeCompetencyId(trackId: string, moduleId: string): string {
  return `comp:${trackId}:${moduleId}`;
}

export function makeLevelCompetencyId(trackId: string, levelId: string): string {
  return `level:${trackId}:${levelId}`;
}

function normalizeCognitiveLevel(raw?: string): CompetencyCognitiveLevel {
  if (!raw) return "Apply";
  const upper = raw.toUpperCase();
  if (upper.includes("K4")) return "K4";
  if (upper.includes("K3")) return "K3";
  if (upper.includes("K2")) return "K2";
  if (upper.includes("K1")) return "K1";
  if (upper.includes("PRINCIPAL") || upper.includes("STAFF") || upper.includes("C1")) {
    return "Evaluate";
  }
  if (upper.includes("B2") || upper.includes("SENIOR")) return "Analyze";
  return "Apply";
}

function resolveAssessmentMethod(
  hasLab: boolean,
  hasRubric: boolean
): AssessmentMethod {
  if (hasLab && hasRubric) return "practical_lab";
  if (hasRubric) return "conceptual_rubric";
  return "transfer_scenario";
}

export function buildCompetencyGraphForTrack(
  track: LearningTrack
): CompetencyObjective[] {
  const flatModules = getAllTrackModules(track);
  const objectives: CompetencyObjective[] = [];

  for (let i = 0; i < flatModules.length; i++) {
    const { module: mod, levelId } = flatModules[i];
    const id = makeCompetencyId(track.id, mod.id);
    const parentCompetencyId = makeLevelCompetencyId(track.id, levelId);
    const prerequisiteIds =
      i > 0 ? [makeCompetencyId(track.id, flatModules[i - 1].module.id)] : [];

    const rubric = mod.guidedLesson?.rubricCriteria ?? mod.rubricCriteria ?? [];
    const criticalCriterionIds = rubric.map((c) => c.id);
    const hasLab = Boolean(mod.actionableLab || mod.guidedLesson?.practice.mac);

    const relatedResources = [
      ...mod.officialResources,
      ...(mod.guidedLesson?.resources.map((r) => ({
        title: r.title,
        url: r.url,
      })) ?? []),
    ];

    objectives.push({
      id,
      trackId: track.id,
      moduleId: mod.id,
      description:
        mod.objectives[0] ?? mod.subtitle ?? mod.title,
      parentCompetencyId,
      prerequisiteIds,
      cognitiveLevel: normalizeCognitiveLevel(mod.cognitiveLevel),
      assessmentMethod: resolveAssessmentMethod(hasLab, rubric.length > 0),
      masteryCriteria: {
        minWeightedScore: getTrackEvaluationPolicy(track.id).passingScore,
        minCriticalCriterionScore: CRITICAL_CRITERION_MIN_SCORE,
        criticalCriterionIds,
        requiresPracticalEvidence: hasLab,
        requiresConceptualAssessment: true,
        allowPassiveCompletion: false,
      },
      relatedResources,
      contentVersion: COMPETENCY_CONTENT_VERSION,
    });
  }

  return objectives;
}

export function createEmptyTrackCompetencyState(
  trackId: string
): TrackCompetencyState {
  return {
    trackId,
    diagnostic: null,
    evidenceByCompetency: {},
    attempts: [],
  };
}

export interface MasteryGateEvaluation {
  passed: boolean;
  reasons: string[];
}

/**
 * Deterministic mastery gate:
 * Passive actions (opening a lesson, reading, watching video, MCQ, or SRS flashcard)
 * NEVER satisfy this gate. Requires conceptual rubric >= minWeightedScore,
 * every critical criterion >= minCriticalCriterionScore, and practical evidence when required.
 */
export function evaluateMasteryGate(
  objective: CompetencyObjective,
  attempt: Pick<CompetencyAttemptRecord, "weightedScore" | "criterionScores">,
  practicalEvidenceSubmitted: boolean
): MasteryGateEvaluation {
  const reasons: string[] = [];
  const { masteryCriteria } = objective;

  if (attempt.weightedScore < masteryCriteria.minWeightedScore) {
    reasons.push(
      `Puntaje ponderado ${attempt.weightedScore}% inferior al mínimo requerido (${masteryCriteria.minWeightedScore}%).`
    );
  }

  for (const critId of masteryCriteria.criticalCriterionIds) {
    const found = attempt.criterionScores.find((c) => c.criterionId === critId);
    if (!found) {
      reasons.push(`Falta evidencia evaluada para el criterio crítico ${critId}.`);
    } else if (found.score < masteryCriteria.minCriticalCriterionScore) {
      reasons.push(
        `El criterio crítico ${critId} (${found.score}%) está por debajo del mínimo (${masteryCriteria.minCriticalCriterionScore}%).`
      );
    }
  }

  if (masteryCriteria.requiresPracticalEvidence && !practicalEvidenceSubmitted) {
    reasons.push(
      "Falta evidencia del ejercicio práctico / ActionableLab para completar la compuerta de dominio."
    );
  }

  return {
    passed: reasons.length === 0,
    reasons,
  };
}

export interface CompetencyProgressionNode {
  objective: CompetencyObjective;
  status: "not_started" | "in_progress" | "mastered" | "needs_reassessment";
  unlocked: boolean;
  blockedBy: Array<{ competencyId: string; moduleId: string; reason: string }>;
  evidence: CompetencyEvidenceRecord | null;
}

export interface TrackProgressionSnapshot {
  trackId: string;
  nodes: CompetencyProgressionNode[];
  unlockedIds: string[];
  blockedIds: string[];
  masteredIds: string[];
  recommendedNext: CompetencyProgressionNode | null;
}

export function computeTrackProgression(
  track: LearningTrack,
  trackState: TrackCompetencyState | undefined,
  legacyMasteredModuleIds: readonly string[] = []
): TrackProgressionSnapshot {
  const graph = buildCompetencyGraphForTrack(track);
  const state = trackState ?? createEmptyTrackCompetencyState(track.id);
  const legacySet = new Set(legacyMasteredModuleIds);
  const moduleTitleByCompId = new Map<string, string>();
  for (const entry of getAllTrackModules(track)) {
    moduleTitleByCompId.set(
      makeCompetencyId(track.id, entry.module.id),
      entry.module.title
    );
  }

  const isMastered = (obj: CompetencyObjective): boolean => {
    const ev = state.evidenceByCompetency[obj.id];
    if (ev?.status === "mastered") return true;
    // Preserve backward compatibility with historical masteredTrackModules
    if (!ev && legacySet.has(obj.moduleId)) return true;
    return false;
  };

  const masteredCompIds = new Set<string>();
  for (const obj of graph) {
    if (isMastered(obj)) {
      masteredCompIds.add(obj.id);
    }
  }

  const nodes: CompetencyProgressionNode[] = graph.map((obj) => {
    const ev = state.evidenceByCompetency[obj.id] ?? null;
    const mastered = masteredCompIds.has(obj.id);
    const blockedBy: Array<{
      competencyId: string;
      moduleId: string;
      reason: string;
    }> = [];

    for (const prereqId of obj.prerequisiteIds) {
      if (!masteredCompIds.has(prereqId)) {
        const prereqTitle = moduleTitleByCompId.get(prereqId) ?? prereqId;
        const prereqModuleId = prereqId.split(":").slice(2).join(":");
        blockedBy.push({
          competencyId: prereqId,
          moduleId: prereqModuleId,
          reason: `Requiere dominar previamente «${prereqTitle}» con evidencia verificada.`,
        });
      }
    }

    const unlocked = blockedBy.length === 0 || mastered;
    const status: CompetencyProgressionNode["status"] = mastered
      ? "mastered"
      : ev?.status ?? "not_started";

    return {
      objective: obj,
      status,
      unlocked,
      blockedBy,
      evidence: ev,
    };
  });

  const unlockedIds = nodes.filter((n) => n.unlocked).map((n) => n.objective.id);
  const blockedIds = nodes.filter((n) => !n.unlocked).map((n) => n.objective.id);
  const masteredIds = nodes
    .filter((n) => n.status === "mastered")
    .map((n) => n.objective.id);

  const recommendedNext =
    nodes.find((n) => n.unlocked && n.status === "needs_reassessment") ??
    nodes.find((n) => n.unlocked && n.status !== "mastered") ??
    null;

  return {
    trackId: track.id,
    nodes,
    unlockedIds,
    blockedIds,
    masteredIds,
    recommendedNext,
  };
}

export function recordCompetencyAttempt(params: {
  trackState: TrackCompetencyState | undefined;
  objective: CompetencyObjective;
  kind: CompetencyAttemptRecord["kind"];
  weightedScore: number;
  criterionScores: CompetencyAttemptRecord["criterionScores"];
  errors: string[];
  remediationSummary: string | null;
  practicalEvidenceSubmitted: boolean;
  practicalEvidenceNote?: string | null;
  now?: Date;
}): {
  nextState: TrackCompetencyState;
  attempt: CompetencyAttemptRecord;
  gate: MasteryGateEvaluation;
} {
  const {
    objective,
    kind,
    weightedScore,
    criterionScores,
    errors,
    remediationSummary,
    practicalEvidenceSubmitted,
    practicalEvidenceNote = null,
    now = new Date(),
  } = params;

  const current =
    params.trackState ?? createEmptyTrackCompetencyState(objective.trackId);
  const createdAt = now.toISOString();

  const gate = evaluateMasteryGate(
    objective,
    { weightedScore, criterionScores },
    practicalEvidenceSubmitted
  );

  const attempt: CompetencyAttemptRecord = {
    id: createClientId("att"),
    trackId: objective.trackId,
    competencyId: objective.id,
    moduleId: objective.moduleId,
    kind,
    weightedScore,
    passed: gate.passed,
    criterionScores,
    errors,
    remediationSummary,
    practicalEvidenceNote,
    contentVersion: objective.contentVersion,
    createdAt,
  };

  const prevEvidence = current.evidenceByCompetency[objective.id];
  const dueDate = new Date(now);
  dueDate.setUTCDate(dueDate.getUTCDate() + DELAYED_REASSESSMENT_DAYS);
  const delayedReassessmentDueAt = dueDate.toISOString().slice(0, 10);

  let nextStatus: CompetencyEvidenceRecord["status"] =
    prevEvidence?.status ?? "in_progress";

  if (gate.passed) {
    nextStatus = "mastered";
  } else if (kind === "delayed_reassessment") {
    nextStatus = "needs_reassessment";
  } else if (nextStatus !== "mastered") {
    nextStatus = "in_progress";
  }

  const nextEvidence: CompetencyEvidenceRecord = {
    competencyId: objective.id,
    moduleId: objective.moduleId,
    status: nextStatus,
    masteredAt: gate.passed
      ? prevEvidence?.masteredAt ?? createdAt
      : prevEvidence?.masteredAt ?? null,
    masteringAttemptId: gate.passed
      ? attempt.id
      : prevEvidence?.masteringAttemptId ?? null,
    practicalEvidenceSubmitted:
      practicalEvidenceSubmitted || Boolean(prevEvidence?.practicalEvidenceSubmitted),
    practicalEvidenceNote:
      practicalEvidenceNote ?? prevEvidence?.practicalEvidenceNote ?? null,
    delayedReassessmentDueAt: gate.passed
      ? delayedReassessmentDueAt
      : prevEvidence?.delayedReassessmentDueAt ?? null,
    transferExercisePassed:
      (kind === "transfer_exercise" && gate.passed) ||
      Boolean(prevEvidence?.transferExercisePassed),
    contentVersion: objective.contentVersion,
  };

  return {
    nextState: {
      ...current,
      evidenceByCompetency: {
        ...current.evidenceByCompetency,
        [objective.id]: nextEvidence,
      },
      attempts: [attempt, ...current.attempts],
    },
    attempt,
    gate,
  };
}

export interface CompetencyRetentionReport {
  competencyId: string;
  srsCardsLinked: number;
  srsStrongCardsBox45: number;
  delayedReassessmentDueAt: string | null;
  transferExercisePassed: boolean;
  retentionState:
    | "unverified"
    | "fresh"
    | "due_reassessment"
    | "retained"
    | "decayed";
  note: string;
}

/**
 * Retention is measured independently from SRS flashcards.
 * A correct flashcard (even in Leitner Box 5) NEVER implies competency mastery.
 */
export function measureCompetencyRetention(
  objective: CompetencyObjective,
  evidence: CompetencyEvidenceRecord | null,
  trackSrsCards: readonly SrsCard[],
  todayIso: string
): CompetencyRetentionReport {
  const linkedCards = trackSrsCards.filter(
    (c) => c.trackId === objective.trackId && c.moduleId === objective.moduleId
  );
  const strongCards = linkedCards.filter((c) => c.box >= 4).length;

  if (!evidence || !evidence.masteredAt) {
    return {
      competencyId: objective.id,
      srsCardsLinked: linkedCards.length,
      srsStrongCardsBox45: strongCards,
      delayedReassessmentDueAt: null,
      transferExercisePassed: false,
      retentionState: "unverified",
      note: "Sin evidencia de dominio todavía (las flashcards SRS apoyan memoria pero no certifican competencia).",
    };
  }

  if (evidence.status === "needs_reassessment") {
    return {
      competencyId: objective.id,
      srsCardsLinked: linkedCards.length,
      srsStrongCardsBox45: strongCards,
      delayedReassessmentDueAt: evidence.delayedReassessmentDueAt,
      transferExercisePassed: evidence.transferExercisePassed,
      retentionState: "decayed",
      note: "La reevaluación diferida detectó caída de retención; requiere remediación y nuevo escenario.",
    };
  }

  if (
    evidence.delayedReassessmentDueAt &&
    evidence.delayedReassessmentDueAt <= todayIso &&
    !evidence.transferExercisePassed
  ) {
    return {
      competencyId: objective.id,
      srsCardsLinked: linkedCards.length,
      srsStrongCardsBox45: strongCards,
      delayedReassessmentDueAt: evidence.delayedReassessmentDueAt,
      transferExercisePassed: false,
      retentionState: "due_reassessment",
      note: "Reevaluación diferida (+14 días) y ejercicio de transferencia pendientes.",
    };
  }

  if (evidence.transferExercisePassed) {
    return {
      competencyId: objective.id,
      srsCardsLinked: linkedCards.length,
      srsStrongCardsBox45: strongCards,
      delayedReassessmentDueAt: evidence.delayedReassessmentDueAt,
      transferExercisePassed: true,
      retentionState: "retained",
      note: "Retención y transferencia verificadas en un escenario nuevo.",
    };
  }

  return {
    competencyId: objective.id,
    srsCardsLinked: linkedCards.length,
    srsStrongCardsBox45: strongCards,
    delayedReassessmentDueAt: evidence.delayedReassessmentDueAt,
    transferExercisePassed: false,
    retentionState: "fresh",
    note: `Dominio reciente. Reevaluación diferida programada para ${evidence.delayedReassessmentDueAt ?? "pendiente"}.`,
  };
}

export function buildInitialDiagnosticRecord(params: {
  track: LearningTrack;
  knownConcepts: string[];
  knowledgeGaps: string[];
  practicalWeaknesses: string[];
  confidenceLevel: 1 | 2 | 3 | 4 | 5;
  previousAttemptCount: number;
  now?: Date;
}): CompetencyDiagnosticRecord {
  const graph = buildCompetencyGraphForTrack(params.track);
  const firstId = graph[0]?.id ?? makeCompetencyId(params.track.id, "start");

  return {
    trackId: params.track.id,
    completedAt: (params.now ?? new Date()).toISOString(),
    knownConcepts: params.knownConcepts.map((s) => s.trim()).filter(Boolean),
    knowledgeGaps: params.knowledgeGaps.map((s) => s.trim()).filter(Boolean),
    practicalWeaknesses: params.practicalWeaknesses
      .map((s) => s.trim())
      .filter(Boolean),
    confidenceLevel: params.confidenceLevel,
    previousAttemptCount: Math.max(0, Math.floor(params.previousAttemptCount)),
    recommendedStartCompetencyId: firstId,
  };
}

/**
 * Backward-compatible migration: hydrates competencyStateByTrack from legacy masteredTrackModules
 * without deleting or mutating existing masteredTrackModules keys.
 */
export function migrateLegacyMasteryToCompetencyState(
  tracks: readonly LearningTrack[],
  masteredTrackModules: Record<string, string[]>,
  existingByTrack: Record<string, TrackCompetencyState> | undefined
): Record<string, TrackCompetencyState> {
  const result: Record<string, TrackCompetencyState> = {
    ...(existingByTrack ?? {}),
  };

  for (const track of tracks) {
    const legacyIds = masteredTrackModules[track.id] ?? [];
    if (legacyIds.length === 0 && !result[track.id]) continue;

    const current = result[track.id] ?? createEmptyTrackCompetencyState(track.id);
    const nextEvidence = { ...current.evidenceByCompetency };

    for (const modId of legacyIds) {
      const compId = makeCompetencyId(track.id, modId);
      if (!nextEvidence[compId]) {
        nextEvidence[compId] = {
          competencyId: compId,
          moduleId: modId,
          status: "mastered",
          masteredAt: "legacy-migrated",
          masteringAttemptId: "legacy-masteredTrackModules",
          practicalEvidenceSubmitted: true,
          practicalEvidenceNote: "Migrado de progreso histórico previo.",
          delayedReassessmentDueAt: null,
          transferExercisePassed: false,
          contentVersion: COMPETENCY_CONTENT_VERSION,
        };
      }
    }

    result[track.id] = {
      ...current,
      evidenceByCompetency: nextEvidence,
    };
  }

  return result;
}
