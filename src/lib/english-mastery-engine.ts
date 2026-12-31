import {
  buildRemediationArtifacts,
  evaluateMasteryDecision,
  getTrackEvaluationPolicy,
  type CriticalError,
} from "@/lib/track-evaluation";
import {
  ENGLISH_UNIFIED_CURRICULUM,
  getUnifiedEnglishModuleById,
} from "@/tracks/english-unified-curriculum";
import { createClientId } from "@/lib/utils";
import type {
  ActiveRemediation,
  AttemptRecord,
  EvaluationGap,
  TrackProgress,
} from "@/types/learning";

export type EnglishMasteryStage =
  | "explanation"
  | "examples"
  | "controlled_practice"
  | "own_production"
  | "evaluation"
  | "correction"
  | "remediation"
  | "reassessment"
  | "delayed_retention"
  | "unlocked";

export const ENGLISH_MASTERY_CYCLE_STAGES: readonly EnglishMasteryStage[] = [
  "explanation",
  "examples",
  "controlled_practice",
  "own_production",
  "evaluation",
  "correction",
  "remediation",
  "reassessment",
  "delayed_retention",
  "unlocked",
];

/**
 * Explicit sub-competency taxonomy for eng-b1-0 (Past Simple vs. Past Continuous)
 * so remediation targets ONLY failed sub-skills without repeating mastered ones.
 */
export type PastTenseSubCompetency =
  | "completed_actions"
  | "ongoing_actions"
  | "interruptions"
  | "simultaneous_actions"
  | "spontaneous_narration";

export const ENG_B1_0_REQUIRED_SUBCOMPETENCIES: readonly PastTenseSubCompetency[] =
  [
    "completed_actions",
    "ongoing_actions",
    "interruptions",
    "simultaneous_actions",
    "spontaneous_narration",
  ];

export interface ReassessmentExerciseVariant {
  id: string;
  moduleId: string;
  sourceKind: "application" | "writing" | "speaking" | "controlled";
  prompt: string;
  targetSubCompetencies: string[];
}

export interface DelayedRetentionSchedule {
  moduleId: string;
  scheduledFor: string; // ISO YYYY-MM-DD
  status: "scheduled" | "due" | "confirmed" | "needs_remediation";
  lastConfirmedAt: string | null;
}

export interface EnglishEvaluationOutcomeInput {
  moduleId: string;
  moduleTitle: string;
  score: number;
  criticalErrors: CriticalError[];
  gaps: EvaluationGap[];
  /** Out-of-scope stylistic notes that must NEVER block approval of the target objective */
  outOfScopeNotes?: string[];
  /** Optional sub-competencies demonstrated vs. failed (e.g. for eng-b1-0) */
  failedSubCompetencies?: string[];
  acceptedNaturalEquivalent?: boolean;
  polishedResponse: string;
  nuanceNotes: string;
  usedAudio?: boolean;
  isRemediation?: boolean;
  usedPromptIds?: readonly string[];
  now?: Date;
}

export interface EnglishMasteryTransitionResult {
  nextProgress: TrackProgress;
  stage: EnglishMasteryStage;
  passed: boolean;
  masteryGranted: boolean;
  unlockedNextModuleId: string | null;
  freshReassessmentVariant: ReassessmentExerciseVariant | null;
  targetedSubCompetencies: string[];
  delayedRetention: DelayedRetentionSchedule | null;
  recurringErrorConcepts: string[];
  outOfScopeNotesIgnoredForPenalty: string[];
}

const ENGLISH_TRACK_ID = "english-progressive";
const DELAYED_RETENTION_DAYS = 7;

/**
 * Returns the single active pending topic for the session (max 1 pending topic).
 * Priority:
 * 1) Existing activeRemediation.moduleId (never abandon an in-progress remediation)
 * 2) Existing activeModuleId if not yet mastered
 * 3) First unmastered canonical core module in A2 -> B1 -> B2 -> C1 order
 */
export function getSinglePendingEnglishTopic(
  progress: TrackProgress
): string | null {
  if (progress.activeRemediation?.moduleId) {
    return progress.activeRemediation.moduleId;
  }

  const mastered = new Set(progress.masteredModuleIds);
  if (progress.activeModuleId && !mastered.has(progress.activeModuleId)) {
    return progress.activeModuleId;
  }

  const nextCore = ENGLISH_UNIFIED_CURRICULUM.coreLevels
    .flatMap((lvl) => lvl.modules)
    .find((m) => !mastered.has(m.id));

  return nextCore?.id ?? null;
}

