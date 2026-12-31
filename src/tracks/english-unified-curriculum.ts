import { englishProgressiveTrack } from "./english-progressive";
import {
  ENGLISH_CEFR_CURRICULUM,
  type CefrEvaluationCriteria,
  type CefrLevelPlan,
  type CefrResource,
  type CefrTopicDetail,
  type FullCefrLevel,
} from "./english-cefr-curriculum";
import {
  englishImmersionMaps,
  type CefrLevel as CoreCefrLevel,
  type EnglishVisualMap,
} from "./english-immersion-maps";
import {
  ENGLISH_INTENSIVE_PACKS_BY_MODULE_ID,
  evaluateIntensivePackCompleteness,
  type EnglishIntensiveCoverageRow,
  type EnglishIntensiveLessonPack,
} from "./english-intensive-content";
import type { EnglishAdaptiveState } from "./english-b2-c1-program";
import type { Module } from "./types";

export type CoreEnglishPathLevel = CoreCefrLevel; // "A2" | "B1" | "B2" | "C1"
export type ComplementaryEnglishLevel = "A1" | "C2";

export const CORE_ENGLISH_LEVELS: readonly CoreEnglishPathLevel[] = [
  "A2",
  "B1",
  "B2",
  "C1",
];

export const COMPLEMENTARY_ENGLISH_LEVELS: readonly ComplementaryEnglishLevel[] = [
  "A1",
  "C2",
];

/**
 * Canonical 1-to-1 mapping from every immersion map in english-immersion-maps.ts
 * to its owning module ID in english-progressive.ts (zero orphan maps, zero duplication).
 */
export const ENGLISH_IMMERSION_MAP_MODULE_LINKS: Record<string, string> = {
  "en-b1-narrative-past": "eng-b1-0",
  "en-b2-conditionals-workplace": "eng-b2-1",
  "en-b2-daily-bug-triage": "eng-b2-2",
  "en-b2-voice-tech-precision": "eng-immersion-speaking",
  "en-c1-hedging-inversion": "eng-c1-1",
  "en-c1-tech-interviews-architecture": "eng-c1-2",
};

export interface UnifiedEnglishModule {
  id: string;
  trackId: "english-progressive";
  levelId: string;
  cefrLevel: CoreEnglishPathLevel | "A2–C1";
  isTransversalToolbox: boolean;
  module: Module;
  linkedImmersionMaps: EnglishVisualMap[];
  linkedCefrTopics: CefrTopicDetail[];
  cefrEvaluationCriteria: CefrEvaluationCriteria | null;
  externalResources: CefrResource[];
  intensivePack: EnglishIntensiveLessonPack | null;
}

export interface UnifiedEnglishLevel {
  level: CoreEnglishPathLevel;
  trackLevelId: string;
  title: string;
  description: string;
  estimatedHours: string;
  modules: UnifiedEnglishModule[];
  cefrTopics: CefrTopicDetail[];
  immersionMaps: EnglishVisualMap[];
  evaluationCriteria: CefrEvaluationCriteria;
  resources: CefrResource[];
}

export interface ComplementaryCefrReference {
  level: ComplementaryEnglishLevel;
  isCorePathway: false;
  readOnlyReference: true;
  plan: CefrLevelPlan;
}

export interface UnifiedEnglishCurriculum {
  version: string;
  trackId: "english-progressive";
  corePathway: readonly CoreEnglishPathLevel[];
  coreLevels: UnifiedEnglishLevel[];
  transversalModules: UnifiedEnglishModule[];
  allModules: UnifiedEnglishModule[];
  complementaryReferences: ComplementaryCefrReference[];
}

function normalizeLevelCode(
  code: string
): CoreEnglishPathLevel | "A2–C1" {
  if (code === "A2" || code === "B1" || code === "B2" || code === "C1") {
    return code;
  }
  return "A2–C1";
}

function getCefrPlan(level: FullCefrLevel): CefrLevelPlan {
  const plan = ENGLISH_CEFR_CURRICULUM.niveles.find((n) => n.nivel === level);
  if (!plan) {
    throw new Error(`Missing CEFR plan for level ${level}`);
  }
  return plan;
}

