import { describe, expect, it } from "vitest";
import {
  canActivateAnotherBook,
  createDefaultLearningState,
  enqueueMapSrsCard,
  mergeLearningState,
  reviewSrsCard,
} from "@/lib/mastery-repo";
import { LEITNER_INTERVALS_DAYS } from "@/types/learning";
import type { BookItem } from "@/lib/types";

describe("Unit — SRS Leitner Scheduling, State Migrations & Business Rules", () => {
  it("advances SRS cards through all 5 Leitner intervals [1, 3, 7, 14, 30], caps at Box 5, and resets to Box 1 on lapse", () => {
    const start = new Date("2026-12-01T12:00:00.000Z");
    const { cards: initial, added, card } = enqueueMapSrsCard(
      [],
      {
        trackId: "ai-for-qa-roadmap",
        mapId: "aiqa-m1",
        mapTitle: "LLM Evals",
        front: "¿Por qué evaluar deterministamente antes del LLM?",
        back: "Evita falsos positivos y reduce costo/latencia.",
      },
      start
    );

    expect(added).toBe(true);
    expect(card.box).toBe(1);
    expect(card.nextReviewAt).toBe("2026-12-02"); // +1 day

    // Deduplication rejects identical front/module
    const dup = enqueueMapSrsCard(
      initial,
      {
        trackId: "ai-for-qa-roadmap",
        mapId: "aiqa-m1",
        front: "  ¿por qué evaluar deterministamente antes del llm?  ",
        back: "Dup",
      },
      start
    );
    expect(dup.added).toBe(false);
    expect(dup.cards).toHaveLength(1);

    // Walk through boxes 1 -> 2 -> 3 -> 4 -> 5 -> 5 (capped)
    let current = initial;
    const expectedNextBoxes = [2, 3, 4, 5, 5] as const;
    for (let i = 0; i < expectedNextBoxes.length; i++) {
      const reviewDate = new Date("2026-12-10T12:00:00.000Z");
      current = reviewSrsCard(current, card.id, true, reviewDate);
      const updated = current[0];
      expect(updated.box).toBe(expectedNextBoxes[i]);
      const expectedDate = new Date(reviewDate);
      expectedDate.setUTCDate(
        expectedDate.getUTCDate() + LEITNER_INTERVALS_DAYS[updated.box - 1]
      );
      expect(updated.nextReviewAt).toBe(expectedDate.toISOString().slice(0, 10));
      expect(updated.reviewCount).toBe(i + 1);
      expect(updated.lapses).toBe(0);
    }

    // Lapse resets Box 5 -> Box 1 (+1 day) and increments lapses
    const lapseDate = new Date("2026-12-20T12:00:00.000Z");
    current = reviewSrsCard(current, card.id, false, lapseDate);
    expect(current[0].box).toBe(1);
    expect(current[0].lapses).toBe(1);
    expect(current[0].nextReviewAt).toBe("2026-12-21");
  });

  it("migrates legacy v1/partial persisted states non-destructively and enforces max 2 active tracks", () => {
    const legacyPartial = {
      masteredTrackModules: {
        "english-progressive": ["eng-a2-1", "eng-a2-2"],
      },
      activeTrackIds: [
        "ai-for-qa-roadmap",
        "english-progressive",
        "istqb-ctfl-v4-roadmap",
      ],
      // Deliberately omit newer fields: competencyStateByTrack, englishAdaptiveState, guidedResourceTasks
    };

    const migrated = mergeLearningState(legacyPartial);
    expect(migrated.masteredTrackModules["english-progressive"]).toEqual([
      "eng-a2-1",
      "eng-a2-2",
    ]);
    // Preserves other tracks as empty arrays
    expect(migrated.masteredTrackModules["ai-for-qa-roadmap"]).toEqual([]);
    // Enforces max 2 active tracks
    expect(migrated.activeTrackIds).toHaveLength(2);
    // Hydrates newly added structures safely
    expect(migrated.competencyStateByTrack).toEqual({});
    expect(migrated.englishAdaptiveState?.skills.speaking.currentBand).toBe(
      "A2+"
    );
    expect(migrated.guidedResourceTasks).toEqual({});

    // Handles null/undefined/corrupt inputs safely
    const fallback = mergeLearningState(null);
    expect(fallback.activeTrackIds).toEqual(
      createDefaultLearningState().activeTrackIds
    );
  });

  it("enforces sustainable reading habit max active books limit", () => {
    const makeBook = (id: string, status: string): BookItem => ({
      id,
      title: `Book ${id}`,
      author: "Author",
      area: "QA",
      format: "EPUB",
      category: "Tech",
      reason: "",
      action: "",
      status,
      source: "",
      priority: "Alta",
      filename: "",
      note: "",
      tags: [],
      isPhysical: false,
    });

    const books = [
      makeBook("b1", "Leyendo"),
      makeBook("b2", "Leyendo"),
      makeBook("b3", "Por leer"),
    ];

    expect(canActivateAnotherBook(books, "b3").allowed).toBe(false);
    expect(canActivateAnotherBook(books, "b1").allowed).toBe(true);
  });
});
