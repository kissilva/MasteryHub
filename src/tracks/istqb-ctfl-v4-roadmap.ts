import type { ActionableLab, Module, RubricCriterion } from "@/types/learning";

export const ISTQB_CTFL_V4_PASSING_SCORE = 80;

export interface AuditedRoadmapModule {
  id: string;
  title: string;
  objectives: string[];
  source: string;
  coreConcept: string;
  mentalModel: string;
  realWorldExample: string;
  commonMistake: string;
  actionableLab: ActionableLab;
  assessmentPrompt: string;
  rubricCriteria: [RubricCriterion, RubricCriterion, RubricCriterion];
}

export const istqbCtflV4Roadmap: AuditedRoadmapModule[] = [
  {
    id: "ctfl-v4-m1-fundamentals",
    title: "Fundamentos del Testing y los 7 Principios",
    objectives: [
      "Distinguir error humano, defecto y fallo.",
      "Aplicar los 7 principios del testing.",
      "Diferenciar verificación, validación y depuración.",
    ],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 1",
    coreConcept: "El testing evalúa la calidad y reduce el riesgo de fallos; no demuestra la ausencia de defectos.",
    mentalModel: "Error humano -> defecto -> fallo observable.",
    realWorldExample: "Un cálculo UTC mal definido causa transacciones duplicadas al cruzar medianoche.",
    commonMistake: "Prometer 100% libre de bugs o confundir testing con depuración.",
    actionableLab: {
      title: "Clasificación Error-Defecto-Fallo en 3 bugs móviles reales",
      durationMinutes: 20,
      stack: ["Appium", "Jira / Bug Triage", "ISTQB CTFL"],
      steps: [
        "Toma 3 incidentes recientes de tu app móvil y separa Error humano, Defecto en artefacto y Fallo observable.",
        "Asocia cada caso con al menos 2 de los 7 principios ISTQB para justificar priorización de riesgo.",
      ],
      deliverable: "Tabla de triage con cadena causal + nota de comunicación al PO.",
    },
    assessmentPrompt: "Un PO pide garantizar 0 bugs ejecutando todas las combinaciones. Responde en máximo 200 palabras usando 3 principios ISTQB y explica error, defecto y fallo.",
    rubricCriteria: [
      { id: "m1-c1", label: "Cadena Error-Defecto-Fallo", weightPercent: 35, passingStandard: "Distingue los conceptos con un ejemplo concreto.", source: "ISTQB CTFL 1.2.3" },
      { id: "m1-c2", label: "Aplicación de principios", weightPercent: 40, passingStandard: "Cita y aplica al menos 3 principios.", source: "ISTQB CTFL 1.3" },
      { id: "m1-c3", label: "Testing vs. depuración", weightPercent: 25, passingStandard: "Separa evaluación del software de la corrección de causas.", source: "ISTQB CTFL 1.1.2" },
    ],
  },
  {
    id: "ctfl-v4-m2-sdlc",
    title: "Testing a lo Largo del SDLC y Shift-Left",
    objectives: ["Ubicar niveles de prueba", "Diferenciar tipos de prueba", "Aplicar Shift-Left"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 2",
    coreConcept: "El testing acompaña cada actividad del SDLC y debe comenzar temprano.",
    mentalModel: "Pirámide de riesgo y feedback rápido.",
    realWorldExample: "Revisar criterios de aceptación antes de escribir el checkout evita retrabajo E2E.",
    commonMistake: "Confundir re-testing de confirmación con regresión.",
    actionableLab: {
      title: "Shift-Left + Smoke Regression en Playwright/TypeScript",
      durationMinutes: 25,
      stack: ["Playwright", "TypeScript", "CI/CD"],
      steps: [
        "Audita 1 historia de usuario antes de desarrollo y redacta 3 criterios de aceptación testeables.",
        "Separa 1 test de confirmación puntual y 3 tests de regresión críticos etiquetados @smoke.",
      ],
      deliverable: "Checklist Shift-Left + spec etiquetado con confirmación vs. regresión.",
    },
    assessmentPrompt: "Corrigieron un bug de intereses en pagos. Diseña una estrategia con nivel inicial, confirmación vs. regresión y una acción Shift-Left.",
    rubricCriteria: [
      { id: "m2-c1", label: "Niveles de prueba", weightPercent: 35, passingStandard: "Prioriza niveles rápidos y aislados antes de E2E.", source: "ISTQB CTFL 2.2.1" },
      { id: "m2-c2", label: "Confirmación y regresión", weightPercent: 35, passingStandard: "Separa re-testing del alcance de regresión.", source: "ISTQB CTFL 2.2.3" },
      { id: "m2-c3", label: "Shift-Left", weightPercent: 30, passingStandard: "Propone una práctica temprana concreta.", source: "ISTQB CTFL 2.1.5" },
    ],
  },
  {
    id: "ctfl-v4-m3-static",
    title: "Testing Estático y Revisiones",
    objectives: ["Identificar defectos estáticos", "Diferenciar tipos de revisión", "Aplicar roles formales"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 3",
    coreConcept: "El testing estático evalúa productos de trabajo sin ejecutar el software.",
    mentalModel: "Inspección de planos antes de construir.",
    realWorldExample: "SonarQube detecta secretos y una revisión técnica descubre estados de error ausentes.",
    commonMistake: "Usar revisión formal para evaluar el desempeño personal del autor.",
    actionableLab: {
      title: "Análisis estático (ESLint/TS/MobSF) + revisión técnica de PR",
      durationMinutes: 20,
      stack: ["TypeScript", "ESLint", "MobSF"],
      steps: [
        "Ejecuta tsc --noEmit + lint y detecta al menos 2 defectos estáticos sin correr la app.",
        "Redacta una guía de revisión formal de 4 roles (moderador, autor, revisores, escriba) para un RFC.",
      ],
      deliverable: "Checklist de revisión técnica + reporte de hallazgos estáticos.",
    },
    assessmentPrompt: "Diseña un plan con una herramienta estática y una revisión formal, roles clave y dos defectos propios del enfoque.",
    rubricCriteria: [
      { id: "m3-c1", label: "Análisis vs. revisión", weightPercent: 30, passingStandard: "Asigna herramientas al código y revisión humana a artefactos.", source: "ISTQB CTFL 3.1.2" },
      { id: "m3-c2", label: "Tipo de revisión y roles", weightPercent: 40, passingStandard: "Define tipo, moderador, autor, revisores y escriba.", source: "ISTQB CTFL 3.2" },
      { id: "m3-c3", label: "Defectos estáticos", weightPercent: 30, passingStandard: "Cita al menos dos defectos difíciles de hallar dinámicamente.", source: "ISTQB CTFL 3.1.3" },
    ],
  },
  {
    id: "ctfl-v4-m4-blackbox",
    title: "Técnicas de Caja Negra",
    objectives: ["Diseñar particiones válidas e inválidas", "Aplicar BVA", "Modelar tablas de decisión"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 4.2",
    coreConcept: "Las técnicas derivan casos desde especificaciones sin inspeccionar código.",
    mentalModel: "Comprimir el espacio de pruebas y probar los límites.",
    realWorldExample: "Para $10.000–$5.000.000, BVA prueba 9.999, 10.000, 5.000.000 y 5.000.001.",
    commonMistake: "Crear casos redundantes dentro de una misma partición.",
    actionableLab: {
      title: "Tests parametrizados EP + 2/3-value BVA en TypeScript",
      durationMinutes: 25,
      stack: ["TypeScript", "Vitest", "Playwright"],
      steps: [
        "Modela el rango de compra [$10.000, $200.000] con particiones válidas/inválidas y límites BVA.",
        "Implementa un test.each en Vitest cubriendo todos los límites adyacentes y la tabla de decisión reducida.",
      ],
      deliverable: "Archivo de tests parametrizados con 100% cobertura de fronteras BVA.",
    },
    assessmentPrompt: "Compra $50.000–$200.000 con Prime o >$200.000 obtiene envío gratis. Menos de $10.000 se rechaza. Da particiones, BVA de 2 valores y tabla reducida.",
    rubricCriteria: [
      { id: "m4-c1", label: "Particiones", weightPercent: 35, passingStandard: "Define particiones completas, válidas e inválidas.", source: "ISTQB CTFL 4.2.1" },
      { id: "m4-c2", label: "BVA de 2 valores", weightPercent: 35, passingStandard: "Incluye los límites adyacentes críticos.", source: "ISTQB CTFL 4.2.2" },
      { id: "m4-c3", label: "Tabla de decisión", weightPercent: 30, passingStandard: "Combina monto y Prime con acciones consistentes.", source: "ISTQB CTFL 4.2.3" },
    ],
  },
  {
    id: "ctfl-v4-m5-whitebox-exp",
    title: "Caja Blanca y Técnicas basadas en Experiencia",
    objectives: ["Calcular cobertura", "Comprender subsunción", "Diseñar testing exploratorio"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapters 4.3–4.4",
    coreConcept: "La caja blanca mide código recorrido; la experiencia complementa especificaciones incompletas.",
    mentalModel: "Mapa vs. terreno: caminos medidos frente a riesgos explorados.",
    realWorldExample: "Un if sin else puede lograr 100% sentencias y solo 50% ramas.",
    commonMistake: "Tratar exploración como clics aleatorios sin charter.",
    actionableLab: {
      title: "Cobertura de ramas + Test Charter móvil de 25 min",
      durationMinutes: 25,
      stack: ["TypeScript", "Appium / Dispositivo Real", "Exploratory QA"],
      steps: [
        "Revisa una función con if sin else y escribe el caso faltante para subir Branch Coverage al 100%.",
        "Ejecuta un Test Charter acotado sobre cortes de red y revocación de permisos en dispositivo real.",
      ],
      deliverable: "Test unitario de rama implícita + notas del Test Charter con hallazgos.",
    },
    assessmentPrompt: "Explica sentencias vs. ramas y diseña un Test Charter de 45 minutos para red y permisos en app móvil.",
    rubricCriteria: [
      { id: "m5-c1", label: "Cobertura", weightPercent: 40, passingStandard: "Explica la subsunción y las ramas implícitas.", source: "ISTQB CTFL 4.3" },
      { id: "m5-c2", label: "Test Charter", weightPercent: 35, passingStandard: "Define objetivo, alcance, duración y riesgo.", source: "ISTQB CTFL 4.4.2" },
      { id: "m5-c3", label: "Complementariedad", weightPercent: 25, passingStandard: "Justifica combinar técnicas según especificación y riesgo.", source: "ISTQB CTFL 4.4" },
    ],
  },
];

const roadmapIdByTrackModuleId: Record<string, string> = {
  "istqb-ctfl-1": "ctfl-v4-m1-fundamentals",
  "istqb-ctfl-2": "ctfl-v4-m4-blackbox",
  "istqb-ctfl-3": "ctfl-v4-m5-whitebox-exp",
};

export function findIstqbRoadmapModule(
  moduleId: string
): AuditedRoadmapModule | undefined {
  const roadmapId = roadmapIdByTrackModuleId[moduleId] ?? moduleId;
  return istqbCtflV4Roadmap.find((module) => module.id === roadmapId);
}

export function toIstqbLearningModule(roadmapModule: AuditedRoadmapModule): Module {
  return {
    id: roadmapModule.id,
    title: roadmapModule.title,
    subtitle: roadmapModule.source,
    cognitiveLevel: "K2–K3",
    objectives: roadmapModule.objectives,
    officialResources: [
      {
        title: roadmapModule.source,
        url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      },
    ],
    theoryMarkdown: [
      `### Concepto\n${roadmapModule.coreConcept}`,
      `### Modelo mental\n${roadmapModule.mentalModel}`,
      `### Ejemplo aplicado\n${roadmapModule.realWorldExample}`,
      `### Error común\n${roadmapModule.commonMistake}`,
    ].join("\n\n"),
    examples: [
      { label: "Ejemplo aplicado", output: roadmapModule.realWorldExample },
    ],
    actionableLab: roadmapModule.actionableLab,
    assessmentPrompt: roadmapModule.assessmentPrompt,
    rubricCriteria: roadmapModule.rubricCriteria,
  };
}
