import type {
  DeepEducationalContent,
  LearningTrack,
  Module,
} from "@/types/learning";
import { getAllTrackModules } from "@/tracks";

export type ModuleDepthClassification =
  | "COMPLETE"
  | "NEEDS IMPROVEMENT"
  | "INCOMPLETE"
  | "PLACEHOLDER";

export type LearningObjectiveCoverageStatus =
  | "Complete"
  | "Partial"
  | "Superficial"
  | "Missing"
  | "Incorrect/Outdated";

export interface DepthRubricScores {
  /** 0–5 */
  conceptualExplanation: number;
  /** 0–5 */
  examples: number;
  /** 0–5 */
  practice: number;
  /** 0–5 */
  application: number;
  /** 0–5 */
  assessment: number;
  /** 0–5 */
  sourceAccuracy: number;
}

export interface ModuleDepthAuditResult {
  trackId: string;
  trackTitle: string;
  levelCode: string;
  moduleId: string;
  moduleTitle: string;
  cognitiveLevel: string;
  scores: DepthRubricScores;
  totalScore: number; // 0–100
  classification: ModuleDepthClassification;
  loCoverageStatus: LearningObjectiveCoverageStatus;
  theoryChars: number;
  workedExampleCount: number;
  hasDeepContent: boolean;
  hasGuidedLab: boolean;
  hasProgressiveExercises: boolean;
  hasHiddenSolutions: boolean;
  hasMisconceptions: boolean;
  hasOfficialSource: boolean;
  outdatedFlags: string[];
  currentContentSummary: string;
  missingMaterial: string[];
  recommendedImprovements: string[];
  completionCriteria: string[];
}

export interface TrackDepthAuditSummary {
  trackId: string;
  trackTitle: string;
  moduleCount: number;
  averageScore: number;
  countsByClassification: Record<ModuleDepthClassification, number>;
  countsByLoStatus: Record<LearningObjectiveCoverageStatus, number>;
  modules: ModuleDepthAuditResult[];
}

const OUTDATED_PATTERNS: Array<{ test: (text: string) => boolean; note: string }> = [
  {
    test: (text) => /gemini-2\.0-flash/i.test(text),
    note: "Menciona modelo retirado gemini-2.0-flash (actualizar a modelo vigente).",
  },
  {
    test: (text) =>
      /paradoja del pesticida/i.test(text) && !/tests wear out/i.test(text),
    note: "Usa terminología CTFL v3.1 ('paradoja del pesticida') sin indicar término oficial CTFL v4.0 ('Tests wear out').",
  },
];

function scoreConceptualExplanation(mod: Module, deep?: DeepEducationalContent): number {
  const theoryLen = (mod.theoryMarkdown ?? "").trim().length;
  const hasHeadings = /^#{2,3}\s/m.test(mod.theoryMarkdown ?? "");
  const hasDeepDive = Boolean(mod.guidedLesson?.deepDive?.coreExplanation);

  if (deep) {
    const hasFoundations =
      deep.foundations.formalDefinition.length >= 40 &&
      deep.foundations.pedagogicalExplanation.length >= 80 &&
      deep.foundations.bilingualTerminology.length >= 3;
    const hasSteps = deep.detailedInstruction.stepByStep.length >= 3;
    if (hasFoundations && hasSteps && deep.comparisonOrVisualMarkdown.length >= 60) {
      return 5;
    }
    return 4;
  }

  if (theoryLen >= 2200 && hasHeadings && hasDeepDive) return 4;
  if (theoryLen >= 1200 && hasHeadings) return 3;
  if (theoryLen >= 450) return 2;
  if (theoryLen >= 120) return 1;
  return 0;
}

