import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 1B — ISTQB CTFL v4.0 Deep Educational Content (Chapters 4 & 5/6 — K3)
 * Covers:
 * - istqb-ctfl-2: Black-box Test Techniques (EP, 2-value & 3-value BVA, Decision Tables, State Transition)
 * - istqb-ctfl-3: White-box (Statement & Branch Coverage) & Experience-based Techniques
 * - istqb-ctfl-4: Test Management, Risk-Based Testing, PERT Estimation & Defect Lifecycle
 */

export const ISTQB_CTFL_M4_BLACKBOX_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CTFL-v4.0-Ch4.2-BlackBox-K3",
  cognitiveLevel: "K3",
  officialSyllabusSource:
    "ISTQB Certified Tester Foundation Level (CTFL) Syllabus v4.0 — Section 4.2: Black-box Test Techniques (4.2.1–4.2.4)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Como el testing exhaustivo es imposible (Principio #2), las técnicas de caja negra son la herramienta principal de un QA para diseñar la cantidad mínima de casos con la máxima detección de defectos directamente desde especificaciones.",
    problemItSolves:
      "Elimina la creación de suites infladas con datos redundantes y previene los clásicos errores 'off-by-one' (`<` vs `<=`) y combinaciones omitidas en reglas de negocio complejas.",
    prerequisites: [
      "Módulo 1 CTFL v4.0 (Principio #2: Testing exhaustivo es imposible).",
      "Módulo 3 CTFL v4.0 (Requisitos revisados y sin ambigüedad).",
    ],
    expectedCompetencies: [
      "Derivar particiones válidas e inválidas y calcular cobertura EP (Each Choice) (K3).",
      "Calcular valores límite exactos en 2-value BVA y 3-value BVA sobre particiones ordenadas (K3).",
      "Construir y reducir tablas de decisión para combinaciones de condiciones y calcular cobertura de transiciones de estado (K3).",
    ],
  },
  foundations: {
    formalDefinition:
      "Las técnicas de caja negra (Black-box Test Techniques, Sección 4.2) derivan condiciones y casos de prueba a partir de la documentación del comportamiento especificado (requisitos, historias, modelos), sin inspeccionar la estructura interna del código.",
    pedagogicalExplanation:
      "Imagina que pruebas un filtro de edad `[18, 65]`. Probar 22, 23, 24 y 25 desperdicia tiempo porque todos pertenecen a la misma partición válida (Equivalence Partitioning). Donde los programadores realmente fallan es en las fronteras (`17, 18, 19` y `64, 65, 66`, Boundary Value Analysis). Cuando varias condiciones interactúan (ej. edad + monto + cliente VIP), usas una Tabla de Decisión para no olvidar ninguna combinación.",
    analogyOrMentalModel:
      "Cortar un pastel en rebanadas equivalentes (EP) y probar exactamente los bordes donde cambia el sabor (BVA). Si el pastel depende de 3 ingredientes sí/no, armas una matriz de combinaciones (Decision Table).",
    corePrinciples: [
      "Equivalence Partitioning (EP): 1 valor representativo por cada partición (válida e inválida) alcanza 100% de cobertura Each Choice.",
      "Boundary Value Analysis (BVA) solo aplica a particiones ORDENADAS (números, fechas, longitudes); 2-value usa 2 valores por frontera y 3-value usa 3 valores por frontera.",
      "Decision Table Testing: con `n` condiciones booleanas existen `2^n` columnas antes de reducir condiciones irrelevantes (`-` / don't care).",
      "State Transition Testing: mide cobertura por All States, Valid Transitions (0-switch) o All Transitions (incluyendo inválidas).",
    ],
    bilingualTerminology: [
      {
        en: "Equivalence Partitioning (EP)",
        es: "Partición de equivalencia",
        definition:
          "Divide entradas/salidas en grupos donde todos los miembros deberían comportarse de forma equivalente.",
      },
      {
        en: "2-Value vs. 3-Value BVA",
        es: "Análisis de valores límite (2 y 3 valores)",
        definition:
          "2-value evalúa el límite y su vecino adyacente exterior; 3-value evalúa el límite y ambos vecinos (anterior y posterior).",
      },
      {
        en: "Decision Table Testing",
        es: "Pruebas de tabla de decisión",
        definition:
          "Técnica tabular para modelar reglas de negocio basadas en combinaciones de condiciones y acciones resultantes.",
      },
      {
        en: "Valid Transitions Coverage (0-switch)",
        es: "Cobertura de transiciones válidas",
        definition:
          "Porcentaje de todas las transiciones válidas entre estados ejercitadas por los casos de prueba.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — EP: identifica todas las particiones válidas Y todas las inválidas (no olvides extremos inferiores, superiores ni tipos no válidos). Cobertura EP = (Particiones cubiertas / Total particiones) × 100%.",
      "Paso 2 — BVA 2-value vs 3-value: verifica que la partición sea ordenada y determina el incremento mínimo (ej. `1` para enteros, `0.01` para montos con centavos). Lista los valores exactos sin duplicados.",
      "Paso 3 — Decision Table: lista `n` condiciones, genera las `2^n` columnas, descarta combinaciones imposibles (infeasible) y fusiona columnas idénticas usando `-` (don't care).",
      "Paso 4 — State Transition: construye la tabla de estados (Estados × Eventos) para detectar tanto transiciones válidas como transiciones inválidas (intentos no permitidos en un estado).",
    ],
    internalMechanisms:
      "3-value BVA es más estricto que 2-value BVA porque detecta un defecto adicional: si un desarrollador escribió `if (x == 18)` en lugar de `if (x >= 18)`, 2-value BVA (que prueba `17` y `18`) NO detectaría el bug, pero 3-value BVA (que prueba `17, 18, 19`) falla inmediatamente en `19`.",
    formulasOrRules: [
      "EP Coverage (Each Choice) = (Particiones cubiertas / Total de particiones) × 100%",
      "BVA 2-value para [min, max] entero = {min-1, min, max, max+1} (4 valores)",
      "BVA 3-value para [min, max] entero = {min-1, min, min+1, max-1, max, max+1} (6 valores)",
      "Columnas tabla de decisión completa (booleanas) = 2^n",
    ],
    conceptRelationships: [
      "Complementa el Capítulo 3 (si un requisito no define si un límite es inclusivo o exclusivo, es un defecto estático a resolver antes de aplicar BVA).",
      "Se combina con Risk-Based Testing del Capítulo 5: usar 3-value BVA en campos de alto riesgo (pagos) y 2-value en riesgo medio.",
    ],
    limitationsAndExceptions: [
      "BVA NO aplica a particiones no ordenadas (ej. colores `{Rojo, Verde, Azul}` o tipos de tarjeta `{Visa, MasterCard}`).",
      "En EP, combinar múltiples valores inválidos en un mismo caso de prueba puede enmascarar defectos (un error temprano impide validar los demás).",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "banking_fintech",
      scenario:
        "Un campo de transferencia acepta montos enteros desde $10 hasta $500 inclusive.",
      reasoning:
        "Identificamos 3 particiones (Inválida < 10, Válida 10..500, Inválida > 500). Las fronteras son 10 y 500 con paso entero 1.",
      solution:
        "EP (3 casos mínimos): {5, 250, 600}. 2-value BVA (4 valores): {9, 10, 500, 501}. 3-value BVA (6 valores): {9, 10, 11, 499, 500, 501}.",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario:
        "Regla de descuento en API de checkout: compra < $50 → 0%; $50 a $100 inclusive → 10%; > $100 → 20% (montos enteros >= $1; <= $0 es inválido).",
      reasoning:
        "Hay 4 particiones: Inválida (<=0), V1 (1..49), V2 (50..100), V3 (>=101). Las fronteras son 0/1, 49/50 y 100/101.",
      solution:
        "2-value BVA (6 valores únicos): {0, 1, 49, 50, 100, 101}. 3-value BVA añade los vecinos interiores: {-1, 0, 1, 2, 48, 49, 50, 51, 99, 100, 101, 102}.",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Una app móvil de crédito aprueba retiro instantáneo si: (C1) Biometría válida, (C2) Saldo suficiente, (C3) Cuenta activa. Si C3 es Falsa, siempre se rechaza sin importar C1 ni C2.",
      reasoning:
        "Con 3 condiciones booleanas hay 2^3 = 8 columnas. Como C3=Falsa fuerza Rechazo independientemente de C1 y C2, las 4 columnas con C3=Falsa se fusionan en una sola columna con `-` (don't care) en C1 y C2.",
      solution:
        "Tabla reducida de 5 columnas factibles: (T,T,T→Aprobar), (T,F,T→Rechazar), (F,T,T→Rechazar), (F,F,T→Rechazar), (-,-,F→Rechazar). Cubrir las 5 columnas logra 100% Decision Table Coverage.",
    },
  ],
  misconceptions: [
    {
      mistake: "Contar '100% EP' probando únicamente particiones válidas y olvidando las inválidas.",
      whyItHappens:
        "Los requisitos suelen describir solo el camino feliz ('acepta de 18 a 65').",
      incorrectExample:
        "Probé edad = 30 y cubrí el 100% de las particiones de [18, 65].",
      correctedExample:
        "Para [18, 65] existen 3 particiones (<18 inválida, 18..65 válida, >65 inválida); probar solo 30 cubre apenas 33.3% de EP.",
      examTrapNote:
        "En CTFL v4.0 K3 siempre cuenta particiones válidas E inválidas para el denominador de cobertura EP.",
    },
    {
      mistake: "Aplicar BVA sobre listas de opciones sin orden (ej. países o monedas).",
      whyItHappens:
        "Se intenta forzar BVA en todos los campos de un formulario.",
      incorrectExample:
        "Haré BVA de 2 valores para el selector de país {CO, MX, US}.",
      correctedExample:
        "El selector de país no es una partición ordenada; aplica Equivalence Partitioning (cada país válido + código inválido), NO BVA.",
      examTrapNote:
        "CTFL v4.0 4.2.2 especifica explícitamente que BVA solo aplica a particiones ordenadas.",
    },
  ],
  comparisonOrVisualMarkdown: `| Técnica Caja Negra | Mejor uso | Métrica de cobertura CTFL v4.0 |
| :--- | :--- | :--- |
| **Equivalence Partitioning** | Reducir entradas redundantes en rangos o categorías | \`(Particiones cubiertas / Total particiones) × 100%\` |
| **2-Value / 3-Value BVA** | Errores off-by-one en rangos ordenados | \`(Valores límite ejercitados / Total valores límite) × 100%\` |
| **Decision Table** | Reglas de negocio con múltiples condiciones combinadas | \`(Columnas factibles ejercitadas / Total columnas factibles) × 100%\` |
| **State Transition** | Flujos con estados (login, pedidos, sesiones) | All States / Valid Transitions (0-switch) / All Transitions |`,
  practicalApplication: {
    title: "Suite parametrizada EP + 3-Value BVA en Vitest/Playwright",
    environmentSetup:
      "Proyecto TypeScript con Vitest (`npm test`) para validar una función de comisión/descuento.",
    prerequisites: [
      "Node.js 22 y Vitest instalado en el repo.",
    ],
    commandsOrCode: `// Ejemplo ejecutable de 3-value BVA para rango [18, 65]
const BVA_3_CASES = [
  { age: 17, valid: false },
  { age: 18, valid: true },
  { age: 19, valid: true },
  { age: 64, valid: true },
  { age: 65, valid: true },
  { age: 66, valid: false },
];
// Ejecutar con: npx vitest run`,
    expectedOutputs:
      "Los 6 casos de frontera pasan contra la función real y fallan inmediatamente si se cambia `>=` por `>` o `==`.",
    verificationSteps: [
      "Introduce temporalmente una mutación `age > 18` y verifica que el caso `18` falla.",
      "Introduce `age === 18` y verifica que el caso `19` falla (probando el valor añadido de 3-value BVA).",
    ],
    troubleshooting: [
      "Si el campo admite decimales (ej. moneda), el paso mínimo NO es 1 sino `0.01` (fronteras `9.99, 10.00, 10.01`).",
    ],
    deliverables: [
      "Tabla EP + BVA (2-value y 3-value) + tabla de decisión reducida para 1 regla real de tu app.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Un campo entero acepta cantidades de 1 a 20 artículos por pedido. Lista los valores mínimos para 2-value BVA.",
      hint: "Incluye el límite inferior, su vecino inválido, el límite superior y su vecino inválido.",
      hiddenSolution: "4 valores: {0, 1, 20, 21}.",
      specificFeedback:
        "Asegúrate de no incluir valores interiores como 10 si la pregunta pide específicamente el mínimo para 2-value BVA.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Para el mismo rango [1, 20], ¿qué valores adicionales exige 3-value BVA y qué tipo de bug detecta que 2-value BVA no detecta?",
      hint: "Agrega los vecinos internos inmediatos a 1 y a 20.",
      hiddenSolution:
        "Agrega {2, 19} → total 6 valores: {0, 1, 2, 19, 20, 21}. Detecta errores como `qty == 1` en lugar de `qty >= 1`.",
      specificFeedback:
        "Ese es exactamente el motivo por el cual CTFL v4.0 distingue 2-value de 3-value BVA.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Un sistema de pagos tiene 4 estados: Created → Pending → Paid (o Failed). Desde Pending puede ir a Paid o Failed; desde Failed puede reintentarse volviendo a Pending. ¿Cuántas transiciones válidas existen y cuál es el mínimo de casos para 100% Valid Transitions Coverage?",
      hint: "Cuenta cada flecha válida: Created→Pending, Pending→Paid, Pending→Failed, Failed→Pending.",
      hiddenSolution:
        "Hay 4 transiciones válidas. Se pueden cubrir en 1 solo caso encadenado (Created → Pending → Failed → Pending → Paid) o en 2 casos (camino feliz + camino fallo-reintento-pago) alcanzando 100% Valid Transitions Coverage.",
      specificFeedback:
        "Recuerda que el número mínimo de casos para Valid Transitions puede ser menor que el número de transiciones si el flujo permite encadenarlas.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Simulacro K3] Un campo de contraseña acepta entre 8 y 12 caracteres inclusive. Ya ejecutaste pruebas con longitudes 7, 8, 12 y 13. ¿Qué porcentaje de cobertura alcanzaste para 2-value BVA y qué porcentaje para 3-value BVA?",
      hint: "Cuenta cuántos valores requiere 2-value (4) vs 3-value (6).",
      hiddenSolution:
        "2-value BVA: 4/4 = 100%. 3-value BVA: 4/6 = 66.7% (faltan longitudes 9 y 11).",
      specificFeedback:
        "Preguntas de porcentaje exacto 2-value vs 3-value son de las más evaluadas en CTFL v4.0 K3.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Cálculos guiados de EP y 2-value/3-value BVA en rangos simples.",
    masteryEvaluation:
      "Diseño completo de particiones, fronteras y tabla de decisión reducida con rúbrica >= 80%.",
    certificationSimulation:
      "Cálculo K3 de porcentajes de cobertura BVA 2-value vs 3-value y transiciones de estado.",
  },
  consolidation: {
    essentialSummary: [
      "EP cubre 1 representante por partición válida e inválida (Each Choice).",
      "BVA solo aplica a particiones ordenadas: 2-value (4 valores en un rango) vs. 3-value (6 valores).",
      "Decision Tables modelan combinaciones `2^n` reducibles con `-` (don't care).",
      "State Transition diferencia All States, Valid Transitions (0-switch) y All Transitions (incluyendo inválidas).",
    ],
    activeRecallQuestions: [
      "¿Qué defecto detecta 3-value BVA que 2-value BVA no detecta?",
      "¿Por qué no se deben agrupar múltiples entradas inválidas en un solo test de EP?",
      "¿Qué significa el símbolo `-` en una tabla de decisión reducida?",
    ],
    srsCandidates: [
      {
        front: "CTFL v4.0 Cap. 4.2: Diferencia exacta entre 2-value BVA y 3-value BVA en [10, 50]",
        back: "2-value: {9, 10, 50, 51} (4 valores). 3-value: {9, 10, 11, 49, 50, 51} (6 valores; detecta `==` en vez de `>=`).",
      },
      {
        front: "CTFL v4.0 Cap. 4.2: ¿Sobre qué tipo de particiones aplica BVA?",
        back: "Únicamente sobre particiones ordenadas (números, fechas, longitudes); nunca sobre listas sin orden.",
      },
    ],
    connectionsToPrevious: [
      "Operacionaliza el Principio #2 (Testing exhaustivo es imposible) de `istqb-ctfl-1`.",
    ],
    suggestedNextLessonId: "istqb-ctfl-3",
  },
  structuredResources: [
    {
      source: "ISTQB CTFL Syllabus v4.0 — Section 4.2 Black-box Test Techniques",
      author: "ISTQB",
      resourceType: "syllabus",
      authorityLevel: "official_syllabus",
      language: "en",
      estimatedMinutes: 45,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Verificar fórmulas oficiales de cobertura EP, 2-value/3-value BVA, Decision Tables y State Transition.",
      recommendationReason: "Única fuente normativa del examen K3 de caja negra.",
    },
    {
      source: "ISTQB Sample Exams v4.0 (Set A–D)",
      author: "ISTQB Exam Working Group",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 30,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Practicar al menos 5 preguntas K3 cronometradas de EP/BVA.",
      recommendationReason: "Preguntas oficiales publicadas por ISTQB con justificación de distractores.",
    },
  ],
};

export const ISTQB_CTFL_M5_WHITEBOX_EXP_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CTFL-v4.0-Ch4.3-4.4-WhiteBox-Experience-K3",
  cognitiveLevel: "K3",
  officialSyllabusSource:
    "ISTQB Certified Tester Foundation Level (CTFL) Syllabus v4.0 — Sections 4.3 (White-box) & 4.4 (Experience-based Test Techniques)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Las pruebas de caja negra pueden dejar ramas críticas sin ejecutar (como un `if` sin `else` o un manejo de excepción silencioso), y cuando los requisitos son incompletos o el tiempo apremia, las técnicas basadas en experiencia descubren bugs que ninguna especificación anticipó.",
    problemItSolves:
      "Aclara la relación exacta entre Statement Coverage y Branch Coverage (incluyendo ramas implícitas) y profesionaliza el Exploratory Testing mediante sesiones acotadas con Charter.",
    prerequisites: [
      "Módulo 4 (`istqb-ctfl-2` — Técnicas de Caja Negra).",
      "Lectura básica de condicionales `if / else` y bucles.",
    ],
    expectedCompetencies: [
      "Calcular Statement Coverage y Branch Coverage identificando ramas implícitas (K3).",
      "Demostrar por qué 100% Branch Coverage subsumes 100% Statement Coverage, pero no a la inversa (K2–K3).",
      "Aplicar Error Guessing, Session-Based Exploratory Testing (Charter) y Checklist-Based Testing (K2).",
    ],
  },
  foundations: {
    formalDefinition:
      "En ISTQB CTFL v4.0 (Sección 4.3), las técnicas de caja blanca derivan pruebas de la estructura interna del código: Statement Testing mide sentencias ejecutables cubiertas y Branch Testing mide ramas (transferencias de control incondicionales y condicionales, incluidas ramas implícitas). La Sección 4.4 define técnicas basadas en experiencia (Error Guessing, Exploratory Testing y Checklist-Based Testing).",
    pedagogicalExplanation:
      "Si tienes `if (isVip) { applyDiscount(); }` sin bloque `else`, existen DOS ramas: la rama `True` (entra al `if`) y la rama implícita `False` (salta el `if`). Con 1 solo test donde `isVip = true`, ejecutas el 100% de las sentencias (Statement Coverage = 100%), pero solo cubres 1 de las 2 ramas (Branch Coverage = 50%). Por eso 100% Branch Coverage garantiza 100% Statement Coverage, pero NO al revés.",
    analogyOrMentalModel:
      "Statement Coverage = pisar todas las baldosas de un parque; Branch Coverage = recorrer todos los caminos y desvíos (incluso el desvío de 'no entrar al atajo').",
    corePrinciples: [
      "100% Branch Coverage garantiza 100% Statement Coverage (subsumption), pero 100% Statement Coverage NO garantiza 100% Branch Coverage.",
      "Un `if` sin `else` SIEMPRE tiene 2 ramas: True y False (rama implícita).",
      "Error Guessing usa listas de ataques/fallos típicos (taxonomía de defectos) basados en experiencia pasada.",
      "Exploratory Testing profesional se ejecuta con Session-Based Test Management (SBTM): Charter claro + timebox (ej. 45–60 min) + debriefing.",
    ],
    bilingualTerminology: [
      {
        en: "Statement Coverage",
        es: "Cobertura de sentencias",
        definition:
          "Porcentaje de sentencias ejecutables en el código ejercitadas por una suite de pruebas.",
      },
      {
        en: "Branch Coverage",
        es: "Cobertura de ramas",
        definition:
          "Porcentaje de ramas (decisiones True/False, ramas de switch y ramas implícitas) ejercitadas.",
      },
      {
        en: "Error Guessing",
        es: "Predicción de errores",
        definition:
          "Técnica que anticipa errores del desarrollador basándose en experiencia previa y fallos históricos.",
      },
      {
        en: "Session-Based Exploratory Testing",
        es: "Testing exploratorio basado en sesiones",
        definition:
          "Diseño y ejecución simultáneos guiados por un Test Charter dentro de un bloque de tiempo fijo (timebox).",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Dibujar el grafo de flujo de control (CFG): cuenta cada sentencia ejecutable y cada flecha de decisión (cada `if` aporta 2 ramas: True y False, tenga o no `else`).",
      "Paso 2 — Calcular Statement Coverage: `(Sentencias ejecutadas / Total sentencias ejecutables) × 100%`.",
      "Paso 3 — Calcular Branch Coverage: `(Ramas ejercitadas / Total de ramas) × 100%`.",
      "Paso 4 — Complementar con Experience-Based: cuando falten especificaciones o haya presión de tiempo, define un Test Charter (`Explorar [módulo] con [recursos/técnicas] para descubrir [riesgos]`) en sesiones de 45 minutos.",
    ],
    internalMechanisms:
      "CTFL v4.0 reemplazó el término ambiguo 'Decision Coverage' de v3.1 por **Branch Coverage** en el nivel Foundation para ser consistente con la teoría de grafos de flujo de control (incluyendo ramas incondicionales y condicionales).",
    formulasOrRules: [
      "Statement Coverage = (Sentencias ejecutadas / Total sentencias ejecutables) × 100%",
      "Branch Coverage = (Ramas ejercitadas / Total de ramas) × 100%",
      "100% Branch Coverage ⇒ 100% Statement Coverage (nunca a la inversa).",
    ],
    conceptRelationships: [
      "Se ejecuta principalmente en Component Testing (Cap. 2) junto a herramientas de cobertura (Vitest/Istanbul/JaCoCo).",
      "Exploratory Testing se ubica en el Cuadrante Q3 de los Testing Quadrants (Cap. 5).",
    ],
    limitationsAndExceptions: [
      "100% Statement y 100% Branch Coverage NO detectan código faltante (requisitos que nunca se implementaron): para eso se requiere Caja Negra.",
      "Los Checklists envejecen y deben actualizarse periódicamente para evitar el Principio #5 (Tests wear out).",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "banking_fintech",
      scenario:
        "Código: `function fee(amount) { let f = 0; if (amount > 100) { f = 5; } return f; }`. Ejecutamos 1 solo test con `amount = 150`.",
      reasoning:
        "Con `amount = 150`, todas las sentencias ejecutables (`let f = 0`, `if`, `f = 5`, `return f`) se ejecutan (100% Statement). Sin embargo, el `if` tiene 2 ramas (True y False implícito) y solo se ejecutó True.",
      solution:
        "Statement Coverage = 100%. Branch Coverage = 1/2 = 50%. Se necesita un segundo test (ej. `amount = 50`) para cubrir la rama False y lograr 100% Branch Coverage.",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario:
        "Código con dos `if` secuenciales sin `else`: `if (a > 0) { x(); } if (b > 0) { y(); }`.",
      reasoning:
        "Para Statement Coverage basta 1 test (`a=1, b=1`) que entra a ambos `if`. Para Branch Coverage hay 4 ramas (T/F del primer `if` y T/F del segundo `if`); se cubren todas con 2 tests: `(a=1, b=1)` y `(a=0, b=0)`.",
      solution:
        "Mínimo para 100% Statement = 1 caso. Mínimo para 100% Branch = 2 casos.",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Lanzamiento urgente de modo offline en app móvil sin documentación detallada. QA dispone de 60 minutos antes del corte de beta.",
      reasoning:
        "No hay tiempo ni especificación formal para tablas de decisión exhaustivas; el enfoque ideal es Session-Based Exploratory Testing combinado con Error Guessing móvil (modo avión, reconexión intermitente, matar app en segundo plano).",
      solution:
        "Charter: 'Explorar checkout offline en iOS/Android con modo avión y pérdida de 4G para descubrir pérdida de carrito o doble cobro al reconectar' (Timebox: 45 min + 15 min debriefing y reporte de riesgos).",
    },
  ],
  misconceptions: [
    {
      mistake: "Creer que un `if` sin `else` tiene solo 1 rama.",
      whyItHappens:
        "Porque visualmente en el código solo hay un bloque `{ ... }` escrito.",
      incorrectExample:
        "Como no hay `else`, con `isVip = true` cubrí el 100% de las ramas.",
      correctedExample:
        "Todo `if` tiene 2 ramas (True y la rama implícita False que salta el bloque). Con `isVip = true` solo cubres el 50% de Branch Coverage.",
      examTrapNote:
        "Esta es la trampa #1 en cálculos K3 de Branch Coverage en CTFL v4.0.",
    },
    {
      mistake: "Confundir Exploratory Testing con 'hacer clic al azar sin plan (ad-hoc)'.",
      whyItHappens:
        "Por desconocer Session-Based Test Management (SBTM).",
      incorrectExample:
        "Exploratory Testing significa probar sin objetivos ni registro.",
      correctedExample:
        "Exploratory Testing profesional usa un Test Charter enfocado en riesgo, timebox definido, notas de sesión y debriefing estructurado.",
      examTrapNote:
        "En CTFL v4.0 Exploratory Testing es una técnica estructurada basada en aprendizaje simultáneo, diseño y ejecución.",
    },
  ],
  comparisonOrVisualMarkdown: `| Técnica | Fuente de diseño | Qué detecta mejor | Limitación principal |
| :--- | :--- | :--- | :--- |
| **Statement Testing** | Código fuente | Sentencias que explotan al ejecutarse | Ignora ramas implícitas y código faltante |
| **Branch Testing** | Grafo de flujo de control | Ramas True/False no probadas (subsumes Statement) | No detecta requisitos no implementados |
| **Error Guessing** | Experiencia / taxonomía | Bugs recurrentes (nulls, timeouts, Unicode) | Depende de la experiencia del tester |
| **Exploratory (SBTM)** | Charter + aprendizaje | Flujos inesperados, UX, integración compleja | Requiere disciplina de charter y registro |`,
  practicalApplication: {
    title: "Medición de Statement vs. Branch Coverage + Sesión Exploratoria con Charter",
    environmentSetup:
      "Repositorio local con Vitest y una función con 2 condicionales (`if` sin `else`).",
    prerequisites: [
      "Node.js 22 y `npm test` operativo.",
    ],
    commandsOrCode: `# Ejecutar pruebas unitarias con reporte de cobertura de ramas (si coverage provider está instalado)
npx vitest run tests/competency-engine.test.ts

# Plantilla de Test Charter (45 min):
# Explore: <módulo/flujo>
# With: <datos/red/dispositivo>
# To discover: <riesgos/defectos específicos>`,
    expectedOutputs:
      "Cálculo manual verificado de Statement vs. Branch Coverage sobre 1 función real + 1 hoja de sesión exploratoria de 45 min.",
    verificationSteps: [
      "Comprueba que contaste cada rama implícita `False` en todos los `if` sin `else`.",
      "Verifica que el Test Charter incluye qué explorar, con qué y qué riesgo descubrir.",
    ],
    troubleshooting: [
      "Si el coverage reporta < 100% en ramas aunque todas las líneas estén verdes: busca operadores ternarios (`?:`), `??` o `&&` que introducen ramas implícitas.",
    ],
    deliverables: [
      "Ejercicio resuelto de Statement vs. Branch Coverage + 1 Test Charter ejecutado.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "¿100% Statement Coverage garantiza 100% Branch Coverage? ¿Y 100% Branch Coverage garantiza 100% Statement Coverage?",
      hint: "Recuerda el `if` sin `else`.",
      hiddenSolution:
        "100% Statement NO garantiza 100% Branch; pero 100% Branch SÍ garantiza 100% Statement Coverage.",
      specificFeedback:
        "Regla fija de examen: Branch subsumes Statement, nunca al revés.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "En `if (x > 10) { if (y > 5) { doA(); } }`, ¿cuántos tests mínimos se necesitan para 100% Statement Coverage y cuántos para 100% Branch Coverage?",
      hint: "Hay 2 `if` anidados = 4 ramas (T1, F1, T2, F2).",
      hiddenSolution:
        "Statement Coverage (100%): 1 test (`x=11, y=6`). Branch Coverage (100%): 3 tests: `(x=11, y=6)` cubre T1+T2; `(x=11, y=1)` cubre T1+F2; `(x=5, y=6)` cubre F1.",
      specificFeedback:
        "En `if` anidados, necesitas 3 casos para Branch Coverage porque entrar al segundo `if` exige que el primero sea True.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Un equipo tiene 100% Branch Coverage en su módulo de pagos, pero en producción faltaba cobrar el impuesto municipal en 3 ciudades. Explica por qué 100% Branch Coverage no detectó este defecto y qué técnica de CTFL v4.0 lo habría evitado.",
      hint: "Piensa en qué analiza la caja blanca vs. la caja negra.",
      hiddenSolution:
        "Branch Coverage solo mide cobertura del código QUE EXISTE; no puede detectar requisitos omitidos (código faltante). Se habría evitado con revisión estática de requisitos (Cap. 3) y técnicas de caja negra como Decision Tables basadas en la especificación fiscal (Cap. 4.2).",
      specificFeedback:
        "Excelente diferenciación entre cobertura estructural y completitud funcional.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Simulacro K2] ¿En qué situación de proyecto es MÁS valioso aplicar Checklist-Based Testing combinado con Exploratory Testing según CTFL v4.0?",
      hint: "Considera disponibilidad de especificaciones, presión de tiempo y experiencia del equipo.",
      hiddenSolution:
        "Cuando las especificaciones son escasas, desactualizadas o inexistentes, o bajo fuerte presión de tiempo, combinando checklists basados en riesgos históricos para garantizar consistencia con sesiones exploratorias para descubrir defectos inesperados.",
      specificFeedback:
        "Las técnicas basadas en experiencia complementan —no reemplazan— a las de caja negra y caja blanca.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Cálculos de Statement vs. Branch en condicionales simples y anidados.",
    masteryEvaluation:
      "Análisis de ramas implícitas + diseño de sesión exploratoria con Charter (rúbrica >= 80%).",
    certificationSimulation:
      "Preguntas K2–K3 de subsumption de cobertura y selección de técnicas basadas en experiencia.",
  },
  consolidation: {
    essentialSummary: [
      "100% Branch Coverage implica 100% Statement Coverage, pero 100% Statement NO implica 100% Branch.",
      "Todo `if` sin `else` contiene una rama implícita `False`.",
      "La caja blanca nunca detecta requisitos no implementados (código faltante).",
      "Experience-based: Error Guessing, Exploratory Testing (SBTM con Charter + timebox) y Checklist-Based Testing.",
    ],
    activeRecallQuestions: [
      "¿Por qué un `if` anidado dentro de otro `if` requiere 3 casos para 100% Branch Coverage?",
      "¿Qué limitación fundamental tienen Statement y Branch Coverage frente a requisitos omitidos?",
      "¿Qué elementos componen un buen Test Charter en SBTM?",
    ],
    srsCandidates: [
      {
        front: "CTFL v4.0 Cap. 4.3: ¿Por qué 100% Statement Coverage no garantiza 100% Branch Coverage?",
        back: "Porque un `if` sin `else` tiene 2 ramas (True y False implícito); ejecutar solo True cubre 100% de sentencias pero apenas 50% de ramas.",
      },
      {
        front: "CTFL v4.0 Cap. 4.4: ¿Qué es Session-Based Exploratory Testing?",
        back: "Testing exploratorio estructurado con un Test Charter, bloque de tiempo fijo (timebox) y debriefing posterior.",
      },
    ],
    connectionsToPrevious: [
      "Complementa las técnicas de caja negra de `istqb-ctfl-2` cerrando brechas estructurales y de experiencia.",
    ],
    suggestedNextLessonId: "istqb-ctfl-4",
  },
  structuredResources: [
    {
      source: "ISTQB CTFL Syllabus v4.0 — Sections 4.3 & 4.4",
      author: "ISTQB",
      resourceType: "syllabus",
      authorityLevel: "official_syllabus",
      language: "en",
      estimatedMinutes: 40,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Revisar definiciones exactas de Statement Testing, Branch Testing y Experience-based Techniques.",
      recommendationReason: "Fuente canónica v4.0 (actualiza Decision Coverage → Branch Coverage).",
    },
    {
      source: "Explore It! — Reduce Risk and Increase Confidence with Exploratory Testing",
      author: "Elisabeth Hendrickson",
      resourceType: "book",
      authorityLevel: "supplementary_third_party",
      language: "en",
      estimatedMinutes: 30,
      version: "2013",
      validatedAt: "2026-12-29",
      url: "https://pragprog.com/titles/ehxta/explore-it/",
      associatedActivity: "Aplicar la plantilla oficial de Test Charter ('Explore X with Y to discover Z').",
      recommendationReason: "Referencia de industria complementaria para SBTM.",
    },
  ],
};

export const ISTQB_CTFL_M6_MANAGEMENT_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CTFL-v4.0-Ch5-6-TestManagement-Risk-Tools-K3",
  cognitiveLevel: "K3",
  officialSyllabusSource:
    "ISTQB Certified Tester Foundation Level (CTFL) Syllabus v4.0 — Chapter 5 (Managing the Test Activities) & Chapter 6 (Test Tools)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Un QA Lead o QA Architect no solo ejecuta pruebas: estima esfuerzo con rigor, prioriza por riesgo real de negocio, controla criterios de salida (Go/No-Go) y escribe reportes de defectos accionables que aceleran decisiones ejecutivas.",
    problemItSolves:
      "Evita estimaciones arbitrarias ('a ojo'), confusión entre riesgos de proyecto y de producto, y discusiones interminables sobre severidad vs. prioridad en triage de defectos.",
    prerequisites: [
      "Módulos 1–5 CTFL v4.0 (principios, niveles, técnicas de caja negra y caja blanca).",
    ],
    expectedCompetencies: [
      "Calcular estimaciones Three-Point (PERT: E y SD) y aplicar Ratios, Extrapolation y Wideband Delphi / Planning Poker (K3).",
      "Distinguir Project Risk vs. Product Risk y priorizar pruebas por Risk Level = Likelihood × Impact (K2–K3).",
      "Ubicar pruebas en los Testing Quadrants (Q1–Q4), gestionar Entry/Exit Criteria (DoR/DoD), Defect Management y riesgos de Test Automation (K2–K3).",
    ],
  },
  foundations: {
    formalDefinition:
      "Según ISTQB CTFL v4.0 (Capítulo 5), la gestión de pruebas abarca Test Planning (Entry/Exit Criteria, estimación), Risk Management (Product vs. Project Risks), Test Monitoring & Control, Configuration Management y Defect Management; el Capítulo 6 cubre los beneficios y riesgos de la automatización de pruebas.",
    pedagogicalExplanation:
      "Cuando quedan 3 días para un lanzamiento, no puedes correrlo todo. Primero clasificas qué riesgos son de **Producto** (impactan la calidad del software: doble débito, fuga de datos) y cuáles son de **Proyecto** (afectan la entrega: falta de ambiente, enfermedad de un ingeniero). Luego priorizas los Product Risks multiplicando Probabilidad × Impacto, estimas con PERT `E = (a + 4m + b)/6` y proteges el release con Exit Criteria (DoD) medibles.",
    analogyOrMentalModel:
      "Sala de emergencias (Triage): Risk Level decide a quién atender primero; PERT estima cuánto tiempo toma estabilizar al paciente; Entry/Exit Criteria son los signos vitales mínimos para dar el alta (release).",
    corePrinciples: [
      "Risk Level = Risk Likelihood × Risk Impact. El testing mitiga Product Risks; la gestión operativa mitiga Project Risks.",
      "Three-Point Estimation (PERT): E = (a + 4m + b) / 6 y SD = (b - a) / 6.",
      "Testing Quadrants: Q1 (Tech/Support), Q2 (Business/Support), Q3 (Business/Critique), Q4 (Tech/Critique).",
      "Severidad (impacto técnico) ≠ Prioridad (urgencia de negocio).",
      "Cap. 6 Test Tools: la automatización reduce trabajo repetitivo y mejora consistencia, pero conlleva riesgos de mantenimiento, expectativas irreales y falsa confianza si no se diseña bien.",
    ],
    bilingualTerminology: [
      {
        en: "Product Risk vs. Project Risk",
        es: "Riesgo de producto vs. Riesgo de proyecto",
        definition:
          "Product Risk afecta calidad del software; Project Risk afecta gestión, recursos, presupuesto o cronograma.",
      },
      {
        en: "Entry / Exit Criteria (DoR / DoD)",
        es: "Criterios de entrada y salida",
        definition:
          "Precondiciones mínimas para iniciar una actividad y condiciones verificables para darla por terminada.",
      },
      {
        en: "Three-Point Estimation (PERT)",
        es: "Estimación de tres puntos",
        definition:
          "Técnica matemática usando estimación optimista (a), más probable (m) y pesimista (b): E = (a + 4m + b)/6.",
      },
      {
        en: "Test Monitoring & Test Control",
        es: "Monitorización y control de pruebas",
        definition:
          "Monitoring recopila métricas de avance/riesgo; Control toma acciones correctivas cuando hay desviaciones.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Separar Product vs. Project Risks: asigna mitigación vía pruebas (técnicas rigurosas, orden de ejecución) a los Product Risks, y acciones de gestión (mocks, reasignación, escalamiento) a los Project Risks.",
      "Paso 2 — Calcular estimación PERT: aplica `E = (a + 4m + b) / 6` y `SD = (b - a) / 6` reportando el intervalo `E ± SD`.",
      "Paso 3 — Balancear Testing Quadrants (Q1–Q4) y Test Pyramid: asegura base sólida en Q1/Q2 automatizado, validación exploratoria/UAT en Q3 y performance/seguridad en Q4.",
      "Paso 4 — Redactar Defect Reports reproducibles y controlar Exit Criteria: incluye pasos exactos, esperado vs. actual, entorno, versión, severidad, prioridad y evidencia.",
    ],
    internalMechanisms:
      "En Three-Point Estimation (PERT), el peso `4m` pondera la estimación más probable para evitar que un valor extremo optimista o pesimista distorsione linealmente la media (a diferencia de un promedio simple `(a+m+b)/3`).",
    formulasOrRules: [
      "Risk Level = Likelihood × Impact",
      "PERT E = (a + 4m + b) / 6",
      "PERT SD = (b - a) / 6",
    ],
    conceptRelationships: [
      "Integra todas las técnicas de Cap. 1–4 dentro de un plan gobernable por riesgo y métricas.",
      "Alimenta directamente las decisiones Go/No-Go y comunicación ejecutiva de QA Architect.",
    ],
    limitationsAndExceptions: [
      "El testing reduce y hace visible el Product Risk, pero nunca lo lleva a cero absoluto.",
      "Adoptar herramientas de automatización (Cap. 6) sin estrategia ni mantenimiento empeora la productividad en lugar de mejorarla.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "banking_fintech",
      scenario:
        "Estimación PERT para pruebas de módulo de transferencias: optimista `a = 8h`, más probable `m = 14h`, pesimista `b = 32h`.",
      reasoning:
        "Sustituimos en las fórmulas oficiales PERT CTFL v4.0 sin caer en la trampa del promedio simple.",
      solution:
        "E = (8 + 4×14 + 32) / 6 = (8 + 56 + 32) / 6 = 96 / 6 = 16 horas. SD = (32 - 8) / 6 = 4 horas. Reporte: 16 ± 4 horas (rango probable 12–20h).",
    },
    {
      level: "intermediate",
      domain: "performance",
      scenario:
        "Antes de Black Friday aparecen 3 eventos: (A) posible doble débito por timeout en pagos (L=4, I=5); (B) logo pixelado en página 'Acerca de' (L=5, I=1); (C) el único ingeniero de k6 está incapacitado.",
      reasoning:
        "Separamos calidad del producto (A y B) de capacidad operativa del equipo (C). Calculamos Risk Level = L×I para priorizar.",
      solution:
        "A = Product Risk crítico (Risk Level 20 → prioridad #1 con Q2 API idempotency + Q4 carga/caos). B = Product Risk bajo (Risk Level 5). C = Project Risk (mitigar reasignando scripts automatizados existentes o escalando soporte, no con más tests funcionales).",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "Un VP propone automatizar el 100% de las pruebas manuales de UI con Playwright en 2 semanas para eliminar por completo el testing manual.",
      reasoning:
        "Evaluamos la propuesta con CTFL v4.0 Cap. 6 (beneficios y riesgos de Test Automation) y Test Pyramid / Testing Quadrants.",
      solution:
        "Riesgos identificados: expectativa irreal de 100% automatización, alto costo de mantenimiento en UI frágil (pirámide invertida) y pérdida del Cuadrante Q3 (Exploratory/Usability). Contrapropuesta: automatizar flujos estables de alto ROI en Q1/Q2/Q4 y mantener sesiones exploratorias acotadas en Q3.",
    },
  ],
  misconceptions: [
    {
      mistake: "Calcular Three-Point Estimation con promedio simple `(a + m + b) / 3`.",
      whyItHappens:
        "Se olvida la ponderación beta (PERT) de `4m` dividida entre `6`.",
      incorrectExample:
        "Para a=6, m=12, b=24 → (6+12+24)/3 = 14 horas.",
      correctedExample:
        "Para a=6, m=12, b=24 → E = (6 + 4×12 + 24)/6 = 13 horas; SD = (24 - 6)/6 = 3 horas.",
      examTrapNote:
        "En examen K3 el promedio simple casi siempre aparece como distractor exacto.",
    },
    {
      mistake: "Clasificar 'ambiente de staging caído' o 'falta de licencias' como Product Risk.",
      whyItHappens:
        "Porque bloquea las pruebas del producto.",
      incorrectExample:
        "Staging inestable es un Product Risk crítico.",
      correctedExample:
        "Staging inestable es un Project Risk (afecta la capacidad de ejecutar y entregar el proyecto), NO un defecto de calidad del software en producción.",
      examTrapNote:
        "Trampa clásica Cap. 5: Product Risk = calidad del software; Project Risk = recursos, entorno, tiempos, proveedores.",
    },
  ],
  comparisonOrVisualMarkdown: `| Cuadrante | Orientación | Propósito | Ejemplo |
| :--- | :--- | :--- | :--- |
| **Q1** | Technology-facing | Support the team | Unit / Component tests (automatizados) |
| **Q2** | Business-facing | Support the team | Functional, BDD/ATDD, API contract tests |
| **Q3** | Business-facing | Critique the product | Exploratory testing, Usability, UAT |
| **Q4** | Technology-facing | Critique the product | Performance (k6), Security (OWASP), Reliability |`,
  practicalApplication: {
    title: "Plan de Gestión de Riesgos, PERT y Exit Criteria para Release",
    environmentSetup:
      "Hoja de cálculo o Markdown `release-test-management-plan.md` sobre un release real.",
    prerequisites: [
      "Lista de 6 riesgos candidatos y 3 épicas por estimar.",
    ],
    commandsOrCode: `# Fórmula verificable PERT en Node.js (one-liner)
node -e "const a=8,m=14,b=32; console.log({ E: (a+4*m+b)/6, SD: (b-a)/6 })"`,
    expectedOutputs:
      "`{ E: 16, SD: 4 }` y documento con 3 Product Risks, 3 Project Risks, mapeo Q1–Q4, 1 Defect Report y 4 Exit Criteria medibles.",
    verificationSteps: [
      "Verifica que ningún Project Risk fue clasificado como Product Risk.",
      "Confirma que cada Exit Criterion es objetivo y binario (ej. '0 defectos P1 abiertos', no 'calidad aceptable').",
    ],
    troubleshooting: [
      "Si severidad y prioridad siempre son iguales en tu reporte: revisa un caso de baja severidad técnica pero alta prioridad de negocio (ej. error de marca en la home).",
    ],
    deliverables: [
      "Documento `release-test-management-plan.md` completo con PERT, matriz de riesgos y Exit Criteria.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Calcula E y SD con Three-Point Estimation para `a = 4h`, `m = 10h`, `b = 22h`.",
      hint: "Usa `E = (a + 4m + b) / 6` y `SD = (b - a) / 6`.",
      hiddenSolution: "E = (4 + 40 + 22) / 6 = 66 / 6 = 11h. SD = (22 - 4) / 6 = 3h (11 ± 3h).",
      specificFeedback:
        "Verifica siempre que el divisor es 6 tanto para E como para SD.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Clasifica como Product Risk o Project Risk: (1) Fuga de memoria en checkout iOS; (2) Retraso de 5 días en entrega de dispositivo de prueba; (3) Error de cálculo de impuestos.",
      hint: "Pregunta: ¿afecta al software que usa el cliente (Product) o a la ejecución del proyecto (Project)?",
      hiddenSolution:
        "(1) Product Risk; (2) Project Risk; (3) Product Risk.",
      specificFeedback:
        "El retraso de hardware de prueba es un riesgo operativo de proyecto, aunque indirectamente reduzca la cobertura.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Define 3 Exit Criteria objetivos (DoD) para un release de pagos móviles y explica qué diferencia a Test Monitoring de Test Control cuando uno de esos criterios falla 24 horas antes del lanzamiento.",
      hint: "Monitoring = medir; Control = decidir y actuar.",
      hiddenSolution:
        "Exit Criteria: (1) 0 defectos P1/P2 abiertos en pagos; (2) 100% de suites críticas Q1/Q2 en verde en CI; (3) p99 de checkout < 1.5s en prueba Q4. Si falla 24h antes, Test Monitoring reporta el incumplimiento del criterio y Test Control ejecuta una acción correctiva (postergar release, activar feature flag o reducir alcance con aprobación de stakeholders).",
      specificFeedback:
        "Sin acciones de Test Control, las métricas de Test Monitoring son solo reportes pasivos.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Simulacro K2] Un error tipográfico grave en el nombre de la empresa aparece en la pantalla principal de login de un banco, sin afectar la funcionalidad de autenticación. ¿Cómo se clasifican su Severidad y Prioridad?",
      hint: "Separa impacto técnico en el sistema vs. urgencia comercial/reputacional.",
      hiddenSolution:
        "Severidad BAJA (no impide ni degrada la funcionalidad técnica de login) y Prioridad ALTA (alto impacto reputacional/de marca que el negocio necesita corregir de inmediato antes de salir).",
      specificFeedback:
        "Este es el caso arquetípico para demostrar que Severidad y Prioridad son dimensiones independientes.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Ejercicios PERT y clasificación Product vs. Project Risk.",
    masteryEvaluation:
      "Plan de gestión de riesgos, estimación PERT y Exit Criteria con rúbrica >= 80%.",
    certificationSimulation:
      "Pregunta situacional K2–K3 sobre Severidad vs. Prioridad, Testing Quadrants y riesgos de automatización.",
  },
  consolidation: {
    essentialSummary: [
      "Risk Level = Likelihood × Impact; separa siempre Product Risks de Project Risks.",
      "PERT: `E = (a + 4m + b)/6` y `SD = (b - a)/6`.",
      "Testing Quadrants Q1–Q4 balancean soporte al equipo vs. crítica del producto y foco técnico vs. negocio.",
      "Severidad (técnica) ≠ Prioridad (negocio); Test Monitoring mide y Test Control actúa.",
    ],
    activeRecallQuestions: [
      "¿Cuál es la fórmula exacta de E y SD en Three-Point Estimation?",
      "¿En qué cuadrante (Q1–Q4) ubicas Exploratory Testing y en cuál Performance Testing?",
      "Da un ejemplo de defecto con Severidad Baja y Prioridad Alta, y otro con Severidad Alta y Prioridad Baja.",
    ],
    srsCandidates: [
      {
        front: "CTFL v4.0 Cap. 5: Fórmulas de Three-Point Estimation (PERT)",
        back: "E = (a + 4m + b) / 6 · SD = (b - a) / 6 (donde a=optimista, m=más probable, b=pesimista).",
      },
      {
        front: "CTFL v4.0 Cap. 5: ¿Qué distingue Product Risk de Project Risk?",
        back: "Product Risk afecta la calidad del software para usuarios/negocio; Project Risk afecta gestión, recursos, entornos o cronograma.",
      },
    ],
    connectionsToPrevious: [
      "Orquesta las técnicas de Cap. 1–4 bajo un marco de gestión basado en riesgo y cierra el bloque CTFL v4.0.",
    ],
    suggestedNextLessonId: "istqb-ctmat-1",
  },
  structuredResources: [
    {
      source: "ISTQB CTFL Syllabus v4.0 — Chapters 5 & 6",
      author: "ISTQB",
      resourceType: "syllabus",
      authorityLevel: "official_syllabus",
      language: "en",
      estimatedMinutes: 45,
      version: "4.0",
      validatedAt: "2026-12-29",
      url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      associatedActivity: "Revisar secciones 5.1–5.5 (Plan, Risk, Monitoring, CM, Defects) y 6.1–6.2 (Test Tools).",
      recommendationReason: "Fuente normativa oficial del examen CTFL v4.0.",
    },
    {
      source: "Agile Testing Condensed — Testing Quadrants",
      author: "Lisa Crispin & Janet Gregory",
      resourceType: "book",
      authorityLevel: "supplementary_third_party",
      language: "en",
      estimatedMinutes: 25,
      version: "2019",
      validatedAt: "2026-12-29",
      url: "https://agiletester.ca/agile-testing-condensed/",
      associatedActivity: "Mapear las suites de tu proyecto actual en los 4 cuadrantes Q1–Q4.",
      recommendationReason: "Fuente original de los Testing Quadrants referenciados por CTFL v4.0.",
    },
  ],
};
