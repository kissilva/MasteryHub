import { z } from "zod";
import { createClientId } from "@/lib/utils";
import {
  LEITNER_INTERVALS_DAYS,
  type EvaluationGap,
  type GapLogEntry,
  type RubricCriterion,
  type SrsCard,
} from "@/types/learning";

export const AI_FOR_QA_PASSING_SCORE = 80;
export const ENGLISH_PROGRESSIVE_PASSING_SCORE = 100;

export interface TrackEvaluationPolicy {
  trackId: string;
  passingScore: number;
  requireZeroCriticalErrors: boolean;
  acceptNaturalEquivalents: boolean;
  preventCriticalErrorCompensation: boolean;
}

const DEFAULT_TRACK_EVALUATION_POLICY: Omit<TrackEvaluationPolicy, "trackId"> = {
  passingScore: AI_FOR_QA_PASSING_SCORE,
  requireZeroCriticalErrors: false,
  acceptNaturalEquivalents: false,
  preventCriticalErrorCompensation: false,
};

const TRACK_POLICY_OVERRIDES: Record<
  string,
  Omit<TrackEvaluationPolicy, "trackId">
> = {
  "english-progressive": {
    passingScore: ENGLISH_PROGRESSIVE_PASSING_SCORE,
    requireZeroCriticalErrors: true,
    acceptNaturalEquivalents: true,
    preventCriticalErrorCompensation: true,
  },
};

export function getTrackEvaluationPolicy(trackId: string): TrackEvaluationPolicy {
  const override = TRACK_POLICY_OVERRIDES[trackId];
  return {
    trackId,
    ...(override ?? DEFAULT_TRACK_EVALUATION_POLICY),
  };
}

export const EvaluationGapSchema = z
  .object({
    concept: z.string().trim().min(1).max(300),
    explanation: z.string().trim().min(1).max(2000),
    correction: z.string().trim().min(1).max(2000),
    flashcardFront: z.string().trim().min(1).max(500),
    flashcardBack: z.string().trim().min(1).max(1000),
  })
  .strict();

export const CriticalErrorSchema = z
  .object({
    criterionId: z.string().trim().min(1),
    category: z.string().trim().min(1).max(120),
    explanation: z.string().trim().min(1).max(1000),
    correction: z.string().trim().min(1).max(1000),
  })
  .strict();

export type CriticalError = z.infer<typeof CriticalErrorSchema>;

const CriterionAssessmentSchema = z
  .object({
    criterionId: z.string().trim().min(1),
    score: z.number().int().min(0).max(100),
    evidence: z.string().trim().min(1).max(1500),
    criticalError: z.boolean().optional().default(false),
    gap: EvaluationGapSchema.nullable(),
  })
  .strict();

export function createRawTrackEvaluationSchema(
  policy: TrackEvaluationPolicy = getTrackEvaluationPolicy("default")
) {
  return z
    .object({
      criterionAssessments: z.array(CriterionAssessmentSchema).min(1).max(10),
      criticalErrors: z.array(CriticalErrorSchema).max(10).optional().default([]),
      acceptedNaturalEquivalent: z.boolean().optional().default(false),
      strengths: z.array(z.string().trim().min(1).max(500)).max(10),
      polishedResponse: z.string().trim().min(1).max(5000),
      nuanceNotes: z.string().trim().max(2000),
      remediationExercise: z.string().trim().min(1).max(2000).nullable(),
    })
    .strict()
    .superRefine((result, ctx) => {
      const seenIds = new Set<string>();
      result.criterionAssessments.forEach((assessment, index) => {
        if (seenIds.has(assessment.criterionId)) {
          ctx.addIssue({
            code: "custom",
            path: ["criterionAssessments", index, "criterionId"],
            message: `Criterio duplicado: ${assessment.criterionId}.`,
          });
        }
        seenIds.add(assessment.criterionId);

        const belowThreshold = assessment.score < policy.passingScore;
        const hasBlockingCriticalError =
          policy.requireZeroCriticalErrors && assessment.criticalError;

        if ((belowThreshold || hasBlockingCriticalError) && !assessment.gap) {
          ctx.addIssue({
            code: "custom",
            path: ["criterionAssessments", index, "gap"],
            message: `Los criterios bajo ${policy.passingScore} o con error crítico requieren una brecha y tarjeta de repaso.`,
          });
        }
      });
    });
}

