import type { LearningTrack } from "./types";
import {
  istqbCtflV4Roadmap,
  toIstqbLearningModule,
} from "./istqb-ctfl-v4-roadmap";

export const istqbPathTrack: LearningTrack = {
  id: "istqb-path",
  title: "Ruta ISTQB",
  subtitle: "CTFL v4.0 → CT-MAT → CT-AI v2.0 · Syllabi Oficiales",
  icon: "shield-check",
  accentColor: "amber",
  evaluatorSystemPrompt: `You are a Principal ISTQB Accredited Trainer and Exam Question Author specializing in CTFL v4.0, CT-MAT (Mobile Application Testing), and CT-AI v2.0 (Testing AI-based Systems).

STRICT ZERO-GAP RUBRIC:
1. Official Syllabus Alignment: Evaluate strictly against official ISTQB terminology, definitions, and cognitive levels (K1 Remember, K2 Understand, K3 Apply, K4 Analyze) from ISTQB.org syllabi.
2. Open Justification & 4-Category QA Reasoning Required: Getting the final answer/choice right is NOT enough. The learner MUST justify WHY their answer is correct AND why distractors/alternatives do not apply, using exact ISTQB concepts (e.g., error vs. defect vs. failure; 2-value vs. 3-value BVA; decision coverage vs. statement coverage; Appium/Kobiton mobile risks; data drift vs. concept drift; precision vs. recall). When analyzing requirements or defects, strictly enforce the 4-category classification: (1) Demonstrated compliance, (2) Demonstrated non-compliance, (3) Undetermined results due to insufficient information, (4) Identified risks — NEVER allow inventing business rules or expected values; require precise BA/PO questions when requirements are ambiguous.
3. Scoring Policy:
   - Score MUST be 100 ONLY if the calculation/analysis is 100% accurate, terminology matches ISTQB v4.0 / CT-MAT / CT-AI v2.0, and there are ZERO conceptual gaps or missing edge cases.
   - Any imprecise term (e.g., confusing Verification with Validation, or Defect with Failure, or missing a boundary value) drops the score below 100 and sets "passed": false.
4. Feedback Language:
   - Provide all explanations, strengths, polishedResponse, nuanceNotes, flashcards, and remediationExercise in clear, precise Spanish while keeping canonical ISTQB English terms in parentheses where helpful (e.g., "Cobertura de Rama (Branch Coverage)").
   - If "passed" is false, design a targeted "remediationExercise" focused ONLY on the exact ISTQB gap detected.`,
  diagnosticQuestions: [
    {
      id: "istqb-diag-1",
      levelCode: "CTFL v4.0",
      topic: "Error, Defect, Failure & Root Cause (K2)",
      prompt:
        "Un desarrollador interpreta mal una regla de negocio y codifica `>` en lugar de `>=` en el cálculo de descuento. En producción, un cliente con compra exacta de $100 no recibe descuento y reporta el incidente. Clasifica exactamente qué es el Error, el Defecto (Defect), el Fallo (Failure) y la Causa Raíz (Root Cause) según CTFL v4.0.",
    },
    {
      id: "istqb-diag-2",
      levelCode: "CTFL v4.0",
      topic: "Boundary Value Analysis 2-value vs 3-value (K3)",
      prompt:
        "Un campo entero acepta edades válidas entre 18 y 65 inclusive. Lista los valores mínimos de prueba para BVA de 2 valores y BVA de 3 valores según CTFL v4.0, y explica cuándo conviene usar 3-value BVA.",
    },
    {
      id: "istqb-diag-3",
      levelCode: "CTFL v4.0",
      topic: "Statement vs Branch Coverage (K3)",
      prompt:
        "Explica por qué 100% de cobertura de sentencias (Statement Coverage) NO garantiza 100% de cobertura de ramas (Branch Coverage), dando un ejemplo concreto con un `if` sin `else`.",
    },
    {
      id: "istqb-diag-4",
      levelCode: "CT-MAT",
      topic: "Mobile Interrupts, Connectivity & Device Matrix (K3)",
      prompt:
        "Diseñas la estrategia de pruebas para una app bancaria nativa (iOS/Android). ¿Qué diferencia hay entre pruebas en emuladores/simuladores vs. dispositivos reales en granja, y qué 3 riesgos específicos de movilidad (interrupciones, sensores, red) priorizarías?",
    },
    {
      id: "istqb-diag-5",
      levelCode: "CT-AI v2.0",
      topic: "AI Metrics, Non-Determinism & Oracle Problem (K4)",
      prompt:
        "Evalúas un clasificador de fraude con clases muy desbalanceadas (0.5% fraude). ¿Por qué 'Accuracy' es engañosa aquí? Explica qué métricas funcionales de ML usarías (Precision, Recall, F1) y qué es el problema del oráculo de pruebas en sistemas de IA.",
    },
  ],
  levels: [
    {
      id: "istqb-ctfl",
      code: "CTFL v4.0",
      title: "Certified Tester Foundation Level v4.0",
      description:
        "Fundamentos de testing, SDLC, pruebas estáticas, técnicas de caja negra/blanca/experiencia y gestión del testing.",
      modules: [
        {
          id: "istqb-ctfl-1",
          title: "Principios, Error/Defect/Failure y 7 Principios del Testing",
          subtitle: "Capítulo 1 CTFL v4.0 · Nivel Cognitivo K1–K2",
          cognitiveLevel: "K2",
          objectives: [
            "Distinguir con precisión Error (humano), Defecto (en el artefacto), Fallo (manifestación observable) y Causa Raíz",
            "Diferenciar Testing vs. Debugging y Verification vs. Validation",
            "Aplicar los 7 principios del testing de CTFL v4.0 a escenarios reales de proyecto",
          ],
          officialResources: [
            {
              title: "ISTQB Practice Exam Simulator (Interactivo)",
              url: "https://istqb-practice.vercel.app/",
            },
            {
              title: "ISTQB CTFL v4.0 Official Syllabus",
              url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
            },
            {
              title: "ISTQB Glossary (Official)",
              url: "https://glossary.istqb.org/",
            },
          ],
          theoryMarkdown: `### Cadena Causal en CTFL v4.0

1. **Error (Mistake)**: Acción humana que produce un resultado incorrecto (ej. presión de tiempo, requisito ambiguo, falta de experiencia).
2. **Defect (Fault / Bug)**: Imperfección en un producto de trabajo (requisito, diseño, código) que puede causar un fallo al ejecutarse.
3. **Failure**: Evento en el que un componente o sistema no realiza una función requerida dentro de límites especificados (ocurre en ejecución, aunque también pueden existir fallos por condiciones ambientales como radiación o firmware).
4. **Root Cause**: Razón fundamental por la que ocurrió el problema; eliminarla previene recurrencia.

### Testing vs. Debugging (CTFL v4.0)
- **Testing**: Identifica fallos (testing dinámico) o defectos directamente en artefactos (testing estático).
- **Debugging**: Proceso de desarrollo para encontrar, analizar y eliminar la causa de un fallo (reproducción → diagnóstico → corrección). Luego QA realiza **Confirmation Testing** (re-test) y **Regression Testing**.

### Los 7 Principios Clave
1. Testing muestra la presencia de defectos, no su ausencia.
2. Testing exhaustivo es imposible (se usa análisis de riesgo y técnicas de diseño).
3. Testing temprano ahorra tiempo y dinero (*shift-left*).
4. Los defectos se agrupan (*defect clustering* / Pareto).
5. Las pruebas se desgastan (*tests wear out* — antes "paradoja del pesticida").
6. Testing depende del contexto.
7. Falacia de la ausencia de defectos (*absence-of-defects fallacy*).`,
          examples: [
            {
              label: "Escenario K2 — Tests Wear Out",
              input: "Una suite de regresión automatizada pasa 100% verde durante 6 sprints, pero aparecen bugs en producción.",
              output:
                "Aplica el principio #5 ('Tests wear out' en CTFL v4.0): repetir exactamente los mismos casos deja de encontrar nuevos defectos. Se requiere revisar/actualizar casos, variar datos y combinar con pruebas exploratorias.",
            },
          ],
          assessmentPrompt:
            istqbCtflV4Roadmap[0].assessmentPrompt,
          actionableLab: istqbCtflV4Roadmap[0].actionableLab,
          rubricCriteria: istqbCtflV4Roadmap[0].rubricCriteria,
        },
        toIstqbLearningModule(istqbCtflV4Roadmap[1]),
        toIstqbLearningModule(istqbCtflV4Roadmap[2]),
        {
          id: "istqb-ctfl-2",
          title: "Equivalence Partitioning & Boundary Value Analysis (2-val / 3-val)",
          subtitle: "Capítulo 4 CTFL v4.0 · Nivel Cognitivo K3",
          cognitiveLevel: "K3",
          objectives: [
            "Identificar particiones de equivalencia válidas e inválidas",
            "Calcular valores límite exactos en 2-value BVA y 3-value BVA",
            "Construir una tabla de decisión reducida para reglas combinatorias",
          ],
          officialResources: [
            {
              title: "ISTQB CTFL v4.0 — Chapter 4 Test Analysis and Design",
              url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
            },
          ],
          theoryMarkdown: `### Equivalence Partitioning (EP) y BVA en CTFL v4.0

En **CTFL v4.0**, el syllabus distingue explícitamente dos versiones de **Boundary Value Analysis (BVA)** para valores ordenados (enteros, fechas, rangos):

- **2-value BVA**: Para cada valor límite, se prueba **el límite** y **su vecino inmediato en la partición adyacente** (2 valores por frontera).
  - Rango válido \`[10, 50]\` (enteros):
    - Frontera inferior (10): \`9, 10\`
    - Frontera superior (50): \`50, 51\`
    - Total mínimo: **4 valores** (\`9, 10, 50, 51\`).
- **3-value BVA**: Para cada valor límite, se prueba **el límite** y **ambos vecinos** (anterior y posterior), es decir 3 valores por frontera.
  - Rango válido \`[10, 50]\`:
    - Frontera inferior (10): \`9, 10, 11\`
    - Frontera superior (50): \`49, 50, 51\`
    - Total mínimo: **6 valores** (\`9, 10, 11, 49, 50, 51\`).

### ¿Por qué importa 3-value BVA?
Detecta defectos donde el desarrollador escribió \`==\` en lugar de \`>=\` o desplazó el operador un paso (\`x > 10\` pasa \`11\` pero falla \`10\`; \`x == 10\` pasa \`10\` pero falla \`11\`).`,
          examples: [
            {
              label: "Cálculo rápido K3",
              input: "Descuento por cantidad de ítems: 1–5 (0%), 6–10 (10%), 11–20 (20%). Máximo permitido: 20.",
              output:
                "Particiones válidas: [1..5], [6..10], [11..20]. Inválidas: <=0 y >=21. En 2-value BVA: 0, 1, 5, 6, 10, 11, 20, 21 (8 valores).",
            },
          ],
          assessmentPrompt:
            istqbCtflV4Roadmap[3].assessmentPrompt,
          actionableLab: istqbCtflV4Roadmap[3].actionableLab,
          rubricCriteria: istqbCtflV4Roadmap[3].rubricCriteria,
        },
        {
          id: "istqb-ctfl-3",
          title: "Caja Blanca, Técnicas de Experiencia y Cobertura",
          subtitle: "Capítulo 4 CTFL v4.0 · Nivel Cognitivo K2–K3",
          cognitiveLevel: "K3",
          objectives: [
            "Calcular cobertura de sentencias y ramas, incluyendo ramas implícitas",
            "Aplicar error guessing, testing exploratorio y pruebas basadas en checklist",
            "Diseñar sesiones exploratorias con charter y tiempo acotado",
          ],
          officialResources: [
            {
              title: "ISTQB CTFL v4.0 Official Syllabus",
              url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
            },
          ],
          theoryMarkdown: [
            `### Concepto\n${istqbCtflV4Roadmap[4].coreConcept}`,
            `### Modelo mental\n${istqbCtflV4Roadmap[4].mentalModel}`,
            `### Ejemplo aplicado\n${istqbCtflV4Roadmap[4].realWorldExample}`,
            `### Error común\n${istqbCtflV4Roadmap[4].commonMistake}`,
          ].join("\n\n"),
          examples: [],
          actionableLab: istqbCtflV4Roadmap[4].actionableLab,
          assessmentPrompt: istqbCtflV4Roadmap[4].assessmentPrompt,
          rubricCriteria: istqbCtflV4Roadmap[4].rubricCriteria,
        },
        {
          id: "istqb-ctfl-4",
          title: "Test Management, Risk-Based Testing & Defect Lifecycle",
          subtitle: "Capítulo 5 CTFL v4.0 · Nivel Cognitivo K2–K3",
          cognitiveLevel: "K3",
          objectives: [
            "Priorizar casos por Risk Level (Likelihood × Impact)",
            "Aplicar Testing Quadrants y criterios de entrada/salida (DoR/DoD)",
          ],
          officialResources: [
            {
              title: "ISTQB CTFL v4.0 Official Syllabus",
              url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
    {
      id: "istqb-ctmat",
      code: "CT-MAT",
      title: "Mobile Application Testing (Specialist)",
      description:
        "Estrategia móvil, fragmentación de dispositivos, tipos de apps (Native/Hybrid/PWA), conectividad, sensores, interrupciones y automatización móvil.",
      modules: [
        {
          id: "istqb-ctmat-1",
          title: "Mobile Analytics, Device Matrix & App Architecture Types",
          subtitle: "Capítulo 1 CT-MAT · Nivel Cognitivo K2–K3",
          cognitiveLevel: "K3",
          objectives: [
            "Seleccionar la matriz de dispositivos basada en analítica real y riesgo de fragmentación",
            "Comparar riesgos de testing entre apps Native, Web, Hybrid y PWA",
            "Decidir cuándo usar emuladores/simuladores vs. dispositivos reales/cloud farms",
          ],
          officialResources: [
            {
              title: "ISTQB CT-MAT Official Syllabus",
              url: "https://istqb.org/certifications/mobile-application-testing/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "istqb-ctmat-2",
          title: "Interrupts, Connectivity, Battery, Sensors & Store Compliance",
          subtitle: "Capítulos 2–3 CT-MAT · Nivel Cognitivo K3–K4",
          cognitiveLevel: "K4",
          objectives: [
            "Diseñar pruebas de interrupciones (llamadas, push, permisos revocados, background/kill)",
            "Evaluar degradación de red (3G/offline/packet loss), consumo de batería/memoria y requisitos de App Store / Play Store",
          ],
          officialResources: [
            {
              title: "ISTQB CT-MAT Official Syllabus",
              url: "https://istqb.org/certifications/mobile-application-testing/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
    {
      id: "istqb-ctai",
      code: "CT-AI v2.0",
      title: "Testing AI-Based Systems v2.0",
      description:
        "Calidad de datos, métricas funcionales de ML, sesgo/equidad, pruebas de LLMs/GenAI, alucinaciones, metamórficas y drift en producción.",
      modules: [
        {
          id: "istqb-ctai-1",
          title: "ML Functional Performance Metrics, Overfitting & Data Quality",
          subtitle: "CT-AI v2.0 · Nivel Cognitivo K3–K4",
          cognitiveLevel: "K4",
          objectives: [
            "Interpretar Confusion Matrix, Precision, Recall, F1 y elegir según costo de FP vs. FN",
            "Detectar data leakage, overfitting, underfitting y sesgo en datasets",
          ],
          officialResources: [
            {
              title: "ISTQB CT-AI Official Certification Page",
              url: "https://istqb.org/certifications/artificial-intelligence-tester/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "istqb-ctai-2",
          title: "Metamorphic Testing, Adversarial Testing & GenAI/LLM Evaluation",
          subtitle: "CT-AI v2.0 · Nivel Cognitivo K3–K4",
          cognitiveLevel: "K4",
          objectives: [
            "Mitigar el Test Oracle Problem mediante Metamorphic Testing y Back-to-Back Testing",
            "Diseñar evaluaciones para LLMs: faithfulness, prompt injection, non-determinism y drift",
          ],
          officialResources: [
            {
              title: "ISTQB CT-AI Official Certification Page",
              url: "https://istqb.org/certifications/artificial-intelligence-tester/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
  ],
};
