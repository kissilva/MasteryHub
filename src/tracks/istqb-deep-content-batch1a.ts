import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 1A — ISTQB CTFL v4.0 Deep Educational Content (Chapters 1–3)
 * Strictly aligned with official ISTQB CTFL Syllabus v4.0 (Sections 1, 2, 3).
 * Official syllabus requirements are clearly distinguished from supplementary QA industry practices.
 */

export const ISTQB_CTFL_M1_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CTFL-v4.0-Ch1-Fundamentals",
  cognitiveLevel: "K2",
  officialSyllabusSource:
    "ISTQB Certified Tester Foundation Level (CTFL) Syllabus v4.0 — Chapter 1: Fundamentals of Testing (Sections 1.1, 1.2, 1.3)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Sin una base conceptual exacta, un QA Engineer negocia mal los riesgos con Product Owners, confunde depuración con testing y promete garantías imposibles ('0 bugs') que destruyen su credibilidad técnica.",
    problemItSolves:
      "Elimina la ambigüedad entre causas humanas, defectos en artefactos y fallos observables en producción, y entrega argumentos basados en principios oficiales para priorizar pruebas bajo restricciones reales de tiempo.",
    prerequisites: [
      "Conocimiento básico del ciclo de vida de desarrollo de software (requisitos, código, pruebas, despliegue).",
      "Comprensión elemental de qué es un incidente reportado por un usuario final.",
    ],
    expectedCompetencies: [
      "Clasificar con precisión Root Cause, Error, Defect y Failure en incidentes reales (K2).",
      "Distinguir Testing (dinámico/estático) frente a Debugging y Verification frente a Validation (K2).",
      "Aplicar los 7 principios de CTFL v4.0 para justificar decisiones de cobertura y riesgo ante stakeholders (K2).",
    ],
  },
  foundations: {
    formalDefinition:
      "Según ISTQB CTFL v4.0 (Sección 1.1), el testing de software es un conjunto de actividades para descubrir defectos y evaluar la calidad de los artefactos de software (objetos de prueba), integrando tanto pruebas dinámicas (ejecución) como estáticas (revisiones y análisis).",
    pedagogicalExplanation:
      "Piensa en el testing como un sistema de gestión de evidencia y riesgo, no como una 'cacería de bugs al final'. Un ser humano comete un error (Error/Mistake) por presión o ambigüedad; ese error deja una imperfección en un documento o código (Defect/Fault/Bug); cuando ese código se ejecuta bajo ciertas condiciones, el usuario observa un comportamiento incorrecto (Failure). El testing evalúa si el producto cumple su especificación (Verification) y si resuelve la necesidad real del usuario (Validation).",
    analogyOrMentalModel:
      "Cadena clínica: Causa Raíz (falta de protocolo) → Error humano (médico anota dosis equivocada) → Defecto (receta escrita incorrectamente) → Fallo (reacción adversa en el paciente). Testing diagnostica síntomas y audita la receta; Debugging es la intervención que corrige la causa en el código.",
    corePrinciples: [
      "1. Testing shows the presence, not the absence of defects.",
      "2. Exhaustive testing is impossible.",
      "3. Early testing saves time and money (Shift-Left).",
      "4. Defects cluster together (Pareto / concentración basada en riesgo).",
      "5. Tests wear out (en v3.1 se llamaba 'pesticide paradox').",
      "6. Testing is context dependent.",
      "7. Absence-of-defects fallacy (0 bugs no garantiza utilidad de negocio).",
    ],
    bilingualTerminology: [
      {
        en: "Error / Mistake",
        es: "Error humano / Equivocación",
        definition: "Acción humana que produce un resultado incorrecto.",
      },
      {
        en: "Defect / Fault / Bug",
        es: "Defecto / Falla en artefacto",
        definition:
          "Imperfección o deficiencia en un producto de trabajo (requisito, diseño, código) que puede causar un fallo.",
      },
      {
        en: "Failure",
        es: "Fallo observable",
        definition:
          "Evento en el que un componente o sistema no realiza una función requerida dentro de límites especificados.",
      },
      {
        en: "Root Cause",
        es: "Causa raíz",
        definition:
          "Razón fundamental que origina un problema o error; eliminarla previene recurrencia.",
      },
      {
        en: "Tests wear out",
        es: "Las pruebas se desgastan (CTFL v4.0)",
        definition:
          "Repetir los mismos casos de prueba deja de encontrar nuevos defectos en software que evoluciona.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Separar causa raíz de síntoma: ante un incidente, identifica primero el fallo observable (Failure), rastrea el artefacto defectuoso (Defect), identifica el error humano (Error) y documenta la causa organizacional o de proceso (Root Cause).",
      "Paso 2 — Clasificar la actividad: si ejecutas código para observar fallos, es Dynamic Testing; si revisas requisitos o corres un linter sin ejecutar, es Static Testing; si el desarrollador depura y corrige el código, es Debugging.",
      "Paso 3 — Aplicar Verification vs. Validation: verifica primero contra especificación ('¿construimos el producto correctamente?') y valida después contra el uso real ('¿construimos el producto correcto?').",
      "Paso 4 — Justificar prioridades con los 7 principios: cuando un PO pida 100% de combinaciones, cita Principio #2 (exhaustivo imposible) + #4 (agrupación de defectos) + #6 (contexto) para enfocar pruebas basadas en riesgo.",
    ],
    internalMechanisms:
      "En CTFL v4.0 no todos los fallos provienen de defectos de código: condiciones ambientales (fallo de hardware, pérdida de señal móvil, radiación) también pueden provocar un Failure sin un bug lógico previo. Tras el Debugging, QA siempre cierra el ciclo con Confirmation Testing (re-testing del fix) y Regression Testing (detección de efectos secundarios).",
    formulasOrRules: [
      "Root Cause → Error (humano) → Defect (en artefacto) → Failure (en ejecución).",
      "Debugging ≠ Testing · Confirmation Testing ≠ Regression Testing.",
    ],
    conceptRelationships: [
      "Conecta directamente con Capítulo 2 (Shift-Left aplica Principio #3 Early Testing).",
      "Conecta con Capítulo 3 (Testing Estático detecta Defectos directamente antes de que se vuelvan Failures).",
      "Conecta con Capítulo 4 (Las técnicas de caja negra resuelven el Principio #2: Testing exhaustivo es imposible).",
    ],
    limitationsAndExceptions: [
      "Incluso 100% de pruebas en verde NO prueba ausencia de defectos (Principio #1).",
      "Las pruebas de regresión repetitivas siguen siendo valiosas para detectar regresiones en código existente aunque sufran 'Tests wear out' para hallar defectos nuevos (Principio #5).",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "banking_fintech",
      scenario:
        "Un requisito de transferencias bancarias no especifica qué zona horaria usar para el límite diario. Un desarrollador usa hora local del servidor en lugar de UTC. A las 23:30 en Bogotá, el sistema permite transferir dos veces el límite diario.",
      reasoning:
        "Aplicamos la cadena causal CTFL v4.0 1.2.3: buscamos primero la razón de proceso (ausencia de estándar de zona horaria), luego la equivocación humana (asumir hora local), luego la imperfección en el código (`getHours()`) y finalmente el comportamiento observable por el cliente (doble transferencia).",
      solution:
        "Root Cause: requisito incompleto sin política UTC. Error: desarrollador asume hora local. Defect: uso de `getHours()` en el servicio de límites. Failure: el sistema autoriza el doble del límite diario a las 23:30.",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario:
        "En una app móvil de pagos iOS/Android, el equipo corre la misma suite automatizada de 120 pruebas Appium durante 6 sprints sin agregar casos nuevos. Todos los tests pasan, pero en producción los usuarios reportan fallos con tarjetas biométricas nuevas.",
      reasoning:
        "Evaluamos el incidente con los 7 principios: la suite existente verifica regresión sobre flujos antiguos, pero perdió efectividad para encontrar defectos en flujos nuevos (Principio #5: Tests wear out) y el equipo cayó en falsa seguridad (Principio #1).",
      solution:
        "Se aplica Principio #5 ('Tests wear out'): mantener la suite para regresión, pero diseñar nuevos casos basados en riesgo para biometría y complementar con pruebas exploratorias en dispositivos reales.",
    },
    {
      level: "advanced",
      domain: "apis_microservices",
      scenario:
        "Un microservicio de cotizaciones cumple al 100% su especificación OpenAPI y pasa todas las pruebas unitarias e integración sin un solo defecto técnico. Sin embargo, los clientes abandonan el flujo porque la API tarda 6 segundos en horas pico y no entrega tarifas en moneda local.",
      reasoning:
        "Separamos Verification (cumplimiento técnico contra la spec) de Validation (valor real para el negocio/usuario) e identificamos el Principio #7 (Absence-of-defects fallacy).",
      solution:
        "El sistema pasó Verification, pero falló Validation (Principio #7: falacia de ausencia de defectos). Aunque no haya defectos contra la spec actual, el producto no satisface las necesidades de rendimiento y negocio del usuario.",
    },
  ],
  misconceptions: [
    {
      mistake: "Decir que 'QA hace debugging cuando reproduce un bug en logs'.",
      whyItHappens:
        "En la práctica diaria QA suele inspeccionar logs y stack traces, lo que lleva a confundir análisis de fallo con depuración.",
      incorrectExample:
        "El tester ejecutó el caso, encontró el NullPointerException y realizó el debugging para entregar el reporte.",
      correctedExample:
        "El tester ejecutó testing dinámico para detectar y reportar el fallo; el desarrollador realizó debugging para localizar y corregir el defecto en el código.",
      examTrapNote:
        "Trampa clásica K2 en CTFL v4.0: cualquier opción que atribuya 'fix/remove the defect' al testing (en vez de debugging) es incorrecta.",
    },
    {
      mistake: "Usar 'paradoja del pesticida' como término actual sin conocer 'Tests wear out'.",
      whyItHappens:
        "Muchos bancos de preguntas antiguos en internet siguen basados en CTFL v3.1 (2018).",
      incorrectExample:
        "En CTFL v4.0 el principio #5 se llama oficialmente 'Pesticide paradox'.",
      correctedExample:
        "En CTFL v4.0 el principio #5 se renombró oficialmente a 'Tests wear out' (las pruebas se desgastan).",
      examTrapNote:
        "En exámenes v4.0 aparece 'Tests wear out'; si estudias con material v3.1 debes mapear ambos términos.",
    },
  ],
  comparisonOrVisualMarkdown: `| Dimensión | Dynamic Testing | Static Testing | Debugging |
| :--- | :--- | :--- | :--- |
| **¿Ejecuta el software?** | Sí | No | Sí (para aislar y corregir) |
| **¿Qué encuentra directamente?** | **Failures** (fallos observables) | **Defects** (en requisitos, diseño, código) | **Causa del fallo** y corrige el **Defect** |
| **Rol típico** | QA / Testers / Devs | QA, Devs, BAs, Arquitectos | Developers |`,
  practicalApplication: {
    title: "Auditoría causal y defensa de riesgo en 3 incidentes reales",
    environmentSetup:
      "Documento Markdown o hoja de triage (Jira/Notion) con acceso a 3 bugs históricos de tu proyecto móvil o API.",
    prerequisites: [
      "Tener 3 reportes de incidentes reales o de staging.",
      "Conocer la tabla Verification vs. Validation y los 7 principios CTFL v4.0.",
    ],
    commandsOrCode: `# Plantilla verificable de triage causal (guardar en triage-ctfl-ch1.md)
| Incidente | Root Cause | Error humano | Defect (artefacto) | Failure (observable) | Principios CTFL v4.0 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| INC-01 | Sin regla UTC | Asumir hora local | getHours() en billing.ts | Cobro doble 23:30 | #3 Shift-Left, #4 Clustering |`,
    expectedOutputs:
      "Tabla completa con 3 incidentes clasificados sin mezclar Defect con Failure y una nota ejecutiva <= 150 palabras para el PO.",
    verificationSteps: [
      "Verifica que cada fila describa un artefacto concreto en 'Defect' y un síntoma observable por usuario/sistema en 'Failure'.",
      "Confirma que la nota al PO no prometa '0 bugs' y cite explícitamente al menos 2 principios CTFL v4.0.",
    ],
    troubleshooting: [
      "Si 'Error' y 'Defect' dicen lo mismo: reescribe 'Error' como acción humana ('olvidó validar...') y 'Defect' como artefacto ('falta cláusula if en línea 42').",
      "Si no encuentras 'Root Cause': pregunta '¿por qué ocurrió este error?' dos veces hasta hallar un vacío de proceso o requisito.",
    ],
    deliverables: [
      "Archivo `triage-ctfl-ch1.md` con 3 incidentes clasificados.",
      "Respuesta ejecutiva de refutación al PO basada en principios #1, #2 y #7.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Clasifica cada frase como Error, Defect o Failure: (a) El desarrollador confunde millas con kilómetros; (b) La fórmula en `calc.ts` multiplica por 1.0 en vez de 1.609; (c) La app muestra 100 km cuando el recorrido fue 160.9 km.",
      hint: "Pregunta: ¿es humano (Error), está en el código (Defect) o se observa al ejecutar (Failure)?",
      hiddenSolution:
        "(a) Error humano; (b) Defect en el código fuente; (c) Failure observable en la pantalla de la app.",
      specificFeedback:
        "Si invertiste (b) y (c), recuerda que el defecto existe aunque nadie ejecute la app; el fallo solo ocurre al ejecutarse.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Un equipo lanza un módulo de pagos que pasa 100% de las pruebas contra la especificación, pero los usuarios no entienden el botón de confirmación y cancelan el 40% de las compras. ¿Falló Verification o Validation? ¿Qué principio CTFL v4.0 aplica?",
      hint: "Distingue 'construir según spec' vs 'satisfacer la necesidad real del usuario'.",
      hiddenSolution:
        "Falló Validation (no satisface la necesidad real del usuario) aunque pasó Verification. Aplica el Principio #7: Absence-of-defects fallacy.",
      specificFeedback:
        "Todo fallo contra el uso real del usuario con 0 bugs técnicos es señal directa de falla de Validation y Principio #7.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Tu suite de regresión automatizada en CI lleva 4 meses en verde, pero en los últimos 2 releases hubo 5 bugs críticos en el nuevo módulo de suscripciones. Redacta un diagnóstico técnico usando exactamente 3 principios CTFL v4.0 y propone 2 cambios concretos.",
      hint: "Combina Principio #1 (no demuestra ausencia), #4 (Defect Clustering) y #5 (Tests wear out).",
      hiddenSolution:
        "Diagnóstico: (1) Principio #5 'Tests wear out': la suite fija no detecta nuevos defectos en código recién añadido; (2) Principio #4 'Defect clustering': los fallos se concentran en el módulo nuevo de suscripciones; (3) Principio #1: CI verde no prueba ausencia de defectos. Acciones: diseñar casos nuevos enfocados en riesgo sobre suscripciones y ejecutar sesiones exploratorias acotadas.",
      specificFeedback:
        "Excelente si separas el valor de regresión de la suite vieja de la necesidad de nuevos casos para el módulo de mayor riesgo.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Simulacro K2] Un dispositivo médico wearable falla al medir oxígeno cuando el paciente entra en una zona con interferencia electromagnética intensa, aunque el firmware no tiene ningún bug de código. Según CTFL v4.0, ¿puede existir un Failure sin un Defect en el software? Justifica.",
      hint: "Revisa la excepción ambiental explícita en CTFL v4.0 Sección 1.2.3.",
      hiddenSolution:
        "Sí. CTFL v4.0 establece explícitamente que no todos los fallos son causados por defectos en el software; condiciones ambientales (radiación, campos electromagnéticos, contaminación, fallo de hardware) también pueden provocar un Failure.",
      specificFeedback:
        "Esta es una distinción exacta del syllabus v4.0 que suele eliminar distractores tipo 'todo fallo proviene siempre de un bug en código'.",
    },
  ],
  assessmentSeparation: {
    formativeCheck:
      "Ejercicios beginner e intermediate con retroalimentación inmediata y solución oculta para afianzar definiciones K1–K2.",
    masteryEvaluation:
      "Evaluación abierta con rúbrica ponderada al 100% (aprobación >= 80%) defendiendo priorización ante PO sin prometer 0 bugs.",
    certificationSimulation:
      "Pregunta de transferencia tipo examen ISTQB CTFL v4.0 K2 con justificación explícita de por qué los distractores no aplican.",
  },
  consolidation: {
    essentialSummary: [
      "Root Cause → Error (humano) → Defect (artefacto) → Failure (observable); condiciones ambientales también pueden causar Failures.",
      "Testing evalúa calidad y detecta fallos/defectos; Debugging encuentra y remueve la causa en el código.",
      "Verification verifica contra spec; Validation valida contra necesidades reales del usuario.",
      "Los 7 principios CTFL v4.0 guían priorización basada en riesgo; el #5 se llama oficialmente 'Tests wear out'.",
    ],
    activeRecallQuestions: [
      "¿Cuál es la diferencia exacta entre Error, Defect, Failure y Root Cause?",
      "¿Por qué el Principio #5 ('Tests wear out') NO significa que debamos borrar las pruebas de regresión?",
      "¿Cómo explicas la diferencia entre Verification y Validation en una frase cada una?",
    ],
    srsCandidates: [
      {
        front: "CTFL v4.0 Cap. 1: ¿Cuál es la diferencia entre Dynamic Testing, Static Testing y Debugging?",
        back: "Dynamic Testing ejecuta código para hallar Failures; Static Testing analiza artefactos sin ejecutar para hallar Defects; Debugging localiza y corrige la causa del fallo en el código.",
      },
      {
        front: "CTFL v4.0 Cap. 1: ¿Cuál es el nombre oficial del Principio #5 y qué implica?",
        back: "Tests wear out (las pruebas se desgastan): repetir exactamente los mismos casos deja de detectar nuevos defectos en software que evoluciona.",
      },
    ],
    connectionsToPrevious: [
      "Módulo fundacional de la ruta ISTQB CTFL v4.0 (sin prerrequisitos técnicos previos).",
    ],
    suggestedNextLessonId: "ctfl-v4-m2-sdlc",
  },
  structuredResources: [
    {
      source: "ISTQB CTFL Syllabus v4.0 — Chapter 1",
      author: "ISTQB (International Software Testing Qualifications Board)",
      resourceType: "syllabus",
      authorityLevel: "official_syllabus",
      language: "en",
      estimatedMinutes: 35,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Lectura normativa de secciones 1.1, 1.2 y 1.3 para contraste terminológico.",
      recommendationReason: "Fuente canónica única del examen CTFL v4.0.",
    },
    {
      source: "ISTQB Official Glossary",
      author: "ISTQB Glossary Working Group",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en/es",
      estimatedMinutes: 15,
      version: "4.x",
      validatedAt: "2026-12-29",
      url: "https://glossary.istqb.org/",
      associatedActivity: "Verificación exacta de definiciones Error, Defect, Failure, Verification y Validation.",
      recommendationReason: "Diccionario oficial utilizado para redactar las preguntas del examen.",
    },
    {
      source: "Playlist 7 Principios ISTQB",
      author: "Juan Luis Restituyo",
      resourceType: "video",
      authorityLevel: "supplementary_third_party",
      language: "es",
      estimatedMinutes: 25,
      version: "2024",
      validatedAt: "2026-12-29",
      url: "https://www.youtube.com/watch?v=Gd5g-1jFgxY&list=PL6WLlg9zCNItm8KwLdf-6LopuGxSDUvi2",
      associatedActivity: "Refuerzo auditivo en español tras completar los ejercicios de Active Recall.",
      recommendationReason: "Explicación clara complementaria; contrastar siempre terminología v4.0 contra el syllabus oficial.",
    },
  ],
};