function scoreExamples(mod: Module, deep?: DeepEducationalContent): number {
  if (deep) {
    const levels = new Set(deep.workedExamples.map((e) => e.level));
    const hasAllThree =
      levels.has("basic") && levels.has("intermediate") && levels.has("advanced");
    const allReasoned = deep.workedExamples.every(
      (e) => e.reasoning.trim().length >= 30 && e.solution.trim().length >= 25
    );
    if (deep.workedExamples.length >= 3 && hasAllThree && allReasoned) return 5;
    if (deep.workedExamples.length >= 2) return 4;
    return 2;
  }

  const count = mod.examples?.length ?? 0;
  if (count >= 3) return 4;
  if (count === 2) return 3;
  if (count === 1) return 2;
  return 0;
}

function scorePractice(mod: Module, deep?: DeepEducationalContent): number {
  if (deep) {
    const tiers = new Set(deep.progressiveExercises.map((e) => e.tier));
    const hasAllTiers =
      tiers.has("beginner") &&
      tiers.has("intermediate") &&
      tiers.has("advanced") &&
      tiers.has("transfer");
    const allHaveHiddenSolutions = deep.progressiveExercises.every(
      (e) => e.hiddenSolution.trim().length >= 20
    );
    if (hasAllTiers && allHaveHiddenSolutions) return 5;
    if (deep.progressiveExercises.length >= 2) return 3;
    return 2;
  }

  let pts = 0;
  if (mod.guidedLesson?.practice.iphone) pts += 1;
  if (mod.guidedLesson?.practice.mac) pts += 1;
  if ((mod.guidedLesson?.diagnosticQuiz?.length ?? 0) >= 2) pts += 1;
  return Math.min(3, pts);
}

function scoreApplication(mod: Module, deep?: DeepEducationalContent): number {
  if (deep) {
    const lab = deep.practicalApplication;
    if (
      lab.environmentSetup.length >= 20 &&
      lab.commandsOrCode.length >= 30 &&
      lab.expectedOutputs.length >= 20 &&
      lab.verificationSteps.length >= 2 &&
      lab.troubleshooting.length >= 1 &&
      lab.deliverables.length >= 1
    ) {
      return 5;
    }
    return 3;
  }

  if (mod.actionableLab && mod.actionableLab.steps.length >= 2) {
    return mod.actionableLab.deliverable ? 3 : 2;
  }
  if (mod.guidedLesson?.practice.mac) return 2;
  return 0;
}

function scoreAssessment(mod: Module, deep?: DeepEducationalContent): number {
  const hasPrompt = (mod.assessmentPrompt ?? "").trim().length >= 30;
  const rubric = mod.rubricCriteria ?? mod.guidedLesson?.rubricCriteria ?? [];
  const weightSum = rubric.reduce((acc, c) => acc + c.weightPercent, 0);
  const hasValidRubric = rubric.length >= 2 && weightSum === 100;

  if (deep && hasPrompt && hasValidRubric) {
    const sep = deep.assessmentSeparation;
    if (
      sep.formativeCheck.length >= 20 &&
      sep.masteryEvaluation.length >= 20 &&
      deep.consolidation.activeRecallQuestions.length >= 3
    ) {
      return 5;
    }
    return 4;
  }

  if (hasPrompt && hasValidRubric) return 3;
  if (hasPrompt) return 1; // Prompt alone is NEVER sufficient
  return 0;
}

function scoreSourceAccuracy(mod: Module, deep?: DeepEducationalContent): number {
  const rubricSources = (mod.rubricCriteria ?? []).filter((c) => Boolean(c.source)).length;
  const officialResCount = mod.officialResources?.length ?? 0;

  if (deep) {
    const hasOfficialTag = deep.officialSyllabusSource.trim().length >= 10;
    const hasStructuredRegistry =
      deep.structuredResources.length >= 1 &&
      deep.structuredResources.every(
        (r) => r.validatedAt.length >= 10 && r.version.length >= 1
      );
    if (hasOfficialTag && hasStructuredRegistry) return 5;
    if (hasOfficialTag) return 4;
  }

  if (officialResCount >= 2 && rubricSources >= 2) return 4;
  if (officialResCount >= 1 || rubricSources >= 1) return 3;
  if (mod.guidedLesson?.deepDive?.source) return 2;
  return 1;
}

