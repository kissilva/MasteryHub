import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 2B — English Progressive Deep Educational Content (B1+ / B2)
 * Covers:
 * - eng-b1-oct5: QA Requirements Analysis in English (4-Category Methodology)
 * - eng-b1-1: Precision Bug Reports (Actual vs. Expected)
 * - eng-b1-2: Escalating Blockers Without Friction (B-I-A-N & Conditionals)
 * - eng-b2-1: Diplomatic Pushback on Scope & Quality Risks (A-C-E-O & Hedging)
 */

export const ENG_B1_OCT5_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B1+-RequirementsAnalysis-4Categories",
  cognitiveLevel: "B1",
  officialSyllabusSource:
    "CEFR Companion Volume (B1+) — Analytical Written Precision & Clarifying Ambiguities in Technical Specifications",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Declarar un 'bug' cuando la especificación nunca definió el comportamiento esperado genera disputas estériles con Dev y Product. Saber expresar en inglés qué está demostrado y qué está indeterminado te posiciona como QA riguroso.",
    problemItSolves:
      "Elimina la suposición de reglas de negocio y entrega estructuras exactas en inglés (`The requirement does not define...`, `There is not enough information to determine whether...`) para clasificar hallazgos en 4 categorías.",
    prerequisites: [
      "Módulo `eng-b1-0` (tiempos pasados) y ISTQB Cap. 3 (Testing Estático de requisitos).",
    ],
    expectedCompetencies: [
      "Clasificar hallazgos en 4 categorías QA sin inventar valores esperados ni reglas de negocio (B1+/B2).",
      "Formular preguntas cerradas y verificables al BA/PO usando cláusulas `whether` y `What happens if...?` (B1+).",
      "Distinguir un incumplimiento demostrado (`Demonstrated non-compliance`) de un vacío de especificación (`Undetermined`) (B1+).",
    ],
  },
  foundations: {
    formalDefinition:
      "El análisis riguroso de requisitos en inglés técnico clasifica toda observación en cuatro estados mutuamente excluyentes: (1) Demonstrated compliance, (2) Demonstrated non-compliance, (3) Undetermined results due to insufficient information, y (4) Identified risks.",
    pedagogicalExplanation:
      "Si una spec dice 'Only account owners can view transactions' y la API devuelve HTTP 404 en vez de 403 a otro usuario, ¿es un bug? NO necesariamente: muchos sistemas devuelven 404 deliberadamente por seguridad (evitar enumeración de IDs). Como la spec no fijó el código HTTP exacto, el resultado sobre el código HTTP es **Undetermined**, mientras que impedir ver la transacción es **Demonstrated compliance**.",
    analogyOrMentalModel:
      "Corte judicial de QA: nunca condenes sin ley escrita (spec). Si la ley no cubre el caso, levanta una moción de aclaración al PO (`The requirement does not define...`).",
    corePrinciples: [
      "Nunca inventes un valor esperado ni una regla de negocio que no exista en la especificación.",
      "Usa `whether` (no solo `if`) para preguntas indirectas formales: `to determine whether...`.",
      "Toda clasificación `Undetermined` DEBE acompañarse de 1 pregunta concreta y accionable para el BA/PO.",
      "Separa el riesgo (`Identified risk`) del defecto probado (`Demonstrated non-compliance`).",
    ],
    bilingualTerminology: [
      {
        en: "Demonstrated compliance / non-compliance",
        es: "Cumplimiento / incumplimiento demostrado",
        definition:
          "Evidencia directa de que el comportamiento cumple o viola una cláusula explícita de la spec.",
      },
      {
        en: "Undetermined due to insufficient information",
        es: "Indeterminado por falta de especificación",
        definition:
          "El comportamiento observado cae fuera de lo definido; requiere aclaración del BA/PO.",
      },
      {
        en: "Identified risk",
        es: "Riesgo identificado",
        definition:
          "Posible impacto negativo (seguridad, UX, pérdida de datos) que debe evaluarse aunque no viole texto explícito.",
      },
      {
        en: "Whether (indirect question)",
        es: "Si (en cláusula nominal formal)",
        definition:
          "Conector preferido tras verbos como `determine`, `define`, `specify` (`does not specify whether...`).",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Lee la cláusula textual del requisito sin añadir suposiciones personales.",
      "Paso 2 — Compara lo observado contra lo textual: ¿lo cumple explícitamente (Compliance), lo contradice explícitamente (Non-compliance) o no está especificado (Undetermined)?",
      "Paso 3 — Redacta el hallazgo con precisión neutral: `The requirement does not define whether...`",
      "Paso 4 — Formula 1 pregunta cerrada al BA/PO (`What happens if...?` / `Should the API return 403 or 404 when...?`) y nombra el `Identified risk` asociado.",
    ],
    internalMechanisms:
      "Usar `does not define` / `does not specify` + `whether` evita el tono acusatorio ('The spec is bad') y enfoca la conversación en cerrar la ambigüedad técnica.",
    formulasOrRules: [
      "The requirement does not define/specify whether [condition].",
      "There is not enough information to determine whether [behavior] is expected.",
      "Question for PO/BA: What happens if [edge case]?",
    ],
    conceptRelationships: [
      "Aplica en inglés el Testing Estático de requisitos de ISTQB CTFL Cap. 3 (`ctfl-v4-m3-static`).",
    ],
    limitationsAndExceptions: [
      "Si el comportamiento viola un estándar obligatorio de seguridad (ej. exponer datos de otro usuario), sí es `Demonstrated non-compliance` + `Identified risk` crítico.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "apis_microservices",
      scenario:
        "Spec: 'Only account owners can view transactions.' Un usuario autenticado pide el ID de otro usuario y recibe HTTP 404 en lugar de 403.",
      reasoning:
        "El acceso no autorizado fue bloqueado (Compliance con 'only owners can view'), pero la spec no define si debe devolverse 403 o 404 (Undetermined).",
      solution:
        "Demonstrated compliance: unauthorized access to the transaction data is blocked. Undetermined: The requirement does not specify whether unauthorized requests should return HTTP 403 or 404 (security by obscurity). Question for PO/Backend: Should we standardize on 404 to prevent ID enumeration?",
    },
    {
      level: "intermediate",
      domain: "banking_fintech",
      scenario:
        "Spec: 'Daily withdrawal limit is $1,000.' Un usuario retira $600 a las 11:59 PM UTC y $600 a las 12:01 AM UTC.",
      reasoning:
        "La spec no aclara si 'daily' significa día calendario UTC, zona horaria local del usuario o ventana móvil de 24 horas (rolling 24h).",
      solution:
        "Undetermined: There is not enough information to determine whether 'daily' means a UTC calendar day, local timezone day, or a rolling 24-hour window. Identified risk: users could bypass daily fraud controls across midnight. Question for PO: Which time-window definition applies to the $1,000 limit?",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Un usuario desactiva notificaciones por correo en iOS y las activa en Web al mismo tiempo; la spec no define política de resolución de conflictos.",
      reasoning:
        "Al no existir regla de concurrencia (last-write-wins vs. server timestamp vs. optimistic locking), no podemos declarar un bug sin especificación, pero sí existe un riesgo real de estado inconsistente.",
      solution:
        "Undetermined: The requirement does not define a conflict-resolution policy for concurrent updates across devices. Identified risk: silent preference overwrites leading to missed compliance alerts. Question for PO/Architect: Should concurrent preference updates follow last-write-wins based on server timestamp?",
    },
  ],
  misconceptions: [
    {
      mistake: "Reportar como 'Bug' cualquier comportamiento que te parece raro aunque la spec no lo defina.",
      whyItHappens:
        "Se asumen reglas implícitas por experiencia en otros proyectos.",
      incorrectExample:
        "Bug: The API returns 404 instead of 403, which is wrong.",
      correctedExample:
        "Undetermined: The requirement does not specify whether 403 or 404 is expected for unauthorized resource access. Could Backend/PO confirm the expected status code?",
      examTrapNote:
        "Regla clave de calidad QA: nunca inventes reglas de negocio no documentadas.",
    },
    {
      mistake: "Usar 'The requirement doesn't say nothing about...' (doble negación).",
      whyItHappens:
        "Transferencia directa del español ('no dice nada').",
      incorrectExample:
        "The requirement doesn't say nothing about max OTP attempts.",
      correctedExample:
        "The requirement does not define (or says nothing about) a maximum number of OTP attempts.",
      examTrapNote:
        "La doble negación en inglés es un error gramatical grave que baja la banda a A2.",
    },
  ],
  comparisonOrVisualMarkdown: `| Categoría QA | Cuándo usarla | Frase ancla en inglés |
| :--- | :--- | :--- |
| **Demonstrated compliance** | Cumple cláusula explícita | \`The observed behavior complies with...\` |
| **Demonstrated non-compliance** | Viola cláusula explícita | \`This directly violates the requirement stating that...\` |
| **Undetermined** | Falta definición en la spec | \`The requirement does not define whether...\` |
| **Identified risk** | Impacto potencial a mitigar | \`Identified risk: without a max-attempt cap, brute-force attacks remain possible.\` |`,
  practicalApplication: {
    title: "Análisis de 3 Requisitos Ambiguos en Inglés (4 Categorías)",
    environmentSetup:
      "Borrador Markdown o comentario en Jira/Confluence sobre 1 historia real de tu sprint.",
    prerequisites: [
      "Tener 1 historia de usuario real o los 5 casos del prompt de evaluación.",
    ],
    commandsOrCode: `# Checklist de verificación lingüística (4 categorías):
# [ ] 0 reglas de negocio inventadas
# [ ] Uso correcto de 'whether' y 'The requirement does not define...'
# [ ] 0 dobles negaciones ('doesn't say nothing')
# [ ] 1 pregunta concreta al BA/PO por cada punto Undetermined`,
    expectedOutputs:
      "Análisis escrito en inglés clasificando compliance, non-compliance, undetermined y risks con preguntas cerradas.",
    verificationSteps: [
      "Verifica que cada punto `Undetermined` termina con una pregunta clara que el PO puede responder en 1 frase.",
      "Confirma que no asumiste códigos HTTP ni zonas horarias no escritas en la spec.",
    ],
    troubleshooting: [
      "Si te cuesta no asumir: subraya literalmente las palabras del requisito; todo lo que NO esté subrayado es `Undetermined` o `Identified risk`.",
    ],
    deliverables: [
      "Análisis completo en inglés de los casos de requisitos usando las 4 categorías.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige la doble negación y hazla profesional: 'The spec doesn't say nothing if the OTP expires after 3 tries.'",
      hint: "Usa `does not specify whether`.",
      hiddenSolution:
        "The requirement does not specify whether the OTP expires after 3 failed attempts.",
      specificFeedback:
        "Natural, neutro y completamente libre de doble negación.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Spec: 'Orders can be canceled before shipping.' El estado es 'Preparing shipment' y el botón Cancel está deshabilitado. Clasifica (Compliance / Non-compliance / Undetermined) y formula 1 pregunta al PO.",
      hint: "¿'Preparing shipment' cuenta como 'antes de enviar' o como parte del proceso de envío?",
      hiddenSolution:
        "Undetermined: The requirement does not define whether 'Preparing shipment' is considered 'before shipping' or already past the cancellation cut-off. Question for PO: Should users still be able to cancel an order while its status is 'Preparing shipment'?",
      specificFeedback:
        "Detectaste exactamente la ambigüedad semántica del término 'before shipping'.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Analiza en inglés: 'Users receive a 6-digit OTP valid for 5 minutes.' Al ingresar un código expirado, la API responde HTTP 200 con `{ error: 'expired' }` y no existe límite de intentos. Usa las 4 categorías.",
      hint: "Separa rechazo del código expirado, contrato HTTP 200 vs 4xx y riesgo de fuerza bruta.",
      hiddenSolution:
        "Demonstrated compliance: expired codes are rejected with an error message. Undetermined: The requirement does not define the expected HTTP status code (e.g., 200 vs. 400/401) or a maximum attempt limit. Identified risk: without an attempt cap, attackers can brute-force 6-digit codes within 5 minutes. Question for PO/Security: Should expired OTPs return HTTP 400/401 and enforce a 5-attempt lockout?",
      specificFeedback:
        "Excelente equilibrio entre rigor de especificación y criterio de seguridad.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B1+] En una sesión de refinamiento en vivo (30s en voz alta), cuestiona sin sonar confrontacional la frase 'The dashboard should load quickly for all users.'",
      hint: "Usa `The requirement does not define what 'quickly' means` + propone métrica P95.",
      hiddenSolution:
        "Quick question before we size this story: the requirement does not define what 'quickly' means in measurable terms. Could we agree on a concrete threshold—for example, P95 under 1.5 seconds on 4G—so Dev and QA share the same acceptance criteria?",
      specificFeedback:
        "Precisión técnica y tono 100% colaborativo.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Corrección de doble negación y clasificación de ambigüedad en 'before shipping'.",
    masteryEvaluation:
      "Análisis escrito en inglés de los 5 casos de la Ronda Pendiente (rúbrica >= 80%).",
    certificationSimulation:
      "Intervención oral espontánea de 30s en refinement cuestionando un requisito ambiguo.",
  },
  consolidation: {
    essentialSummary: [
      "Clasifica siempre en 4 categorías: Compliance, Non-compliance, Undetermined, Identified risks.",
      "Nunca inventes reglas de negocio; usa `The requirement does not define whether...`.",
      "Evita dobles negaciones y acompaña cada punto `Undetermined` con 1 pregunta clara al PO.",
    ],
    activeRecallQuestions: [
      "¿Cuáles son las 4 categorías del análisis QA de requisitos?",
      "¿Por qué HTTP 404 en vez de 403 puede ser `Undetermined` y no automáticamente un bug?",
      "¿Qué conector formal sustituye a `if` en `The requirement does not define...`?",
    ],
    srsCandidates: [
      {
        front: "QA English: 3 frases profesionales para señalar ambigüedad sin inventar reglas",
        back: "1) The requirement does not define whether... 2) There is not enough information to determine whether... 3) What happens if [edge case]?",
      },
    ],
    connectionsToPrevious: [
      "Aplica en inglés las competencias de revisión estática de `ctfl-v4-m3-static`.",
    ],
    suggestedNextLessonId: "eng-b1-1",
  },
  structuredResources: [
    {
      source: "Google Technical Writing One — Ambiguity & Precision",
      author: "Google Developers",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://developers.google.com/tech-writing/one",
      associatedActivity: "Revisar secciones de palabras ambiguas y voz activa.",
      recommendationReason: "Estándar de redacción técnica de ingeniería en inglés.",
    },
  ],
};

export const ENG_B1_1_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B1+-PrecisionBugReports",
  cognitiveLevel: "B1",
  officialSyllabusSource:
    "CEFR Companion Volume (B1+) — Detailed Technical Descriptions, Imperative Instructions & Contrastive Clauses",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Un bug report vago ('The button doesn't work') cuesta horas de ida y vuelta en Jira y retrasa el fix. Un bug report preciso permite que cualquier desarrollador reproduzca el fallo en < 60 segundos.",
    problemItSolves:
      "Reemplaza verbos vagos por hechos observables, pasos en modo imperativo limpio y contraste exacto `Actual vs. Expected` usando `instead of` y `whereas`.",
    prerequisites: [
      "Módulo `eng-b1-oct5` (observación objetiva sin suposiciones).",
    ],
    expectedCompetencies: [
      "Redactar títulos con la fórmula `[Platform/OS] [Feature] — [Observable Failure] when [Condition]` (B1+).",
      "Escribir pasos de reproducción en modo imperativo limpio (`Tap`, `Toggle`, `Resume`, `Observe`) (B1+).",
      "Contrastar resultado actual vs. esperado con `instead of`, `whereas` y `remains stuck` / `becomes unresponsive` (B1+/B2).",
    ],
  },
  foundations: {
    formalDefinition:
      "Un Defect Report profesional en inglés técnico documenta título observable, entorno exacto, precondiciones, pasos reproducibles en imperativo, contraste objetivo `Actual vs. Expected` y severidad/reproducibilidad cuantificada.",
    pedagogicalExplanation:
      "En pasos de reproducción NO escribas 'You have to click on the button and then you wait'. Usa **imperativo directo**: `1. Tap 'Save'. 2. Enable Airplane Mode.` En `Actual`, describe lo que VES (`The Save button becomes unresponsive`), nunca juicios vagos (`It doesn't work`). En `Expected`, usa `should` (`The app should display a retry prompt`).",
    analogyOrMentalModel:
      "Receta de laboratorio reproducible: si otro ingeniero en otra zona horaria sigue tus 4 pasos al pie de la letra, debe ver exactamente el mismo fallo en 60 segundos.",
    corePrinciples: [
      "Título = `[Platform/OS] [Feature] — [Observable Failure] when [Condition]`.",
      "Pasos SIEMPRE en modo imperativo corto (sin `You must...` ni `The user has to...`).",
      "Contraste con `instead of + -ing` (`shows 'Upload successful' instead of displaying a network error`).",
      "Cuantifica reproducibilidad e impacto (`Reproducibility: 4/5 on Pixel 7, Android 14`).",
    ],
    bilingualTerminology: [
      {
        en: "Becomes unresponsive",
        es: "Deja de responder",
        definition: "Forma precisa para describir un botón o pantalla congelada.",
      },
      {
        en: "Remains stuck / freezes",
        es: "Se queda trabado / congelado",
        definition: "Describe spinners infinitos o overlays bloqueados.",
      },
      {
        en: "Instead of + verb-ing",
        es: "En lugar de + infinitivo",
        definition:
          "Conector clave de contraste que exige gerundio cuando va seguido de verbo (`instead of redirecting`).",
      },
      {
        en: "Fall back to",
        es: "Hacer fallback / volver a alternativa segura",
        definition: "Phrasal verb técnico para rutas de recuperación (ej. PIN tras cancelar biometría).",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Título escaneable: incluye OS/dispositivo, módulo, fallo observable y condición detonante.",
      "Paso 2 — Preconditions: lista cuenta, versión de app, estado de red y configuración previa.",
      "Paso 3 — Steps to Reproduce: numera 3–6 pasos en imperativo directo.",
      "Paso 4 — Actual vs. Expected + Impact: contrasta con `instead of` y adjunta tasa de reproducibilidad (`4/5`) y severidad justificada.",
    ],
    internalMechanisms:
      "Atención a la gramática de `instead of`: al ser una preposición (`of`), cualquier verbo que venga justo después DEBE ir en `-ing` (`instead of showing an error`, nunca `instead of show`).",
    formulasOrRules: [
      "Title: [OS/Device] [Feature] — [Observable Failure] when [Condition]",
      "Steps: Imperative verb + object (Tap, Toggle, Background, Resume).",
      "Contrast: [Actual] instead of [verb-ing expected behavior].",
    ],
    conceptRelationships: [
      "Conecta con Defect Management de ISTQB CTFL Cap. 5 (`istqb-ctfl-4`).",
    ],
    limitationsAndExceptions: [
      "No mezcles múltiples defectos independientes en un solo ticket; abre un reporte atómico por causa observable.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "mobile_android_ios",
      scenario: "Convertir un reporte vago ('Login doesn't work on iPhone') en título profesional.",
      reasoning:
        "Añadimos OS, feature, síntoma observable exacto y condición detonante.",
      solution:
        "[iOS 18] Login — App crashes immediately when resuming from background with an expired token",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario:
        "Android 15: cancelar Face Unlock con el gesto atrás deja un spinner infinito.",
      reasoning:
        "Usamos pasos en imperativo, `remains stuck` en Actual y `fall back to` en Expected.",
      solution:
        "Steps: 1. Launch app with biometric login enabled. 2. Tap 'Sign in with Biometrics'. 3. Dismiss the OS prompt via back gesture.\nActual: The loading overlay remains stuck indefinitely.\nExpected: The app should dismiss the overlay and fall back to PIN entry.",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Pixel 7 (Android 14): activar modo avión durante subida de foto de perfil y reconectar muestra 'Upload successful' falso, imagen en blanco y botón Save congelado (4/5).",
      reasoning:
        "Incluimos título completo, pasos atómicos, contraste con `instead of`, reproducibilidad 4/5 y severidad.",
      solution:
        "Title: [Android 14 / Pixel 7] Profile Photo — False 'Upload successful' toast and unresponsive Save button after network drop\nSteps: 1. Open Profile Settings and select a photo to upload. 2. Enable Airplane Mode mid-upload. 3. Wait 5s and disable Airplane Mode.\nActual: The app displays 'Upload successful' instead of reporting a network failure; the avatar remains blank and the 'Save' button becomes unresponsive.\nExpected: The app should detect the interrupted upload, display a retry prompt, and keep 'Save' interactive.\nImpact: High — silent data loss and blocked profile updates (Reproducibility: 4/5 on Pixel 7, Android 14).",
    },
  ],
  misconceptions: [
    {
      mistake: "Escribir `instead of show` (infinitivo) tras `instead of`.",
      whyItHappens:
        "Traducción literal de 'en lugar de mostrar'.",
      incorrectExample:
        "The app crashes instead of redirect to login.",
      correctedExample:
        "The app crashes instead of redirecting to the login screen.",
      examTrapNote:
        "Regla fija de preposiciones en inglés: toda preposición (`of`, `for`, `without`, `before`, `after`) exige verbo en `-ing`.",
    },
    {
      mistake: "Usar lenguaje subjetivo o vago ('it's broken', 'doesn't work well').",
      whyItHappens:
        "Falta de vocabulario técnico observable.",
      incorrectExample:
        "The Save button doesn't work after offline.",
      correctedExample:
        "The 'Save' button becomes unresponsive after reconnecting from Airplane Mode.",
      examTrapNote:
        "Reemplaza `doesn't work` por el síntoma exacto (`becomes unresponsive`, `returns HTTP 500`, `renders blank`).",
    },
  ],
  comparisonOrVisualMarkdown: `| Vago (Evitar) | Técnico Observable (Usar) |
| :--- | :--- |
| \`The button doesn't work\` | \`The 'Save' button becomes unresponsive\` |
| \`It loads forever\` | \`The loading spinner remains stuck indefinitely\` |
| \`It closes alone\` | \`The app crashes immediately (SIGABRT)\` |
| \`instead of show\` | \`instead of displaying / redirecting\` |`,
  practicalApplication: {
    title: "Reescritura de 2 Tickets Reales de Jira al Estándar Senior",
    environmentSetup:
      "Jira o Markdown con 2 bugs reales recientes de tu proyecto.",
    prerequisites: [
      "Tener 2 reportes reales de defectos móviles o web.",
    ],
    commandsOrCode: `# Checklist de calidad del Bug Report:
# [ ] Título sigue [OS] [Feature] — [Observable Failure] when [Condition]
# [ ] Pasos en modo imperativo puro (0 "you have to")
# [ ] Actual vs. Expected usa 'instead of + verb-ing'
# [ ] Reproducibilidad cuantificada (ej. 4/5) + severidad/impacto`,
    expectedOutputs:
      "2 tickets reescritos reproducibles en < 60s sin verbos vagos.",
    verificationSteps: [
      "Comprueba que cada paso empieza por un verbo imperativo (`Launch`, `Tap`, `Enable`, `Observe`).",
      "Verifica que cualquier verbo tras `instead of` termina en `-ing`.",
    ],
    troubleshooting: [
      "Si el título supera 14 palabras: mueve detalles de versión de build a `Environment` y deja solo síntoma + condición en el título.",
    ],
    deliverables: [
      "Bug report completo del escenario Pixel 7 / Android 14 listo para Jira.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige la gramática y precisión: 'The app close alone instead of show an error when internet go off.'",
      hint: "3ra persona singular (`crashes`), `instead of + -ing` y `drops`.",
      hiddenSolution:
        "The app crashes immediately instead of displaying an error message when connectivity drops.",
      specificFeedback:
        "Nota cómo `crashes` + `instead of displaying` + `connectivity drops` eleva la frase a nivel B2.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Convierte estos pasos informales en modo imperativo limpio: 'First you need to open the app, then you have to click Checkout and you should turn on Airplane Mode.'",
      hint: "Elimina `you need to / you have to / you should`.",
      hiddenSolution:
        "1. Launch the app. 2. Tap 'Checkout'. 3. Enable Airplane Mode.",
      specificFeedback:
        "Corto, directo e internacionalmente estándar en Jira/GitHub.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta el bug report completo (Title, Preconditions, Steps, Actual, Expected, Impact) para el escenario Pixel 7 / Android 14 (modo avión en subida de foto, toast falso 'Upload successful', imagen en blanco, botón Save congelado, 4/5).",
      hint: "Usa la fórmula del título, pasos en imperativo y `instead of + -ing`.",
      hiddenSolution:
        "Title: [Android 14 / Pixel 7] Profile Photo — False 'Upload successful' message and unresponsive Save button after network interruption\nPreconditions: Logged-in user on Pixel 7 (Android 14).\nSteps: 1. Open Edit Profile and select an image. 2. Enable Airplane Mode during upload. 3. Disable Airplane Mode once upload stalls.\nActual: The app shows 'Upload successful' instead of displaying an upload error; the preview stays blank and 'Save' becomes unresponsive.\nExpected: The app should show a failure/retry alert and keep 'Save' interactive.\nImpact: High — silent failure (Reproducibility: 4/5).",
      specificFeedback:
        "Reporte impecable que cualquier desarrollador reproduce al primer intento.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B1+] Explica este mismo defecto en voz alta (30s) a un Android Tech Lead durante un Bug Triage.",
      hint: "Estructura: síntoma + frecuencia (4/5) + por qué es High severity (falso positivo de éxito).",
      hiddenSolution:
        "On Pixel 7 running Android 14, if connectivity drops mid-upload while updating a profile photo, the app shows a false 'Upload successful' toast instead of throwing an error, leaves the photo blank, and freezes the Save button. We're reproducing it 4 out of 5 times, so I flagged it as High severity due to silent data loss.",
      specificFeedback:
        "Excelente uso de `throws an error`, `4 out of 5 times` y `silent data loss`.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Transformación a modo imperativo y corrección `instead of + -ing`.",
    masteryEvaluation:
      "Bug report completo del escenario Pixel 7 / Android 14 con rúbrica >= 80%.",
    certificationSimulation:
      "Explicación oral de 30s del defecto en simulación de Bug Triage.",
  },
  consolidation: {
    essentialSummary: [
      "Título: `[OS] [Feature] — [Observable Failure] when [Condition]`.",
      "Pasos en imperativo directo; `Actual` observable (cero `doesn't work`); `Expected` con `should`.",
      "Siempre `instead of + verb-ing` y reproducibilidad cuantificada (`4/5`).",
    ],
    activeRecallQuestions: [
      "¿Qué forma verbal va después de `instead of`?",
      "¿Por qué se evita `You have to...` en Steps to Reproduce?",
      "¿Cómo reemplazas 'the button doesn't work' con vocabulario técnico observable?",
    ],
    srsCandidates: [
      {
        front: "Bug Report English: Corrige 'The app freezes instead of show a retry button.'",
        back: "The app freezes / becomes unresponsive instead of displaying a retry button. (instead of + verb-ing).",
      },
    ],
    connectionsToPrevious: [
      "Aplica la objetividad de `eng-b1-oct5` a reportes ejecutables de defectos.",
    ],
    suggestedNextLessonId: "eng-b1-2",
  },
  structuredResources: [
    {
      source: "Mozilla Bug Writing Guidelines",
      author: "Mozilla",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html",
      associatedActivity: "Auditar tus próximos 3 tickets contra los principios de claridad y minimalismo de Mozilla.",
      recommendationReason: "Guía clásica de referencia en ingeniería de software.",
    },
  ],
};

export const ENG_B1_2_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B1+-B2-BlamelessEscalation-Conditionals",
  cognitiveLevel: "B2",
  officialSyllabusSource:
    "CEFR Companion Volume (B1+–B2) — First & Second Conditionals in Risk Escalation & Collaborative Problem Solving",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Escalar un bloqueo con tono acusatorio ('Backend broke staging again') genera defensa y lentitud; escalar tarde hace perder el release. El marco B-I-A-N con condicionales exactos alinea al equipo en segundos.",
    problemItSolves:
      "Elimina errores gramaticales de condicionales (`If this will not be fixed...` ❌), calcos (`depend of` ❌) y tonos agresivos (`fix ASAP` ❌).",
    prerequisites: [
      "Módulo `eng-b1-1` (descripción objetiva de síntomas).",
    ],
    expectedCompetencies: [
      "Aplicar el marco B-I-A-N (Blocker, Impact, Action/Options, Next Step + Owner) sin culpar personas (B1+/B2).",
      "Construir First Conditional (`If + Present Simple, will + V`) para riesgos reales de calendario (B1+/B2).",
      "Construir Second Conditional (`If + Past Simple, would + V`) para proponer workarounds constructivos (B2).",
    ],
  },
  foundations: {
    formalDefinition:
      "First Conditional (`If + Present Simple, will + base verb`) expresa consecuencias reales y probables; Second Conditional (`If + Past Simple, would + base verb`) plantea alternativas hipotéticas o mitigaciones parciales en negociación técnica.",
    pedagogicalExplanation:
      "Dos reglas de oro en inglés de escalaciones: (1) Cambia el sujeto de la persona al sistema (`the staging endpoint has been returning 500s`, NO `Backend broke it`). (2) **NUNCA pongas `will` dentro de la cláusula `if`** (`If it isn't fixed by 4 PM, we'll slip...`, nunca `If it won't be fixed...`).",
    analogyOrMentalModel:
      "B-I-A-N = Semáforo de tráfico técnico: Blocker (hecho objetivo) → Impact (First Conditional: riesgo real) → Alternative (Second Conditional: desvío temporal) → Next Step (owner + ETA).",
    corePrinciples: [
      "Blameless subject: habla del sistema/entorno, nunca de culpas personales.",
      "First Conditional (riesgo real): `If + Present Simple, ... will + base verb` (NUNCA `will` tras `if`).",
      "Second Conditional (workaround hipotético): `If + Past Simple, ... would + base verb`.",
      "Preposición exacta: `depend on` (nunca `depend of`).",
    ],
    bilingualTerminology: [
      {
        en: "Heads-up",
        es: "Aviso preventivo",
        definition: "Apertura profesional y no agresiva para alertar de un riesgo a tiempo.",
      },
      {
        en: "Sign-off window / Release cut-off",
        es: "Ventana de aprobación / Corte de release",
        definition: "Límite objetivo que justifica la urgencia sin decir 'ASAP'.",
      },
      {
        en: "ETA (Estimated Time of Arrival)",
        es: "Tiempo estimado de resolución",
        definition: "Solicitud concreta y estándar de visibilidad sobre un fix.",
      },
      {
        en: "Workaround",
        es: "Solución alternativa temporal",
        definition: "Camino parcial (ej. mock o feature flag) para desbloquear pruebas mientras llega el fix definitivo.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Blocker: `Heads-up @ios-lead @pm — QA has been blocked on iOS regression since 10:00 AM due to a crash on Google OAuth login in TestFlight.`",
      "Paso 2 — Impact (First Conditional): `If we don't receive a patched build by 4:00 PM EST, our App Store submission will slip by 24 hours.`",
      "Paso 3 — Alternative (Second Conditional): `If we enabled a test-email bypass flag in staging, we would at least be able to validate checkout and settings today.`",
      "Paso 4 — Next Step + Owner: `@ios-lead could you share an ETA on the fix or let us know if the bypass flag is feasible?`",
    ],
    internalMechanisms:
      "`Unless` equivale a `If ... not`: `Unless we receive a patched build by 4 PM, submission will slip` (no agregues otro `not` tras `unless`!).",
    formulasOrRules: [
      "First Conditional: If + Present Simple, Subject + will + base verb.",
      "Second Conditional: If + Past Simple, Subject + would + base verb.",
      "Unless = If ... not (never use double negative with 'unless').",
    ],
    conceptRelationships: [
      "Prepara directamente el salto a negociación y pushback diplomático en `eng-b2-1`.",
    ],
    limitationsAndExceptions: [
      "Evita `Please fix ASAP`: es vago y genera fricción; reemplázalo por el impacto objetivo en el calendario + solicitud de ETA.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "apis_microservices",
      scenario: "Avisar que si staging no se restaura antes de las 3 PM, se pierde el corte de hoy.",
      reasoning:
        "Riesgo real de hoy → First Conditional sin `will` después de `if`.",
      solution:
        "If staging isn't restored by 3:00 PM EST, we'll miss today's regression cut-off.",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario:
        "Proponer un mock temporal para avanzar el 80% de checkout mientras llega el certificado de Apple Pay.",
      reasoning:
        "Opción hipotética constructiva → Second Conditional (`If we enabled..., we would be able to...`).",
      solution:
        "If we enabled a temporary mock in staging, we would be able to cover 80% of the checkout suite today and leave only the live token check for tomorrow.",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "Escalación completa en `#release-coordination` por crash de Google OAuth en TestFlight desde las 10 AM (corte 4 PM EST).",
      reasoning:
        "Aplicamos las 4 piezas B-I-A-N con Present Perfect Continuous, First Conditional, Second Conditional y owner explícito.",
      solution:
        "Heads-up @ios-lead @pm — QA has been blocked on the iOS regression suite since 10:00 AM because the latest TestFlight build crashes on Google OAuth sign-in. If we don't receive a patched build by 4:00 PM EST, App Store Connect submission will slip by 24 hours. If we enabled an email-login flag in staging, we would at least be able to validate post-login flows today. @ios-lead could you share an ETA on the OAuth fix?",
    },
  ],
  misconceptions: [
    {
      mistake: "Poner `will` dentro de la cláusula `if` (`If this will not be fixed...`).",
      whyItHappens:
        "Confusión con futuro al hablar de algo que ocurrirá más tarde hoy.",
      incorrectExample:
        "If staging won't be fixed by 3 PM, we miss the release.",
      correctedExample:
        "If staging isn't fixed by 3 PM, we'll miss the release.",
      examTrapNote:
        "Regla universal de examen Cambridge B1/B2: nunca `will/would` dentro de la cláusula `if` de condicionales 1 y 2.",
    },
    {
      mistake: "Usar `depend of` en vez de `depend on`.",
      whyItHappens:
        "Calco directo de 'depender de'.",
      incorrectExample:
        "The release sign-off depends of DevOps.",
      correctedExample:
        "The release sign-off depends on DevOps restoring staging.",
      examTrapNote:
        "Detectado automáticamente por `preposition_calque` en el motor B2→C1 de MasteryHub.",
    },
  ],
  comparisonOrVisualMarkdown: `| Condicional | Fórmula | Uso en Escalaciones QA |
| :--- | :--- | :--- |
| **First Conditional** | \`If + Present Simple, will + V\` | Riesgo real y probable sobre el calendario hoy |
| **Second Conditional** | \`If + Past Simple, would + V\` | Propuesta hipotética de workaround o plan B |`,
  practicalApplication: {
    title: "Reescritura Blameless de 3 Escalaciones con B-I-A-N",
    environmentSetup:
      "Borradores en Slack o Markdown aplicando el marco B-I-A-N.",
    prerequisites: [
      "3 mensajes típicos bruscos ('API is broken', 'DevOps didn't deploy', 'Fix ASAP').",
    ],
    commandsOrCode: `# Verificación B-I-A-N antes de enviar:
# B (Blocker): sujeto = sistema/hecho + hora de inicio
# I (Impact): First Conditional (0 'will' después de 'if')
# A (Alternative): Second Conditional ('If we + Past, we would...')
# N (Next): @owner + solicitud de ETA`,
    expectedOutputs:
      "3 plantillas blameless (Infra, Backend, Mobile) con First y Second Conditional correctos.",
    verificationSteps: [
      "Verifica que no exista ningún `If ... will`, `depend of` ni `ASAP`.",
      "Confirma que cada mensaje etiqueta un owner y una hora límite con zona horaria.",
    ],
    troubleshooting: [
      "Si el mensaje suena muy largo: reduce cada letra de B-I-A-N a exactamente 1 frase (4 líneas totales).",
    ],
    deliverables: [
      "Mensaje de escalación completo para `#release-coordination` (escenario Google OAuth).",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige los 2 errores: 'If the build won't be ready at 4 PM, the release depends of tomorrow.'",
      hint: "Quita `won't` tras `if` (usa Present Simple) y corrige `depend of`.",
      hiddenSolution:
        "If the build isn't ready by 4 PM, the release will slip (or: timing depends on tomorrow's window).",
      specificFeedback:
        "Recuerda: `If + Present Simple` y siempre `depend on`.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Reescribe en tono blameless: 'Backend still hasn't fixed the 500 error so we can't test. Fix ASAP!'",
      hint: "Cambia el sujeto al endpoint y pide ETA vinculado al freeze.",
      hiddenSolution:
        "Heads-up @backend-oncall — QA is currently blocked on checkout tests because `/v2/charges` is returning 500s. Could you share an ETA before today's 4 PM freeze?",
      specificFeedback:
        "Misma urgencia, cero fricción interpersonal.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta la escalación B-I-A-N en `#release-coordination` para el crash de Google OAuth en TestFlight (bloqueado desde 10 AM, corte 4 PM EST = retraso 24h, workaround con Second Conditional, pedir ETA a `@ios-lead`).",
      hint: "4 frases exactas: B, I (1st cond), A (2nd cond), N (ETA).",
      hiddenSolution:
        "Heads-up @ios-lead @pm — QA has been blocked on iOS regression since 10:00 AM due to a Google OAuth crash in TestFlight. If we don't receive a fix by 4:00 PM EST, App Store submission will slip by 24 hours. If we enabled a staging email-login flag, we would be able to test checkout flows in the meantime. @ios-lead could you share an ETA?",
      specificFeedback:
        "Escalación de nivel B2 sólido lista para producción.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B2] En un standup de emergencia (40s en voz alta), escala un bloqueo de certificado SSL vencido en staging proponiendo un workaround y pidiendo un dueño.",
      hint: "Usa `Heads-up`, `If this isn't renewed by...`, `If we pointed QA to...`.",
      hiddenSolution:
        "Quick heads-up everyone — our mobile regression suite has been blocked since 9 AM because the staging SSL certificate expired. If it isn't renewed by 2 PM EST, we'll miss today's release cut-off. If we pointed the test build to staging-2 temporarily, we would be able to finish smoke testing. Who from Infra can own the cert renewal and share an ETA?",
      specificFeedback:
        "Proyecta liderazgo y orientación a soluciones bajo presión.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Corrección de condicionales y reescritura blameless.",
    masteryEvaluation:
      "Escalación completa B-I-A-N en `#release-coordination` con rúbrica >= 80%.",
    certificationSimulation:
      "Escalación oral espontánea de 40s en standup de emergencia.",
  },
  consolidation: {
    essentialSummary: [
      "Marco B-I-A-N: Blocker (blameless) → Impact (First Conditional) → Alternative (Second Conditional) → Next Step + Owner.",
      "Nunca `will/would` dentro de la cláusula `if`; siempre `depend on`.",
      "Reemplaza `ASAP` por impacto en el cut-off + solicitud clara de ETA.",
    ],
    activeRecallQuestions: [
      "¿Cuál es la diferencia entre First Conditional y Second Conditional en una escalación?",
      "¿Qué significa el acrónimo B-I-A-N?",
      "¿Por qué es incorrecto decir `If the build won't arrive by 4 PM`?",
    ],
    srsCandidates: [
      {
        front: "Escalation English: Corrige 'If this won't be fixed by 4 PM, it depends of DevOps.'",
        back: "If this isn't fixed by 4 PM, we'll miss the cut-off (and resolution depends on DevOps).",
      },
    ],
    connectionsToPrevious: [
      "Complementa los bug reports de `eng-b1-1` y prepara la negociación de `eng-b2-1`.",
    ],
    suggestedNextLessonId: "eng-b2-1",
  },
  structuredResources: [
    {
      source: "British Council — First & Second Conditionals (B1–B2)",
      author: "British Council",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/conditionals-zero-first-second",
      associatedActivity: "Practicar contraste entre consecuencias reales e hipotéticas.",
      recommendationReason: "Referencia gramatical estándar CEFR B1–B2.",
    },
  ],
};

export const ENG_B2_1_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B2-DiplomaticPushback-RiskTradeoffs",
  cognitiveLevel: "B2",
  officialSyllabusSource:
    "CEFR Companion Volume (B2) — Expressing Reservations Diplomatically, Negotiating Trade-offs & Justifying Recommendations",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "En nivel B2/Senior, tu valor no es decir 'No se puede lanzar', sino alinear el objetivo de negocio, cuantificar el riesgo con evidencia y presentar 2 opciones claras con recomendación ejecutiva.",
    problemItSolves:
      "Reemplaza tanto el rechazo rígido ('No, too risky') como el hedging débil ('maybe a little bit risky') por la fórmula A-C-E-O con conectores B2 de contraste (`While`, `That said`, `Given that`).",
    prerequisites: [
      "Módulo `eng-b1-2` (escalación blameless y condicionales).",
    ],
    expectedCompetencies: [
      "Estructurar pushback diplomático en 4 pasos (A-C-E-O: Align, Concern, Evidence, Options + Recommendation) (B2).",
      "Usar conectores B2 de contraste y causa (`While`, `Although`, `That said`, `Given that`) sin debilitadores innecesarios (B2).",
      "Defender trade-offs de calidad oralmente y por escrito ante Product y Engineering Managers (B2/C1).",
    ],
  },
  foundations: {
    formalDefinition:
      "El pushback diplomático B2 combina validación explícita del objetivo compartido (`While I see the value in...`), reserva firme respaldada por evidencia (`That said, my concern is...`) y opciones de decisión con recomendación clara.",
    pedagogicalExplanation:
      "Existe una línea fina entre sonar **combativo** (`You added scope too late, we won't sign off`) y sonar **inseguro** (`Maybe I think it could be a little bit risky`). El hedging estratégico B2 es firme pero respetuoso: `While I completely understand the urgency to hit Friday's launch, my main concern is that... Given the revenue risk, I recommend Option 1.`",
    analogyOrMentalModel:
      "A-C-E-O = Volante compartido con Product: Align (miramos el mismo destino) → Concern (señalas el obstáculo) → Evidence (muestras los datos) → Options (entregas 2 rutas y recomiendas la más segura).",
    corePrinciples: [
      "A-C-E-O: Align → Concern → Evidence → Options + Recommendation.",
      "Conectores B2 clave: `While [A], [B]`, `That said, ...`, `Given that [fact], ...`.",
      "Elimina debilitadores que restan autoridad: `maybe`, `just`, `a little bit`, `I guess`, `I am agree` (siempre `I agree`).",
      "Nunca cierres con un bloqueo seco; ofrece siempre 2 opciones (ej. feature flag / phased rollout vs. fast-follow / 24h extension).",
    ],
    bilingualTerminology: [
      {
        en: "That said, ...",
        es: "Dicho esto / Sin embargo, ...",
        definition: "Conector elegante B2/C1 para introducir una reserva técnica tras validar al otro.",
      },
      {
        en: "Given that ...",
        es: "Dado que ...",
        definition: "Conector causal formal para fundamentar una recomendación en evidencia.",
      },
      {
        en: "Fast-follow patch / Phased rollout",
        es: "Parche rápido posterior / Despliegue gradual",
        definition: "Opciones clásicas de mitigación de riesgo para negociar alcance sin frenar el negocio.",
      },
      {
        en: "Blast radius",
        es: "Radio de impacto",
        definition: "Alcance potencial de daño en usuarios o ingresos si falla un cambio en producción.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Align: `I completely understand wanting to include the annual subscription update in v5.2.`",
      "Paso 2 — Concern + Evidence: `That said, my concern is that renewal and cancellation flows on iOS haven't been tested yet, and billing regressions directly impact recurring revenue.`",
      "Paso 3 — Options: `We have two options: (1) ship v5.2 on time behind a feature flag / as a Monday fast-follow once iOS billing is verified, or (2) extend the freeze by 24 hours to complete full regression.`",
      "Paso 4 — Recommendation: `Given the high revenue blast radius, I strongly recommend Option 1.`",
    ],
    internalMechanisms:
      "Cuidado con `Although / While` + `but`: en inglés NUNCA se usan juntos en la misma oración (`Although I see the value, but it's risky` ❌ → `Although I see the value, it's risky` ✅).",
    formulasOrRules: [
      "While / Although [business goal], [technical concern] (NEVER add 'but'!).",
      "That said, my main concern is that [risk].",
      "Given [evidence/risk], I recommend Option [1/2].",
    ],
    conceptRelationships: [
      "Se entrena en vivo en los escenarios `Stakeholder Meeting` y `Negotiation` del Programa B2→C1 (`english-b2-c1-program.ts`).",
    ],
    limitationsAndExceptions: [
      "El hedging estratégico NO debe suavizar un riesgo crítico de seguridad o cumplimiento legal: ahí sé directo (`Shipping with an unpatched auth bypass is a release blocker`).",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "general_english",
      scenario: "Reemplazar un pushback inseguro ('Maybe it's a little bit risky to ship') por B2 firme.",
      reasoning:
        "Eliminamos `maybe` y `a little bit`; nombramos el riesgo técnico con `My concern is that...`.",
      solution:
        "My main concern is that shipping without payment retry coverage exposes us to silent charge failures.",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario:
        "Cuestionar en Sprint Planning un criterio vago ('la app debe cargar rápido').",
      reasoning:
        "Validamos el objetivo con `While...`, señalamos ambigüedad y proponemos umbral P95 medible.",
      solution:
        "While improving feed load time makes total sense, 'fast' is too ambiguous to sign off objectively. Could we define a measurable threshold—such as P95 under 1.2s on mid-tier Android over 4G—before pulling this into the sprint?",
    },
    {
      level: "advanced",
      domain: "banking_fintech",
      scenario:
        "Faltan 6 horas para el freeze de v5.2 y Product pide incluir un cambio de suscripción anual sin pruebas de renovación/cancelación en iOS.",
      reasoning:
        "Aplicamos A-C-E-O completo con conectores B2 (`While`, `That said`, `Given that`) y 2 opciones ejecutivas.",
      solution:
        "I completely understand the business value of shipping the annual subscription update in v5.2. That said, my main concern is that renewal and cancellation flows on iOS haven't been validated yet, and any billing defect carries a high revenue and App Store rejection risk. We have two clear options: (1) keep today's freeze on schedule by gating the annual plan behind a feature flag and enabling it after Monday's regression pass, or (2) extend the freeze by 24 hours to cover full iOS billing verification. Given the blast radius, I strongly recommend Option 1.",
    },
  ],
  misconceptions: [
    {
      mistake: "Combinar `Although / While` con `but` en la misma frase.",
      whyItHappens:
        "Interferencia al querer reforzar el contraste.",
      incorrectExample:
        "Although I understand the urgency, but we cannot ship without testing.",
      correctedExample:
        "Although I understand the urgency, we cannot ship without testing billing flows.",
      examTrapNote:
        "Error clásico en escritura B2: usa `Although/While` O `but`, jamás ambos en la misma oración.",
    },
    {
      mistake: "Debilitar tu criterio técnico con `maybe`, `a little bit`, `I guess` o `I am agree`.",
      whyItHappens:
        "Intentar sonar educado acumulando suavizadores.",
      incorrectExample:
        "I am agree with the goal, maybe it's a little bit risky.",
      correctedExample:
        "I agree with the goal; however, shipping without regression introduces a high-severity risk.",
      examTrapNote:
        "Detectado por `agreement_or_weakener` en el analizador B2→C1.",
    },
  ],
  comparisonOrVisualMarkdown: `| Tono | Ejemplo | Efecto en Stakeholders |
| :--- | :--- | :--- |
| **Combativo (Evitar)** | \`You added scope too late, QA blocks the release.\` | Genera resistencia y conflicto |
| **Débil (Evitar)** | \`Maybe I guess it could be a little bit risky...\` | Pierde credibilidad técnica |
| **A-C-E-O B2 (Usar)** | \`While I see the value..., my concern is... Option 1 vs Option 2; I recommend Option 1.\` | Posiciona como QA Architect estratégico |`,
  practicalApplication: {
    title: "Laboratorio A-C-E-O: Pushback en Slack + Comentario en PR",
    environmentSetup:
      "Borrador Slack/GitHub PR + grabadora de voz (45 segundos).",
    prerequisites: [
      "Tener un escenario real de presión de alcance o PR sin tests.",
    ],
    commandsOrCode: `# Auditoría B2 de tu borrador:
# [ ] Incluye >= 1 conector B2 ('While...', 'That said...', 'Given that...')
# [ ] 0 combinaciones 'Although ... but'
# [ ] 0 debilitadores ('maybe', 'a little bit', 'I am agree')
# [ ] Cierra con 2 opciones + recomendación clara`,
    expectedOutputs:
      "2 mensajes A-C-E-O (Slack + PR) y grabación oral de 45s defendiendo tu recomendación.",
    verificationSteps: [
      "Pega tu borrador en el analizador B2→C1 de MasteryHub y confirma 0 alertas.",
      "Verifica en voz alta que la recomendación final tiene entonación firme descendente.",
    ],
    troubleshooting: [
      "Si solo encuentras 1 opción ('retrasar el release'): añade siempre una alternativa de reducción de alcance (feature flag, rollout 5% o fast-follow).",
    ],
    deliverables: [
      "Respuesta A-C-E-O completa para el escenario v5.2 (suscripción anual iOS).",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige los 2 errores: 'Although I am agree with the launch date, but maybe it's a little bit risky.'",
      hint: "Quita `am` de `agree`, elimina `but` tras `Although` y quita debilitadores.",
      hiddenSolution:
        "Although I agree with the launch goal, shipping without regression introduces a high-severity risk.",
      specificFeedback:
        "Firme, limpio y gramaticalmente exacto para B2.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Redacta un comentario diplomático de 3 líneas en un PR de autenticación pidiendo pruebas unitarias antes de aprobar.",
      hint: "Valida el cambio + `That said` + riesgo + sugerencia constructiva.",
      hiddenSolution:
        "Thanks for cleaning up the token refresh logic — the code is much easier to read. That said, given that this touches authentication, could we add unit tests covering expired and malformed tokens before merging? Happy to pair if helpful!",
      specificFeedback:
        "Comentario de code review de nivel Senior/Staff.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Escribe la respuesta A-C-E-O (5–6 líneas) para `#product-mobile`: faltan 6h para el freeze de v5.2 y Product pide meter el cambio de suscripción anual sin pruebas de renovación/cancelación en iOS.",
      hint: "Alinea, expresa preocupación con `That said`, da 2 opciones (feature flag vs. +24h) y recomienda.",
      hiddenSolution:
        "I completely understand the urgency to include the annual subscription update in v5.2. That said, my main concern is that iOS renewal and cancellation flows haven't been tested yet, creating a high billing and App Store rejection risk. We have two options: (1) ship v5.2 on schedule with the annual plan behind a feature flag and enable it after Monday's verification, or (2) extend the freeze by 24 hours for full billing regression. Given the revenue impact, I recommend Option 1.",
      specificFeedback:
        "Cumple todos los criterios B2 de gramática, registro y negociación.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B2] Un Product Director te interrumpe en llamada: 'QA always slows down our launches!' Responde en 45s en voz alta usando A-C-E-O con tono calmado y datos.",
      hint: "Alinea con el objetivo de lanzar hoy + dato concreto + 2 opciones.",
      hiddenSolution:
        "I completely share the goal of shipping today. That said, Apple Pay is currently failing on 4 out of 5 checkout attempts on iOS 18, which would directly impact conversion. To keep the launch moving, we can either ship today with Apple Pay gated behind a feature flag or hold for 4 hours while backend deploys the fix. I recommend gating Apple Pay so we hit today's window safely.",
      specificFeedback:
        "Desactiva la tensión sin ceder en calidad ni sonar defensivo.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Eliminación de `Although...but` y debilitadores; comentario de PR.",
    masteryEvaluation:
      "Respuesta A-C-E-O completa para v5.2 en `#product-mobile` con rúbrica >= 80%.",
    certificationSimulation:
      "Respuesta oral espontánea de 45s ante presión de Product Director.",
  },
  consolidation: {
    essentialSummary: [
      "A-C-E-O: Align → Concern → Evidence → Options + Recommendation.",
      "Conectores B2: `While`, `Although`, `That said`, `Given that` (nunca `Although...but`).",
      "Elimina debilitadores (`maybe`, `a little bit`, `I am agree`) y ofrece siempre 2 caminos.",
    ],
    activeRecallQuestions: [
      "¿Por qué es incorrecto decir `Although I see the value, but it is risky`?",
      "¿Qué significan las 4 letras de A-C-E-O?",
      "¿Cómo transformas un 'No' seco en un trade-off ejecutivo?",
    ],
    srsCandidates: [
      {
        front: "B2 Pushback: Corrige 'Although I am agree with shipping Friday, but maybe it is a little bit risky.'",
        back: "Although I agree with the goal of shipping Friday, my concern is that unverified billing changes introduce high revenue risk.",
      },
    ],
    connectionsToPrevious: [
      "Evoluciona el B-I-A-N de `eng-b1-2` hacia negociación ejecutiva B2 y prepara `eng-b2-2`.",
    ],
    suggestedNextLessonId: "eng-b2-2",
  },
  structuredResources: [
    {
      source: "Cambridge Dictionary — Hedging & Diplomatic Language",
      author: "Cambridge University Press",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://dictionary.cambridge.org/grammar/british-grammar/hedging",
      associatedActivity: "Practicar estructuras de reserva diplomática sin sonar inseguro.",
      recommendationReason: "Referencia gramatical oficial de Cambridge para B2/C1.",
    },
  ],
};