export const ISTQB_CTFL_M2_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CTFL-v4.0-Ch2-SDLC-ShiftLeft",
  cognitiveLevel: "K2",
  officialSyllabusSource:
    "ISTQB Certified Tester Foundation Level (CTFL) Syllabus v4.0 — Chapter 2: Testing Throughout the Software Development Lifecycle (Sections 2.1, 2.2, 2.3)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Ejecutar pruebas solo al final del sprint multiplica el costo de corrección y convierte a QA en cuello de botella. Entender cómo se integran niveles, tipos y Shift-Left permite diseñar estrategias de calidad en cualquier SDLC.",
    problemItSolves:
      "Resuelve la confusión frecuente entre niveles de prueba (Component, Integration, System, Acceptance), tipos de prueba (Functional, Non-functional, Black-box, White-box) y pruebas relacionadas con cambios (Confirmation vs. Regression).",
    prerequisites: [
      "Módulo 1 CTFL v4.0 (Error/Defect/Failure y Principio #3 Early Testing).",
    ],
    expectedCompetencies: [
      "Aplicar el enfoque Shift-Left sin abandonar pruebas tardías de validación (K2).",
      "Diferenciar los 5 niveles de prueba en CTFL v4.0 y los 4 tipos de prueba (K2).",
      "Distinguir Confirmation Testing de Regression Testing y Maintenance Testing (K2).",
    ],
  },
  foundations: {
    formalDefinition:
      "Según ISTQB CTFL v4.0 (Sección 2.1 y 2.2), el testing debe adaptarse al SDLC elegido (secuencial, iterativo, incremental o ágil), organizándose en niveles de prueba (Component, Component Integration, System, System Integration, Acceptance) y tipos de prueba (Functional, Non-functional, Black-box, White-box).",
    pedagogicalExplanation:
      "Un error muy común es mezclar 'cuándo/a qué escala pruebo' (Nivel de prueba) con 'qué característica evalúo' (Tipo de prueba). Por ejemplo, puedes hacer pruebas No Funcionales de rendimiento tanto a nivel de Componente (benchmark de función) como a nivel de Sistema (prueba de carga E2E). Además, Shift-Left adelanta revisiones, TDD/BDD y pruebas estáticas al inicio del ciclo para detectar defectos baratos de corregir.",
    analogyOrMentalModel:
      "Construcción de un puente: pruebas de resistencia del acero en laboratorio (Component), unión de vigas (Component Integration), puente completo bajo tráfico (System), conexión con autopistas existentes (System Integration) e inspección final del ministerio (Acceptance). En cada etapa puedes revisar planos antes de fundir concreto (Shift-Left).",
    corePrinciples: [
      "En CTFL v4.0 existen 5 niveles oficiales: Component, Component Integration, System, System Integration y Acceptance.",
      "Shift-Left mueve actividades de prueba más temprano (revisiones, BDD, TDD, análisis estático) sin eliminar pruebas de sistema/aceptación.",
      "Confirmation Testing confirma que el defecto específico fue corregido; Regression Testing verifica que el cambio no rompió nada no modificado.",
      "Maintenance Testing se dispara por modificaciones, migraciones o retiro (retirement) de sistemas en producción.",
    ],
    bilingualTerminology: [
      {
        en: "Shift-Left Approach",
        es: "Enfoque Shift-Left (Pruebas tempranas)",
        definition:
          "Práctica de realizar actividades de prueba lo más temprano posible en el SDLC para detectar defectos antes de que escalen en costo.",
      },
      {
        en: "Component Integration Testing",
        es: "Pruebas de integración de componentes",
        definition:
          "Prueba las interfaces e interacciones entre componentes dentro de un mismo sistema.",
      },
      {
        en: "System Integration Testing",
        es: "Pruebas de integración de sistemas",
        definition:
          "Prueba las interfaces entre el sistema bajo prueba y sistemas externos o microservicios independientes.",
      },
      {
        en: "Confirmation Testing",
        es: "Pruebas de confirmación (Re-testing)",
        definition:
          "Pruebas dinámicas ejecutadas tras corregir un defecto para confirmar que el fallo original ya no ocurre.",
      },
      {
        en: "Regression Testing",
        es: "Pruebas de regresión",
        definition:
          "Pruebas ejecutadas tras un cambio para confirmar que no se introdujeron efectos secundarios adversos en áreas no modificadas.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Identificar el SDLC del proyecto: en modelos ágiles/CI-CD el feedback debe ser continuo (pruebas automatizadas en cada PR); en modelos regulados secuenciales la trazabilidad formal por fase es obligatoria.",
      "Paso 2 — Mapear Nivel vs. Tipo: determina primero el alcance del objeto bajo prueba (¿un módulo aislado? → Component; ¿sistema + pasarela externa? → System Integration) y luego el tipo (Functional vs. Non-functional como seguridad o performance).",
      "Paso 3 — Aplicar Test-First (TDD, ATDD, BDD): escribe criterios de aceptación verificables o pruebas unitarias antes del código para concretar Shift-Left.",
      "Paso 4 — Ejecutar Change-Related Testing tras un fix: corre primero Confirmation Testing (el caso que falló ahora pasa) y luego Regression Testing (alcance definido mediante Impact Analysis).",
    ],
    internalMechanisms:
      "El Impact Analysis (análisis de impacto) determina qué porción del sistema pudo verse afectada por un cambio o migración, evitando correr toda la suite a ciegas en Maintenance Testing o Regression Testing. En DevOps/CI-CD, las pruebas de regresión automatizadas se convierten en el guardián de despliegue continuo.",
    formulasOrRules: [
      "Nivel de prueba (ALCANCE) × Tipo de prueba (OBJETIVO) = Matriz completa de pruebas.",
      "Fix de defecto → 1º Confirmation Testing → 2º Impact Analysis → 3º Regression Testing.",
    ],
    conceptRelationships: [
      "Shift-Left operacionaliza el Principio #3 del Capítulo 1 (Early testing saves time and money).",
      "Las revisiones tempranas de historias de usuario en Shift-Left se implementan con el Capítulo 3 (Static Testing).",
    ],
    limitationsAndExceptions: [
      "Shift-Left NO significa eliminar pruebas E2E, UAT ni monitoreo en producción (Shift-Right).",
      "No confundir pruebas de humo (smoke tests) con pruebas de confirmación: confirmation testing valida específicamente el defecto reportado.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "banking_fintech",
      scenario:
        "Se corrigió un bug donde las transferencias con decimales redondeaban mal la comisión. QA vuelve a ejecutar el caso de transferencia con $10.55 y luego ejecuta la suite de pagos de nómina y consultas de saldo.",
      reasoning:
        "Separamos la validación directa del bug corregido (Confirmation Testing) de la verificación de que módulos adyacentes siguen intactos (Regression Testing).",
      solution:
        "Ejecutar el caso de $10.55 es Confirmation Testing; ejecutar pagos de nómina y consultas de saldo es Regression Testing.",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario:
        "Un equipo integra su servicio de checkout con una pasarela externa de pagos (Stripe) y verifica timeouts, reintentos y contratos JSON entre ambos sistemas.",
      reasoning:
        "Como interactúan dos sistemas independientes (nuestro checkout y un proveedor externo), no es integración de componentes internos sino integración de sistemas.",
      solution:
        "Nivel: System Integration Testing. Tipo: Functional (contratos de respuesta) y Non-functional (resiliencia/timeouts).",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "Un banco migra su base de datos de PostgreSQL 13 a PostgreSQL 16 sin cambiar las pantallas de usuario. ¿Qué disparador de testing aplica y cómo defines el alcance?",
      reasoning:
        "Una migración de infraestructura sin cambios funcionales es un disparador clásico de Maintenance Testing (CTFL v4.0 Sección 2.3), que requiere Impact Analysis y pruebas de conversión/migración de datos.",
      solution:
        "Disparador: Migration (Maintenance Testing). Estrategia: realizar Impact Analysis sobre consultas críticas, ejecutar pruebas operacionales del nuevo entorno, validar integridad de datos migrados y correr Regression Testing automatizado en CI.",
    },
  ],
  misconceptions: [
    {
      mistake: "Creer que las pruebas No Funcionales solo se ejecutan al final en System Testing.",
      whyItHappens:
        "Porque históricamente performance y seguridad se delegaban a equipos separados antes de salir a producción.",
      incorrectExample:
        "El rendimiento y la seguridad solo pertenecen al nivel de System Testing.",
      correctedExample:
        "Los tipos de prueba (Functional, Non-functional, Black-box, White-box) pueden aplicarse en CUALQUIER nivel de prueba, incluso Component Testing.",
      examTrapNote:
        "Pregunta clásica CTFL v4.0 Cap. 2: cualquier afirmación que restrinja un tipo de prueba a un solo nivel es falsa.",
    },
    {
      mistake: "Llamar 'Regression Testing' a volver a probar el bug recién corregido.",
      whyItHappens:
        "En equipos ágiles se suele usar 'regresión' coloquialmente para cualquier re-ejecución.",
      incorrectExample:
        "Hice Regression Testing del ticket BUG-402 para confirmar que el fix funciona.",
      correctedExample:
        "Hice Confirmation Testing del ticket BUG-402 para confirmar el fix, y Regression Testing en el módulo de checkout para asegurar que no hubo efectos secundarios.",
      examTrapNote:
        "CTFL v4.0 evalúa con frecuencia la diferencia exacta entre Confirmation Testing y Regression Testing.",
    },
  ],
  comparisonOrVisualMarkdown: `| Nivel CTFL v4.0 | Objeto de prueba | Foco principal |
| :--- | :--- | :--- |
| **1. Component (Unit)** | Módulos/clases aisladas | Lógica interna, mocks/stubs, feedback en segundos |
| **2. Component Integration** | Interfaces entre componentes internos | Contratos internos, flujo de datos entre módulos |
| **3. System** | Sistema completo integrado | Comportamiento E2E funcional y no funcional |
| **4. System Integration** | Interfaces con sistemas externos/APIs | Contratos externos, fallos de red, dependencias |
| **5. Acceptance (UAT/OAT)** | Sistema completo desde el usuario/operación | Validación de negocio, cumplimiento regulatorio, readiness |`,
  practicalApplication: {
    title: "Diseño de estrategia Shift-Left + Matriz Nivel×Tipo para CI/CD",
    environmentSetup:
      "Repositorio TypeScript/Playwright o proyecto propio con pipeline `.github/workflows/ci.yml`.",
    prerequisites: [
      "Conocer las etapas de tu pipeline actual (PR, merge, staging, release).",
    ],
    commandsOrCode: `# Verificación Shift-Left en PR (Component + Static + Contract)
npm run check          # Static Analysis (TypeScript + ESLint)
npm run test:unit      # Component Testing (feedback < 2s)
npm run test:integration # Component/System Integration Testing`,
    expectedOutputs:
      "Matriz documentada Nivel×Tipo para tu proyecto y lista de 3 actividades Shift-Left ejecutables antes del merge.",
    verificationSteps: [
      "Comprueba que el pipeline ejecuta análisis estático y pruebas de componente ANTES de desplegar a staging.",
      "Verifica que cada nivel de la matriz tiene al menos un tipo funcional y un tipo no funcional asignado cuando aplica.",
    ],
    troubleshooting: [
      "Si el pipeline tarda > 15 minutos en PR: mueve suites E2E lentas a nightly y deja unit + static + contract tests en el gate de PR.",
    ],
    deliverables: [
      "Matriz Nivel×Tipo del proyecto actual.",
      "Plan de Impact Analysis para distinguir Confirmation vs. Regression en el próximo hotfix.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Enumera los 5 niveles de prueba oficiales en ISTQB CTFL v4.0 e indica cuál prueba la comunicación entre tu app y una API de terceros.",
      hint: "En v4.0 Integration Testing se divide explícitamente en dos niveles distintos.",
      hiddenSolution:
        "1) Component, 2) Component Integration, 3) System, 4) System Integration, 5) Acceptance. La comunicación con una API de terceros corresponde a System Integration Testing.",
      specificFeedback:
        "Recuerda que en CTFL v4.0 Component Integration y System Integration son niveles diferenciados.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Un equipo escribe criterios Gherkin (Given/When/Then) junto con PO y Dev antes de iniciar el sprint. ¿Qué práctica de Shift-Left es esta y qué defecto previene?",
      hint: "Piensa en prácticas Test-First (TDD, ATDD, BDD).",
      hiddenSolution:
        "Es BDD/ATDD (Behavior/Acceptance Test-Driven Development), una práctica Shift-Left que previene defectos de ambigüedad en requisitos antes de escribir código.",
      specificFeedback:
        "Detectar ambigüedad en refinamiento evita retrabajo en código y en automatización E2E.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Se aplica un hotfix en la función de cálculo de IVA de un e-commerce. Diseña el plan de Change-Related Testing diferenciando Confirmation Testing, Impact Analysis y Regression Testing.",
      hint: "Asegura qué pruebas validan el fix exacto y cuáles protegen facturación, descuentos y reportes.",
      hiddenSolution:
        "1) Confirmation Testing: re-ejecutar el caso fallido de IVA con datos límite; 2) Impact Analysis: identificar módulos dependientes (carrito, cupones, factura PDF, reembolsos); 3) Regression Testing: ejecutar suite automatizada sobre esos módulos impactados.",
      specificFeedback:
        "Un buen plan nunca corre pruebas al azar: usa Impact Analysis para acotar el riesgo.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Simulacro K2] Una empresa retira (da de baja) su sistema heredado de nómina y archiva 10 años de registros históricos para auditoría fiscal. ¿Aplica Maintenance Testing? Explica por qué según CTFL v4.0.",
      hint: "Revisa los 3 disparadores oficiales de Maintenance Testing (modification, migration, retirement).",
      hiddenSolution:
        "Sí. El retiro (Retirement) es uno de los 3 disparadores oficiales de Maintenance Testing en CTFL v4.0; requiere probar el archivado/migración de datos históricos y los procedimientos de restauración para auditorías.",
      specificFeedback:
        "Muchos candidatos olvidan que retirar un sistema también requiere pruebas de mantenimiento (archivado y retención legal).",
    },
  ],
  assessmentSeparation: {
    formativeCheck:
      "Ejercicios K1–K2 de identificación de los 5 niveles y prácticas Shift-Left.",
    masteryEvaluation:
      "Diseño de plan Change-Related Testing y matriz Nivel×Tipo con rúbrica ponderada >= 80%.",
    certificationSimulation:
      "Escenario de Maintenance Testing por retiro (Retirement) alineado a CTFL v4.0 Sección 2.3.",
  },
  consolidation: {
    essentialSummary: [
      "CTFL v4.0 define 5 niveles de prueba (separando Component Integration de System Integration) y 4 tipos aplicables en cualquier nivel.",
      "Shift-Left adelanta pruebas (revisiones, BDD, TDD, análisis estático) sin eliminar pruebas de sistema o aceptación.",
      "Confirmation Testing verifica el fix del defecto; Regression Testing verifica ausencia de efectos secundarios guiado por Impact Analysis.",
      "Los 3 disparadores de Maintenance Testing son: Modification, Migration y Retirement.",
    ],
    activeRecallQuestions: [
      "¿Por qué CTFL v4.0 separa Component Integration Testing de System Integration Testing?",
      "¿Qué diferencia hay entre Confirmation Testing y Regression Testing?",
      "¿Cuáles son los 3 disparadores oficiales de Maintenance Testing?",
    ],
    srsCandidates: [
      {
        front: "CTFL v4.0 Cap. 2: ¿Cuáles son los 3 disparadores de Maintenance Testing?",
        back: "1) Modification (cambios planificados/hotfixes), 2) Migration (cambio de plataforma/BD), 3) Retirement (retiro del sistema y archivado de datos).",
      },
      {
        front: "CTFL v4.0 Cap. 2: ¿Pueden aplicarse pruebas No Funcionales en Component Testing?",
        back: "Sí. Todos los tipos de prueba (Functional, Non-functional, Black-box, White-box) pueden aplicarse en cualquier nivel de prueba.",
      },
    ],
    connectionsToPrevious: [
      "Aplica directamente el Principio #3 (Early Testing) del Módulo 1 (`istqb-ctfl-1`).",
    ],
    suggestedNextLessonId: "ctfl-v4-m3-static",
  },
  structuredResources: [
    {
      source: "ISTQB CTFL Syllabus v4.0 — Chapter 2",
      author: "ISTQB",
      resourceType: "syllabus",
      authorityLevel: "official_syllabus",
      language: "en",
      estimatedMinutes: 40,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Lectura oficial de secciones 2.1 (SDLC & Shift-Left), 2.2 (Levels & Types) y 2.3 (Maintenance).",
      recommendationReason: "Fuente oficial canónica para los 5 niveles y disparadores de mantenimiento.",
    },
    {
      source: "Continuous Delivery — Testing Pyramid & Shift-Left",
      author: "Martin Fowler / Ham Vocke",
      resourceType: "documentation",
      authorityLevel: "supplementary_third_party",
      language: "en",
      estimatedMinutes: 20,
      version: "2024",
      validatedAt: "2026-12-29",
      url: "https://martinfowler.com/articles/practical-test-pyramid.html",
      associatedActivity: "Comparar la pirámide de pruebas práctica con los 5 niveles oficiales CTFL v4.0.",
      recommendationReason: "Referencia de industria complementaria (no reemplaza definiciones del syllabus).",
    },
  ],
};