export function auditModuleDepth(
  track: LearningTrack,
  mod: Module,
  levelCode: string
): ModuleDepthAuditResult {
  const deep = mod.deepContent;
  const fullText = [
    mod.theoryMarkdown ?? "",
    ...(mod.examples ?? []).map((e) => `${e.input} ${e.output}`),
    mod.assessmentPrompt ?? "",
  ].join("\n");

  const outdatedFlags = OUTDATED_PATTERNS.filter((p) => p.test(fullText)).map(
    (p) => p.note
  );

  const scores: DepthRubricScores = {
    conceptualExplanation: scoreConceptualExplanation(mod, deep),
    examples: scoreExamples(mod, deep),
    practice: scorePractice(mod, deep),
    application: scoreApplication(mod, deep),
    assessment: scoreAssessment(mod, deep),
    sourceAccuracy: scoreSourceAccuracy(mod, deep),
  };

  let totalScore = Math.round(
    ((scores.conceptualExplanation +
      scores.examples +
      scores.practice +
      scores.application +
      scores.assessment +
      scores.sourceAccuracy) /
      30) *
      100
  );

  // Strict anti-inflation rule:
  // A module CANNOT be COMPLETE if it lacks sufficient explanation, worked examples, or progressive practice.
  if (
    scores.conceptualExplanation < 4 ||
    scores.examples < 4 ||
    scores.practice < 4 ||
    outdatedFlags.length > 0
  ) {
    totalScore = Math.min(totalScore, 85);
  }
  if (scores.conceptualExplanation <= 1) {
    totalScore = Math.min(totalScore, 45);
  }

  const classification: ModuleDepthClassification =
    totalScore >= 90
      ? "COMPLETE"
      : totalScore >= 70
        ? "NEEDS IMPROVEMENT"
        : totalScore >= 40
          ? "INCOMPLETE"
          : "PLACEHOLDER";

  const loCoverageStatus: LearningObjectiveCoverageStatus =
    outdatedFlags.length > 0
      ? "Incorrect/Outdated"
      : classification === "COMPLETE"
        ? "Complete"
        : totalScore >= 60
          ? "Partial"
          : (mod.theoryMarkdown ?? "").trim().length >= 120
            ? "Superficial"
            : "Missing";

  const missingMaterial: string[] = [];
  const recommendedImprovements: string[] = [];

  if (scores.conceptualExplanation < 5) {
    missingMaterial.push(
      "Desarrollo conceptual completo (definición formal, explicación desde cero, terminología EN/ES, mecanismos internos y límites)."
    );
    recommendedImprovements.push(
      "Añadir `deepContent.foundations` y `deepContent.detailedInstruction` con tabla comparativa o diagrama."
    );
  }
  if (scores.examples < 5) {
    missingMaterial.push(
      "Mínimo 3 ejemplos resueltos progresivos (básico, intermedio y avanzado) con razonamiento paso a paso."
    );
    recommendedImprovements.push(
      "Expandir `deepContent.workedExamples` cubriendo escenarios reales (banca, mobile, APIs, CI/CD o IA)."
    );
  }
  if (!deep || deep.misconceptions.length < 2) {
    missingMaterial.push(
      "Errores conceptuales frecuentes con ejemplos incorrectos vs. corregidos y trampas de examen."
    );
    recommendedImprovements.push(
      "Documentar >= 2 `misconceptions` explícitas (error, causa, ejemplo malo, ejemplo corregido)."
    );
  }
  if (scores.practice < 5) {
    missingMaterial.push(
      "Ejercicios progresivos (principiante, intermedio, avanzado y transferencia) con soluciones ocultas y separación formativa/dominio."
    );
    recommendedImprovements.push(
      "Agregar `deepContent.progressiveExercises` (4 niveles) con `hiddenSolution` y `specificFeedback`."
    );
  }
  if (scores.application < 5) {
    missingMaterial.push(
      "Laboratorio guiado completo (setup, comandos/código, salida esperada, verificación, troubleshooting y entregables)."
    );
    recommendedImprovements.push(
      "Completar `deepContent.practicalApplication` con pasos reproducibles y troubleshooting."
    );
  }
  if (scores.assessment < 5) {
    missingMaterial.push(
      "Separación explícita entre práctica formativa, evaluación de dominio y simulacro, más consolidación Active Recall/SRS."
    );
    recommendedImprovements.push(
      "Completar `assessmentSeparation` y `consolidation` (resumen, >= 3 preguntas Active Recall, candidatos SRS)."
    );
  }
  if (scores.sourceAccuracy < 5) {
    missingMaterial.push(
      "Registro estructurado de recursos diferenciando syllabus oficial vs. terceros con versión y fecha de validación."
    );
    recommendedImprovements.push(
      "Agregar `structuredResources` con `authorityLevel`, `version` y `validatedAt`."
    );
  }

  const theoryChars = (mod.theoryMarkdown ?? "").trim().length;
  const workedExampleCount = deep
    ? deep.workedExamples.length
    : mod.examples?.length ?? 0;

  return {
    trackId: track.id,
    trackTitle: track.title,
    levelCode,
    moduleId: mod.id,
    moduleTitle: mod.title,
    cognitiveLevel: mod.cognitiveLevel ?? "N/A",
    scores,
    totalScore,
    classification,
    loCoverageStatus,
    theoryChars,
    workedExampleCount,
    hasDeepContent: Boolean(deep),
    hasGuidedLab: Boolean(deep?.practicalApplication || mod.actionableLab),
    hasProgressiveExercises: Boolean(
      deep && deep.progressiveExercises.length >= 4
    ),
    hasHiddenSolutions: Boolean(
      deep &&
        deep.progressiveExercises.length >= 4 &&
        deep.progressiveExercises.every((e) => e.hiddenSolution.trim().length >= 20)
    ),
    hasMisconceptions: Boolean(deep && deep.misconceptions.length >= 2),
    hasOfficialSource: scores.sourceAccuracy >= 4,
    outdatedFlags,
    currentContentSummary: `Teoría: ${theoryChars} chars · Ejemplos: ${workedExampleCount} · Lab: ${mod.actionableLab ? "Sí" : "No"} · Rúbrica: ${(mod.rubricCriteria?.length ?? 0)} criterios · Recursos: ${mod.officialResources.length}`,
    missingMaterial,
    recommendedImprovements,
    completionCriteria: [
      "Score >= 90/100 sin penalizaciones anti-inflación ni flags desactualizados.",
      "Estructura A–J completa en `deepContent` (>= 3 ejemplos resueltos, >= 2 misconceptions incorrecto→correcto, lab verificable, 4 ejercicios progresivos con soluciones ocultas).",
      "Trazabilidad explícita a fuente oficial separada de recursos de terceros.",
    ],
  };
}

