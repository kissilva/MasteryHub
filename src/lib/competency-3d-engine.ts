import type {
  Competency3dDashboardSnapshot,
  Competency3dDefinition,
  Competency3dProgressRecord,
  CompetencyDimension,
  DimensionCriterionScore,
  DimensionEvidenceRecord,
  DimensionMasteryStatus,
  DimensionMaturitySummary,
  DimensionProgressState,
  DimensionThresholdConfig,
  TrackCompetency3dState,
} from "@/types/competency-3d";
import type { LearningTrack, Module } from "@/types/learning";
import { createClientId } from "@/lib/utils";

const SCHEMA_VERSION = "3d-v1" as const;
const DEFAULT_CONTENT_VERSION = "2026.12";
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const STATUS_RANK: Record<DimensionMasteryStatus, number> = {
  not_assessed: 0,
  in_progress: 1,
  demonstrated: 2,
  mastered: 3,
  retention_confirmed: 4,
};

function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(isoDate);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString();
}

function buildDimensionConfig(
  module: Module,
  levelIndex: number,
  dimension: CompetencyDimension
): DimensionThresholdConfig {
  const hasLab = Boolean(module.actionableLab);
  const hasRubric = Boolean(module.rubricCriteria && module.rubricCriteria.length > 0);
  const isAdvancedLevel = levelIndex >= 2;
  const isProfessionalTrack =
    module.id.includes("arch") ||
    module.id.includes("c1") ||
    module.id.includes("b2") ||
    module.id.includes("lead") ||
    module.id.includes("interview") ||
    module.id.includes("eval") ||
    isAdvancedLevel;

  if (dimension === "knowledge") {
    return {
      dimension: "knowledge",
      applicable: true,
      mandatory: true,
      demonstratedThreshold: 70,
      masteredThreshold: 80,
      minEvidenceCount: 1,
      retentionIntervalDays: 14,
      assessmentMethods: [
        "Structured questions",
        "Conceptual explanation",
        "Active recall",
        "Delayed reassessment",
      ],
      rubricCriteria: [
        {
          id: `${module.id}:k-concept`,
          label: "Conceptual understanding & terminology",
          weightPercent: 50,
          mandatory: true,
          minimumScore: 75,
        },
        {
          id: `${module.id}:k-analysis`,
          label: "Principles, relationships & case analysis",
          weightPercent: 50,
          mandatory: true,
          minimumScore: 75,
        },
      ],
    };
  }

  if (dimension === "skills") {
    const applicable = hasLab || hasRubric || levelIndex >= 1;
    return {
      dimension: "skills",
      applicable,
      mandatory: hasLab || hasRubric,
      demonstratedThreshold: 70,
      masteredThreshold: 80,
      minEvidenceCount: 1,
      retentionIntervalDays: 21,
      assessmentMethods: [
        "Practical laboratory",
        "Technical deliverable",
        "Automation / coding exercise",
        "Realistic simulation",
      ],
      rubricCriteria: [
        {
          id: `${module.id}:s-execution`,
          label: "Reproducible practical execution & tool proficiency",
          weightPercent: 60,
          mandatory: true,
          minimumScore: 80,
        },
        {
          id: `${module.id}:s-quality`,
          label: "Implementation quality & independent completion",
          weightPercent: 40,
          mandatory: false,
          minimumScore: 70,
        },
      ],
    };
  }

  // Professional Competency — only required when pedagogically relevant
  const applicable = isProfessionalTrack || hasRubric;
  const mandatory = isProfessionalTrack;
  return {
    dimension: "professional",
    applicable,
    mandatory,
    demonstratedThreshold: 75,
    masteredThreshold: 85,
    minEvidenceCount: 1,
    retentionIntervalDays: 30,
    assessmentMethods: [
      "Architecture review",
      "Technical interview / defense",
      "Release Go/No-Go decision",
      "Stakeholder & risk communication",
    ],
    rubricCriteria: [
      {
        id: `${module.id}:p-decision`,
        label: "Technical decision-making, risk & trade-off justification",
        weightPercent: 55,
        mandatory: true,
        minimumScore: 80,
      },
      {
        id: `${module.id}:p-communication`,
        label: "Executive & cross-functional communication clarity",
        weightPercent: 45,
        mandatory: true,
        minimumScore: 75,
      },
    ],
  };
}

