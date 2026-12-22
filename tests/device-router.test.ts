import { describe, expect, it } from "vitest";
import { LEARNING_TRACKS } from "@/tracks";
import {
  createDefaultLearningState,
  enqueueMapSrsCard,
  reviewSrsCard,
} from "@/lib/mastery-repo";
import { getDeviceContinuityPlan } from "@/lib/device-router";
import { LEITNER_INTERVALS_DAYS } from "@/types/learning";

describe("Device Continuity Router (iPhone vs Mac) & Leitner SRS", () => {
  it("recomienda pasos según el dispositivo actual y guarda los del otro dispositivo", () => {
    const learning = createDefaultLearningState();
    const todayIso = "2026-12-21";

    const macPlan = getDeviceContinuityPlan({
      learning,
      tracks: LEARNING_TRACKS,
      device: "mac",
      todayIso,
    });
    expect(macPlan.device).toBe("mac");
    expect(macPlan.otherDevice).toBe("iphone");
    expect(macPlan.continueNow).not.toBeNull();
    expect(["mac", "any"]).toContain(macPlan.continueNow?.deviceTarget);

    const iphonePlan = getDeviceContinuityPlan({
      learning,
      tracks: LEARNING_TRACKS,
      device: "iphone",
      todayIso,
    });
    expect(iphonePlan.device).toBe("iphone");
    expect(iphonePlan.otherDevice).toBe("mac");
    expect(iphonePlan.savedForOtherDevice.length).toBeGreaterThan(0);
    expect(
      iphonePlan.savedForOtherDevice.every((s) => s.deviceTarget === "mac")
    ).toBe(true);
  });

  it("prioriza tarjetas SRS vencidas en iPhone y avanza cajas Leitner [1,3,7,14,30]", () => {
    const baseNow = new Date("2026-12-20T12:00:00.000Z");
    const enqueued = enqueueMapSrsCard(
      [],
      {
        trackId: "ai-for-qa-roadmap",
        mapId: "ai-qa-m1",
        mapTitle: "M1",
        front: "¿Qué es un oráculo probabilístico?",
        back: "P(salida cumple contrato) >= umbral.",
      },
      baseNow
    );
    expect(enqueued.card.box).toBe(1);
    expect(enqueued.card.nextReviewAt).toBe("2026-12-21");

    const learning = {
      ...createDefaultLearningState(),
      trackSrsCards: enqueued.cards,
    };

    const iphonePlan = getDeviceContinuityPlan({
      learning,
      tracks: LEARNING_TRACKS,
      device: "iphone",
      todayIso: "2026-12-21",
    });
    expect(iphonePlan.continueNow?.kind).toBe("srs");

    // Review remembered: box 1 -> box 2 (+3 days from Dec 21 = Dec 24)
    const reviewDate = new Date("2026-12-21T12:00:00.000Z");
    const promoted = reviewSrsCard(
      enqueued.cards,
      enqueued.card.id,
      true,
      reviewDate
    );
    expect(promoted[0].box).toBe(2);
    expect(promoted[0].reviewCount).toBe(1);
    expect(promoted[0].lapses).toBe(0);
    expect(LEITNER_INTERVALS_DAYS[1]).toBe(3);
    expect(promoted[0].nextReviewAt).toBe("2026-12-24");

    // Review failed: box 2 -> box 1 (+1 day) and lapses incremented
    const lapsed = reviewSrsCard(
      promoted,
      enqueued.card.id,
      false,
      reviewDate
    );
    expect(lapsed[0].box).toBe(1);
    expect(lapsed[0].lapses).toBe(1);
    expect(lapsed[0].nextReviewAt).toBe("2026-12-22");
  });
});