function buildUnifiedEnglishCurriculum(): UnifiedEnglishCurriculum {
  const allModules: UnifiedEnglishModule[] = [];
  const coreLevels: UnifiedEnglishLevel[] = [];
  const transversalModules: UnifiedEnglishModule[] = [];

  for (const trackLevel of englishProgressiveTrack.levels) {
    const normalized = normalizeLevelCode(trackLevel.code);
    const isCore = normalized !== "A2–C1";
    const cefrPlan = isCore ? getCefrPlan(normalized) : null;

    const unifiedLevelModules: UnifiedEnglishModule[] = trackLevel.modules.map(
      (mod, modIndex) => {
        const linkedImmersionMaps = englishImmersionMaps.filter(
          (map) => ENGLISH_IMMERSION_MAP_MODULE_LINKS[map.id] === mod.id
        );

        // Distribute CEFR topics across the modules of the same CEFR level without duplication
        const levelTopics = cefrPlan?.temasDetallados ?? [];
        const modCount = Math.max(1, trackLevel.modules.length);
        const linkedCefrTopics = levelTopics.filter(
          (_, topicIdx) => topicIdx % modCount === modIndex
        );

        const unifiedMod: UnifiedEnglishModule = {
          id: mod.id,
          trackId: "english-progressive",
          levelId: trackLevel.id,
          cefrLevel: normalized,
          isTransversalToolbox: !isCore,
          module: mod,
          linkedImmersionMaps,
          linkedCefrTopics,
          cefrEvaluationCriteria: cefrPlan?.criteriosEvaluacion ?? null,
          externalResources: cefrPlan?.recursos ?? [],
          intensivePack: ENGLISH_INTENSIVE_PACKS_BY_MODULE_ID[mod.id] ?? null,
        };

        allModules.push(unifiedMod);
        return unifiedMod;
      }
    );

    if (isCore && cefrPlan) {
      coreLevels.push({
        level: normalized,
        trackLevelId: trackLevel.id,
        title: trackLevel.title,
        description: trackLevel.description,
        estimatedHours: cefrPlan.horasEstimadas,
        modules: unifiedLevelModules,
        cefrTopics: cefrPlan.temasDetallados,
        immersionMaps: unifiedLevelModules.flatMap((m) => m.linkedImmersionMaps),
        evaluationCriteria: cefrPlan.criteriosEvaluacion,
        resources: cefrPlan.recursos,
      });
    } else {
      transversalModules.push(...unifiedLevelModules);
    }
  }

  const complementaryReferences: ComplementaryCefrReference[] =
    COMPLEMENTARY_ENGLISH_LEVELS.map((level) => ({
      level,
      isCorePathway: false,
      readOnlyReference: true,
      plan: getCefrPlan(level),
    }));

  return {
    version: "3.0-unified",
    trackId: "english-progressive",
    corePathway: CORE_ENGLISH_LEVELS,
    coreLevels,
    transversalModules,
    allModules,
    complementaryReferences,
  };
}

export const ENGLISH_UNIFIED_CURRICULUM: UnifiedEnglishCurriculum =
  buildUnifiedEnglishCurriculum();

export function getUnifiedEnglishModuleById(
  moduleId: string
): UnifiedEnglishModule | null {
  return (
    ENGLISH_UNIFIED_CURRICULUM.allModules.find((m) => m.id === moduleId) ?? null
  );
}

export function getImmersionMapsForEnglishModule(
  moduleId: string
): EnglishVisualMap[] {
  return getUnifiedEnglishModuleById(moduleId)?.linkedImmersionMaps ?? [];
}

export interface EnglishLevelSeparationSummary {
  /** Level estimated by adaptive diagnostic (never grants mastery) */
  diagnosedLevel: CoreEnglishPathLevel | "Unassessed";
  /** Highest CEFR level whose canonical modules are 100% mastered */
  masteredLevel: CoreEnglishPathLevel | "None";
  /** Next recommended pending module preserving eng-b1-0 when not yet mastered */
  nextPendingModuleId: string | null;
  masteredCountByLevel: Record<
    CoreEnglishPathLevel,
    { mastered: number; total: number }
  >;
  /** Explicit guarantee: browsing/selecting a library level never mutates progress */
  librarySelectionGrantsProgress: false;
}