/**
 * Maps existing track modules to normalized 3D competencies without duplicating content
 * or changing any existing track IDs or lesson/module IDs.
 */
export function buildTrack3dCompetencies(
  track: LearningTrack
): Competency3dDefinition[] {
  const definitions: Competency3dDefinition[] = [];
  let prevCompId: string | null = null;

  track.levels.forEach((level, levelIdx) => {
    level.modules.forEach((mod) => {
      const compId = `${track.id}::${mod.id}`;
      const prerequisites = prevCompId ? [prevCompId] : [];

      definitions.push({
        id: compId,
        trackId: track.id,
        moduleId: mod.id,
        title: mod.title,
        contentVersion: DEFAULT_CONTENT_VERSION,
        prerequisites,
        dimensions: {
          knowledge: buildDimensionConfig(mod, levelIdx, "knowledge"),
          skills: buildDimensionConfig(mod, levelIdx, "skills"),
          professional: buildDimensionConfig(mod, levelIdx, "professional"),
        },
      });
      prevCompId = compId;
    });
  });

  return definitions;
}

export function createEmptyTrackCompetency3dState(
  trackId: string
): TrackCompetency3dState {
  return {
    trackId,
    schemaVersion: SCHEMA_VERSION,
    recordsByCompetencyId: {},
  };
}

function createEmptyDimensionState(
  cfg: DimensionThresholdConfig
): DimensionProgressState {
  return {
    dimension: cfg.dimension,
    status: "not_assessed",
    bestScore: 0,
    latestScore: null,
    evidenceCount: 0,
    lastAssessedAt: null,
    lastRetentionConfirmedAt: null,
    nextRetentionDueAt: null,
    blockingReasons: cfg.applicable
      ? [`Sin evidencia verificada en la dimensión '${cfg.dimension}'.`]
      : [],
    explanation: cfg.applicable
      ? `Pendiente de evaluación inicial en ${cfg.dimension}.`
      : `Dimensión ${cfg.dimension} no requerida pedagógicamente para este objetivo.`,
  };
}

export function createEmptyCompetency3dRecord(
  def: Competency3dDefinition
): Competency3dProgressRecord {
  return {
    competencyId: def.id,
    trackId: def.trackId,
    moduleId: def.moduleId,
    overallStatus: "not_assessed",
    dimensions: {
      knowledge: createEmptyDimensionState(def.dimensions.knowledge),
      skills: createEmptyDimensionState(def.dimensions.skills),
      professional: createEmptyDimensionState(def.dimensions.professional),
    },
    evidenceHistory: [],
    statusExplanation:
      "Aún no evaluada. Se requiere evidencia independiente por dimensión aplicable.",
  };
}

/**
 * Deterministic evaluation of a single dimension from its evidence history.
 * - Missing evidence NEVER counts as mastery.
 * - Critical/mandatory rubric criterion failure ALWAYS prevents mastery.
 * - Delayed retention assessment updates ONLY the target dimension.
 */