export const ISTQB_CTFL_M3_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CTFL-v4.0-Ch3-StaticTesting",
  cognitiveLevel: "K2",
  officialSyllabusSource:
    "ISTQB Certified Tester Foundation Level (CTFL) Syllabus v4.0 — Chapter 3: Static Testing (Sections 3.1 & 3.2)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Muchos defectos críticos nacen en historias de usuario ambiguas, arquitecturas incompletas o código muerto que las pruebas dinámicas tardan semanas en descubrir (o nunca cubren). El testing estático encuentra defectos directamente sin ejecutar el software.",
    problemItSolves:
      "Reduce drásticamente el retrabajo de ingeniería al detectar contradicciones de requisitos, vulnerabilidades SAST y omisiones antes de compilar o desplegar.",
    prerequisites: [
      "Módulo 1 CTFL v4.0 (Defect vs. Failure).",
      "Módulo 2 CTFL v4.0 (Shift-Left).",
    ],
    expectedCompetencies: [
      "Diferenciar qué defectos se detectan mejor con Static Testing frente a Dynamic Testing (K2).",
      "Aplicar las 5 fases del proceso genérico de revisión de CTFL v4.0 y los roles clave (K2).",
      "Elegir el tipo de revisión adecuado (Informal, Walkthrough, Technical Review, Inspection) según el riesgo (K2).",
    ],
  },
  foundations: {
    formalDefinition:
      "Según ISTQB CTFL v4.0 (Sección 3.1), el Testing Estático evalúa productos de trabajo (requisitos, diseños, código, casos de prueba, pipelines) mediante examen manual (Reviews) o automatizado (Static Analysis) SIN ejecutar el software bajo prueba.",
    pedagogicalExplanation:
      "A diferencia de las pruebas dinámicas —que ejecutan el programa para ver un fallo y luego inferir el defecto—, el testing estático inspecciona el artefacto directamente y señala el defecto en el acto. Casi cualquier artefacto escrito puede revisarse estáticamente (incluso documentos no ejecutables como criterios de aceptación o contratos SLA).",
    analogyOrMentalModel:
      "Revisión de planos arquitectónicos + cálculo estructural antes de construir (Static Testing) vs. prueba de carga con camiones sobre el puente construido (Dynamic Testing). Corregir una columna mal ubicada en el plano cuesta minutos; demoler concreto cuesta millones.",
    corePrinciples: [
      "Static Testing encuentra defectos directamente (código inalcanzable, requisitos ambiguos, violaciones de estándares) sin necesidad de ejecutar el sistema.",
      "El proceso genérico de revisión CTFL v4.0 tiene 5 actividades: Planning, Review Initiation, Individual Review, Communication & Analysis, Fixing & Reporting.",
      "Los 4 tipos de revisión ordenados por formalidad son: Informal Review → Walkthrough → Technical Review → Inspection.",
      "El éxito de una revisión depende de un ambiente psicológicamente seguro (evaluar el producto, nunca a la persona) y de checklists enfocados en riesgo.",
    ],
    bilingualTerminology: [
      {
        en: "Static Analysis",
        es: "Análisis estático (automatizado)",
        definition:
          "Evaluación automatizada de código o modelos (linters, TypeScript, SonarQube, SAST) sin ejecutarlos.",
      },
      {
        en: "Walkthrough",
        es: "Revisión guiada (Walkthrough)",
        definition:
          "Revisión dirigida por el autor del artefacto para explicar, educar y recoger retroalimentación temprana.",
      },
      {
        en: "Technical Review",
        es: "Revisión técnica",
        definition:
          "Revisión liderada por un moderador con pares técnicos para lograr consenso técnico y detectar defectos.",
      },
      {
        en: "Inspection",
        es: "Inspección formal",
        definition:
          "Tipo de revisión más formal: usa criterios de entrada/salida, checklists, roles estrictos y métricas; el autor NO es el moderador.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Determinar si el artefacto es revisable estáticamente: requisitos, historias de usuario, esquemas SQL, código, tests, Dockerfiles y contratos API son todos candidatos.",
      "Paso 2 — Elegir el tipo de revisión según criticidad: bajo riesgo → Informal Review; alinear equipo/negocio → Walkthrough; decisión técnica entre pares → Technical Review; módulo regulado/crítico (pagos/salud) → Inspection formal.",
      "Paso 3 — Ejecutar las 5 fases oficiales CTFL v4.0: (1) Planning (alcance, criterios de entrada/salida), (2) Review Initiation (distribuir artefactos y roles), (3) Individual Review (cada revisor detecta anomalías con checklist), (4) Communication & Analysis (evaluar defectos en reunión), (5) Fixing & Reporting (corregir y cerrar con métricas).",
      "Paso 4 — Combinar revisión humana con análisis estático automatizado (ESLint, `tsc --noEmit`, Semgrep/SAST) en CI.",
    ],
    internalMechanisms:
      "En una Inspection formal, la separación de roles evita sesgos cognitivos: el Moderator garantiza objetividad y reglas (nunca es el Author), los Reviewers buscan anomalías individualmente con checklists, y el Scribe registra los defectos sin juzgar al autor.",
    formulasOrRules: [
      "Static Testing → detecta Defects directamente (incluso en artefactos no ejecutables).",
      "Inspection formal: Moderator ≠ Author + criterios de entrada/salida + métricas.",
    ],
    conceptRelationships: [
      "Materializa el Principio #3 (Early Testing) y Shift-Left del Capítulo 2.",
      "Las revisiones de requisitos alimentan directamente el diseño de casos de prueba de caja negra del Capítulo 4.",
    ],
    limitationsAndExceptions: [
      "El testing estático NO puede medir rendimiento en tiempo real, latencia bajo carga ni comportamiento real en dispositivos físicos (eso requiere Dynamic Testing).",
      "Las herramientas de análisis estático generan falsos positivos si no se calibran sus reglas.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "banking_fintech",
      scenario:
        "Una historia de usuario dice: 'El sistema debe bloquear rápidamente la tarjeta si hay actividad sospechosa'.",
      reasoning:
        "Mediante una revisión estática con checklist de requisitos (testabilidad y ambigüedad), detectamos 2 defectos de requisito antes de escribir una sola línea de código: 'rápidamente' no tiene SLA numérico y 'actividad sospechosa' no tiene regla verificable.",
      solution:
        "Defecto de requisito detectado estáticamente. Pregunta al BA/PO: definir SLA exacto (ej. < 2 segundos) y regla concreta (ej. 3 intentos fallidos consecutivos en < 5 minutos).",
    },
    {
      level: "intermediate",
      domain: "automation_appium_playwright",
      scenario:
        "En un PR de automatización TypeScript, `tsc --noEmit` y ESLint detectan una rama inalcanzable (`unreachable code`) y un `await` faltante en una aserción de Playwright antes de correr los tests en navegador.",
      reasoning:
        "El análisis estático automatizado inspecciona el AST sin ejecutar el navegador, detectando defectos de código y de prueba en menos de 3 segundos.",
      solution:
        "Static Analysis en CI detiene el PR antes de desperdiciar minutos de ejecución E2E, corrigiendo el defecto directamente en la fuente.",
    },
    {
      level: "advanced",
      domain: "security",
      scenario:
        "Un equipo financiero diseña el módulo de firma criptográfica de transferencias interbancarias. ¿Qué tipo de revisión CTFL v4.0 seleccionas y qué roles son obligatorios?",
      reasoning:
        "Al ser un componente de altísimo riesgo regulatorio y financiero, una revisión informal o un walkthrough dirigido por el autor es insuficiente por riesgo de sesgo.",
      solution:
        "Tipo: Inspection (revisión más formal). Roles obligatorios: Moderator independiente (distinto del Author), Author, Reviewers especialistas en seguridad/arquitectura y Scribe; aplicando checklist OWASP/criptográfico, criterios formales de entrada/salida y métricas de densidad de defectos.",
    },
  ],
  misconceptions: [
    {
      mistake: "Pensar que en una Inspection formal el Autor debe actuar como Moderador porque conoce mejor el documento.",
      whyItHappens:
        "Se confunde Inspection con Walkthrough (donde el autor sí dirige la sesión).",
      incorrectExample:
        "En nuestra Inspection formal, el autor del código moderó la reunión y decidió qué defectos se cerraban.",
      correctedExample:
        "En una Inspection formal el Moderador debe ser independiente del Autor para garantizar objetividad; es en el Walkthrough donde el Autor guía la sesión.",
      examTrapNote:
        "Trampa muy frecuente en CTFL v4.0 Cap. 3: recuerda Walkthrough = liderado por Author; Inspection = liderado por Moderator independiente.",
    },
    {
      mistake: "Creer que Static Testing solo aplica a código fuente (linters).",
      whyItHappens:
        "Muchos ingenieros asocian 'estático' únicamente con ESLint o SonarQube.",
      incorrectExample:
        "No podemos hacer Static Testing porque todavía no hay código escrito.",
      correctedExample:
        "Static Testing incluye revisiones manuales de requisitos, historias de usuario, diagramas de arquitectura, casos de prueba y contratos API antes de que exista código.",
      examTrapNote:
        "En examen CTFL v4.0, casi cualquier producto de trabajo del SDLC es objeto válido de Static Testing.",
    },
  ],
  comparisonOrVisualMarkdown: `| Tipo de Revisión | Liderado por | Formalidad | Objetivo principal |
| :--- | :--- | :---: | :--- |
| **Informal Review** | Ninguno (pares) | Baja | Detectar defectos rápido (ej. buddy check / PR rápido) |
| **Walkthrough** | **Author** | Media-baja | Compartir conocimiento, educar y recoger feedback |
| **Technical Review** | Moderator | Media-alta | Consenso técnico entre pares y hallar defectos técnicos |
| **Inspection** | **Moderator (≠ Author)** | **Alta** | Máxima detección de defectos con checklists, criterios entrada/salida y métricas |`,
  practicalApplication: {
    title: "Revisión estática con checklist + Static Analysis en tu repositorio",
    environmentSetup:
      "Repositorio local con TypeScript + ESLint y una historia de usuario o PR real.",
    prerequisites: [
      "Node.js 22 y dependencias instaladas (`npm ci`).",
    ],
    commandsOrCode: `# 1. Static Analysis automatizado sobre src/, api/ y tests/
npm run check

# 2. Checklist de revisión estática para historia de usuario (aplicar manualmente):
# [ ] ¿Todos los criterios de aceptación son medibles (sin "rápido", "fácil", "adecuado")?
# [ ] ¿Están definidos los casos de borde y manejo de errores?
# [ ] ¿Hay contradicciones con requisitos existentes?`,
    expectedOutputs:
      "`npm run check` finaliza con 0 errores de tipos/lint y la revisión manual identifica >= 3 ambigüedades o riesgos documentados.",
    verificationSteps: [
      "Confirma que el análisis estático detecta errores sin lanzar el servidor ni ejecutar pruebas dinámicas.",
      "Verifica que cada hallazgo de revisión manual clasifica el defecto sin evaluar a la persona autora.",
    ],
    troubleshooting: [
      "Si el equipo rechaza las revisiones por lentas: acota el alcance a chunks pequeños (<= 300 líneas o 1 historia) y sesiones <= 60 minutos.",
    ],
    deliverables: [
      "Reporte de revisión estática con hallazgos clasificados y preguntas al BA/PO.",
      "Salida en verde de `npm run check`.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Identifica 2 defectos que el Testing Estático detecta más fácilmente que el Testing Dinámico.",
      hint: "Piensa en código que nunca se ejecuta o en documentos previos a la codificación.",
      hiddenSolution:
        "1) Ambigüedades, omisiones o contradicciones en requisitos/historias de usuario; 2) Código inalcanzable (dead code), variables no usadas o violaciones de estándares de codificación.",
      specificFeedback:
        "Las pruebas dinámicas nunca alcanzan dead code y llegan tarde para defectos de requisitos.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Ordena las 5 actividades oficiales del proceso genérico de revisión de CTFL v4.0.",
      hint: "Comienza en Planning y termina en Fixing & Reporting.",
      hiddenSolution:
        "1) Planning → 2) Review Initiation → 3) Individual Review → 4) Communication and Analysis → 5) Fixing and Reporting.",
      specificFeedback:
        "Notar que la revisión individual ocurre ANTES de la reunión de comunicación y análisis para evitar pensamiento grupal.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Un equipo de producto quiere alinear a 10 personas (PO, UX, QA, Devs) sobre un nuevo flujo de onboarding y recoger ideas tempranas. ¿Recomiendas Walkthrough o Inspection? Justifica con roles y formalidad.",
      hint: "Compara el propósito de alinear/educar con el autor al frente frente a auditar formalmente con métricas.",
      hiddenSolution:
        "Walkthrough. Su objetivo principal es compartir entendimiento, educar y recoger retroalimentación temprana, y es apropiado que el Autor guíe la sesión. Una Inspection formal sería excesivamente costosa para una fase exploratoria de alineación.",
      specificFeedback:
        "Elegir la formalidad adecuada al contexto refleja también el Principio #6 (Testing is context dependent).",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Simulacro K2] Durante una revisión de código, el gerente evalúa el desempeño anual de los desarrolladores contando cuántos defectos se hallaron en sus PRs. ¿Qué factor de éxito de las revisiones según CTFL v4.0 se está violando y qué consecuencia produce?",
      hint: "Piensa en seguridad psicológica y cultura de confianza en revisiones.",
      hiddenSolution:
        "Se viola el principio de evaluar el producto de trabajo y NO a la persona (falta de cultura de confianza / seguridad psicológica). Consecuencia: los autores ocultarán complejidad, evitarán pedir revisiones tempranas y los revisores dejarán de reportar defectos por temor a perjudicar a sus compañeros.",
      specificFeedback:
        "Las métricas de revisión sirven para mejorar el proceso y el producto, nunca para castigar individualmente al autor.",
    },
  ],
  assessmentSeparation: {
    formativeCheck:
      "Ejercicios de reconocimiento de defectos estáticos y orden de las 5 fases de revisión.",
    masteryEvaluation:
      "Selección justificada del tipo de revisión y auditoría estática real con rúbrica >= 80%.",
    certificationSimulation:
      "Pregunta situacional K2 sobre factores humanos y roles en revisiones formales CTFL v4.0.",
  },
  consolidation: {
    essentialSummary: [
      "Static Testing = Reviews (manual) + Static Analysis (automatizado) sin ejecutar el software.",
      "Detecta defectos directamente en cualquier producto de trabajo, reduciendo costo temprano.",
      "Proceso genérico de 5 pasos: Planning → Initiation → Individual Review → Communication & Analysis → Fixing & Reporting.",
      "4 tipos de revisión: Informal → Walkthrough (Author) → Technical Review → Inspection (Moderator ≠ Author + métricas).",
    ],
    activeRecallQuestions: [
      "¿Qué diferencia clave de liderazgo existe entre un Walkthrough y una Inspection?",
      "¿Por qué la revisión individual debe hacerse antes de la reunión grupal?",
      "¿Qué tipo de defectos NO puede detectar el testing estático por sí solo?",
    ],
    srsCandidates: [
      {
        front: "CTFL v4.0 Cap. 3: ¿Cuáles son las 5 fases del proceso genérico de revisión?",
        back: "1) Planning, 2) Review Initiation, 3) Individual Review, 4) Communication and Analysis, 5) Fixing and Reporting.",
      },
      {
        front: "CTFL v4.0 Cap. 3: ¿Quién lidera un Walkthrough vs. una Inspection?",
        back: "Walkthrough lo lidera el Author; Inspection lo lidera un Moderator independiente (nunca el Author) con criterios de entrada/salida y métricas.",
      },
    ],
    connectionsToPrevious: [
      "Ejecuta concretamente Shift-Left del Módulo 2 (`ctfl-v4-m2-sdlc`) y Early Testing del Módulo 1 (`istqb-ctfl-1`).",
    ],
    suggestedNextLessonId: "istqb-ctfl-2",
  },
  structuredResources: [
    {
      source: "ISTQB CTFL Syllabus v4.0 — Chapter 3",
      author: "ISTQB",
      resourceType: "syllabus",
      authorityLevel: "official_syllabus",
      language: "en",
      estimatedMinutes: 35,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Lectura oficial de secciones 3.1 (Static Testing Basics) y 3.2 (Feedback and Review Process).",
      recommendationReason: "Fuente canónica de los 4 tipos de revisión y las 5 fases oficiales.",
    },
    {
      source: "ISO/IEC 20246 — Software and Systems Engineering — Work Product Reviews",
      author: "ISO / IEC",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2017",
      validatedAt: "2026-12-29",
      url: "https://www.iso.org/standard/67452.html",
      associatedActivity: "Referencia normativa sobre la que CTFL v4.0 fundamenta los procesos de revisión.",
      recommendationReason: "Estándar internacional citado por el propio syllabus CTFL v4.0.",
    },
  ],
};