/**
 * Strictly separates diagnosed CEFR level from mastered CEFR level.
 * Selecting a level in the CEFR library NEVER marks progress or mastery.
 */
export function computeEnglishLevelSeparation(
  masteredModuleIds: readonly string[],
  adaptiveState: EnglishAdaptiveState | undefined
): EnglishLevelSeparationSummary {
  const masteredSet = new Set(masteredModuleIds);
  const masteredCountByLevel: Record<
    CoreEnglishPathLevel,
    { mastered: number; total: number }
  > = {
    A2: { mastered: 0, total: 0 },
    B1: { mastered: 0, total: 0 },
    B2: { mastered: 0, total: 0 },
    C1: { mastered: 0, total: 0 },
  };

  let masteredLevel: CoreEnglishPathLevel | "None" = "None";
  let allPriorMastered = true;

  for (const lvl of ENGLISH_UNIFIED_CURRICULUM.coreLevels) {
    const total = lvl.modules.length;
    const mastered = lvl.modules.filter((m) => masteredSet.has(m.id)).length;
    masteredCountByLevel[lvl.level] = { mastered, total };
    if (allPriorMastered && total > 0 && mastered === total) {
      masteredLevel = lvl.level;
    } else {
      allPriorMastered = false;
    }
  }

  // Diagnosed level comes exclusively from diagnostic history / adaptive diagnostic, never from library browsing
  let diagnosedLevel: CoreEnglishPathLevel | "Unassessed" = "Unassessed";
  const latestDiag = adaptiveState?.diagnosticHistory?.[0];
  if (latestDiag && latestDiag.assessedSkills.length > 0) {
    const order: CoreEnglishPathLevel[] = ["A2", "B1", "B2", "C1"];
    const levels = latestDiag.assessedSkills
      .map((s) => latestDiag.reports[s]?.estimatedCefrLevel)
      .filter((v): v is CoreEnglishPathLevel => Boolean(v));
    if (levels.length > 0) {
      // Conservative overall diagnosed estimate: lowest assessed core skill band
      levels.sort((a, b) => order.indexOf(a) - order.indexOf(b));
      diagnosedLevel = levels[0];
    }
  }

  const nextPending =
    ENGLISH_UNIFIED_CURRICULUM.coreLevels
      .flatMap((lvl) => lvl.modules)
      .find((m) => !masteredSet.has(m.id))?.id ?? null;

  return {
    diagnosedLevel,
    masteredLevel,
    nextPendingModuleId: nextPending,
    masteredCountByLevel,
    librarySelectionGrantsProgress: false,
  };
}

export interface CurriculumIntegrityReport {
  valid: boolean;
  errors: string[];
  coreModuleCount: number;
  transversalModuleCount: number;
  linkedImmersionMapCount: number;
  linkedCefrTopicCount: number;
}

/**
 * Deterministic integrity validator for the unified English A2–C1 curriculum.
 */
