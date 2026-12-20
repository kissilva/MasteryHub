import {
  englishImmersionMaps,
  type EnglishVisualMap,
} from "@/tracks/english-immersion-maps";
import {
  QA_INTERVIEW_PLAYBOOK,
  type QaInterviewQuestion,
} from "@/tracks/qa-interview-playbook";
import type {
  BookItem,
  LearningStateData,
  TenMinuteActionKind,
  TenMinuteSession,
} from "@/lib/types";
import type { SrsCard } from "@/types/learning";

export type TenMinuteAction =
  | {
      kind: "srs";
      title: string;
      subtitle: string;
      durationMinutes: 10;
      cards: SrsCard[];
    }
  | {
      kind: "english-drill";
      title: string;
      subtitle: string;
      durationMinutes: 10;
      map: EnglishVisualMap;
    }
  | {
      kind: "interview-question";
      title: string;
      subtitle: string;
      durationMinutes: 10;
      question: QaInterviewQuestion;
    }
  | {
      kind: "reading";
      title: string;
      subtitle: string;
      durationMinutes: 10;
      book: BookItem | null;
    };

export interface PickTenMinuteActionInput {
  learning: Pick<
    LearningStateData,
    "trackSrsCards" | "englishImmersionTasks" | "tenMinuteSessions"
  >;
  books: BookItem[];
  todayIso: string;
  preferredKind?: TenMinuteActionKind;
}

export function getDueSrsCards(
  cards: readonly SrsCard[] | undefined,
  todayIso: string
): SrsCard[] {
  if (!Array.isArray(cards) || cards.length === 0) return [];
  return cards
    .filter((card) => card.nextReviewAt <= todayIso)
    .sort((a, b) => a.box - b.box || a.nextReviewAt.localeCompare(b.nextReviewAt));
}

function dayIndexFromIso(iso: string): number {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return 0;
  return (parts[0] * 366 + parts[1] * 31 + parts[2]) >>> 0;
}

export function pickTenMinuteAction({
  learning,
  books,
  todayIso,
  preferredKind,
}: PickTenMinuteActionInput): TenMinuteAction {
  const dueCards = getDueSrsCards(learning.trackSrsCards, todayIso);
  const srsModuleIds = new Set(
    (learning.trackSrsCards ?? []).map((card) => card.moduleId)
  );
  const dayIndex = dayIndexFromIso(todayIso);

  // 1. Due SRS cards (highest retention ROI)
  if (
    (preferredKind === "srs" || !preferredKind) &&
    dueCards.length > 0
  ) {
    const batch = dueCards.slice(0, 5);
    return {
      kind: "srs",
      title: `Repaso rápido SRS (${batch.length} ${
        batch.length === 1 ? "tarjeta" : "tarjetas"
      })`,
      subtitle:
        "Activa la memoria espaciada (Leitner) en menos de 10 min sin sobrecarga.",
      durationMinutes: 10,
      cards: batch,
    };
  }

  // 2. English visual map mini-drill + pronunciation
  if (preferredKind === "english-drill") {
    const nextMap =
      englishImmersionMaps.find((m) => !srsModuleIds.has(m.id)) ??
      englishImmersionMaps[dayIndex % englishImmersionMaps.length];
    return {
      kind: "english-drill",
      title: `Inglés ${nextMap.level}: ${nextMap.topic}`,
      subtitle: "Escucha 2 ejemplos con audio nativo y resuelve el Mini-Reto.",
      durationMinutes: 10,
      map: nextMap,
    };
  }

  // 3. QA Interview Playbook micro-question (3 bullets)
  if (preferredKind === "interview-question") {
    const nextQuestion =
      QA_INTERVIEW_PLAYBOOK.questions.find((q) => !srsModuleIds.has(q.id)) ??
      QA_INTERVIEW_PLAYBOOK.questions[
        dayIndex % QA_INTERVIEW_PLAYBOOK.questions.length
      ];
    return {
      kind: "interview-question",
      title: `Entrevista C1 · ${nextQuestion.code}: ${nextQuestion.title}`,
      subtitle:
        "Responde en voz alta en 90s usando solo los 3 puntos clave (sin leer guion).",
      durationMinutes: 10,
      question: nextQuestion,
    };
  }

  // 4. Reading block (Entre páginas)
  if (preferredKind === "reading") {
    const activeBook =
      books.find((b) => b.status === "Leyendo") ?? books[0] ?? null;
    return {
      kind: "reading",
      title: activeBook
        ? `Entre páginas · ${activeBook.title}`
        : "Entre páginas · Bloque de lectura libre",
      subtitle: "10 minutos sin deuda ni culpa para mantener vivo el hábito.",
      durationMinutes: 10,
      book: activeBook,
    };
  }

  // Deterministic rotation when no SRS cards are due:
  // Avoid repeating the exact same action kind twice in a row on the same day
  const todayKinds = new Set(
    (learning.tenMinuteSessions ?? [])
      .filter((s) => s.date === todayIso)
      .map((s) => s.kind)
  );
  const rotationOrder: TenMinuteActionKind[] = [
    "english-drill",
    "interview-question",
    "reading",
  ];
  const rotatedKind =
    rotationOrder.find((kind) => !todayKinds.has(kind)) ??
    rotationOrder[dayIndex % rotationOrder.length];

  return pickTenMinuteAction({
    learning,
    books,
    todayIso,
    preferredKind: rotatedKind,
  });
}

export function calculateActiveStreakDays(
  sessions: readonly TenMinuteSession[] | undefined,
  todayIso: string
): number {
  if (!Array.isArray(sessions) || sessions.length === 0) return 0;
  const uniqueDates = new Set(sessions.map((s) => s.date));
  const cursor = new Date(`${todayIso}T12:00:00Z`);
  if (Number.isNaN(cursor.getTime())) return 0;

  // If user hasn't logged today yet, check if yesterday keeps the streak alive (zero guilt)
  if (!uniqueDates.has(todayIso)) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
    if (!uniqueDates.has(cursor.toISOString().slice(0, 10))) return 0;
  }

  let streak = 0;
  while (uniqueDates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}
