import { describe, expect, it } from "vitest";
import {
  englishImmersionMaps,
  MEDIA_CATEGORY_META,
  type MediaCategory,
} from "@/tracks/english-immersion-maps";
import {
  enqueueMapSrsCard,
  hasMatchingMapSrsCard,
  mergeLearningState,
} from "@/lib/mastery-repo";
import { LEITNER_INTERVALS_DAYS } from "@/types/learning";

const ALL_MEDIA_CATEGORIES = Object.keys(
  MEDIA_CATEGORY_META
) as MediaCategory[];

describe("English Immersion Visual Maps & SRS", () => {
  it("expone los 6 mapas completos con 8 categorías únicas de inmersión y correctIndex válido", () => {
    expect(englishImmersionMaps).toHaveLength(6);

    const mapIds = new Set(englishImmersionMaps.map((map) => map.id));
    expect(mapIds.size).toBe(6);
    expect([...mapIds]).toEqual([
      "en-b1-narrative-past",
      "en-b2-conditionals-workplace",
      "en-b2-daily-bug-triage",
      "en-c1-hedging-inversion",
      "en-c1-tech-interviews-architecture",
      "en-b2-voice-tech-precision",
    ]);

    const resourceIds = new Set<string>();
    for (const map of englishImmersionMaps) {
      expect(map.immersionHub).toHaveLength(8);
      const categories = new Set(map.immersionHub.map((res) => res.category));
      expect(categories.size).toBe(8);
      for (const expectedCategory of ALL_MEDIA_CATEGORIES) {
        expect(categories.has(expectedCategory)).toBe(true);
      }
      for (const resource of map.immersionHub) {
        expect(resourceIds.has(resource.id)).toBe(false);
        resourceIds.add(resource.id);
      }

      expect(map.miniDrill.options).toHaveLength(3);
      expect(map.miniDrill.correctIndex).toBeGreaterThanOrEqual(0);
      expect(map.miniDrill.correctIndex).toBeLessThan(
        map.miniDrill.options.length
      );
      expect(map.miniDrill.srsPrompt.trim().length).toBeGreaterThan(0);
      expect(map.miniDrill.srsAnswer.trim().length).toBeGreaterThan(0);
    }
  });

  it("crea la SrsCard en Caja 1 de Leitner y deduplica por mapId o por front", () => {
    const map = englishImmersionMaps[2]; // en-b2-daily-bug-triage
    const now = new Date("2026-12-20T12:00:00.000Z");

    const first = enqueueMapSrsCard(
      [],
      {
        trackId: "english-progressive",
        mapId: map.id,
        mapTitle: map.topic,
        front: map.miniDrill.srsPrompt,
        back: map.miniDrill.srsAnswer,
      },
      now
    );

    expect(first.added).toBe(true);
    expect(first.cards).toHaveLength(1);
    expect(first.card).toMatchObject({
      trackId: "english-progressive",
      moduleId: map.id,
      front: map.miniDrill.srsPrompt,
      back: map.miniDrill.srsAnswer,
      box: 1,
      nextReviewAt: "2026-12-21",
      lastReviewedAt: null,
      reviewCount: 0,
      lapses: 0,
    });
    expect(LEITNER_INTERVALS_DAYS).toEqual([1, 3, 7, 14, 30]);

    expect(
      hasMatchingMapSrsCard(first.cards, {
        trackId: "english-progressive",
        mapId: map.id,
        front: "Otro prompt distinto",
      })
    ).toBe(true);

    // Deduplica por mapId
    const dupByMapId = enqueueMapSrsCard(
      first.cards,
      {
        trackId: "english-progressive",
        mapId: map.id,
        mapTitle: map.topic,
        front: "Prompt diferente para el mismo mapa",
        back: map.miniDrill.srsAnswer,
      },
      now
    );
    expect(dupByMapId.added).toBe(false);
    expect(dupByMapId.cards).toHaveLength(1);

    // Deduplica por front (case-insensitive / trimmed)
    const dupByFront = enqueueMapSrsCard(
      first.cards,
      {
        trackId: "english-progressive",
        mapId: "otro-mapa-id",
        mapTitle: "Otro mapa",
        front: `  ${map.miniDrill.srsPrompt.toUpperCase()}  `,
        back: map.miniDrill.srsAnswer,
      },
      now
    );
    expect(dupByFront.added).toBe(false);
    expect(dupByFront.cards).toHaveLength(1);
  });

  it("preserva englishImmersionTasks al hidratar estado previo y agrega valor por defecto si falta", () => {
    const legacy = mergeLearningState({
      programCompletedSessions: ["m1-s1"],
    });
    expect(legacy.englishImmersionTasks).toEqual({});

    const withTasks = mergeLearningState({
      englishImmersionTasks: {
        "qa-b2-song": true,
        "int-c1-app": true,
      },
    });
    expect(withTasks.englishImmersionTasks).toEqual({
      "qa-b2-song": true,
      "int-c1-app": true,
    });
  });
});
