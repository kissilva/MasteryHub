import type { CefrSkill, GuidedLesson, Module } from "@/types/learning";

/**
 * Deep GuidedLessons ("Dummy → Experto") for the priority active tracks:
 * 1. Inglés Integral (B1 → B2 → C1 + Interview Playbook)
 * 2. IA para QA (ai-for-qa-roadmap) & Fundamentos ISTQB (istqb-path)
 *
 * Every lesson enforces:
 * - deepDive (ELI5 analogy, core explanation, mental model, common mistakes, official source)
 * - multimedia resources across typed categories with mandatory activeTask (zero passive links)
 * - device-split practice (iPhone drills + Mac actionableLab)
 * - diagnosticQuiz + gated assessmentPrompt + 100%-weighted rubricCriteria
 */
export const GUIDED_LESSONS_BY_MODULE_ID: Record<string, GuidedLesson> = {
  // =========================================================================
  // TRACK 1: INGLÉS INTEGRAL (B1 → B2 → C1 + INTERVIEW PLAYBOOK)
  // =========================================================================
  "eng-a2-1": {
    id: "gl-eng-b1-access",
    stage: "base",
    deviceTarget: "any",
    estimatedMinutes: 25,
    energyLevel: "low",
    cefrSkills: ["writing", "grammar", "speaking"],
    deepDive: {
      eli5Analogy:
        "Pedir permisos en inglés profesional es como pedir una llave en recepción de hotel: si dices solo 'quiero entrar' te harán 4 preguntas; si dices 'habitación 402, soy huésped, necesito la llave para dejar mi maleta', te la entregan en 5 segundos.",
      coreExplanation: `### Fórmula de 3 Piezas para Solicitudes sin Fricción (B1+)
1. **Cortesía directa:** \`Could you please grant me read-only access to...\` o \`Would you mind adding my account to...\`.
2. **Preposición exacta (cero calco):** siempre \`access **to**\` (nunca *access of*) y \`permissions **on/for** the staging environment\`.
3. **Propósito con infinitivo:** \`to investigate...\` o \`so I can reproduce...\` (nunca *for to check*).`,
      mentalModel:
        "Polite Modal (Could you please...) + Exact Resource (access to X) + Purpose (to / so I can + verb) + Deadline",
      commonMistakes: [
        "Traducir 'acceso de' como 'access of' en lugar de 'access to'.",
        "Escribir 'for to verify' o 'for verify' en lugar de 'to verify'.",
        "Usar 'actually' para decir 'actualmente' (correcto: 'currently').",
      ],
      source: "CEFR B1–B2 Descriptors & Cambridge Grammar — Polite Requests",
    },
    resources: [
      {
        id: "gr-eng-a2-cambridge",
        category: "reading",
        title: "Cambridge Dictionary — Polite Requests & Modals",
        creator: "Cambridge University Press",
        url: "https://dictionary.cambridge.org/grammar/british-grammar/requests",
        deviceTarget: "iphone",
        estimatedMinutes: 8,
        whyItFits: "Fija la diferencia real entre Can/Could/Would you mind según cercanía del colega.",
        activeTask: "Anota 3 fórmulas de solicitud cortés y úsalas en un borrador real de Slack.",
      },
      {
        id: "gr-eng-a2-rachel",
        category: "video",
        title: "Rachel's English — Linking & Polite Intonation",
        creator: "Rachel's English",
        url: "https://rachelsenglish.com/",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItFits: "Entrena la melodía natural de 'Could you...' (/kʊdʒə/) para no sonar robótico.",
        activeTask: "Haz 5 repeticiones de shadowing diciendo 'Could you please grant me access to staging?'.",
      },
      {
        id: "gr-eng-a2-bbc",
        category: "podcast",
        title: "BBC 6 Minute English — Workplace Communication",
        creator: "BBC Learning English",
        url: "https://www.bbc.co.uk/learningenglish",
        deviceTarget: "iphone",
        estimatedMinutes: 6,
        whyItFits: "Audio claro UK/internacional ideal para trayectos con baja energía.",
        activeTask: "Escucha 1 episodio y rescata 2 expresiones de cortesía laboral.",
      },
      {
        id: "gr-eng-a2-speak",
        category: "tool_app",
        title: "Cambridge Speak & Improve / ChatGPT Voice (4 Pasos)",
        creator: "Cambridge / OpenAI",
        url: "https://speakandimprove.com/",
        deviceTarget: "iphone",
        estimatedMinutes: 8,
        whyItFits: "Evalúa pronunciación real y detecta tus Top 3 errores de nivel.",
        activeTask: "Graba una solicitud de acceso de 30s y revisa preposiciones + entonación.",
      },
    ],
    practice: {
      iphone: [
        {
          id: "drill-eng-a2-1",
          title: "Shadowing US/UK · Access Request sin Calcos",
          estimatedMinutes: 5,
          energyLevel: "low",
          prompt: "Escucha a 0.8x y luego a 1.0x. Repite en voz alta cuidando 'access to' y 'so I can'.",
          speechText:
            "Hi team, could you please grant me read-only access to Firebase Crashlytics on staging so I can investigate the checkout crash before tomorrow's release?",
          speechAccent: "en-US",
          expectedKeyPoints: [
            "Usa 'grant me read-only access to' (no 'give access of').",
            "Conecta propósito con 'so I can investigate' (no 'for investigate').",
            "Incluye urgencia concreta ('before tomorrow's release').",
          ],
        },
      ],
      mac: {
        title: "Plantilla Real de 3 Mensajes Slack/Jira en Inglés (Sin Calcos)",
        durationMinutes: 20,
        stack: ["Slack / Editor", "Reverso Context", "Grammarly"],
        steps: [
          "Redacta 3 mensajes reales: (1) pedir acceso read-only a staging, (2) pedir permisos en CI/GitHub, (3) pedir aclaración de un requisito ambiguo al PM.",
          "Audita cada mensaje eliminando 'access of', 'for + verb' y 'actually' mal usado.",
          "Pasa los 3 mensajes por Reverso/Grammarly y convierte 2 correcciones en tarjetas SRS.",
        ],
        deliverable: "3 mensajes profesionales listos para copiar en Slack/Jira con 0 calcos del español.",
      },
    },
    diagnosticQuiz: [
      {
        id: "q-eng-a2-1",
        prompt: "¿Cuál solicitud de acceso está libre de calcos del español?",
        options: [
          "Could you give me access of staging for to test the login?",
          "Could you please grant me read-only access to staging so I can verify the login fix?",
          "I need permissions of staging actually for check login.",
        ],
        correctIndex: 1,
        explanation: "Usa 'access to' y 'so I can verify' con tono profesional directo.",
      },
    ],
    assessmentPrompt:
      "Redacta un mensaje de Slack en inglés (50–80 palabras) pidiendo acceso de lectura al entorno de staging de Crashlytics para investigar un crash en checkout antes del release de mañana.",
    rubricCriteria: [
      {
        id: "eng-a2-c1",
        label: "Preposiciones y estructura sin calcos",
        weightPercent: 40,
        passingStandard: "Usa 'access to' y 'to / so I can' sin errores de calco del español.",
        source: "Cambridge Grammar — Requests",
      },
      {
        id: "eng-a2-c2",
        label: "Claridad accionable (recurso, nivel, plazo)",
        weightPercent: 35,
        passingStandard: "Especifica exactamente qué recurso, qué permiso y para cuándo.",
        source: "Google Technical Writing One",
      },
      {
        id: "eng-a2-c3",
        label: "Registro y cortesía profesional",
        weightPercent: 25,
        passingStandard: "Tono directo y respetuoso apropiado para equipos distribuidos US/EU.",
        source: "CEFR B1–B2 Pragmatics",
      },
    ],
  },

  "eng-c1-1": {
    id: "gl-eng-c1-release-brief",
    stage: "avanzado",
    deviceTarget: "any",
    estimatedMinutes: 30,
    energyLevel: "high",
    cefrSkills: ["writing", "reading", "speaking", "grammar"],
    deepDive: {
      eli5Analogy:
        "Un Release Readiness Brief para un VP es como el parte meteorológico de un piloto antes de despegar: primero dices 'Despegamos con precaución' (BLUF), luego das 2 datos clave y el plan si empeora el clima — nunca cuentas toda la historia de cómo se fabricó el avión.",
      coreExplanation: `### Estructura Ejecutiva C1 (BLUF + Conditional Go)
1. **Bottom Line Up Front:** empieza con \`Recommendation: Conditional Go for v5.0\`.
2. **Señales cuantificadas:** \`99.8% crash-free sessions\`, \`100% pass rate on Checkout & Auth\`.
3. **Riesgo residual + Mitigación:** usa verbos C1 precisos (\`isolated behind a feature flag\`, \`mitigated via gradual rollout\`, \`revert immediately if error rate exceeds 1%\`).`,
      mentalModel:
        "BLUF Decision → 2 Quality Metrics → Quantified Residual Risk → Guardrail & Numeric Rollback Trigger + DRI",
      commonMistakes: [
        "Esconder la recomendación en el último párrafo después de 3 párrafos de contexto.",
        "Usar suavizadores débiles ('maybe we could try to check a little bit').",
        "Omitir el criterio numérico de rollback y el dueño (DRI).",
      ],
      source: "CEFR C1 Executive Writing & Google SRE Release Engineering",
    },
    resources: [
      {
        id: "gr-eng-c1-pragmatic",
        category: "reading",
        title: "The Pragmatic Engineer — Writing Effective RFCs & Briefs",
        creator: "Gergely Orosz",
        url: "https://blog.pragmaticengineer.com/scaling-engineering-teams-via-writing-things-down-rfcs/",
        deviceTarget: "any",
        estimatedMinutes: 12,
        whyItFits: "Muestra prosa real nivel Staff/C1 usada en Big Tech.",
        activeTask: "Extrae 4 verbos de precisión ('mitigate', 'decouple', 'enforce', 'rule out') y redacta 1 frase con cada uno.",
      },
      {
        id: "gr-eng-c1-movie",
        category: "movie_series",
        title: "The Intern (B2) / Suits & Sherlock (C1) — Comunicación Ejecutiva",
        creator: "Inmersión Graduada",
        url: "https://www.playphrase.me/",
        deviceTarget: "iphone",
        estimatedMinutes: 15,
        whyItFits: "Expone velocidad nativa, hedging diplomático y cierres ejecutivos.",
        activeTask: "Mira 10 min sin subtítulos en español y anota 2 frases de persuasión diplomática.",
      },
      {
        id: "gr-eng-c1-song",
        category: "music",
        title: "Lyricstraining — Connected Speech & Cadencia C1",
        creator: "Lyricstraining",
        url: "https://lyricstraining.com/",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItFits: "Entrena oído rápido para reducciones y enlaces consonante-vocal.",
        activeTask: "Completa 1 canción en nivel avanzado identificando al menos 3 reducciones habladas.",
      },
      {
        id: "gr-eng-c1-webinar",
        category: "webinar",
        title: "TED Talks — Executive Presence & Persuasion in English",
        creator: "TED",
        url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItFits: "Combina ritmo vocal, pausas estratégicas e inflexión descendente en inglés.",
        activeTask: "Resume la idea central de la charla en 45 segundos hablados en inglés.",
      },
    ],
    practice: {
      iphone: [
        {
          id: "drill-eng-c1-1",
          title: "Pitch Ejecutivo de 45s (Conditional Go · US/UK)",
          estimatedMinutes: 6,
          energyLevel: "medium",
          prompt: "Escucha a 0.8x y 1.0x, luego grábate entregando el titular BLUF con inflexión descendente.",
          speechText:
            "Recommendation: Conditional Go for version 5.0. Core payment flows are 100% green, and the residual latency risk on low-end Android devices is isolated behind a feature flag with automatic rollback above 1% error rate.",
          speechAccent: "en-GB",
          expectedKeyPoints: [
            "Titular BLUF en los primeros 5 segundos.",
            "Riesgo cuantificado y acotado ('isolated behind a feature flag').",
            "Criterio numérico de rollback claro.",
          ],
        },
      ],
      mac: {
        title: "Redacción C1 de Release Readiness Brief (<=150 palabras)",
        durationMinutes: 25,
        stack: ["Editor / Docs", "Grammarly", "QA Interview Playbook"],
        steps: [
          "Redacta un brief de Conditional Go para v5.0 en máximo 150 palabras usando BLUF.",
          "Incluye 2 métricas de calidad, blast radius en %, mitigación con feature flag y 2 triggers numéricos de rollback.",
          "Elimina palabras de relleno y reemplaza frases débiles por verbos C1 ('gated via', 'mitigated by', 'revert immediately').",
        ],
        deliverable: "Brief ejecutivo <=150 palabras listo para enviar a VP/CTO.",
      },
    },
    diagnosticQuiz: [
      {
        id: "q-eng-c1-1",
        prompt: "¿Qué apertura cumple estrictamente el estándar ejecutivo C1 (BLUF)?",
        options: [
          "Hi everyone, yesterday we ran some tests and had a few issues, so maybe we should talk about v5.0.",
          "Recommendation: Conditional Go for v5.0 (10% phased rollout), gated by <1% crash-rate rollback trigger.",
          "We worked very hard on v5.0 and think it is very good except for a small thing.",
        ],
        correctIndex: 1,
        explanation: "Coloca la decisión primero, cuantifica alcance y define el criterio objetivo de rollback.",
      },
    ],
    assessmentPrompt:
      "Escribe un Release Readiness Brief en inglés (<=150 palabras) recomendando un Conditional Go para v5.0 con: (1) BLUF inicial, (2) 2 señales de calidad, (3) riesgo residual cuantificado y (4) mitigación + criterio numérico de rollback y DRI.",
    rubricCriteria: [
      {
        id: "eng-c1-r1",
        label: "Estructura BLUF y concisión <=150 palabras",
        weightPercent: 35,
        passingStandard: "Decisión explícita en la primera línea sin rodeos ni relleno.",
        source: "Google Technical Writing & BLUF Standard",
      },
      {
        id: "eng-c1-r2",
        label: "Precisión léxica y gramática C1",
        weightPercent: 35,
        passingStandard: "Usa verbos técnicos precisos sin calcos ni errores de preposición/tiempo.",
        source: "CEFR C1 Descriptors",
      },
      {
        id: "eng-c1-r3",
        label: "Rigor de riesgo, mitigación y rollback",
        weightPercent: 30,
        passingStandard: "Cuantifica impacto, define feature flag/rollout y trigger numérico + DRI.",
        source: "Google SRE Release Engineering",
      },
    ],
  },

  // =========================================================================
  // TRACK 2: IA PARA QA (ai-for-qa-roadmap) & FUNDAMENTOS ISTQB (istqb-path)
  // =========================================================================
  "ai-qa-m1-nondeterministic": {
    id: "gl-aiqa-m1",
    stage: "base",
    deviceTarget: "any",
    estimatedMinutes: 30,
    energyLevel: "medium",
    deepDive: {
      eli5Analogy:
        "Probar software clásico es como verificar una máquina expendedora: si metes $2 y oprimes B4, SIEMPRE cae el mismo chocolate. Probar IA es como evaluar a un chef humano: el plato nunca queda idéntico al milímetro, así que evalúas una rúbrica (temperatura, sabor, ingredientes obligatorios) sobre 30 platos, no sobre 1.",
      coreExplanation: `### Oráculo Probabilístico en 3 Capas (ISTQB CT-AI)
1. **Capa 1 — Contrato determinista (Zod / JSON Schema):** valida formato, campos obligatorios y taxonomías cerradas antes de gastar tokens en un juez semántico.
2. **Capa 2 — Métricas estadísticas (Precision, Recall, F1, PR-AUC):** elegidas según el costo de negocio (FN en fraude → **Recall**; FP en bloqueo de cuentas → **Precision**).
3. **Capa 3 — Pruebas metamórficas e invariantes:** perturba datos irrelevantes (nombre, orden de ítems) y verifica que el veredicto se mantenga estable.`,
      mentalModel:
        "P(Output cumple contrato estructural + umbral semántico) >= Umbral CI · Prohibido usar Accuracy en clases desbalanceadas",
      commonMistakes: [
        "Usar `expect(llmOut).toContain('texto exacto')` creando suites flaky.",
        "Reportar 99.5% de Accuracy en un clasificador de fraude con 0.5% de positivos reales (0% detección real).",
        "Validar un cambio de prompt con solo 3–5 pruebas manuales.",
      ],
      source: "ISTQB CT-AI Syllabus — Chapters 1, 5 & 7",
    },
    resources: [
      {
        id: "gr-aiqa-m1-istqb",
        category: "reading",
        title: "ISTQB CT-AI Official Syllabus — ML Metrics & Quality",
        creator: "ISTQB",
        url: "https://istqb.org/certifications/artificial-intelligence-tester/",
        deviceTarget: "any",
        estimatedMinutes: 12,
        whyItFits: "Fuente normativa oficial para métricas funcionales y características de calidad en IA.",
        activeTask: "Resume en 3 bullets cuándo priorizar Recall vs. Precision con un ejemplo de tu app.",
      },
      {
        id: "gr-aiqa-m1-google",
        category: "course",
        title: "Google ML Crash Course — Precision, Recall & Thresholds",
        creator: "Google Developers",
        url: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItFits: "Explica visualmente el trade-off de umbrales sin matemáticas pesadas.",
        activeTask: "Completa el ejercicio interactivo de umbral de clasificación y anota qué pasa con FN/FP.",
      },
      {
        id: "gr-aiqa-m1-arize",
        category: "webinar",
        title: "AI Engineer — From LLM-as-a-Judge to Agent-as-a-Judge",
        creator: "Arize AI / AI Engineer",
        url: "https://www.youtube.com/watch?v=q2JrUKBMf0w",
        deviceTarget: "iphone",
        estimatedMinutes: 15,
        whyItFits: "Conecta teoría de evaluación con pipelines modernos en producción.",
        activeTask: "Identifica 2 sesgos del juez LLM y cómo calibrarlos contra etiquetas humanas.",
      },
      {
        id: "gr-aiqa-m1-promptfoo",
        category: "tool_app",
        title: "Promptfoo CLI — Evals Declarativas en CI",
        creator: "Promptfoo",
        url: "https://www.promptfoo.dev/docs/intro/",
        deviceTarget: "mac",
        estimatedMinutes: 15,
        whyItFits: "Permite montar un gate real de JSON Schema + evals en minutos sobre TypeScript.",
        activeTask: "Define 1 archivo YAML con 3 casos de prueba y una aserción determinista JSON.",
      },
    ],
    practice: {
      iphone: [
        {
          id: "drill-aiqa-m1-1",
          title: "Micro-Drill Oral · Defensa de Recall vs. Accuracy",
          estimatedMinutes: 5,
          energyLevel: "low",
          prompt:
            "Explica en voz alta (30 segundos) por qué un 99.5% de Accuracy en detección de fraude es inútil y qué métrica exigirías en CI.",
          expectedKeyPoints: [
            "Desbalance de clases (0.5% fraude = predecir siempre 'no fraude' da 99.5% accuracy).",
            "Priorizar Recall para minimizar Falsos Negativos costosos.",
            "Complementar con Precision/F1 y monitoreo de data drift.",
          ],
        },
      ],
      mac: {
        title: "Gate Probabilístico en TypeScript/Vitest (Zod + F1 >= 0.90)",
        durationMinutes: 25,
        stack: ["TypeScript", "Zod", "Vitest"],
        steps: [
          "Define un esquema Zod estricto para una salida de clasificación de tickets o gastos móviles.",
          "Implementa funciones puras `computePrecisionRecallF1(predictions)` y `assertMetamorphicInvariant`.",
          "Escribe un test Vitest que bloquee CI si falla el esquema JSON o si `F1 < 0.90`.",
        ],
        deliverable: "Suite Vitest determinista + estadística lista para pipeline CI.",
      },
    },
    diagnosticQuiz: [
      {
        id: "q-aiqa-m1-1",
        prompt: "En detección de fraude con 0.5% de transacciones fraudulentas, ¿qué estrategia de QA es correcta?",
        options: [
          "Aprobar el modelo si Accuracy >= 99% sobre 10 casos manuales.",
          "Validar contrato estructural (Zod/JSON Schema) + priorizar Recall/F1 sobre dataset estratificado + vigilar drift.",
          "Usar expect(response).toBe('Fraude detectado') en Playwright.",
        ],
        correctIndex: 1,
        explanation: "Combina validación determinista de contrato con métricas adecuadas para clases desbalanceadas.",
      },
    ],
    assessmentPrompt:
      "Un clasificador de fraude móvil tiene 0.5% de positivos reales y reporta 99.4% de Accuracy. Diseña tu estrategia de pruebas: (1) por qué Accuracy engaña, (2) qué métricas y umbrales exigirías, (3) 1 prueba metamórfica y 1 alerta de drift.",
    rubricCriteria: [
      {
        id: "m1-c1",
        label: "Desmonta Accuracy y selecciona métricas ML",
        weightPercent: 40,
        passingStandard: "Explica desbalance de clases y justifica Recall/Precision/F1 según costo de FN.",
        source: "ISTQB CT-AI Ch. 5",
      },
      {
        id: "m1-c2",
        label: "Oráculo en capas y prueba metamórfica",
        weightPercent: 35,
        passingStandard: "Separa contrato JSON Schema de evaluación estadística y define un invariante concreto.",
        source: "ISTQB CT-AI Ch. 7",
      },
      {
        id: "m1-c3",
        label: "Detección de Data/Concept Drift",
        weightPercent: 25,
        passingStandard: "Define monitoreo continuo de distribución de entradas/salidas en producción.",
        source: "ISTQB CT-AI Ch. 1",
      },
    ],
  },

  "istqb-ctfl-1": {
    id: "gl-istqb-m1",
    stage: "dummy",
    deviceTarget: "any",
    estimatedMinutes: 25,
    energyLevel: "low",
    deepDive: {
      eli5Analogy:
        "Error, Defecto y Fallo son como hornear un pastel: el Error es que te distrajiste y le echaste sal en vez de azúcar; el Defecto es la sal escondida dentro de la masa; y el Fallo es la cara que pone el invitado cuando lo muerde.",
      coreExplanation: `### Cadena Causal y 7 Principios (CTFL v4.0 Cap. 1)
- **Error (humano)** → introduce un **Defecto** (en requisito/código) → al ejecutarse produce un **Fallo** (observable).
- **Testing ≠ Debugging:** QA descubre fallos/defectos y confirma el fix; Dev depura (*debugging*) y corrige el código.
- **7 Principios clave:** (1) Muestra presencia, no ausencia; (2) Exhaustivo es imposible; (3) Shift-left ahorra costo; (4) Agrupación de defectos (Pareto); (5) **Tests wear out** (antes paradoja del pesticida); (6) Depende del contexto; (7) Falacia de ausencia de defectos.`,
      mentalModel:
        "Root Cause → Human Error → Defect (Static) → Failure (Dynamic) · Confirmation (fix) + Regression (no side effects)",
      commonMistakes: [
        "Decir que QA realiza debugging o que 0 bugs encontrados garantiza software libre de fallos.",
        "Confundir Verification (¿construimos el producto bien?) con Validation (¿construimos el producto correcto?).",
        "Seguir usando el término antiguo 'Pesticide Paradox' sin reconocer 'Tests wear out' de CTFL v4.0.",
      ],
      source: "ISTQB CTFL Syllabus v4.0 — Chapter 1",
    },
    resources: [
      {
        id: "gr-istqb-m1-syllabus",
        category: "reading",
        title: "ISTQB CTFL v4.0 Official Syllabus — Chapter 1",
        creator: "ISTQB.org",
        url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
        deviceTarget: "any",
        estimatedMinutes: 12,
        whyItFits: "Terminología exacta evaluada en el examen oficial v4.0.",
        activeTask: "Subraya la diferencia exacta entre Testing dinámico, Testing estático y Debugging.",
      },
      {
        id: "gr-istqb-m1-video",
        category: "video",
        title: "Playlist 7 Principios ISTQB (Juan Luis Restituyo)",
        creator: "Juan Luis Restituyo (YouTube)",
        url: "https://www.youtube.com/watch?v=Gd5g-1jFgxY&list=PL6WLlg9zCNItm8KwLdf-6LopuGxSDUvi2",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItFits: "Ejemplos claros en español para fijar cada principio sin memorización vacía.",
        activeTask: "Mira 1 video de la lista y escribe 1 ejemplo de tu proyecto para 'Tests wear out'.",
      },
      {
        id: "gr-istqb-m1-sim",
        category: "tool_app",
        title: "ISTQB Practice Exam Simulator (Interactivo)",
        creator: "ISTQB Practice",
        url: "https://istqb-practice.vercel.app/",
        deviceTarget: "iphone",
        estimatedMinutes: 10,
        whyItFits: "Practica preguntas estilo K1/K2 con retroalimentación inmediata.",
        activeTask: "Responde 5 preguntas del Capítulo 1 y envía cualquier fallo a tu SRS.",
      },
    ],
    practice: {
      iphone: [
        {
          id: "drill-istqb-m1-1",
          title: "Drill K2 · Clasifica Error, Defecto, Fallo y Causa Raíz",
          estimatedMinutes: 5,
          energyLevel: "low",
          prompt:
            "Por falta de estándar UTC, un dev usa hora local y a las 23:30 se duplican cobros. Nombra en voz alta Root Cause, Error, Defect y Failure.",
          expectedKeyPoints: [
            "Root Cause: ausencia de requisito/estándar UTC.",
            "Error: asumir hora local al programar.",
            "Defect: línea de código con getHours() en vez de getUTCHours().",
            "Failure: cobros duplicados observables a las 23:30.",
          ],
        },
      ],
      mac: {
        title: "Tabla de Triage Error–Defecto–Fallo sobre 3 Bugs Móviles Reales",
        durationMinutes: 20,
        stack: ["Jira / Markdown", "Appium", "ISTQB CTFL v4.0"],
        steps: [
          "Toma 3 incidentes recientes de tu proyecto móvil/web.",
          "Separa explícitamente Root Cause, Error, Defect y Failure para cada uno.",
          "Asocia 2 principios ISTQB a cada incidente para justificar la acción preventiva ante el PO.",
        ],
        deliverable: "Tabla de triage causal + argumento ejecutivo para el PO.",
      },
    },
    diagnosticQuiz: [
      {
        id: "q-istqb-m1-1",
        prompt: "¿Qué principio de CTFL v4.0 explica que repetir siempre los mismos casos deja de encontrar defectos nuevos?",
        options: [
          "Falacia de ausencia de defectos.",
          "Las pruebas se desgastan (Tests wear out).",
          "Agrupación de defectos (Defect clustering).",
        ],
        correctIndex: 1,
        explanation: "En CTFL v4.0, el principio #5 ('Tests wear out') exige actualizar datos, técnicas y exploración.",
      },
    ],
    assessmentPrompt:
      "Un PO exige probar el 100% de combinaciones del checkout para garantizar 0 bugs. Responde en máximo 200 palabras aplicando 3 principios ISTQB v4.0 y diferenciando Error, Defecto y Fallo.",
    rubricCriteria: [
      {
        id: "m1-c1",
        label: "Cadena Error–Defecto–Fallo",
        weightPercent: 35,
        passingStandard: "Distingue los 3 conceptos con un ejemplo concreto.",
        source: "ISTQB CTFL 1.2.3",
      },
      {
        id: "m1-c2",
        label: "Aplicación de 3 Principios CTFL v4.0",
        weightPercent: 40,
        passingStandard: "Usa presencia/ausencia, exhaustivo imposible y falacia o contexto correctamente.",
        source: "ISTQB CTFL 1.3",
      },
      {
        id: "m1-c3",
        label: "Propuesta basada en riesgo",
        weightPercent: 25,
        passingStandard: "Propone técnicas (BVA/EP/tablas) y priorización por riesgo en lugar de exhaustividad.",
        source: "ISTQB CTFL 1.3 & 5.2",
      },
    ],
  },
};

