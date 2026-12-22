import { describe, expect, it } from "vitest";
import { LEARNING_TRACKS } from "@/tracks";
import {
  getVisualMapsForTrack,
  TRACK_IMMERSION_MAPS_BY_TRACK,
} from "@/tracks/track-immersion-maps";
import { enqueueMapSrsCard, mergeLearningState } from "@/lib/mastery-repo";

describe("Track Visual Immersion Maps (all non-English tracks)", () => {
  it("cubre todas las rutas restantes con mapas válidos, IDs únicos y correctIndex válido", () => {
    const remainingTrackIds = LEARNING_TRACKS.map((t) => t.id).filter(
      (id) => id !== "english-progressive"
    );
    expect(remainingTrackIds).toHaveLength(16);

    const mapIds = new Set<string>();
    const resourceIds = new Set<string>();

    for (const trackId of remainingTrackIds) {
      const maps = getVisualMapsForTrack(trackId);
      expect(maps.length).toBeGreaterThanOrEqual(2);
      expect(TRACK_IMMERSION_MAPS_BY_TRACK[trackId]).toBe(maps);

      for (const map of maps) {
        expect(map.trackId).toBe(trackId);
        expect(mapIds.has(map.id)).toBe(false);
        mapIds.add(map.id);

        expect(map.whenToUse.length).toBeGreaterThanOrEqual(2);
        expect(map.realExamples.length).toBeGreaterThanOrEqual(2);
        expect(map.commonTraps.length).toBeGreaterThanOrEqual(2);
        expect(map.immersionHub.length).toBeGreaterThanOrEqual(4);

        for (const res of map.immersionHub) {
          expect(resourceIds.has(res.id)).toBe(false);
          resourceIds.add(res.id);
        }

        expect(map.miniDrill.options).toHaveLength(3);
        expect(map.miniDrill.correctIndex).toBeGreaterThanOrEqual(0);
        expect(map.miniDrill.correctIndex).toBeLessThan(3);
        expect(map.miniDrill.srsPrompt.trim().length).toBeGreaterThan(0);
        expect(map.miniDrill.srsAnswer.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("envía tarjetas de cualquier ruta a SRS Caja 1 y deduplica por trackId + mapId", () => {
    const germanMap = getVisualMapsForTrack("german-progressive")[0];
    const istqbMap = getVisualMapsForTrack("istqb-path")[0];
    const now = new Date("2026-12-20T12:00:00.000Z");

    const r1 = enqueueMapSrsCard(
      [],
      {
        trackId: germanMap.trackId,
        mapId: germanMap.id,
        mapTitle: germanMap.topic,
        front: germanMap.miniDrill.srsPrompt,
        back: germanMap.miniDrill.srsAnswer,
      },
      now
    );
    expect(r1.added).toBe(true);
    expect(r1.card.box).toBe(1);
    expect(r1.card.nextReviewAt).toBe("2026-12-21");

    const r2 = enqueueMapSrsCard(
      r1.cards,
      {
        trackId: istqbMap.trackId,
        mapId: istqbMap.id,
        mapTitle: istqbMap.topic,
        front: istqbMap.miniDrill.srsPrompt,
        back: istqbMap.miniDrill.srsAnswer,
      },
      now
    );
    expect(r2.added).toBe(true);
    expect(r2.cards).toHaveLength(2);

    const dup = enqueueMapSrsCard(
      r2.cards,
      {
        trackId: germanMap.trackId,
        mapId: germanMap.id,
        mapTitle: germanMap.topic,
        front: "Texto distinto",
        back: germanMap.miniDrill.srsAnswer,
      },
      now
    );
    expect(dup.added).toBe(false);
    expect(dup.cards).toHaveLength(2);
  });

  it("persiste trackImmersionTasks de forma retrocompatible en mergeLearningState", () => {
    const legacy = mergeLearningState({});
    expect(legacy.trackImmersionTasks).toEqual({});

    const merged = mergeLearningState({
      trackImmersionTasks: {
        "de-res-podcast-1": true,
        "istqb-res-app-1": true,
      },
    });
    expect(merged.trackImmersionTasks).toEqual({
      "de-res-podcast-1": true,
      "istqb-res-app-1": true,
    });
  });
});