export function evaluateDimensionState(
  cfg: DimensionThresholdConfig,
  allEvidence: DimensionEvidenceRecord[],
  nowIso = new Date().toISOString()
): DimensionProgressState {
  if (!cfg.applicable) {
    return createEmptyDimensionState(cfg);
  }

  const dimEvidence = allEvidence
    .filter((e) => e.dimension === cfg.dimension)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  if (dimEvidence.length === 0) {
    return createEmptyDimensionState(cfg);
  }

  const latest = dimEvidence[dimEvidence.length - 1];
  const bestScore = Math.max(...dimEvidence.map((e) => e.weightedScore));
  const blockingReasons: string[] = [];

  const passingMasteryEvidence = dimEvidence.filter(
    (e) =>
      e.weightedScore >= cfg.masteredThreshold &&
      e.mandatoryFailureReasons.length === 0
  );

  const hasMandatoryFailureOnLatest = latest.mandatoryFailureReasons.length > 0;
  if (hasMandatoryFailureOnLatest) {
    blockingReasons.push(...latest.mandatoryFailureReasons);
  }

  if (dimEvidence.length < cfg.minEvidenceCount) {
    blockingReasons.push(
      `Se requieren al menos ${cfg.minEvidenceCount} evidencias en '${cfg.dimension}' (actual: ${dimEvidence.length}).`
    );
  }

  if (passingMasteryEvidence.length === 0) {
    if (!hasMandatoryFailureOnLatest && bestScore < cfg.masteredThreshold) {
      blockingReasons.push(
        `Puntaje máximo ${bestScore}% inferior al umbral de dominio (${cfg.masteredThreshold}%) en '${cfg.dimension}'.`
      );
    }
  }

  // Delayed retention check (only for this dimension)
  const retentionEvidence = passingMasteryEvidence.filter(
    (e) => e.kind === "delayed_reassessment" || e.kind === "transfer_exercise"
  );
  const lastRetention =
    retentionEvidence.length > 0
      ? retentionEvidence[retentionEvidence.length - 1]
      : null;

  let status: DimensionMasteryStatus;
  if (passingMasteryEvidence.length >= cfg.minEvidenceCount) {
    const latestMastery =
      passingMasteryEvidence[passingMasteryEvidence.length - 1];
    const nextDue = addDaysIso(
      latestMastery.createdAt,
      cfg.retentionIntervalDays
    );
    const isPastDue = new Date(nowIso).getTime() >= new Date(nextDue).getTime();

    if (lastRetention && lastRetention.createdAt >= latestMastery.createdAt) {
      status = "retention_confirmed";
    } else {
      status = "mastered";
      if (isPastDue) {
        blockingReasons.push(
          `Reevaluación diferida vencida en '${cfg.dimension}' (> ${cfg.retentionIntervalDays} días sin confirmar retención).`
        );
      }
    }
  } else if (
    bestScore >= cfg.demonstratedThreshold &&
    !hasMandatoryFailureOnLatest
  ) {
    status = "demonstrated";
  } else {
    status = "in_progress";
  }

  const lastMasteryAt =
    passingMasteryEvidence.length > 0
      ? passingMasteryEvidence[passingMasteryEvidence.length - 1].createdAt
      : null;

  const nextRetentionDueAt = lastMasteryAt
    ? addDaysIso(lastMasteryAt, cfg.retentionIntervalDays)
    : null;

  const explanation =
    status === "retention_confirmed"
      ? `Retención confirmada en ${cfg.dimension} (${bestScore}% · ${dimEvidence.length} evidencias).`
      : status === "mastered"
        ? `Dominada en ${cfg.dimension} (${bestScore}%). Próxima confirmación de retención: ${nextRetentionDueAt?.slice(0, 10)}.`
        : status === "demonstrated"
          ? `Demostrada (${bestScore}%), falta alcanzar umbral de dominio (${cfg.masteredThreshold}%) sin fallos críticos.`
          : blockingReasons[0] ?? `En progreso (${latest.weightedScore}%).`;

  return {
    dimension: cfg.dimension,
    status,
    bestScore,
    latestScore: latest.weightedScore,
    evidenceCount: dimEvidence.length,
    lastAssessedAt: latest.createdAt,
    lastRetentionConfirmedAt: lastRetention?.createdAt ?? null,
    nextRetentionDueAt,
    blockingReasons,
    explanation,
  };
}

/**
 * Non-compensatory aggregation:
 * - Knowledge mastery NEVER grants Skills or Professional mastery.
 * - Skills mastery NEVER grants Professional mastery.
 * - Overall status is strictly bounded by the LOWEST status among mandatory applicable dimensions.
 */
