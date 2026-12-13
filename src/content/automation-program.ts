export interface ProgramSession {
  id: string;
  code: string;
  title: string;
  audience?: "J" | "SS" | "J + SS";
  topics: string[];
  tools: string[];
  learningObjectives?: string[];
  practicalExercise?: string;
  deliverables?: string[];
  expectedOutcome?: string;
  prepChecklist: Array<{ id: string; label: string }>;
  moodleMaterials?: Array<{ id: string; label: string }>;
}

export interface ProgramModule {
  id: string;
  number: number;
  code: string;
  title: string;
  subtitle: string;
  durationNote?: string;
  certificationTier: "Junior" | "Semi-Senior";
  sessions: ProgramSession[];
}

export interface AutomationProgramData {
  id: string;
  title: string;
  stack: string[];
  modality: string;
  sessionFormat: {
    durationMinutes: number;
    breakdown: Array<{ minutes: string; phase: string }>;
  };
  sharedTools: string[];
  lmsStructure: {
    mapping: string[];
    sessionIncludes: string[];
    evaluations: string[];
    certifications: Array<{ level: string; requirement: string }>;
  };
  modules: ProgramModule[];
}

export const AUTOMATION_PROGRAM: AutomationProgramData = {
  id: "corporate-qa-automation",
  title: "Programa Corporativo de Automatización de Pruebas",
  stack: ["Java", "Serenity BDD", "Screenplay", "Gradle", "Appium", "CI/CD"],
  modality: "Reuniones sincrónicas (Teams) + Curso estructurado (LMS / Moodle)",
  sessionFormat: {
    durationMinutes: 60,
    breakdown: [
      { minutes: "10 min", phase: "Concepto" },
      { minutes: "30 min", phase: "Demo / práctica guiada" },
      { minutes: "15 min", phase: "Ejercicio" },
      { minutes: "5 min", phase: "Cierre" },
    ],
  },
  sharedTools: [
    "Microsoft Teams (reunión principal y chat Q&A)",
    "Teams / Microsoft Whiteboard (diagramas)",
    "Copilot para Teams (resumen automático y notas)",
    "Grabación de sesión para repaso",
    "GitHub / GitLab (repositorio base)",
    "Miro / FigJam (arquitectura y flujos)",
    "Documentación viva (Mastery Hub / Confluence)",
  ],
  lmsStructure: {
    mapping: ["Tema = Módulo", "Sesión = Actividad"],
    sessionIncludes: [
      "Recurso técnico (Markdown / PDF)",
      "Repositorio o branch de práctica",
      "Actividad práctica entregable",
      "Foro de reflexión",
      "Checklist de entrega",
    ],
    evaluations: [
      "Repositorio Git funcional y limpio",
      "Documento técnico corto (1–2 páginas)",
      "Evidencia de ejecución (screenshots / reportes Serenity)",
    ],
    certifications: [
      { level: "Junior", requirement: "Módulos 1–4 completos + Proyecto Simplificado" },
      {
        level: "Semi-Senior",
        requirement: "Módulos 1–7 completos + Proyecto Final Integrador (3 capas)",
      },
    ],
  },
  modules: [
    {
      id: "prog-m1",
      number: 1,
      code: "Módulo 1",
      title: "Fundamentos de Automatización",
      subtitle: "Criterio de ROI, antipatrones, CI/CD, entorno y anatomía Screenplay",
      certificationTier: "Junior",
      sessions: [
        {
          id: "prog-s-1-1",
          code: "1.1",
          title: "Qué automatizar y qué no",
          audience: "J + SS",
          topics: [
            "Pirámide de automatización real",
            "ROI y valor de negocio",
            "Casos NO automatizables",
          ],
          tools: ["Teams Whiteboard", "Miro", "Copilot (resumen de decisiones)"],
          prepChecklist: [
            { id: "p-1-1-1", label: "Casos de prueba reales (10–15)" },
            {
              id: "p-1-1-2",
              label: "Plantilla de decisión (automatizar ahora / después / nunca)",
            },
            { id: "p-1-1-3", label: "Slide simple de pirámide QA" },
          ],
        },
        {
          id: "prog-s-1-2",
          code: "1.2",
          title: "Manual vs automatizado vs mal automatizado",
          audience: "J + SS",
          topics: [
            "Anti-patrones comunes",
            "Falsos positivos / negativos",
            "Deuda técnica en automatización",
          ],
          tools: ["IntelliJ IDEA", "GitHub (repo ejemplos)", "Copilot (análisis de smells)"],
          prepChecklist: [
            { id: "p-1-2-1", label: "2–3 scripts mal hechos" },
            { id: "p-1-2-2", label: "1 script correcto de referencia" },
            { id: "p-1-2-3", label: "Checklist de smells" },
          ],
        },
        {
          id: "prog-s-1-3",
          code: "1.3",
          title: "Automatización dentro de QA y CI/CD",
          audience: "J + SS",
          topics: [
            "QA vs Testing vs Automatización",
            "Estrategias de ejecución",
            "Smoke / regresión / nightly",
          ],
          tools: ["Miro (pipeline)", "Teams Whiteboard", "Copilot (resumen estratégico)"],
          prepChecklist: [
            { id: "p-1-3-1", label: "Diagrama de pipeline" },
            { id: "p-1-3-2", label: "Ejemplo real de ejecución por ambiente" },
          ],
        },
        {
          id: "prog-s-1-4",
          code: "1.4",
          title: "Setup del entorno",
          audience: "J + SS",
          topics: ["JDK, Gradle, IntelliJ", "Primer test", "Reporte Serenity"],
          tools: ["IntelliJ IDEA", "Gradle", "Serenity Reports"],
          prepChecklist: [
            { id: "p-1-4-1", label: "Repo base probado el mismo día" },
            { id: "p-1-4-2", label: "README claro" },
            { id: "p-1-4-3", label: "Build funcionando" },
          ],
        },
        {
          id: "prog-s-1-5",
          code: "1.5",
          title: "Anatomía del framework",
          audience: "J + SS",
          topics: [
            "Screenplay layers",
            "Separación de responsabilidades",
            "Configuración por ambientes",
          ],
          tools: ["IntelliJ IDEA", "Miro (arquitectura)"],
          prepChecklist: [
            { id: "p-1-5-1", label: "Diagrama Screenplay" },
            { id: "p-1-5-2", label: "Proyecto limpio base" },
          ],
        },
      ],
    },
    {
      id: "prog-m2",
      number: 2,
      code: "Módulo 2",
      title: "Automatización Web",
      subtitle: "DOM, XPath/CSS, localizadores, Screenplay Pattern, waits y responsive",
      certificationTier: "Junior",
      sessions: [
        {
          id: "prog-s-2-1",
          code: "2.1",
          title: "DOM y DevTools",
          audience: "J + SS",
          topics: ["DOM tree", "Renderizado", "DevTools"],
          tools: ["Chrome DevTools", "Teams Screen Share"],
          prepChecklist: [
            { id: "p-2-1-1", label: "Página real de ejemplo" },
            { id: "p-2-1-2", label: "Flujo de login" },
          ],
        },
        {
          id: "prog-s-2-2",
          code: "2.2",
          title: "XPath y CSS Selectors",
          audience: "J + SS",
          topics: ["XPath básico / avanzado", "CSS selectors", "Performance"],
          tools: ["Chrome DevTools", "SelectorHub (solo aprendizaje)"],
          prepChecklist: [
            { id: "p-2-2-1", label: "Elementos complejos" },
            { id: "p-2-2-2", label: "Ejemplos buenos/malos" },
          ],
        },
        {
          id: "prog-s-2-3",
          code: "2.3",
          title: "Estrategia de localizadores",
          audience: "J + SS",
          topics: ["data-testid", "Evitar fragilidad", "Estándares corporativos"],
          tools: ["Confluence / Docs", "Copilot (documentación)"],
          prepChecklist: [
            { id: "p-2-3-1", label: "Documento base de estrategia de selectores" },
          ],
        },
        {
          id: "prog-s-2-4",
          code: "2.4",
          title: "Screenplay Pattern",
          audience: "J + SS",
          topics: ["Actors, Tasks, Questions", "Legibilidad", "Reutilización"],
          tools: ["IntelliJ IDEA", "GitHub"],
          prepChecklist: [{ id: "p-2-4-1", label: "Ejemplo Screenplay completo" }],
        },
        {
          id: "prog-s-2-5",
          code: "2.5",
          title: "Waits y sincronización",
          audience: "J + SS",
          topics: ["Implicit vs Explicit", "Custom waits", "Anti-flaky"],
          tools: ["IntelliJ IDEA", "Copilot (análisis de waits)"],
          prepChecklist: [
            { id: "p-2-5-1", label: "Caso async con spinner" },
            { id: "p-2-5-2", label: "Ejemplo con sleep (para refactor)" },
          ],
        },
        {
          id: "prog-s-2-6",
          code: "2.6",
          title: "Responsive Web",
          audience: "J + SS",
          topics: ["Breakpoints", "Viewports", "DOM variante"],
          tools: ["Chrome DevTools", "Selenium"],
          prepChecklist: [{ id: "p-2-6-1", label: "3 viewports definidos" }],
        },
        {
          id: "prog-s-2-7",
          code: "2.7",
          title: "Proyecto Web",
          audience: "J + SS",
          topics: ["Flujo completo", "Reportes", "Calidad de código"],
          tools: ["Serenity Reports", "GitHub"],
          prepChecklist: [
            { id: "p-2-7-1", label: "Flujo E2E definido" },
            { id: "p-2-7-2", label: "Criterios de aceptación" },
          ],
        },
      ],
    },
    {
      id: "prog-m3",
      number: 3,
      code: "Módulo 3",
      title: "Automatización Mobile",
      subtitle: "Apps nativas/híbridas, Appium setup, contextos WebView y proyecto Android/iOS",
      certificationTier: "Junior",
      sessions: [
        {
          id: "prog-s-3-1",
          code: "3.1",
          title: "Tipos de apps",
          audience: "J + SS",
          topics: ["Nativa / Web / Híbrida", "Estrategias"],
          tools: ["Appium Inspector", "Teams Screen Share"],
          prepChecklist: [{ id: "p-3-1-1", label: "3 apps de ejemplo" }],
        },
        {
          id: "prog-s-3-2",
          code: "3.2",
          title: "Appium setup",
          audience: "J + SS",
          topics: ["Capabilities", "Emuladores", "Inspector"],
          tools: ["Appium", "Android Studio"],
          prepChecklist: [
            { id: "p-3-2-1", label: "Emulador listo" },
            { id: "p-3-2-2", label: "App instalada" },
          ],
        },
        {
          id: "prog-s-3-3",
          code: "3.3",
          title: "Contextos y webviews",
          audience: "J + SS",
          topics: ["NATIVE / WEBVIEW", "Debugging"],
          tools: ["Appium Inspector", "Chrome Remote Debug"],
          prepChecklist: [{ id: "p-3-3-1", label: "App híbrida funcional" }],
        },
        {
          id: "prog-s-3-4",
          code: "3.4",
          title: "Proyecto Mobile",
          audience: "J + SS",
          topics: ["Flujo completo", "Android + iOS"],
          tools: ["Serenity + Appium"],
          prepChecklist: [{ id: "p-3-4-1", label: "Flujo híbrido definido" }],
        },
      ],
    },
    {
      id: "prog-m4",
      number: 4,
      code: "Módulo 4",
      title: "Automatización de APIs",
      subtitle: "Estrategia API vs UI, REST/Auth, Serenity REST, Contratos Pact/Schema y proyecto",
      certificationTier: "Junior",
      sessions: [
        {
          id: "prog-s-4-1",
          code: "4.1",
          title: "Estrategia API",
          audience: "J + SS",
          topics: ["API vs UI", "Cobertura"],
          tools: ["Miro", "Postman"],
          prepChecklist: [{ id: "p-4-1-1", label: "Flujo mapeado UI/API" }],
        },
        {
          id: "prog-s-4-2",
          code: "4.2",
          title: "REST y Postman",
          audience: "J + SS",
          topics: ["HTTP", "Status codes", "Auth"],
          tools: ["Postman / Insomnia"],
          prepChecklist: [
            { id: "p-4-2-1", label: "API estable" },
            { id: "p-4-2-2", label: "Tokens válidos" },
          ],
        },
        {
          id: "prog-s-4-3",
          code: "4.3",
          title: "Automatización API",
          audience: "J + SS",
          topics: ["Serenity REST", "JSONPath"],
          tools: ["IntelliJ IDEA", "Serenity REST"],
          prepChecklist: [{ id: "p-4-3-1", label: "Endpoints CRUD" }],
        },
        {
          id: "prog-s-4-4",
          code: "4.4",
          title: "Contratos y schemas",
          audience: "J + SS",
          topics: ["Cuándo sí / no", "Pact vs Schema"],
          tools: ["Pact", "JSON Schema"],
          prepChecklist: [{ id: "p-4-4-1", label: "Caso real para contrato" }],
        },
        {
          id: "prog-s-4-5",
          code: "4.5",
          title: "Proyecto API",
          audience: "J + SS",
          topics: ["Flujo completo", "Validaciones"],
          tools: ["Serenity Reports"],
          prepChecklist: [{ id: "p-4-5-1", label: "Flujo negocio API" }],
        },
      ],
    },
    {
      id: "prog-m5",
      number: 5,
      code: "Módulo 5",
      title: "Escalabilidad, Adherencias y Resultados",
      subtitle: "Arquitectura modular, test data, paralelismo en CI/CD, reportes y code review",
      certificationTier: "Semi-Senior",
      sessions: [
        {
          id: "prog-s-5-1",
          code: "5.1",
          title: "Escalabilidad y arquitectura",
          audience: "SS",
          topics: ["Diseño modular vs monolítico", "Mantenibilidad multi-equipo"],
          tools: ["IntelliJ IDEA", "Miro"],
          prepChecklist: [{ id: "p-5-1-1", label: "Ejemplo monolítico vs modular" }],
        },
        {
          id: "prog-s-5-2",
          code: "5.2",
          title: "Test data y estabilidad",
          audience: "SS",
          topics: ["Aislamiento de datos", "Estrategias de seeding y cleanup"],
          tools: ["Serenity", "APIs de setup"],
          prepChecklist: [{ id: "p-5-2-1", label: "Estrategia de datos" }],
        },
        {
          id: "prog-s-5-3",
          code: "5.3",
          title: "CI/CD y paralelismo",
          audience: "SS",
          topics: ["Pipelines paralelos", "Sharding y control de tiempos"],
          tools: ["GitHub Actions / GitLab CI / AzDO"],
          prepChecklist: [{ id: "p-5-3-1", label: "Pipeline base" }],
        },
        {
          id: "prog-s-5-4",
          code: "5.4",
          title: "Comunicación de resultados",
          audience: "SS",
          topics: ["Reportes ejecutivos", "Análisis de causa raíz en fallos"],
          tools: ["Serenity Reports"],
          prepChecklist: [{ id: "p-5-4-1", label: "Reporte con fallas reales" }],
        },
        {
          id: "prog-s-5-5",
          code: "5.5",
          title: "Adherencias y code review",
          audience: "SS",
          topics: ["Estándares de código", "Revisiones de PR efectivas"],
          tools: ["GitHub / GitLab PRs"],
          prepChecklist: [
            { id: "p-5-5-1", label: "Checklist corporativo" },
            { id: "p-5-5-2", label: "PR de ejemplo" },
          ],
          moodleMaterials: [
            { id: "m-5-5-1", label: 'Foro: "Mejores prácticas de review"' },
            { id: "m-5-5-2", label: 'Checklist: "Sé hacer code review"' },
          ],
        },
      ],
    },
    {
      id: "prog-m6",
      number: 6,
      code: "Módulo 6",
      title: "POC, Estimaciones y Adaptabilidad",
      subtitle: "Evaluación objetiva de frameworks, estimación por componentes y migración de conocimiento",
      durationNote: "3 sesiones · Enfoque Semi-Senior",
      certificationTier: "Semi-Senior",
      sessions: [
        {
          id: "prog-s-6-1",
          code: "6.1",
          title: "POC y evaluación de frameworks",
          audience: "SS",
          topics: [
            "Metodología de POC efectivo",
            "Criterios de evaluación (curva de aprendizaje, comunidad, soporte)",
            "Matriz de decisión",
          ],
          learningObjectives: [
            "Diseñar POC (Proof of Concept) estructurado",
            "Evaluar frameworks con criterios objetivos",
            "Presentar resultados a stakeholders",
          ],
          tools: ["Playwright", "Cypress", "WebdriverIO", "Excalidraw (matriz)"],
          practicalExercise:
            "Crear POC básico con el mismo test en Playwright y Cypress, comparar debugging/reportes y construir matriz de decisión.",
          deliverables: [
            "POCs funcionales",
            "Matriz comparativa",
            "Recomendación justificada",
          ],
          expectedOutcome: "Criterio técnico objetivo para recomendar frameworks.",
          prepChecklist: [
            { id: "p-6-1-1", label: "Guía de POC paso a paso" },
            { id: "p-6-1-2", label: "Template de matriz de decisión" },
            { id: "p-6-1-3", label: "Criterios de evaluación" },
            { id: "p-6-1-4", label: "Ejemplos de presentación a stakeholders" },
          ],
          moodleMaterials: [
            { id: "m-6-1-1", label: 'PDF "POC efectivos: Metodología"' },
            { id: "m-6-1-2", label: "Templates de POC" },
            { id: "m-6-1-3", label: 'Actividad: "Compara 2 frameworks"' },
            { id: "m-6-1-4", label: 'Foro: "¿Qué framework elegiste y por qué?"' },
            { id: "m-6-1-5", label: 'Checklist: "Mi POC es objetivo"' },
          ],
        },
        {
          id: "prog-s-6-2",
          code: "6.2",
          title: "Estimaciones realistas",
          audience: "SS",
          topics: [
            "Modelo de estimación por componentes",
            "Factores: complejidad técnica, estabilidad, conocimiento del equipo",
            "Buffers y riesgos",
          ],
          learningObjectives: [
            "Estimar esfuerzo de automatización por componentes",
            "Identificar riesgos y dependencias",
            "Comunicar estimaciones a gerencia",
          ],
          tools: ["Excel / Google Sheets", "Miro (planning poker)", "ProjectLibre"],
          practicalExercise:
            "Estimar un proyecto de 20 casos (mix Web, Mobile y API) incluyendo setup, desarrollo y estabilización.",
          deliverables: [
            "Modelo de estimación",
            "Cronograma",
            "Documento de riesgos",
          ],
          expectedOutcome: "Estimaciones realistas y defendibles frente a gerencia.",
          prepChecklist: [
            { id: "p-6-2-1", label: "Template de estimación" },
            { id: "p-6-2-2", label: "Casos de estudio reales" },
            { id: "p-6-2-3", label: "Guía de factores de complejidad" },
            { id: "p-6-2-4", label: "Ejemplos de comunicación" },
          ],
          moodleMaterials: [
            { id: "m-6-2-1", label: 'PDF "Estimaciones de automatización"' },
            { id: "m-6-2-2", label: "Template de estimación" },
            { id: "m-6-2-3", label: 'Actividad: "Estima este proyecto"' },
            { id: "m-6-2-4", label: 'Foro: "¿Cómo mejoras tus estimaciones?"' },
            { id: "m-6-2-5", label: 'Checklist: "Mis estimaciones son realistas"' },
          ],
        },
        {
          id: "prog-s-6-3",
          code: "6.3",
          title: "Adaptabilidad a otros frameworks",
          audience: "SS",
          topics: [
            "Conceptos universales (DOM, waits, patterns)",
            "Diferencias de ecosistema",
            "Decisión basada en contexto",
          ],
          learningObjectives: [
            "Identificar conceptos transferibles entre frameworks",
            "Migrar conocimiento a Playwright, Cypress y WebdriverIO",
            "Decidir herramienta según contexto",
          ],
          tools: ["Playwright", "Cypress", "WebdriverIO"],
          practicalExercise:
            "Migrar un test simple de Serenity a Playwright y Cypress/WDIO documentando diferencias y similitudes.",
          deliverables: [
            "Tests funcionales en 2 frameworks",
            "Documento comparativo",
            "Guía de migración",
          ],
          expectedOutcome: "Mapa mental de conceptos transferibles entre ecosistemas.",
          prepChecklist: [
            { id: "p-6-3-1", label: "Test de ejemplo en Serenity" },
            { id: "p-6-3-2", label: "Setup básico de otros frameworks" },
            { id: "p-6-3-3", label: "Guía de diferencias" },
            { id: "p-6-3-4", label: "Tabla de decisión" },
          ],
          moodleMaterials: [
            { id: "m-6-3-1", label: 'PDF "Frameworks: Guía comparativa"' },
            { id: "m-6-3-2", label: "Ejemplos en múltiples frameworks" },
            { id: "m-6-3-3", label: 'Actividad: "Migra tu conocimiento"' },
            { id: "m-6-3-4", label: 'Foro: "¿Qué framework te sorprendió?"' },
            {
              id: "m-6-3-5",
              label: 'Checklist: "Puedo adaptarme a cualquier framework"',
            },
          ],
        },
      ],
    },
    {
      id: "prog-m7",
      number: 7,
      code: "Módulo 7",
      title: "IA y Record & Play",
      subtitle: "Uso responsable de copilotos de IA y refactorización de grabaciones a Screenplay",
      durationNote: "2 sesiones · J + SS",
      certificationTier: "Semi-Senior",
      sessions: [
        {
          id: "prog-s-7-1",
          code: "7.1",
          title: "IA como copiloto técnico",
          audience: "J + SS",
          topics: [
            "Tareas apropiadas: ejemplos, refactor, análisis de errores",
            "Tareas inapropiadas: diseño sin comprensión, debugging ciego",
            "Validación humana siempre necesaria",
          ],
          learningObjectives: [
            "Usar IA para generación de ejemplos y refactorización controlada",
            "Identificar tareas que NO delegar a IA",
            "Validar rigurosamente código generado por IA",
          ],
          tools: ["GitHub Copilot", "ChatGPT", "Claude", "Codeium", "Tabnine"],
          practicalExercise:
            "Generar 5 casos de prueba desde user story, refactorizar código legacy y analizar stacktrace validando cada salida con criterio humano.",
          deliverables: [
            "Casos generados + versión revisada",
            "Análisis de qué funcionó y qué no",
            "Guía de uso responsable",
          ],
          expectedOutcome: "Flujo de trabajo con IA sin perder criterio de ingeniería.",
          prepChecklist: [
            { id: "p-7-1-1", label: "User stories de ejemplo" },
            { id: "p-7-1-2", label: "Código legacy para refactor" },
            { id: "p-7-1-3", label: "Stacktraces reales" },
            { id: "p-7-1-4", label: "Guía de validación de código IA" },
          ],
          moodleMaterials: [
            { id: "m-7-1-1", label: 'PDF "IA en automatización: Guía responsable"' },
            { id: "m-7-1-2", label: "Ejemplos de prompts efectivos" },
            { id: "m-7-1-3", label: 'Actividad: "Usa IA, valida como experto"' },
            { id: "m-7-1-4", label: 'Foro: "¿Qué te generó la IA hoy?"' },
            { id: "m-7-1-5", label: 'Checklist: "Uso IA responsablemente"' },
          ],
        },
        {
          id: "prog-s-7-2",
          code: "7.2",
          title: "Record & Play: Uso correcto",
          audience: "J + SS",
          topics: [
            "Cuándo usar: localizadores iniciales y exploración",
            "Cuándo NO usar: como base del framework",
            "Por qué el código autogenerado no es mantenible",
          ],
          learningObjectives: [
            "Usar record/play para exploración inicial",
            "Entender por qué no sustituye arquitectura",
            "Refactorizar código grabado a Screenplay",
          ],
          tools: ["Appium Inspector", "Selenium IDE", "Katalon Recorder"],
          practicalExercise:
            "Grabar flujo con Appium Inspector o Selenium IDE, auditar el código generado y refactorizarlo a Screenplay.",
          deliverables: [
            "Código grabado (antes)",
            "Código refactorizado (después)",
            "Análisis de diferencias",
          ],
          expectedOutcome: "Uso productivo de record/play como apoyo exploratorio.",
          prepChecklist: [
            { id: "p-7-2-1", label: "Guía de Appium Inspector" },
            { id: "p-7-2-2", label: "Flujo para grabar" },
            { id: "p-7-2-3", label: "Ejemplos de código mal generado" },
            { id: "p-7-2-4", label: "Template de refactorización" },
          ],
          moodleMaterials: [
            { id: "m-7-2-1", label: 'PDF "Record & Play: Cuándo y cómo"' },
            { id: "m-7-2-2", label: 'Video: "De grabación a código profesional"' },
            { id: "m-7-2-3", label: "Ejemplos de refactorización" },
            { id: "m-7-2-4", label: 'Actividad: "Graba, refactoriza, aprende"' },
            { id: "m-7-2-5", label: 'Foro: "¿Usas record/play?"' },
            { id: "m-7-2-6", label: 'Checklist: "Sé cuándo usar record/play"' },
          ],
        },
      ],
    },
    {
      id: "prog-m8",
      number: 8,
      code: "Módulo 8",
      title: "Proyecto Final Integrador",
      subtitle: "Asignación evaluable multi-capa con Screenplay, CI/CD, reportes y ADR",
      durationNote: "No presencial · Evaluación integradora",
      certificationTier: "Semi-Senior",
      sessions: [
        {
          id: "prog-s-8-1",
          code: "8.1",
          title: "Proyecto Final Integrador (Junior y Semi-Senior)",
          audience: "J + SS",
          topics: [
            "Junior: 1 capa principal + APIs de soporte (mínimo 8 escenarios + GitHub Actions básico + README)",
            "Semi-Senior: 3 capas integradas Web + Mobile + API (mínimo 15 escenarios con edge cases + pipeline paralelo multi-ambiente + ADR)",
            "Screenplay consistente en todas las capas y reportes Serenity profesionales",
          ],
          learningObjectives: [
            "Demostrar dominio de automatización multi-capa",
            "Aplicar Screenplay correctamente",
            "Documentar decisiones técnicas (ADR)",
            "Generar reportes profesionales en CI/CD",
          ],
          tools: ["Java + Serenity BDD", "Appium", "GitHub Actions", "ADR Template"],
          deliverables: [
            "Repositorio Git con suite multi-capa",
            "Pipeline CI/CD ejecutando en verde",
            "Reportes Serenity + Plantilla ADR documentada",
          ],
          prepChecklist: [
            { id: "p-8-1-1", label: "Rúbrica de evaluación" },
            { id: "p-8-1-2", label: "Repo base" },
            { id: "p-8-1-3", label: "Plantilla ADR" },
          ],
        },
      ],
    },
  ],
};