export const CEFR_SKILLS_BY_ENGLISH_MODULE: Record<string, CefrSkill[]> = {
  "eng-a2-1": ["writing", "grammar", "speaking"],
  "eng-a2-2": ["writing", "grammar"],
  "eng-b1-1": ["speaking", "listening", "writing"],
  "eng-b1-2": ["writing", "grammar", "reading"],
  "eng-b2-1": ["writing", "reading", "grammar"],
  "eng-b2-2": ["speaking", "listening"],
  "eng-c1-1": ["writing", "reading", "speaking", "grammar"],
  "eng-c1-2": ["writing", "reading", "grammar"],
  "eng-immersion-speaking": ["listening", "speaking", "reading", "grammar"],
};

export function attachGuidedLessonMetadata(mod: Module): Module {
  const guidedLesson = mod.guidedLesson ?? GUIDED_LESSONS_BY_MODULE_ID[mod.id];
  const cefrSkills =
    mod.cefrSkills ??
    guidedLesson?.cefrSkills ??
    CEFR_SKILLS_BY_ENGLISH_MODULE[mod.id];

  if (!guidedLesson && !cefrSkills) return mod;
  return {
    ...mod,
    guidedLesson,
    cefrSkills,
    stage: mod.stage ?? guidedLesson?.stage,
    deviceTarget: mod.deviceTarget ?? guidedLesson?.deviceTarget,
    estimatedMinutes: mod.estimatedMinutes ?? guidedLesson?.estimatedMinutes,
    energyLevel: mod.energyLevel ?? guidedLesson?.energyLevel,
    rubricCriteria: mod.rubricCriteria ?? guidedLesson?.rubricCriteria,
  };
}