export function computeOverallCompetencyStatus(
  def: Competency3dDefinition,
  dimensions: Record<CompetencyDimension, DimensionProgressState>
): { overallStatus: DimensionMasteryStatus; statusExplanation: string } {
  const mandatoryDims = (
    ["knowledge", "skills", "professional"] as CompetencyDimension[]
  ).filter((d) => def.dimensions[d].applicable && def.dimensions[d].mandatory);

  const relevantDims =
    mandatoryDims.length > 0
      ? mandatoryDims
      : (["knowledge", "skills", "professional"] as CompetencyDimension[]).filter(
          (d) => def.dimensions[d].applicable
        );

  if (relevantDims.length === 0) {
    return {
      overallStatus: "not_assessed",
      statusExplanation: "Sin dimensiones aplicables configuradas.",
    };
  }

  const statuses = relevantDims.map((d) => dimensions[d].status);
  const allNotAssessed = statuses.every((s) => s === "not_assessed");
  if (allNotAssessed) {
    return {
      overallStatus: "not_assessed",
      statusExplanation: `Pendiente de evidencia en dimensiones obligatorias: ${relevantDims.join(", ")}.`,
    };
  }

  // Non-compensatory minimum across mandatory dimensions
  let weakestDim = relevantDims[0];
  let minRank = STATUS_RANK[dimensions[weakestDim].status];
  for (const dim of relevantDims) {
    const rank = STATUS_RANK[dimensions[dim].status];
    if (rank < minRank) {
      minRank = rank;
      weakestDim = dim;
    }
  }

  const lowestStatus = dimensions[weakestDim].status;
  // If at least one dimension has progress while another is not_assessed, overall is in_progress (never mastered)
  const overallStatus: DimensionMasteryStatus =
    lowestStatus === "not_assessed" ? "in_progress" : lowestStatus;

  const statusExplanation =
    overallStatus === "retention_confirmed"
      ? `Retención confirmada en todas las dimensiones obligatorias (${relevantDims.join(", ")}).`
      : overallStatus === "mastered"
        ? `Dominada en todas las dimensiones obligatorias (${relevantDims.join(", ")}).`
        : `Estado '${overallStatus}' limitado por la dimensión '${weakestDim}' (${dimensions[weakestDim].status}): ${dimensions[weakestDim].explanation}`;

  return { overallStatus, statusExplanation };
}

export interface RecordDimensionEvidenceInput {
  definition: Competency3dDefinition;
  dimension: CompetencyDimension;
  assessmentMethod: string;
  kind: DimensionEvidenceRecord["kind"];
  criterionScores: DimensionCriterionScore[];
  artifactReference?: string;
  remediationNote?: string;
  nowIso?: string;
}