export const RawTrackEvaluationSchema = createRawTrackEvaluationSchema();

export interface MasteryDecision {
  score: number;
  passingScore: number;
  criticalErrorCount: number;
  passed: boolean;
  masteryGranted: boolean;
  blockedByCriticalError: boolean;
}

/**
 * Deterministic server-side mastery decision.
 * Separates weighted score, critical errors, and mastery so critical errors
 * can NEVER be compensated by high averages on zero-tolerance tracks.
 */
export function evaluateMasteryDecision(
  policy: TrackEvaluationPolicy,
  score: number,
  criticalErrors: readonly CriticalError[]
): MasteryDecision {
  const criticalErrorCount = criticalErrors.length;
  const blockedByCriticalError =
    policy.requireZeroCriticalErrors && criticalErrorCount > 0;
  const meetsScore = score >= policy.passingScore;
  const passed = meetsScore && !blockedByCriticalError;

  return {
    score,
    passingScore: policy.passingScore,
    criticalErrorCount,
    passed,
    masteryGranted: passed,
    blockedByCriticalError,
  };
}

export const TrackEvaluationResponseSchema = z
  .object({
    evaluation: z
      .object({
        score: z.number().int().min(0).max(100),
        passingScore: z.number().int().min(1).max(100).optional(),
        passed: z.boolean(),
        masteryGranted: z.boolean().optional(),
        criticalErrors: z.array(CriticalErrorSchema).optional(),
        acceptedNaturalEquivalent: z.boolean().optional(),
        strengths: z.array(z.string()),
        gaps: z.array(EvaluationGapSchema),
        polishedResponse: z.string(),
        nuanceNotes: z.string(),
        remediationExercise: z.string().nullable(),
      })
      .strict()
      .superRefine((evaluation, ctx) => {
        const threshold = evaluation.passingScore ?? AI_FOR_QA_PASSING_SCORE;
        const criticalErrors = evaluation.criticalErrors ?? [];
        const hasCriticalError = criticalErrors.length > 0;
        const expectedPassed =
          evaluation.score >= threshold &&
          !(threshold === ENGLISH_PROGRESSIVE_PASSING_SCORE && hasCriticalError);

        if (evaluation.passed !== expectedPassed) {
          ctx.addIssue({
            code: "custom",
            path: ["passed"],
            message:
              "El estado de aprobación debe coincidir con el umbral y la política de errores críticos del track.",
          });
        }

        if (
          evaluation.masteryGranted !== undefined &&
          evaluation.masteryGranted !== evaluation.passed
        ) {
          ctx.addIssue({
            code: "custom",
            path: ["masteryGranted"],
            message: "El dominio otorgado debe coincidir con el estado de aprobación.",
          });
        }
      }),
    criterionAssessments: z
      .array(
        z
          .object({
            criterionId: z.string(),
            score: z.number().int().min(0).max(100),
            evidence: z.string(),
            criticalError: z.boolean().optional(),
          })
          .strict()
      )
      .min(1)
      .max(10),
  })
  .strict()
  .superRefine((response, ctx) => {
    if (!response.evaluation.passed && response.evaluation.gaps.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["evaluation", "gaps"],
        message: "Una evaluación reprobada debe incluir brechas para remediar.",
      });
    }
  });

export type TrackEvaluationResponse = z.infer<
  typeof TrackEvaluationResponseSchema
>;