/**
 * Builds the pool of distinct reassessment variants for a module from its unified intensive pack.
 */
export function getReassessmentVariantPool(
  moduleId: string
): ReassessmentExerciseVariant[] {
  const unified = getUnifiedEnglishModuleById(moduleId);
  if (!unified?.intensivePack) return [];
  const pack = unified.intensivePack;

  const variants: ReassessmentExerciseVariant[] = [];

  for (const app of pack.applicationExercises) {
    variants.push({
      id: app.id,
      moduleId,
      sourceKind: "application",
      prompt: `${app.scenario} ${app.task}`,
      targetSubCompetencies: inferSubCompetenciesFromText(
        `${app.scenario} ${app.task} ${app.modelAnswer}`
      ),
    });
  }
  for (const wr of pack.writingActivities) {
    variants.push({
      id: wr.id,
      moduleId,
      sourceKind: "writing",
      prompt: `${wr.title}: ${wr.prompt}`,
      targetSubCompetencies: inferSubCompetenciesFromText(
        `${wr.title} ${wr.prompt} ${wr.modelResponse}`
      ),
    });
  }
  for (const sp of pack.speakingActivities) {
    variants.push({
      id: sp.id,
      moduleId,
      sourceKind: "speaking",
      prompt: `${sp.title} (${sp.timeLimitSeconds}s): ${sp.prompt}`,
      targetSubCompetencies: inferSubCompetenciesFromText(
        `${sp.title} ${sp.prompt} ${sp.modelResponse}`
      ),
    });
  }
  for (const ctrl of pack.controlledExercises.slice(0, 6)) {
    variants.push({
      id: ctrl.id,
      moduleId,
      sourceKind: "controlled",
      prompt: ctrl.prompt,
      targetSubCompetencies: inferSubCompetenciesFromText(
        `${ctrl.prompt} ${ctrl.explanationEs}`
      ),
    });
  }

  return variants;
}

function inferSubCompetenciesFromText(text: string): string[] {
  const lower = text.toLowerCase();
  const tags: string[] = [];
  if (lower.includes("simultán") || lower.includes("paralel") || lower.includes("while qa was")) {
    tags.push("simultaneous_actions");
  }
  if (lower.includes("interrup") || lower.includes("when")) {
    tags.push("interruptions");
  }
  if (lower.includes("progreso") || lower.includes("while") || lower.includes("was ")) {
    tags.push("ongoing_actions");
  }
  if (lower.includes("terminad") || lower.includes("secuenc") || lower.includes("completad")) {
    tags.push("completed_actions");
  }
  if (lower.includes("speak") || lower.includes("espontán") || lower.includes("narrat")) {
    tags.push("spontaneous_narration");
  }
  return tags;
}

/**
 * Selects a fresh reassessment exercise NEVER seen in usedPromptIds,
 * prioritizing exercises that match the exact failedSubCompetencies.
 */
export function selectFreshReassessmentExercise(
  moduleId: string,
  usedPromptIds: readonly string[],
  failedSubCompetencies: readonly string[] = []
): ReassessmentExerciseVariant | null {
  const pool = getReassessmentVariantPool(moduleId);
  if (pool.length === 0) return null;

  const usedSet = new Set(usedPromptIds);
  const unseen = pool.filter((variant) => !usedSet.has(variant.id));
  if (unseen.length === 0) return null;

  if (failedSubCompetencies.length > 0) {
    const failedSet = new Set(failedSubCompetencies);
    const targeted = unseen.find((variant) =>
      variant.targetSubCompetencies.some((tag) => failedSet.has(tag))
    );
    if (targeted) return targeted;
  }

  return unseen[0];
}

/**
 * Detects recurring error concepts appearing >= 2 times across the learner's gapLog.
 */