export function recordDimensionEvidence(
  trackState: TrackCompetency3dState,
  input: RecordDimensionEvidenceInput
): {
  state: TrackCompetency3dState;
  evidence: DimensionEvidenceRecord;
  record: Competency3dProgressRecord;
} {
  const { definition, dimension } = input;
  const cfg = definition.dimensions[dimension];
  if (!cfg.applicable) {
    throw new Error(
      `La dimensión '${dimension}' no aplica para la competencia '${definition.id}'.`
    );
  }

  const nowIso = input.nowIso ?? new Date().toISOString();
  const scoreMap = new Map(
    input.criterionScores.map((c) => [c.criterionId, c.score])
  );

  let weightedSum = 0;
  let totalWeight = 0;
  const mandatoryFailureReasons: string[] = [];

  for (const crit of cfg.rubricCriteria) {
    const rawScore = scoreMap.get(crit.id);
    if (typeof rawScore !== "number" || Number.isNaN(rawScore)) {
      if (crit.mandatory) {
        mandatoryFailureReasons.push(
          `Criterio obligatorio faltante en '${dimension}': ${crit.label}.`
        );
      }
      continue;
    }
    const clamped = Math.max(0, Math.min(100, Math.round(rawScore)));
    weightedSum += clamped * crit.weightPercent;
    totalWeight += crit.weightPercent;
    if (crit.mandatory && clamped < crit.minimumScore) {
      mandatoryFailureReasons.push(
        `Fallo en criterio crítico '${crit.label}': ${clamped}% < mínimo ${crit.minimumScore}%.`
      );
    }
  }

  const weightedScore =
    totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;

  const passedMasteryThreshold =
    weightedScore >= cfg.masteredThreshold &&
    mandatoryFailureReasons.length === 0;

  const evidence: DimensionEvidenceRecord = {
    id: createClientId("ev3d"),
    competencyId: definition.id,
    dimension,
    assessmentMethod: input.assessmentMethod,
    kind: input.kind,
    weightedScore,
    criterionScores: input.criterionScores,
    mandatoryFailureReasons,
    passedMasteryThreshold,
    artifactReference: input.artifactReference,
    remediationNote: input.remediationNote,
    contentVersion: definition.contentVersion,
    createdAt: nowIso,
  };

  const prevRecord =
    trackState.recordsByCompetencyId[definition.id] ??
    createEmptyCompetency3dRecord(definition);

  const nextHistory = [...prevRecord.evidenceHistory, evidence];
  const nextDimensions: Record<CompetencyDimension, DimensionProgressState> = {
    knowledge: evaluateDimensionState(
      definition.dimensions.knowledge,
      nextHistory,
      nowIso
    ),
    skills: evaluateDimensionState(
      definition.dimensions.skills,
      nextHistory,
      nowIso
    ),
    professional: evaluateDimensionState(
      definition.dimensions.professional,
      nextHistory,
      nowIso
    ),
  };

  const { overallStatus, statusExplanation } = computeOverallCompetencyStatus(
    definition,
    nextDimensions
  );

  const nextRecord: Competency3dProgressRecord = {
    ...prevRecord,
    overallStatus,
    dimensions: nextDimensions,
    evidenceHistory: nextHistory,
    statusExplanation,
  };

  return {
    state: {
      ...trackState,
      recordsByCompetencyId: {
        ...trackState.recordsByCompetencyId,
        [definition.id]: nextRecord,
      },
    },
    evidence,
    record: nextRecord,
  };
}

