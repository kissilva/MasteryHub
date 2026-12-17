import { z } from "zod";
import { createClientId } from "@/lib/utils";
import type { RubricCriterion } from "@/tracks/ai-for-qa-roadmap";
import {
  LEITNER_INTERVALS_DAYS,
  type EvaluationGap,
  type GapLogEntry,
  type SrsCard,
} from "@/types/learning";

export const AI_FOR_QA_PASSING_SCORE = 80;

export const EvaluationGapSchema = z.object({
  concept: z.string().trim().min(1).max(300),
  explanation: z.string().trim().min(1).max(2000),
  correction: z.string().trim().min(1).max(2000),
  flashcardFront: z.string().trim().min(1).max(500),
  flashcardBack: z.string().trim().min(1).max(1000),
}).strict();

const CriterionAssessmentSchema = z.object({
  criterionId: z.string().trim().min(1),
  score: z.number().int().min(0).max(100),
  evidence: z.string().trim().min(1).max(1500),
  gap: EvaluationGapSchema.nullable(),
}).strict();

export const RawTrackEvaluationSchema = z.object({
  criterionAssessments: z.array(CriterionAssessmentSchema).length(3),
  strengths: z.array(z.string().trim().min(1).max(500)).max(10),
  polishedResponse: z.string().trim().min(1).max(5000),
  nuanceNotes: z.string().trim().max(2000),
  remediationExercise: z.string().trim().min(1).max(2000).nullable(),
}).strict().superRefine((result, ctx) => {
  result.criterionAssessments.forEach((assessment, index) => {
    if (assessment.score < 80 && !assessment.gap) {
      ctx.addIssue({
        code: "custom",
        path: ["criterionAssessments", index, "gap"],
        message: "Los criterios bajo 80 requieren una brecha y tarjeta de repaso.",
      });
    }
  });
});

export const TrackEvaluationResponseSchema = z.object({
  evaluation: z.object({
    score: z.number().int().min(0).max(100),
    passed: z.boolean(),
    strengths: z.array(z.string()),
    gaps: z.array(EvaluationGapSchema),
    polishedResponse: z.string(),
    nuanceNotes: z.string(),
    remediationExercise: z.string().nullable(),
  }).strict().refine(
    (evaluation) =>
      evaluation.passed === (evaluation.score >= AI_FOR_QA_PASSING_SCORE),
    {
    message: "El estado de aprobación debe coincidir con el umbral del track.",
    }
  ),
  criterionAssessments: z.array(z.object({
    criterionId: z.string(),
    score: z.number().int().min(0).max(100),
    evidence: z.string(),
  }).strict()).length(3),
}).strict().superRefine((response, ctx) => {
  if (!response.evaluation.passed && response.evaluation.gaps.length === 0) {
    ctx.addIssue({
      code: "custom",
      path: ["evaluation", "gaps"],
      message: "Una evaluación reprobada debe incluir brechas para remediar.",
    });
  }
});

export type TrackEvaluationResponse = z.infer<typeof TrackEvaluationResponseSchema>;

export function calculateWeightedScore(
  criteria: readonly RubricCriterion[],
  assessments: readonly { criterionId: string; score: number }[]
): number {
  const expectedIds = new Set(criteria.map((criterion) => criterion.id));
  const actualIds = new Set(assessments.map((assessment) => assessment.criterionId));
  const totalWeight = criteria.reduce(
    (total, criterion) => total + criterion.weightPercent,
    0
  );

  if (
    criteria.length !== 3 ||
    expectedIds.size !== criteria.length ||
    actualIds.size !== assessments.length ||
    expectedIds.size !== actualIds.size ||
    [...expectedIds].some((id) => !actualIds.has(id)) ||
    totalWeight !== 100
  ) {
    throw new Error("La rúbrica de evaluación no tiene criterios o pesos válidos.");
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

  const gapLog = gaps.map((gap): GapLogEntry => ({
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
  }));
  const srsCards = gaps.map((gap): SrsCard => ({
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
  }));

  return { gapLog, srsCards };
}