export function validateEnglishUnifiedCurriculum(): CurriculumIntegrityReport {
  const errors: string[] = [];
  const seenModuleIds = new Set<string>();
  const seenTopicIds = new Set<string>();
  const seenMapIds = new Set<string>();

  for (const mod of ENGLISH_UNIFIED_CURRICULUM.allModules) {
    if (seenModuleIds.has(mod.id)) {
      errors.push(`Módulo duplicado en currículo unificado: ${mod.id}`);
    }
    seenModuleIds.add(mod.id);

    if (mod.module.objectives.length === 0) {
      errors.push(`Módulo ${mod.id} sin objetivos definidos.`);
    }
    if (!mod.module.theoryMarkdown?.trim() && !mod.module.deepContent) {
      errors.push(`Módulo ${mod.id} sin teoría ni contenido profundo.`);
    }
    if (!mod.module.assessmentPrompt?.trim()) {
      errors.push(`Módulo ${mod.id} sin assessmentPrompt.`);
    }
    if (!mod.module.rubricCriteria || mod.module.rubricCriteria.length === 0) {
      errors.push(`Módulo ${mod.id} sin rubricCriteria.`);
    }

    for (const topic of mod.linkedCefrTopics) {
      if (seenTopicIds.has(topic.id)) {
        errors.push(`Tema CEFR duplicado en currículo unificado: ${topic.id}`);
      }
      seenTopicIds.add(topic.id);
    }

    for (const map of mod.linkedImmersionMaps) {
      if (seenMapIds.has(map.id)) {
        errors.push(`Mapa de inmersión duplicado: ${map.id}`);
      }
      seenMapIds.add(map.id);
    }
  }

  // Every map in englishImmersionMaps must be linked to a valid canonical module
  for (const map of englishImmersionMaps) {
    const ownerId = ENGLISH_IMMERSION_MAP_MODULE_LINKS[map.id];
    if (!ownerId || !seenModuleIds.has(ownerId)) {
      errors.push(
        `Mapa de inmersión huérfano sin módulo canónico: ${map.id}`
      );
    }
  }

  // Core pathway must strictly be A2 -> B1 -> B2 -> C1
  const coreCodes = ENGLISH_UNIFIED_CURRICULUM.coreLevels.map((l) => l.level);
  if (coreCodes.join(",") !== "A2,B1,B2,C1") {
    errors.push(`Ruta principal inválida: ${coreCodes.join(",")}`);
  }

  // A1 and C2 must only live in complementaryReferences
  const compCodes = ENGLISH_UNIFIED_CURRICULUM.complementaryReferences.map(
    (c) => c.level
  );
  if (compCodes.join(",") !== "A1,C2") {
    errors.push(
      `Niveles complementarios inválidos: ${compCodes.join(",")}`
    );
  }

  const coreModuleCount = ENGLISH_UNIFIED_CURRICULUM.coreLevels.reduce(
    (sum, lvl) => sum + lvl.modules.length,
    0
  );

  return {
    valid: errors.length === 0,
    errors,
    coreModuleCount,
    transversalModuleCount:
      ENGLISH_UNIFIED_CURRICULUM.transversalModules.length,
    linkedImmersionMapCount: seenMapIds.size,
    linkedCefrTopicCount: seenTopicIds.size,
  };
}

/**
 * Transparent Prompt 4 coverage & gap matrix across all core A2–C1 modules.
 * Never declares a module COMPLETE_INTENSIVE without meeting full intensive criteria.
 */
export function auditEnglishIntensiveCoverage(): EnglishIntensiveCoverageRow[] {
  return ENGLISH_UNIFIED_CURRICULUM.coreLevels
    .flatMap((lvl) => lvl.modules)
    .map((mod) => {
      const pack = mod.intensivePack;
      if (!pack) {
        return {
          moduleId: mod.id,
          cefrLevel: mod.cefrLevel,
          status: "PENDING_EXPANSION" as const,
          examplesCount: mod.module.deepContent?.workedExamples.length ?? 0,
          controlledExercisesCount:
            mod.module.deepContent?.progressiveExercises.length ?? 0,
          applicationExercisesCount: 0,
          skillsCovered: { reading: 0, listening: 0, writing: 0, speaking: 0 },
          missingRequirements: [
            "Pendiente expansión intensiva Prompt 4 (8–12 ejemplos, 15–20 ejercicios controlados, 5–8 aplicación, 2 Reading/Listening/Writing/Speaking).",
          ],
        };
      }

      const missing = evaluateIntensivePackCompleteness(pack);
      return {
        moduleId: mod.id,
        cefrLevel: mod.cefrLevel,
        status:
          missing.length === 0
            ? ("COMPLETE_INTENSIVE" as const)
            : ("PENDING_EXPANSION" as const),
        examplesCount: pack.explainedExamples.length,
        controlledExercisesCount: pack.controlledExercises.length,
        applicationExercisesCount: pack.applicationExercises.length,
        skillsCovered: {
          reading: pack.readingActivities.length,
          listening: pack.listeningActivities.length,
          writing: pack.writingActivities.length,
          speaking: pack.speakingActivities.length,
        },
        missingRequirements: missing,
      };
    });
}
