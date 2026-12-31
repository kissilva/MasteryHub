import {
  detectRecurringErrorConcepts,
  getSinglePendingEnglishTopic,
  selectFreshReassessmentExercise,
} from "@/lib/english-mastery-engine";
import { getUnifiedEnglishModuleById } from "@/tracks/english-unified-curriculum";
import type { EnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import type { SrsCard, TrackProgress } from "@/types/learning";

export type EnglishSessionDuration = 10 | 20 | 30;

export type SessionBlockKind =
  | "srs_active_recall"
  | "recurring_error_drill"
  | "micro_explanation"
  | "guided_practice"
  | "spontaneous_production";

export interface EnglishSessionBlock {
  id: string;
  kind: SessionBlockKind;
  title: string;
  minutes: number;
  isActiveRecall: boolean;
  microObjective: string;
  exercisePromptId?: string;
}

export interface IncompleteEnglishSession {
  sessionId: string;
  durationMinutes: EnglishSessionDuration;
  moduleId: string;
  completedBlockIds: string[];
  usedPromptIds: string[];
  pausedAt: string;
}

export interface EnglishSessionPlan {
  durationMinutes: EnglishSessionDuration;
  pendingModuleId: string;
  pendingModuleTitle: string;
  resumedFromIncomplete: boolean;
  dueSrsCount: number;
  recurringErrorReminders: string[];
  blocks: EnglishSessionBlock[];
  activeRecallMinutes: number;
  passiveMinutes: number;
  activeRecallRatio: number;
  /** Explicit guarantee: zero streak anxiety or inactivity penalty */
  streakPenaltyApplied: false;
  encouragementNote: string;
}

export function countDueEnglishSrsCards(
  srsCards: readonly SrsCard[],
  now = new Date()
): number {
  const today = now.toISOString().slice(0, 10);
  return srsCards.filter(
    (card) => card.trackId === "english-progressive" && card.nextReviewAt <= today
  ).length;
}

/**
 * Generates a personalized 10, 20, or 30-minute English study session:
 * - Always continues from the single pending topic (never advances without mastery)
 * - Recovers incomplete sessions seamlessly
 * - Surfaces recurring error reminders & due Leitner SRS cards
 * - Prioritizes active recall (>= 75% of session time) over passive reading
 * - Selects fresh, non-repetitive exercises using usedPromptIds
 * - Zero streak penalty or anxiety after pauses/inactivity
 */
export function buildEnglishContinuitySession(params: {
  durationMinutes: EnglishSessionDuration;
  progress: TrackProgress;
  adaptiveState: EnglishAdaptiveState;
  srsCards: readonly SrsCard[];
  usedPromptIds?: readonly string[];
  now?: Date;
}): EnglishSessionPlan {
  const {
    durationMinutes,
    progress,
    adaptiveState,
    srsCards,
    usedPromptIds = [],
    now = new Date(),
  } = params;

  const incomplete = adaptiveState.incompleteSession ?? null;
  const pendingModuleId =
    incomplete?.moduleId ??
    getSinglePendingEnglishTopic(progress) ??
    "eng-b1-0";

  const unified = getUnifiedEnglishModuleById(pendingModuleId);
  const pendingModuleTitle =
    unified?.module.title ?? "Past Simple vs. Past Continuous";

  const dueSrsCount = countDueEnglishSrsCards(srsCards, now);

  // Collect recurring errors from both TrackProgress.gapLog and adaptiveState.recurringErrors
  const recurringSet = new Set<string>(detectRecurringErrorConcepts(progress));
  for (const tracker of Object.values(adaptiveState.recurringErrors)) {
    if (tracker.occurrences > tracker.remediatedCount) {
      recurringSet.add(
        tracker.patternId === "past_continuous_past_verb"
          ? "Evitar 'was/were + pasado simple' (usar was/were + V-ing)"
          : tracker.patternId
      );
    }
  }
  const recurringErrorReminders = Array.from(recurringSet);

  const combinedUsed = [
    ...usedPromptIds,
    ...(incomplete?.usedPromptIds ?? []),
  ];
  const freshVariant = selectFreshReassessmentExercise(
    pendingModuleId,
    combinedUsed
  );

  const blocks: EnglishSessionBlock[] = [];

  if (durationMinutes === 10) {
    blocks.push(
      {
        id: `${pendingModuleId}-10-srs`,
        kind: "srs_active_recall",
        title: "Repaso Espaciado Activo (Leitner)",
        minutes: 4,
        isActiveRecall: true,
        microObjective:
          dueSrsCount > 0
            ? `Responder ${Math.min(5, dueSrsCount)} tarjeta(s) vencidas en voz alta sin mirar la respuesta.`
            : "Recuperar de memoria 3 estructuras clave del tema pendiente.",
      },
      {
        id: `${pendingModuleId}-10-drill`,
        kind: "recurring_error_drill",
        title: "Micro-drill de Error Recurrente",
        minutes: 3,
        isActiveRecall: true,
        microObjective:
          recurringErrorReminders[0] ??
          `Corregir 2 frases trampa de ${pendingModuleTitle}.`,
      },
      {
        id: `${pendingModuleId}-10-prod`,
        kind: "spontaneous_production",
        title: "Producción Propia Corta (Sin Repetición)",
        minutes: 3,
        isActiveRecall: true,
        microObjective:
          freshVariant?.prompt ??
          `Producir 2 frases propias originales aplicando ${pendingModuleTitle}.`,
        exercisePromptId: freshVariant?.id,
      }
    );
  } else if (durationMinutes === 20) {
    const secondVariant = selectFreshReassessmentExercise(
      pendingModuleId,
      freshVariant ? [...combinedUsed, freshVariant.id] : combinedUsed
    );
    blocks.push(
      {
        id: `${pendingModuleId}-20-srs`,
        kind: "srs_active_recall",
        title: "Repaso Espaciado Activo (Leitner)",
        minutes: 5,
        isActiveRecall: true,
        microObjective:
          dueSrsCount > 0
            ? `Completar ${Math.min(8, dueSrsCount)} tarjeta(s) SRS vencidas.`
            : "Recuperar de memoria 4 ejemplos y excepciones del tema.",
      },
      {
        id: `${pendingModuleId}-20-micro`,
        kind: "micro_explanation",
        title: "Repaso Focalizado de Regla y Excepción",
        minutes: 3,
        isActiveRecall: false,
        microObjective: `Revisar 1 regla crítica y 1 excepción exacta de ${pendingModuleTitle}.`,
      },
      {
        id: `${pendingModuleId}-20-practice`,
        kind: "guided_practice",
        title: "Práctica Controlada / Remediación Dirigida",
        minutes: 6,
        isActiveRecall: true,
        microObjective:
          freshVariant?.prompt ??
          "Resolver 5 ejercicios controlados sin ver la solución primero.",
        exercisePromptId: freshVariant?.id,
      },
      {
        id: `${pendingModuleId}-20-prod`,
        kind: "spontaneous_production",
        title: "Producción Escrita u Oral Espontánea",
        minutes: 6,
        isActiveRecall: true,
        microObjective:
          secondVariant?.prompt ??
          `Completar 1 escenario QA o cotidiano en ${pendingModuleTitle} buscando 100/100 y 0 errores críticos.`,
        exercisePromptId: secondVariant?.id,
      }
    );
  } else {
    // 30-minute deep mastery session
    const secondVariant = selectFreshReassessmentExercise(
      pendingModuleId,
      freshVariant ? [...combinedUsed, freshVariant.id] : combinedUsed
    );
    blocks.push(
      {
        id: `${pendingModuleId}-30-srs`,
        kind: "srs_active_recall",
        title: "Repaso Espaciado Completo (Leitner)",
        minutes: 6,
        isActiveRecall: true,
        microObjective:
          dueSrsCount > 0
            ? `Despejar hasta ${Math.min(12, dueSrsCount)} tarjeta(s) SRS vencidas.`
            : "Active Recall de las 5 reglas clave acumuladas.",
      },
      {
        id: `${pendingModuleId}-30-micro`,
        kind: "micro_explanation",
        title: "Profundización de Reglas, Comparaciones y Trampas",
        minutes: 5,
        isActiveRecall: false,
        microObjective: `Auditar trampas de hispanohablantes y excepciones en ${pendingModuleTitle}.`,
      },
      {
        id: `${pendingModuleId}-30-practice`,
        kind: "guided_practice",
        title: "Práctica Controlada + Listening/Reading",
        minutes: 9,
        isActiveRecall: true,
        microObjective:
          freshVariant?.prompt ??
          "Completar 1 actividad de Listening sin transcripción + 6 ejercicios controlados.",
        exercisePromptId: freshVariant?.id,
      },
      {
        id: `${pendingModuleId}-30-prod`,
        kind: "spontaneous_production",
        title: "Evaluación / Reevaluación de Dominio (100/100)",
        minutes: 10,
        isActiveRecall: true,
        microObjective:
          secondVariant?.prompt ??
          `Producir respuesta completa de evaluación para dominar ${pendingModuleTitle}.`,
        exercisePromptId: secondVariant?.id,
      }
    );
  }

  const activeRecallMinutes = blocks
    .filter((b) => b.isActiveRecall)
    .reduce((sum, b) => sum + b.minutes, 0);
  const passiveMinutes = blocks
    .filter((b) => !b.isActiveRecall)
    .reduce((sum, b) => sum + b.minutes, 0);
  const total = activeRecallMinutes + passiveMinutes;

  return {
    durationMinutes,
    pendingModuleId,
    pendingModuleTitle,
    resumedFromIncomplete: Boolean(incomplete),
    dueSrsCount,
    recurringErrorReminders,
    blocks,
    activeRecallMinutes,
    passiveMinutes,
    activeRecallRatio: total > 0 ? Math.round((activeRecallMinutes / total) * 100) : 100,
    streakPenaltyApplied: false,
    encouragementNote: incomplete
      ? "Retomas exactamente donde pausaste, sin penalización ni reinicio."
      : "Ritmo sostenible: priorizamos recuperación activa sobre consumo pasivo, sin ansiedad por rachas.",
  };
}

/**
 * Pauses an in-progress English session without any penalty, saving completed blocks
 * so the learner resumes seamlessly on any future day or device.
 */
export function pauseEnglishSessionWithoutPenalty(
  state: EnglishAdaptiveState,
  session: IncompleteEnglishSession
): EnglishAdaptiveState {
  return {
    ...state,
    incompleteSession: { ...session },
  };
}

/**
 * Clears the incomplete session pointer once all micro-objectives of the session finish.
 */
export function completeEnglishContinuitySession(
  state: EnglishAdaptiveState
): EnglishAdaptiveState {
  return {
    ...state,
    incompleteSession: null,
  };
}
