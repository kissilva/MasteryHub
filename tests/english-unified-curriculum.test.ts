import { describe, expect, it } from "vitest";
import {
  COMPLEMENTARY_ENGLISH_LEVELS,
  computeEnglishLevelSeparation,
  CORE_ENGLISH_LEVELS,
  ENGLISH_IMMERSION_MAP_MODULE_LINKS,
  ENGLISH_UNIFIED_CURRICULUM,
  getImmersionMapsForEnglishModule,
  getUnifiedEnglishModuleById,
  validateEnglishUnifiedCurriculum,
} from "@/tracks/english-unified-curriculum";
import { englishImmersionMaps } from "@/tracks/english-immersion-maps";
import { ENGLISH_CEFR_CURRICULUM } from "@/tracks/english-cefr-curriculum";
import { getVisualMapsForTrack } from "@/tracks/track-immersion-maps";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import {
  applyDiagnosticSessionToAdaptiveState,
  evaluateDiagnosticAnswer,
  finalizeDiagnosticSession,
  getItemsForDiagnosticSkill,
} from "@/lib/english-adaptive-diagnostic";

describe("Prompt 3 — Unified English CEFR Curriculum (A2→C1 Single Source of Truth)", () => {
  it("1. pasa la validación de integridad completa sin duplicados ni mapas huérfanos", () => {
    const report = validateEnglishUnifiedCurriculum();
    expect(report.valid).toBe(true);
    expect(report.errors).toEqual([]);
    expect(report.coreModuleCount).toBe(11);
    expect(report.transversalModuleCount).toBe(1);
    expect(report.linkedImmersionMapCount).toBe(englishImmersionMaps.length);
    const expectedCoreCefrTopics = ENGLISH_CEFR_CURRICULUM.niveles
      .filter((n) => CORE_ENGLISH_LEVELS.includes(n.nivel as "A2" | "B1" | "B2" | "C1"))
      .reduce((sum, n) => sum + n.temasDetallados.length, 0);
    expect(report.linkedCefrTopicCount).toBe(expectedCoreCefrTopics);
  });

  it("2. establece A2→B1→B2→C1 como ruta principal y aísla A1 y C2 como referencia complementaria", () => {
    expect(CORE_ENGLISH_LEVELS).toEqual(["A2", "B1", "B2", "C1"]);
    expect(COMPLEMENTARY_ENGLISH_LEVELS).toEqual(["A1", "C2"]);
    expect(ENGLISH_UNIFIED_CURRICULUM.coreLevels.map((l) => l.level)).toEqual([
      "A2",
      "B1",
      "B2",
      "C1",
    ]);

    for (const ref of ENGLISH_UNIFIED_CURRICULUM.complementaryReferences) {
      expect(ref.isCorePathway).toBe(false);
      expect(ref.readOnlyReference).toBe(true);
    }
  });

  it("3. preserva todos los IDs existentes (incluyendo eng-b1-0) y vincula mapas de inmersión sin duplicar en track-immersion-maps", () => {
    const b1Zero = getUnifiedEnglishModuleById("eng-b1-0");
    expect(b1Zero).not.toBeNull();
    expect(b1Zero?.cefrLevel).toBe("B1");
    expect(b1Zero?.linkedImmersionMaps.map((m) => m.id)).toContain(
      "en-b1-narrative-past"
    );
    expect(getImmersionMapsForEnglishModule("eng-b1-0")).toHaveLength(1);

    // Every immersion map is linked to an existing module ID
    for (const map of englishImmersionMaps) {
      const targetId = ENGLISH_IMMERSION_MAP_MODULE_LINKS[map.id];
      expect(getUnifiedEnglishModuleById(targetId)).not.toBeNull();
    }

    // track-immersion-maps delegates to the unified English source without duplication
    const adaptedMaps = getVisualMapsForTrack("english-progressive");
    expect(adaptedMaps).toHaveLength(englishImmersionMaps.length);
    expect(adaptedMaps.map((m) => m.id)).toEqual(
      englishImmersionMaps.map((m) => m.id)
    );
  });

  it("4. separa estrictamente nivel diagnosticado vs. nivel dominado y bloquea progreso por selección de biblioteca", () => {
    // Learner diagnosed at B2 in Reading, but only A2 modules mastered -> masteredLevel MUST stay A2
    const rItems = getItemsForDiagnosticSkill("reading");
    const b2ReadingAnswers = ["B1", "B2"].map((lvl) => {
      const item = rItems.find((i) => i.level === lvl)!;
      return evaluateDiagnosticAnswer(item, {
        itemId: item.id,
        selectedOptionIndex: item.correctOptionIndex,
      });
    });
    const session = finalizeDiagnosticSession(b2ReadingAnswers);
    const adaptive = applyDiagnosticSessionToAdaptiveState(
      createDefaultEnglishAdaptiveState(),
      session
    );

    const summary = computeEnglishLevelSeparation(
      ["eng-a2-1", "eng-a2-2", "eng-a2-3"],
      adaptive
    );
    expect(summary.diagnosedLevel).toBe("B2");
    expect(summary.masteredLevel).toBe("A2");
    expect(summary.nextPendingModuleId).toBe("eng-b1-0");
    expect(summary.librarySelectionGrantsProgress).toBe(false);
  });
});
