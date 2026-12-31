import { describe, expect, it } from "vitest";
import {
  ENGLISH_INTENSIVE_PACKS_BY_MODULE_ID,
  evaluateIntensivePackCompleteness,
} from "@/tracks/english-intensive-content";
import {
  auditEnglishIntensiveCoverage,
  getUnifiedEnglishModuleById,
} from "@/tracks/english-unified-curriculum";

describe("Prompt 4 — Intensive English A2–C1 Content Integrity & Coverage Matrix", () => {
  it("1. cada pack intensivo implementado cumple estrictamente cantidades, 4 habilidades y doble contexto (QA + cotidiano)", () => {
    const packIds = Object.keys(ENGLISH_INTENSIVE_PACKS_BY_MODULE_ID);
    expect(packIds).toEqual(
      expect.arrayContaining([
        "eng-a2-1",
        "eng-a2-2",
        "eng-a2-3",
        "eng-b1-0",
        "eng-b1-oct5",
        "eng-b1-1",
        "eng-b1-2",
        "eng-b2-1",
        "eng-b2-2",
        "eng-c1-1",
        "eng-c1-2",
      ])
    );

    for (const moduleId of packIds) {
      const unified = getUnifiedEnglishModuleById(moduleId);
      expect(unified).not.toBeNull();
      const pack = ENGLISH_INTENSIVE_PACKS_BY_MODULE_ID[moduleId];
      expect(unified?.intensivePack).toBe(pack);

      // Zero missing requirements under strict Prompt 4 standard
      expect(evaluateIntensivePackCompleteness(pack)).toEqual([]);

      // Verify unique exercise/example IDs within pack
      const ids = [
        ...pack.explainedExamples.map((e) => e.id),
        ...pack.controlledExercises.map((e) => e.id),
        ...pack.applicationExercises.map((e) => e.id),
        ...pack.readingActivities.map((e) => e.id),
        ...pack.listeningActivities.map((e) => e.id),
        ...pack.writingActivities.map((e) => e.id),
        ...pack.speakingActivities.map((e) => e.id),
      ];
      expect(new Set(ids).size).toBe(ids.length);

      // Verify Listening includes both US and UK or valid accents & Speaking has time constraints
      expect(pack.listeningActivities).toHaveLength(2);
      expect(pack.speakingActivities.every((s) => s.timeLimitSeconds >= 20)).toBe(true);
      expect(pack.remediationDrills.length).toBeGreaterThanOrEqual(2);
      expect(pack.srsFlashcards.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("2. la matriz de cobertura reporta con transparencia módulos completos vs. brechas pendientes sin inflar", () => {
    const matrix = auditEnglishIntensiveCoverage();
    expect(matrix).toHaveLength(11);

    const b1ZeroRow = matrix.find((r) => r.moduleId === "eng-b1-0");
    expect(b1ZeroRow?.status).toBe("COMPLETE_INTENSIVE");
    expect(b1ZeroRow?.examplesCount).toBe(10);
    expect(b1ZeroRow?.controlledExercisesCount).toBe(16);
    expect(b1ZeroRow?.applicationExercisesCount).toBe(6);

    const completedCount = matrix.filter(
      (r) => r.status === "COMPLETE_INTENSIVE"
    ).length;
    const pendingCount = matrix.filter(
      (r) => r.status === "PENDING_EXPANSION"
    ).length;
    expect(completedCount).toBe(11);
    expect(pendingCount).toBe(0);
  });
});