export function validateRubricCriteria(
  criteria: readonly RubricCriterion[]
): void {
  if (criteria.length === 0) {
    throw new Error("La rúbrica debe contener al menos un criterio.");
  }

  const seenIds = new Set<string>();
  let totalWeight = 0;

  for (const criterion of criteria) {
    const id = criterion.id.trim();
    if (!id) {
      throw new Error(
        "Todos los criterios de la rúbrica deben tener un ID válido."
      );
    }
    if (seenIds.has(id)) {
      throw new Error(`Criterio duplicado en la rúbrica: ${id}.`);
    }
    if (
      !Number.isInteger(criterion.weightPercent) ||
      criterion.weightPercent <= 0 ||
      criterion.weightPercent > 100
    ) {
      throw new Error(`Peso inválido para el criterio ${id}.`);
    }
    seenIds.add(id);
    totalWeight += criterion.weightPercent;
  }

  if (totalWeight !== 100) {
    throw new Error(
      `La suma de pesos de la rúbrica debe ser 100 (actual: ${totalWeight}).`
    );
  }
}

export function calculateWeightedScore(
  criteria: readonly RubricCriterion[],
  assessments: readonly { criterionId: string; score: number }[]
): number {
  validateRubricCriteria(criteria);

  const expectedIds = new Set(criteria.map((criterion) => criterion.id));
  const actualIds = new Set<string>();

  for (const assessment of assessments) {
    if (actualIds.has(assessment.criterionId)) {
      throw new Error(
        `La rúbrica no admite evaluación duplicada para el criterio ${assessment.criterionId}.`
      );
    }
    if (!expectedIds.has(assessment.criterionId)) {
      throw new Error(
        `La rúbrica no contiene el criterio desconocido: ${assessment.criterionId}.`
      );
    }
    actualIds.add(assessment.criterionId);
  }

  if (actualIds.size !== expectedIds.size) {
    throw new Error(
      "La rúbrica de evaluación está incompleta: faltan criterios obligatorios."
    );
  }

  const weightedScore = criteria.reduce((total, criterion) => {
    const assessment = assessments.find(
      (candidate) => candidate.criterionId === criterion.id
    );
    if (
      !assessment ||
      !Number.isInteger(assessment.score) ||
      assessment.score < 0 ||
      assessment.score > 100
    ) {
      throw new Error(`Puntaje inválido para el criterio ${criterion.id}.`);
    }
    return total + assessment.score * criterion.weightPercent;
  }, 0);

  return Math.round(weightedScore / 100);
}

export function buildRemediationArtifacts(
  trackId: string,
  moduleId: string,
  moduleTitle: string,
  gaps: EvaluationGap[],
  polishedResponse: string,
  nuanceNotes: string,
  now = new Date()
): { gapLog: GapLogEntry[]; srsCards: SrsCard[] } {
  const createdAt = now.toISOString();
  const nextReviewDate = new Date(now);
  nextReviewDate.setUTCDate(
    nextReviewDate.getUTCDate() + LEITNER_INTERVALS_DAYS[0]
  );

  const gapLog = gaps.map(
    (gap): GapLogEntry => ({
      id: createClientId("gap"),
      trackId,
      moduleId,
      moduleTitle,
      concept: gap.concept,
      explanation: gap.explanation,
      correction: gap.correction,
      polishedResponse,
      nuanceNotes,
      createdAt,
      resolved: false,
    })
  );
  const srsCards = gaps.map(
    (gap): SrsCard => ({
      id: createClientId("srs"),
      trackId,
      moduleId,
      moduleTitle,
      concept: gap.concept,
      front: gap.flashcardFront,
      back: gap.flashcardBack,
      box: 1,
      nextReviewAt: nextReviewDate.toISOString().slice(0, 10),
      lastReviewedAt: null,
      createdAt,
      reviewCount: 0,
      lapses: 0,
    })
  );

  return { gapLog, srsCards };
}
