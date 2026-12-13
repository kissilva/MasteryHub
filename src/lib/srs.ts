import crypto from "crypto";
import {
  LEITNER_INTERVALS_DAYS,
  type EvaluationGap,
  type SrsCard,
} from "@/types/learning";

export function isCardDue(card: SrsCard, now: Date = new Date()): boolean {
  return new Date(card.nextReviewAt).getTime() <= now.getTime();
}

export function getDueCards(cards: SrsCard[], now: Date = new Date()): SrsCard[] {
  return cards
    .filter((card) => isCardDue(card, now))
    .sort(
      (a, b) =>
        new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime()
    );
}

export function getIntervalDaysForBox(box: 1 | 2 | 3 | 4 | 5): number {
  return LEITNER_INTERVALS_DAYS[box - 1];
}

export function addDaysIso(days: number, from: Date = new Date()): string {
  const next = new Date(from.getTime() + days * 24 * 60 * 60 * 1000);
  return next.toISOString();
}

export function reviewSrsCard(
  card: SrsCard,
  outcome: "forgot" | "mastered",
  now: Date = new Date()
): SrsCard {
  const nextBox: 1 | 2 | 3 | 4 | 5 =
    outcome === "forgot"
      ? 1
      : (Math.min(5, card.box + 1) as 1 | 2 | 3 | 4 | 5);

  const intervalDays = getIntervalDaysForBox(nextBox);

  return {
    ...card,
    box: nextBox,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: addDaysIso(intervalDays, now),
    reviewCount: card.reviewCount + 1,
    lapses: outcome === "forgot" ? card.lapses + 1 : card.lapses,
  };
}

export function createSrsCardsFromGaps(params: {
  trackId: string;
  moduleId: string;
  moduleTitle: string;
  gaps: EvaluationGap[];
  existingCards: SrsCard[];
  now?: Date;
}): SrsCard[] {
  const now = params.now ?? new Date();
  const updated = [...params.existingCards];

  for (const gap of params.gaps) {
    const normalizedFront = gap.flashcardFront.trim().toLowerCase();
    const existingIndex = updated.findIndex(
      (c) =>
        c.trackId === params.trackId &&
        c.front.trim().toLowerCase() === normalizedFront
    );

    if (existingIndex >= 0) {
      // Recurring gap: reset card to Box 1 and make it due immediately so user drills it
      const existing = updated[existingIndex];
      updated[existingIndex] = {
        ...existing,
        back: gap.flashcardBack.trim() || existing.back,
        concept: gap.concept.trim() || existing.concept,
        box: 1,
        nextReviewAt: now.toISOString(),
        lapses: existing.lapses + 1,
      };
    } else {
      updated.unshift({
        id: crypto.randomUUID(),
        trackId: params.trackId,
        moduleId: params.moduleId,
        moduleTitle: params.moduleTitle,
        concept: gap.concept.trim(),
        front: gap.flashcardFront.trim(),
        back: gap.flashcardBack.trim(),
        box: 1,
        nextReviewAt: now.toISOString(), // Due immediately for first reinforcement
        lastReviewedAt: null,
        createdAt: now.toISOString(),
        reviewCount: 0,
        lapses: 0,
      });
    }
  }

  return updated;
}