export function detectRecurringErrorConcepts(
  progress: TrackProgress
): string[] {
  const counts = new Map<string, number>();
  for (const entry of progress.gapLog) {
    const key = entry.concept.trim();
    if (!key) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .filter(([, count]) => count >= 2)
    .map(([concept]) => concept);
}

function getNextCoreModuleId(currentModuleId: string): string | null {
  const ordered = ENGLISH_UNIFIED_CURRICULUM.coreLevels.flatMap((lvl) =>
    lvl.modules.map((m) => m.id)
  );
  const idx = ordered.indexOf(currentModuleId);
  if (idx === -1 || idx + 1 >= ordered.length) return null;
  return ordered[idx + 1];
}

function addDaysIsoDate(base: Date, days: number): string {
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Deterministic Mastery Learning transition for english-progressive:
 * - Enforces 100/100 + 0 critical errors (never compensates critical errors)
 * - Accepts natural equivalents and ignores out-of-scope notes for penalty
 * - On failure: records AttemptRecord, creates GapLogEntry + Leitner Box 1 SRS cards,
 *   updates ActiveRemediation targeting ONLY failed gaps/sub-competencies with a FRESH exercise
 * - On pass: marks mastered, resolves prior gaps, clears activeRemediation, unlocks next module,
 *   and schedules a +7 day delayed retention check
 */
export function applyEnglishMasteryAttempt(
  progress: TrackProgress,
  input: EnglishEvaluationOutcomeInput
): EnglishMasteryTransitionResult {
  const now = input.now ?? new Date();
  const nowIso = now.toISOString();
  const policy = getTrackEvaluationPolicy(ENGLISH_TRACK_ID);
  const decision = evaluateMasteryDecision(
    policy,
    input.score,
    input.criticalErrors
  );

  const attemptRecord: AttemptRecord = {
    id: createClientId("att"),
    trackId: ENGLISH_TRACK_ID,
    moduleId: input.moduleId,
    moduleTitle: input.moduleTitle,
    mode: "active-recall",
    isRemediation: Boolean(input.isRemediation || progress.activeRemediation),
    usedAudio: Boolean(input.usedAudio),
    score: decision.score,
    passed: decision.passed,
    gapCount: input.gaps.length + input.criticalErrors.length,
    createdAt: nowIso,
  };

  if (decision.passed) {
    const nextMastered = progress.masteredModuleIds.includes(input.moduleId)
      ? [...progress.masteredModuleIds]
      : [...progress.masteredModuleIds, input.moduleId];

    const nextModuleId = getNextCoreModuleId(input.moduleId);
    const nextUnlockedSet = new Set(progress.unlockedModuleIds);
    nextUnlockedSet.add(input.moduleId);
    if (nextModuleId) nextUnlockedSet.add(nextModuleId);

    const resolvedGapLog = progress.gapLog.map((entry) =>
      entry.moduleId === input.moduleId ? { ...entry, resolved: true } : entry
    );

    const nextProgress: TrackProgress = {
      ...progress,
      masteredModuleIds: nextMastered,
      unlockedModuleIds: Array.from(nextUnlockedSet),
      activeModuleId: nextModuleId,
      activeRemediation: null,
      gapLog: resolvedGapLog,
      attemptHistory: [attemptRecord, ...progress.attemptHistory],
      lastActivityAt: nowIso,
    };

    const delayedRetention: DelayedRetentionSchedule = {
      moduleId: input.moduleId,
      scheduledFor: addDaysIsoDate(now, DELAYED_RETENTION_DAYS),
      status: "scheduled",
      lastConfirmedAt: null,
    };

    return {
      nextProgress,
      stage: "unlocked",
      passed: true,
      masteryGranted: true,
      unlockedNextModuleId: nextModuleId,
      freshReassessmentVariant: null,
      targetedSubCompetencies: [],
      delayedRetention,
      recurringErrorConcepts: detectRecurringErrorConcepts(nextProgress),
      outOfScopeNotesIgnoredForPenalty: input.outOfScopeNotes ?? [],
    };
  }

  // Failed attempt -> surgical remediation targeting ONLY gaps/failed sub-competencies
  const effectiveGaps: EvaluationGap[] =
    input.gaps.length > 0
      ? input.gaps
      : input.criticalErrors.map((err) => ({
          concept: err.category,
          explanation: err.explanation,
          correction: err.correction,
          flashcardFront: `Corrige el error crítico (${err.category})`,
          flashcardBack: err.correction,
        }));

  const { gapLog: newGaps, srsCards: newSrsCards } = buildRemediationArtifacts(
    ENGLISH_TRACK_ID,
    input.moduleId,
    input.moduleTitle,
    effectiveGaps,
    input.polishedResponse,
    input.nuanceNotes,
    now
  );

  const targetedSubCompetencies = [...(input.failedSubCompetencies ?? [])];
  const freshVariant = selectFreshReassessmentExercise(
    input.moduleId,
    input.usedPromptIds ?? [],
    targetedSubCompetencies
  );

  const prevRemediation =
    progress.activeRemediation?.moduleId === input.moduleId
      ? progress.activeRemediation
      : null;

  const nextRemediation: ActiveRemediation = {
    moduleId: input.moduleId,
    exercise:
      freshVariant?.prompt ??
      `Corrige únicamente las brechas detectadas (${effectiveGaps.map((g) => g.concept).join(", ")}) en un escenario nuevo.`,
    previousScore: decision.score,
    previousGaps: effectiveGaps,
    previousPolishedResponse: input.polishedResponse,
    previousNuanceNotes: input.nuanceNotes,
    attempts: (prevRemediation?.attempts ?? 0) + 1,
    updatedAt: nowIso,
  };

  const nextProgress: TrackProgress = {
    ...progress,
    activeModuleId: input.moduleId, // Keep single pending topic locked until mastery
    activeRemediation: nextRemediation,
    gapLog: [...newGaps, ...progress.gapLog],
    srsCards: [...newSrsCards, ...progress.srsCards],
    attemptHistory: [attemptRecord, ...progress.attemptHistory],
    lastActivityAt: nowIso,
  };

  return {
    nextProgress,
    stage: "remediation",
    passed: false,
    masteryGranted: false,
    unlockedNextModuleId: null,
    freshReassessmentVariant: freshVariant,
    targetedSubCompetencies,
    delayedRetention: null,
    recurringErrorConcepts: detectRecurringErrorConcepts(nextProgress),
    outOfScopeNotesIgnoredForPenalty: input.outOfScopeNotes ?? [],
  };
}

/**
 * Evaluates a delayed retention check after mastery without erasing prior history.
 * - Passed (100 + 0 critical): confirms retention.
 * - Failed: opens surgical remediation + Leitner Box 1 cards while preserving attemptHistory.
 */
export function evaluateDelayedRetentionCheck(
  progress: TrackProgress,
  schedule: DelayedRetentionSchedule,
  input: Omit<EnglishEvaluationOutcomeInput, "isRemediation">
): {
  nextProgress: TrackProgress;
  nextSchedule: DelayedRetentionSchedule;
  retained: boolean;
} {
  const now = input.now ?? new Date();
  const policy = getTrackEvaluationPolicy(ENGLISH_TRACK_ID);
  const decision = evaluateMasteryDecision(
    policy,
    input.score,
    input.criticalErrors
  );

  if (decision.passed) {
    const retentionAttempt: AttemptRecord = {
      id: createClientId("att"),
      trackId: ENGLISH_TRACK_ID,
      moduleId: input.moduleId,
      moduleTitle: input.moduleTitle,
      mode: "active-recall",
      isRemediation: false,
      usedAudio: Boolean(input.usedAudio),
      score: decision.score,
      passed: true,
      gapCount: 0,
      createdAt: now.toISOString(),
    };
    return {
      nextProgress: {
        ...progress,
        attemptHistory: [retentionAttempt, ...progress.attemptHistory],
        lastActivityAt: now.toISOString(),
      },
      nextSchedule: {
        ...schedule,
        status: "confirmed",
        lastConfirmedAt: now.toISOString(),
      },
      retained: true,
    };
  }

  const transition = applyEnglishMasteryAttempt(progress, {
    ...input,
    isRemediation: true,
    now,
  });

  return {
    nextProgress: transition.nextProgress,
    nextSchedule: {
      ...schedule,
      status: "needs_remediation",
    },
    retained: false,
  };
}

/**
 * Guarantees ZERO progress loss after arbitrary inactivity (30, 90, 365+ days).
 * Only marks scheduled retention checks as "due" when currentDate >= scheduledFor.
 */
export function resumeProgressAfterInactivity(
  progress: TrackProgress,
  retentionSchedules: readonly DelayedRetentionSchedule[],
  currentDate = new Date()
): {
  preservedProgress: TrackProgress;
  pendingTopicId: string | null;
  dueRetentionModuleIds: string[];
} {
  const todayIso = currentDate.toISOString().slice(0, 10);
  const dueRetentionModuleIds = retentionSchedules
    .filter(
      (s) => s.status === "scheduled" && s.scheduledFor <= todayIso
    )
    .map((s) => s.moduleId);

  return {
    preservedProgress: progress, // Zero mutation, zero penalty, zero lost mastery
    pendingTopicId: getSinglePendingEnglishTopic(progress),
    dueRetentionModuleIds,
  };
}