export function buildCompetency3dDashboard(
  track: LearningTrack,
  trackState: TrackCompetency3dState | undefined,
  legacyMasteredModuleIds: readonly string[] = [],
  nowIso = new Date().toISOString()
): Competency3dDashboardSnapshot {
  const definitions = buildTrack3dCompetencies(track);
  const state = trackState ?? createEmptyTrackCompetency3dState(track.id);
  const legacySet = new Set(legacyMasteredModuleIds);

  const competencies = definitions.map((def) => {
    const existing = state.recordsByCompetencyId[def.id];
    if (existing) {
      // Re-evaluate retention deadlines against current timestamp
      const reEvaluatedDims: Record<CompetencyDimension, DimensionProgressState> = {
        knowledge: evaluateDimensionState(
          def.dimensions.knowledge,
          existing.evidenceHistory,
          nowIso
        ),
        skills: evaluateDimensionState(
          def.dimensions.skills,
          existing.evidenceHistory,
          nowIso
        ),
        professional: evaluateDimensionState(
          def.dimensions.professional,
          existing.evidenceHistory,
          nowIso
        ),
      };
      const { overallStatus, statusExplanation } = computeOverallCompetencyStatus(
        def,
        reEvaluatedDims
      );
      return {
        definition: def,
        record: {
          ...existing,
          dimensions: reEvaluatedDims,
          overallStatus,
          statusExplanation,
        },
      };
    }

    // Backward-compatible hydration: legacy mastered modules are visible as
    // historical knowledge demonstrated (never fabricating unverified Skills/Professional mastery)
    const empty = createEmptyCompetency3dRecord(def);
    if (legacySet.has(def.moduleId)) {
      empty.dimensions.knowledge = {
        ...empty.dimensions.knowledge,
        status: "demonstrated",
        bestScore: 80,
        explanation:
          "Progreso histórico preservado (módulo dominado en versión previa). Requiere evidencia 3D explícita para confirmar Skills/Professional.",
      };
      const { overallStatus, statusExplanation } = computeOverallCompetencyStatus(
        def,
        empty.dimensions
      );
      empty.overallStatus = overallStatus;
      empty.statusExplanation = statusExplanation;
    }
    return { definition: def, record: empty };
  });

  const dims: CompetencyDimension[] = ["knowledge", "skills", "professional"];
  const maturityByDimension = {} as Record<
    CompetencyDimension,
    DimensionMaturitySummary
  >;

  let totalEvidenceCount = 0;
  let retentionDueCount = 0;
  let retentionConfirmedCount = 0;
  const criticalGaps: Competency3dDashboardSnapshot["criticalGaps"] = [];

  for (const dim of dims) {
    let applicableCount = 0;
    let assessedCount = 0;
    let masteredCount = 0;
    let dimRetConfirmed = 0;

    for (const { definition, record } of competencies) {
      const cfg = definition.dimensions[dim];
      if (!cfg.applicable) continue;
      applicableCount++;
      const dState = record.dimensions[dim];
      if (dState.status !== "not_assessed") assessedCount++;
      if (
        dState.status === "mastered" ||
        dState.status === "retention_confirmed"
      ) {
        masteredCount++;
      }
      if (dState.status === "retention_confirmed") {
        dimRetConfirmed++;
        retentionConfirmedCount++;
      }
      if (
        dState.status === "mastered" &&
        dState.nextRetentionDueAt &&
        new Date(nowIso).getTime() >=
          new Date(dState.nextRetentionDueAt).getTime() - MS_PER_DAY * 0
      ) {
        retentionDueCount++;
      }
      if (
        cfg.mandatory &&
        dState.status !== "mastered" &&
        dState.status !== "retention_confirmed" &&
        dState.blockingReasons.length > 0
      ) {
        criticalGaps.push({
          competencyId: definition.id,
          title: definition.title,
          dimension: dim,
          reason: dState.blockingReasons[0],
        });
      }
    }

    maturityByDimension[dim] = {
      dimension: dim,
      applicableCount,
      assessedCount,
      masteredCount,
      retentionConfirmedCount: dimRetConfirmed,
      maturityPercent:
        applicableCount > 0
          ? Math.round((masteredCount / applicableCount) * 100)
          : 100,
    };
  }

  for (const { record } of competencies) {
    totalEvidenceCount += record.evidenceHistory.length;
  }

  const weakestCompetencies = competencies
    .filter(
      ({ record }) =>
        record.overallStatus !== "mastered" &&
        record.overallStatus !== "retention_confirmed"
    )
    .slice(0, 4)
    .map(({ definition, record }) => {
      const applicableDims = dims.filter(
        (d) => definition.dimensions[d].applicable
      );
      const weakestDim = applicableDims.reduce((acc, cur) =>
        STATUS_RANK[record.dimensions[cur].status] <
        STATUS_RANK[record.dimensions[acc].status]
          ? cur
          : acc
      );
      return {
        competencyId: definition.id,
        title: definition.title,
        overallStatus: record.overallStatus,
        weakestDimension: weakestDim,
        reason: record.statusExplanation,
      };
    });

  const firstGap = criticalGaps[0];
  const recommendedNextAction = firstGap
    ? {
        competencyId: firstGap.competencyId,
        moduleId:
          competencies.find((c) => c.definition.id === firstGap.competencyId)
            ?.definition.moduleId ?? "",
        title: firstGap.title,
        dimension: firstGap.dimension,
        reason: firstGap.reason,
      }
    : null;

  return {
    trackId: track.id,
    trackTitle: track.title,
    maturityByDimension,
    totalEvidenceCount,
    weakestCompetencies,
    criticalGaps: criticalGaps.slice(0, 6),
    retentionDueCount,
    retentionConfirmedCount,
    recommendedNextAction,
    competencies,
  };
}