export function auditTrackDepth(track: LearningTrack): TrackDepthAuditSummary {
  const flat = getAllTrackModules(track);
  const modules = flat.map((entry) =>
    auditModuleDepth(track, entry.module, entry.levelCode)
  );

  const countsByClassification: Record<ModuleDepthClassification, number> = {
    COMPLETE: 0,
    "NEEDS IMPROVEMENT": 0,
    INCOMPLETE: 0,
    PLACEHOLDER: 0,
  };
  const countsByLoStatus: Record<LearningObjectiveCoverageStatus, number> = {
    Complete: 0,
    Partial: 0,
    Superficial: 0,
    Missing: 0,
    "Incorrect/Outdated": 0,
  };

  let scoreSum = 0;
  for (const m of modules) {
    countsByClassification[m.classification]++;
    countsByLoStatus[m.loCoverageStatus]++;
    scoreSum += m.totalScore;
  }

  return {
    trackId: track.id,
    trackTitle: track.title,
    moduleCount: modules.length,
    averageScore: modules.length > 0 ? Math.round(scoreSum / modules.length) : 0,
    countsByClassification,
    countsByLoStatus,
    modules,
  };
}

export function auditAllTracks(
  tracks: readonly LearningTrack[]
): TrackDepthAuditSummary[] {
  return tracks.map(auditTrackDepth);
}
