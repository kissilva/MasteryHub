import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 2C — English Progressive Deep Educational Content (B2+ / C1 / Immersion)
 * Covers:
 * - eng-b2-2: Post-Incident & Root Cause Summaries
 * - eng-c1-1: Executive Go/No-Go Release Readiness Briefs (BLUF)
 * - eng-c1-2: Architectural RFCs & Cross-Org Alignment
 * - eng-immersion-speaking: Voice Routine, Pronunciation (-ough), Tech Symbols & C1 Precision
 */

export const ENG_B2_2_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B2+-Postmortem-BlamelessPassive-PastPerfect",
  cognitiveLevel: "B2",
  officialSyllabusSource:
    "CEFR Companion Volume (B2+) — Analytical Reporting, Passive Voice & Past Perfect for Incident Timelines",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Un postmortem en inglés mal redactado señala culpables, confunde síntomas con causa raíz y propone acciones vagas ('be more careful'). Un postmortem blameless nivel B2+/C1 fortalece la cultura de ingeniería y acelera la prevención sistémica.",
    problemItSolves:
      "Enseña a usar voz pasiva blameless, Past Perfect (`had been merged` / `had not been validated`) para condiciones previas al incidente, y separación estricta entre Impact, Root Cause, Contributing Factors y CAPA.",
    prerequisites: [
      "Módulos `eng-b1-0` (Past Simple/Continuous) y `eng-b2-1` (pushback diplomático).",
    ],
    expectedCompetencies: [
      "Redactar resúmenes de incidentes 100% blameless usando voz pasiva y sujetos de sistema (B2+).",
      "Aplicar Past Perfect (`had + past participle`) para causas previas frente a Past Simple para eventos del timeline (B2+).",
      "Distinguir Impact (síntoma) de Root Cause y definir Action Items sistémicos medibles (Owner + Due Date) (B2+).",
    ],
  },
  foundations: {
    formalDefinition:
      "Un Post-Incident Summary blameless documenta objetivamente el impacto cuantificado, la causa técnica primaria, los factores contribuyentes, la mitigación aplicada y acciones preventivas verificables (CAPA) sin atribuir culpa personal.",
    pedagogicalExplanation:
      "En español tendemos a contar quién hizo qué ('Juan subió la key mala'). En ingeniería anglosajona (Google SRE), el sujeto es el artefacto o cambio usando **voz pasiva**: `A sandbox API key was deployed to production`. Para hechos que ya existían ANTES de que estallara el incidente, usa **Past Perfect**: `Contract tests had not been enforced in CI`.",
    analogyOrMentalModel:
      "Caja negra de aviación: nunca busca 'a quién despedir', sino reconstruir la línea de tiempo (Past Perfect = antes del fallo; Past Simple = durante el fallo) y blindar el sistema.",
    corePrinciples: [
      "Voz pasiva blameless: `An outdated config was deployed` (sujeto = artefacto, nunca persona).",
      "Past Perfect (`had + V3`) para condiciones preexistentes; Past Simple para eventos del timeline.",
      "Nunca confundas Symptom/Impact ('users couldn't pay') con Root Cause ('sandbox API key deployed to prod').",
      "Cada Action Item debe ser sistémico (Detect / Prevent) con Owner y fecha, jamás 'be more careful'.",
    ],
    bilingualTerminology: [
      {
        en: "Blameless Postmortem",
        es: "Postmortem sin culpas",
        definition:
          "Análisis de incidente centrado en debilidades de sistemas y procesos, nunca en personas.",
      },
      {
        en: "Root Cause vs. Contributing Factor",
        es: "Causa raíz vs. Factor contribuyente",
        definition:
          "Root Cause dispara el fallo; Contributing Factor explica por qué las barreras no lo detectaron antes.",
      },
      {
        en: "Rollback / Mitigation",
        es: "Reversión / Mitigación",
        definition:
          "Acción inmediata para restaurar el servicio antes de construir la corrección definitiva.",
      },
      {
        en: "CAPA (Corrective & Preventive Action)",
        es: "Acción correctiva y preventiva",
        definition:
          "Cambio sistémico verificable con dueño y fecha límite para evitar recurrencia.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Impact: cuantifica ventana UTC, % de usuarios/sesiones afectadas y síntoma exacto.",
      "Paso 2 — Root Cause: nombra la causa técnica primaria en 1–2 frases con voz pasiva o sujeto técnico.",
      "Paso 3 — Contributing Factors: usa Past Perfect (`had not been enforced`, `did not mirror`) para explicar por qué las pruebas o alertas no lo atraparon.",
      "Paso 4 — Mitigation & Action Items: documenta cómo se restauró el servicio + 2 acciones sistémicas (Detect / Prevent) con Owner y fecha.",
    ],
    internalMechanisms:
      "El Past Perfect (`had + V3`) marca claramente la anterioridad temporal en el pasado: `The sandbox key had been hardcoded prior to release` ocurrió ANTES de `Checkout errors spiked at 16:00 UTC`.",
    formulasOrRules: [
      "Prior condition: [System/Check] + had (not) been + V3.",
      "Timeline event: Alerts fired / Traffic was rolled back at HH:MM UTC.",
      "Action item = [Detect/Prevent verb] + [systemic change] + (Owner, Due date).",
    ],
    conceptRelationships: [
      "Conecta directamente con la cadena causal de ISTQB Cap. 1 (`istqb-ctfl-1`) y prepara el nivel ejecutivo C1 (`eng-c1-1`).",
    ],
    limitationsAndExceptions: [
      "La voz pasiva NO significa ocultar la responsabilidad de los Action Items: el incidente es blameless, pero las acciones preventivas SIEMPRE tienen un Owner explícito.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "cicd",
      scenario: "Convertir una frase acusatoria ('Maria pushed the wrong key') en blameless.",
      reasoning:
        "Pasamos el foco al artefacto usando voz pasiva en pasado.",
      solution:
        "A sandbox API key was deployed to the production environment during the v5.1 release.",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario:
        "Describir una condición previa no detectada antes de un crash de carrito en Android.",
      reasoning:
        "Usamos Past Perfect pasivo (`had not been enforced`) para explicar la brecha previa al despliegue.",
      solution:
        "Contract tests between `pricing-api` and Android clients had not been enforced in CI, allowing a breaking schema change from number to string to reach production.",
    },
    {
      level: "advanced",
      domain: "banking_fintech",
      scenario:
        "Postmortem completo: 16:00–16:35 UTC, 30% de pagos iOS fallaron por SDK antifraude desplegado con API key de sandbox; smoke en staging pasó y alertas tardaron 15 min.",
      reasoning:
        "Integramos 4 secciones claras con voz pasiva, Past Perfect y 2 acciones CAPA (Prevent + Detect).",
      solution:
        "**Impact:** Between 16:00 and 16:35 UTC, 30% of iOS checkout attempts failed with payment authorization errors.\n**Root Cause:** An antifraud SDK update was deployed to production with a sandbox API key instead of the production credential.\n**Contributing Factors:** Staging smoke tests passed because staging uses sandbox keys, and environment-specific credential validation had not been automated in CI. Additionally, production alert thresholds were set too high, delaying detection by 15 minutes.\n**Action Items:** (1) Prevent: Add an automated CI secret-validation gate blocking sandbox keys in production builds (Owner: Mobile Platform, Due: Friday). (2) Detect: Lower iOS payment error-rate alert threshold to 1% over 3 minutes (Owner: SRE, Due: Wednesday).",
    },
  ],
  misconceptions: [
    {
      mistake: "Escribir el síntoma como causa raíz ('The root cause was that users couldn't pay').",
      whyItHappens:
        "No se diferencia el efecto visible para el cliente de la falla técnica subyacente.",
      incorrectExample:
        "Root Cause: 30% of iOS users could not complete payments.",
      correctedExample:
        "Impact: 30% of iOS users could not complete payments. Root Cause: A sandbox API key was deployed to production in the antifraud SDK.",
      examTrapNote:
        "Confundir Impact con Root Cause invalida el criterio técnico de un postmortem B2+.",
    },
    {
      mistake: "Proponer acciones no verificables como 'QA will be more careful next time'.",
      whyItHappens:
        "Se enfoca en esfuerzo humano en vez de controles automatizados.",
      incorrectExample:
        "Action Item: Developers and QA will double-check config files manually.",
      correctedExample:
        "Action Item: Enforce an automated CI check rejecting non-production API keys in release builds (Owner: DevOps, Due: Friday).",
      examTrapNote:
        "Toda acción CAPA debe modificar el sistema (CI gate, alerta, contrato, fallback).",
    },
  ],
  comparisonOrVisualMarkdown: `| Acusatorio / Vago (Evitar) | Blameless B2+ (Usar) |
| :--- | :--- |
| \`Dev broke production\` | \`A breaking schema change was deployed to production\` |
| \`Root cause: users saw errors\` | \`Impact: 18% saw 401s · Root cause: unvalidated token change\` |
| \`Be more careful next release\` | \`Add automated schema diff gate in CI (Owner: QA, Due: Fri)\` |`,
  practicalApplication: {
    title: "Postmortem Blameless de 200 Palabras + Auditoría de Voz Pasiva",
    environmentSetup:
      "Markdown o Confluence sobre un incidente real o el escenario de SDK antifraude.",
    prerequisites: [
      "Tener timeline básico de un incidente real o simulado.",
    ],
    commandsOrCode: `# Checklist B2+ para tu Postmortem:
# [ ] 0 nombres de personas como culpables (100% blameless)
# [ ] Impact cuantificado (ventana UTC + % usuarios)
# [ ] >= 1 uso correcto de Past Perfect ('had not been...')
# [ ] 2 Action Items sistémicos (Prevent / Detect) con Owner y Due Date`,
    expectedOutputs:
      "Post-Incident Summary de 180–220 palabras blameless y listo para compartir con ingeniería.",
    verificationSteps: [
      "Revisa que `Impact` y `Root Cause` no repitan el mismo hecho.",
      "Verifica que cada Action Item sea automatizable o auditable.",
    ],
    troubleshooting: [
      "Si te cuesta usar Past Perfect: pregúntate qué fallaba ANTES de que iniciara la ventana del incidente (`had not been tested`, `had expired`).",
    ],
    deliverables: [
      "Post-Incident Summary completo del escenario SDK antifraude en iOS.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Reescribe en tono blameless usando voz pasiva: 'Alex forgot to update the staging mock and broke the nightly build.'",
      hint: "Convierte `the staging mock` en el sujeto de la oración.",
      hiddenSolution:
        "The staging mock had not been updated to match the new contract, causing the nightly build to fail.",
      specificFeedback:
        "Elimina la culpa personal y enfoca en la brecha de contrato.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Completa con Past Perfect o Past Simple: 'Alerts ___ (fire) at 16:15 UTC because the threshold ___ (be set) too high prior to launch.'",
      hint: "Configurar el umbral ocurrió ANTES de que sonaran las alertas.",
      hiddenSolution:
        "Alerts fired at 16:15 UTC because the threshold had been set too high prior to launch.",
      specificFeedback:
        "El contraste Past Simple (`fired`) + Past Perfect (`had been set`) da claridad cronológica exacta.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta el Post-Incident Summary (Impact, Root Cause, Contributing Factors, 2 Action Items) para el fallo del 30% de pagos iOS (16:00–16:35 UTC) por API key de sandbox en SDK antifraude.",
      hint: "Asegura tono blameless, Past Perfect y acciones Prevent + Detect con Owner.",
      hiddenSolution:
        "Impact: Between 16:00 and 16:35 UTC, 30% of iOS checkout sessions failed.\nRoot Cause: An antifraud SDK update was deployed to production with a sandbox API key.\nContributing Factors: Staging smoke tests passed because staging uses sandbox keys, and automated environment-key validation had not been enforced in CI. High alert thresholds delayed detection by 15 minutes.\nAction Items: 1) Prevent: Add CI validation blocking sandbox keys in production builds (Owner: Platform, Due: Fri). 2) Detect: Lower iOS payment alert threshold to 1% over 3 min (Owner: SRE, Due: Wed).",
      specificFeedback:
        "Postmortem de estándar Google SRE / B2+.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B2+] Resume en 45 segundos en voz alta este postmortem frente a un VP of Engineering sin culpar a nadie y destacando qué barrera nueva evitará que vuelva a ocurrir.",
      hint: "Impact → Root Cause → 1 nueva barrera automatizada.",
      hiddenSolution:
        "Yesterday between 16:00 and 16:35 UTC, 30% of iOS payments failed after an antifraud SDK update was deployed with a sandbox key. Staging didn't catch it because it shares sandbox credentials, and alerting lagged by 15 minutes. We rolled back cleanly and are adding a CI secret-validation gate plus a 1% error alert so this class of misconfiguration cannot reach production again.",
      specificFeedback:
        "Conciso, maduro y enfocado en sistemas.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Transformación a voz pasiva blameless y contraste Past Simple/Past Perfect.",
    masteryEvaluation:
      "Post-Incident Summary completo de 4 secciones con rúbrica >= 80%.",
    certificationSimulation:
      "Resumen oral ejecutivo de 45s del postmortem.",
  },
  consolidation: {
    essentialSummary: [
      "Blameless = voz pasiva y sujetos técnicos (nunca nombres de culpables).",
      "Past Perfect (`had been...`) para condiciones previas; Past Simple para la línea de tiempo.",
      "Separa siempre Impact, Root Cause, Contributing Factors y CAPA sistémicas (Owner + Fecha).",
    ],
    activeRecallQuestions: [
      "¿Por qué se usa Past Perfect en Contributing Factors de un postmortem?",
      "¿Cuál es la diferencia entre Impact y Root Cause?",
      "¿Por qué 'be more careful' nunca es un Action Item válido?",
    ],
    srsCandidates: [
      {
        front: "Postmortem B2+: Convierte 'John deployed the wrong key' a estilo blameless + Past Perfect",
        back: "A sandbox API key was deployed to production because environment key validation had not been enforced in CI.",
      },
    ],
    connectionsToPrevious: [
      "Cierra el bloque B2 y prepara la comunicación ejecutiva C1 en `eng-c1-1`.",
    ],
    suggestedNextLessonId: "eng-c1-1",
  },
  structuredResources: [
    {
      source: "Google SRE Book — Postmortem Culture",
      author: "Google SRE",
      resourceType: "book",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "2024",
      validatedAt: "2026-12-29",
      url: "https://sre.google/sre-book/postmortem-culture/",
      associatedActivity: "Revisar principios de cultura blameless y acciones sistémicas.",
      recommendationReason: "Estándar de oro de la industria para postmortems en inglés.",
    },
  ],
};

export const ENG_C1_1_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-C1-ExecutiveBriefs-BLUF-GoNoGo",
  cognitiveLevel: "C1",
  officialSyllabusSource:
    "CEFR Companion Volume (C1) — Concise Executive Synthesis, Risk Quantification & Authoritative Decision Framing",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Los VPs y directores de ingeniería deciden en 30 segundos. Un QA Architect C1 no entierra la decisión al final de 10 párrafos: entrega un brief BLUF <= 150 palabras con decisión inequívoca, señales de calidad, blast radius y trigger numérico de rollback.",
    problemItSolves:
      "Elimina briefs verbosos, jerga de stack traces sin impacto de negocio y criterios de rollback subjetivos ('si los usuarios se quejan mucho').",
    prerequisites: [
      "Módulo `eng-b2-2` (resúmenes analíticos y métricas de impacto).",
    ],
    expectedCompetencies: [
      "Aplicar la pirámide invertida (BLUF: Bottom Line Up Front) en <= 150 palabras (C1).",
      "Cuantificar riesgo residual, blast radius (% DAU/sesiones) y triggers binarios de rollback (C1).",
      "Dominar léxico ejecutivo C1 (`gated via`, `phased rollout`, `kill switch`, `path to green`, `DRI`) (C1).",
    ],
  },
  foundations: {
    formalDefinition:
      "Un Executive Release Readiness Brief C1 utiliza estructura BLUF (decisión en la primera línea: Go / Conditional Go / No-Go), evidencia compacta de calidad, riesgo residual cuantificado y un plan binario de mitigación/rollback con DRI explícito.",
    pedagogicalExplanation:
      "En escritura ejecutiva C1 cada palabra debe pagar alquiler. Nunca escribas 'First we tested login, then we ran regression, so in conclusion I think Conditional Go'. Empieza directo: **`Recommendation: Conditional Go for v5.0 via a 10% phased rollout.`** Luego: señales de calidad, riesgo residual en % de usuarios, y criterio automático de rollback.",
    analogyOrMentalModel:
      "Cabina de despegue: 1) Decisión (Go / Conditional Go / No-Go), 2) Instrumentos en verde, 3) Turbulencia esperada (% blast radius), 4) Botón de eyección automático (rollback trigger + DRI).",
    corePrinciples: [
      "BLUF obligatorio: la decisión va en la PRIMERA línea.",
      "Límite estricto de concisión: <= 150 palabras para lectura en 30 segundos.",
      "Criterios de rollback SIEMPRE numéricos + ventana temporal (`crash-free < 99.5% within 24h`).",
      "Traduce jerga técnica (`NullPointerException`) a impacto de negocio (`affects 3% of active iOS 17 sessions`).",
    ],
    bilingualTerminology: [
      {
        en: "BLUF (Bottom Line Up Front)",
        es: "Conclusión al inicio",
        definition: "Estructura ejecutiva donde la recomendación encabeza el documento.",
      },
      {
        en: "Phased rollout / Kill switch",
        es: "Despliegue gradual / Interruptor de apagado",
        definition: "Mecanismos para limitar blast radius y revertir sin nuevo deploy.",
      },
      {
        en: "Residual risk",
        es: "Riesgo residual",
        definition: "Riesgo conocido que permanece tras las mitigaciones y se acepta conscientemente.",
      },
      {
        en: "DRI (Directly Responsible Individual)",
        es: "Responsable directo único",
        definition: "Persona designada con autoridad para ejecutar el monitoreo y el rollback.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Primera línea BLUF: `Recommendation: Conditional Go for Mobile v5.0 via a 10% phased rollout.`",
      "Paso 2 — Quality Signals (1–2 líneas): `99.8% crash-free beta sessions; 100% pass rate on P0 auth and checkout flows.`",
      "Paso 3 — Residual Risk (cuantificado): `Intermittent silent-push delays on iOS 17 (~3% of active users).`",
      "Paso 4 — Mitigation, Rollback Trigger & DRI: `Gated behind kill switch; automatic rollback if crash-free drops below 99.5% or payment errors exceed 0.5% within 24h. DRI: @mobile-oncall.`",
    ],
    internalMechanisms:
      "Los participios pasados compactos (`gated via`, `isolated behind`, `subject to`) dan la densidad ejecutiva propia del nivel C1 sin perder claridad.",
    formulasOrRules: [
      "Brief C1 <= 150 words = BLUF + Quality Signals + Residual Risk (%) + Numeric Rollback Trigger + DRI.",
    ],
    conceptRelationships: [
      "Integra Exit Criteria de ISTQB Cap. 5 (`istqb-ctfl-4`) con comunicación ejecutiva C1.",
    ],
    limitationsAndExceptions: [
      "Si existe un defecto P0 de pérdida de dinero o seguridad, nunca recomiendes Conditional Go: emite `No-Go` + `Path to Green` con hora exacta de re-evaluación.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "general_english",
      scenario: "Corregir un criterio de rollback subjetivo ('If users complain a lot, we rollback').",
      reasoning:
        "Reemplazamos subjetividad por umbral numérico + ventana temporal.",
      solution:
        "Automatic rollback triggers if crash-free sessions dip below 99.5% or checkout error rate exceeds 0.8% within 24 hours.",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario: "Brief breve de No-Go por crash 100% reproducible al renovar JWT en iOS.",
      reasoning:
        "Decisión firme en línea 1 + riesgo bloqueante + Path to Green con hora UTC.",
      solution:
        "**Recommendation: No-Go** for iOS v4.13 today. A 100% reproducible crash occurs on expired JWT refresh during checkout. Engineering is patching `AuthSessionManager` (ETA 18:00 UTC); QA will re-verify and issue an updated brief by 20:00 UTC.",
    },
    {
      level: "advanced",
      domain: "banking_fintech",
      scenario:
        "Email al VP recomendando Conditional Go para Mobile v5.0 (<= 150 palabras) con 99.8% crash-free, 100% pagos/login, fallo intermitente push silenciosas iOS 17 (~3% activos), rollout gradual y rollback 24h.",
      reasoning:
        "Condensamos las 4 secciones con densidad C1 en ~105 palabras.",
      solution:
        "**Recommendation: Conditional Go** for Mobile v5.0, subject to a 10% phased rollout.\n**Quality Signals:** 99.8% crash-free sessions in beta and 100% pass rate across P0 login and payment suites.\n**Residual Risk:** Intermittent delays in silent push notifications on iOS 17 (~3% of active users); no impact on core checkout.\n**Mitigation & Rollback:** Push sync is isolated behind a feature flag. Rollback triggers automatically if crash-free sessions fall below 99.5% or payment error rate exceeds 0.5% within the first 24 hours. DRI: @mobile-release-lead.",
    },
  ],
  misconceptions: [
    {
      mistake: "Enterrar la decisión al final del correo tras describir todo el proceso de pruebas.",
      whyItHappens:
        "Se escribe en orden cronológico en lugar de pirámide invertida (BLUF).",
      incorrectExample:
        "This week we tested 400 cases, found 2 bugs, fixed 1... therefore I recommend Conditional Go.",
      correctedExample:
        "Recommendation: Conditional Go for v5.0 via 10% phased rollout. [Followed by evidence and triggers.]",
      examTrapNote:
        "En evaluación C1, enterrar la conclusión penaliza directamente claridad ejecutiva.",
    },
    {
      mistake: "Usar triggers de rollback vagos sin números ni ventana de tiempo.",
      whyItHappens:
        "Falta de alineación previa con métricas de observabilidad.",
      incorrectExample:
        "We will rollback if there are too many errors.",
      correctedExample:
        "We will halt and revert immediately if checkout error rate exceeds 0.5% over any 15-minute window within 24 hours.",
      examTrapNote:
        "Un trigger no numérico no permite automatizar ni tomar decisiones rápidas.",
    },
  ],
  comparisonOrVisualMarkdown: `| Elemento | B1/B2 (Descriptivo) | C1 Ejecutivo (BLUF) |
| :--- | :--- | :--- |
| **Apertura** | \`We finished testing and think we can release.\` | \`Recommendation: Conditional Go via 10% phased rollout.\` |
| **Riesgo** | \`Some iOS users have push issues.\` | \`Residual risk: ~3% DAU on iOS 17 experience silent-push delays.\` |
| **Rollback** | \`We will revert if it gets bad.\` | \`Auto-rollback if crash-free < 99.5% within 24h. DRI: @oncall.\` |`,
  practicalApplication: {
    title: "Release Readiness Brief <= 150 Palabras + Lectura Oral de 45s",
    environmentSetup:
      "Editor con contador de palabras + cronómetro de 45 segundos.",
    prerequisites: [
      "Métricas reales o simuladas de un release móvil.",
    ],
    commandsOrCode: `# Verificar conteo de palabras <= 150:
# echo "<tu brief>" | wc -w
# Checklist C1: BLUF línea 1 · 2 métricas · blast radius % · rollback numérico 24h · DRI`,
    expectedOutputs:
      "Brief de 100–150 palabras con 0 relleno + lectura oral fluida < 45 segundos.",
    verificationSteps: [
      "Confirma que el conteo total es <= 150 palabras.",
      "Verifica que la primera línea contiene Go / Conditional Go / No-Go.",
    ],
    troubleshooting: [
      "Si te pasas de 150 palabras: elimina narración de pasos ('we executed...') y deja solo métricas + decisiones.",
    ],
    deliverables: [
      "Brief ejecutivo de v5.0 (<= 150 palabras) listo para VP of Engineering.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Convierte esta frase vaga en un rollback trigger binario C1: 'If the app crashes a lot after launch, we will revert it.'",
      hint: "Añade umbral numérico de crash-free + ventana temporal (24h).",
      hiddenSolution:
        "Automatic rollback triggers if crash-free sessions drop below 99.5% within the first 24 hours.",
      specificFeedback:
        "Objetivo, medible y ejecutable sin debate.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Traduce esta jerga técnica a impacto ejecutivo: 'NullPointerException in CheckoutAdapter on API 30 when locale is es-CO'.",
      hint: "Indica qué falla para el usuario y a qué segmento/porcentaje afecta.",
      hiddenSolution:
        "Checkout crashes on Android 11 devices configured in Colombian Spanish (~2.5% of active checkout sessions).",
      specificFeedback:
        "Un VP entiende el impacto en negocio en 3 segundos.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta el brief ejecutivo (<= 150 palabras) recomendando Conditional Go para v5.0 (99.8% crash-free, 100% pagos/login, ~3% iOS 17 push silenciosas, rollout gradual, rollback numérico 24h, DRI).",
      hint: "4 bloques cortos: BLUF, Quality Signals, Residual Risk, Mitigation & Rollback.",
      hiddenSolution:
        "Recommendation: Conditional Go for Mobile v5.0 via a 10% phased rollout. Quality Signals: 99.8% crash-free beta sessions and 100% pass rate on login and payment suites. Residual Risk: Intermittent silent-push delays on iOS 17 (~3% of active users), with zero impact on checkout. Mitigation & Rollback: Push handling is gated behind a kill switch; rollback triggers automatically if crash-free drops below 99.5% or payment errors exceed 0.5% within 24 hours. DRI: @mobile-oncall.",
      specificFeedback:
        "84 palabras exactas, densidad C1 impecable.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking C1] Presenta en voz alta (30 segundos) tu recomendación de Conditional Go para v5.0 al inicio de una reunión de Go/No-Go con VP y Product.",
      hint: "Arranca literalmente con `My recommendation is Conditional Go...`.",
      hiddenSolution:
        "My recommendation is a Conditional Go for v5.0 via a 10% phased rollout. Beta is at 99.8% crash-free with 100% pass on payments and login. Our only residual risk is a minor silent-push delay affecting 3% of iOS 17 users, isolated behind a kill switch. We'll revert automatically if crash-free dips below 99.5% within 24 hours, with mobile-oncall as DRI.",
      specificFeedback:
        "Presencia ejecutiva directa, clara y sin vacilaciones.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Transformación de triggers vagos y jerga técnica a métricas de impacto.",
    masteryEvaluation:
      "Release Readiness Brief v5.0 (<= 150 palabras) con rúbrica ponderada >= 80%.",
    certificationSimulation:
      "Presentación oral ejecutiva espontánea de 30s (Go/No-Go).",
  },
  consolidation: {
    essentialSummary: [
      "BLUF: la recomendación (Go / Conditional Go / No-Go) SIEMPRE en la primera línea.",
      "Máximo 150 palabras: señales de calidad + blast radius (%) + trigger binario de rollback + DRI.",
      "Cero relleno, cero triggers subjetivos, cero jerga sin impacto de negocio.",
    ],
    activeRecallQuestions: [
      "¿Qué significa BLUF y por qué es obligatorio ante VPs?",
      "¿Qué 2 elementos necesita todo rollback trigger para ser accionable?",
      "¿Qué debe incluir siempre un brief de `No-Go` además del problema?",
    ],
    srsCandidates: [
      {
        front: "C1 Executive Brief: ¿Cuáles son los 4 bloques obligatorios de un Go/No-Go en <=150 palabras?",
        back: "1) BLUF Decision (1st line), 2) Quality Signals, 3) Residual Risk & Blast Radius (%), 4) Mitigation + Numeric Rollback Trigger + DRI.",
      },
    ],
    connectionsToPrevious: [
      "Eleva el rigor de `eng-b2-2` a comunicación ejecutiva C1.",
    ],
    suggestedNextLessonId: "eng-c1-2",
  },
  structuredResources: [
    {
      source: "Google Technical Writing Two — Document Structure for Decision Makers",
      author: "Google Developers",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://developers.google.com/tech-writing/two",
      associatedActivity: "Aplicar principios de concisión y encabezados orientados a decisión.",
      recommendationReason: "Estándar de ingeniería para documentos ejecutivos claros.",
    },
  ],
};

export const ENG_C1_2_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-C1-ArchitecturalRFCs-CrossOrgAlignment",
  cognitiveLevel: "C1",
  officialSyllabusSource:
    "CEFR Companion Volume (C1) — Persuasive Technical Argumentation, Trade-off Evaluation & Governance Alignment",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Como QA Architect, influir sobre equipos de iOS, Android y Backend requiere escribir RFCs que se lean como aceleradores de entrega y reducción de retrabajo, no como burocracia extra.",
    problemItSolves:
      "Estructura propuestas cross-org en 5 secciones de nivel Staff (Cost of Inaction, Proposal + Non-Goals, Alternatives Considered, Pre-empted Objections, Rollout/DRI/Metrics) con léxico C1 de precisión.",
    prerequisites: [
      "Módulo `eng-c1-1` (concisión ejecutiva BLUF).",
    ],
    expectedCompetencies: [
      "Cuantificar el Cost of Inaction y delimitar Non-Goals para reducir resistencia de otros equipos (C1).",
      "Evaluar alternativas descartadas (`ruled out due to...`) y anticipar objeciones de overhead (`amortize`, `offset`) (C1).",
      "Cerrar propuestas con gobernanza clara (fases, DRI y métrica de éxito) (C1).",
    ],
  },
  foundations: {
    formalDefinition:
      "Un RFC arquitectónico cross-org C1 persuade a equipos autónomos cuantificando el costo actual de no actuar, comparando alternativas objetivamente, anticipando la objeción de esfuerzo y definiendo un rollout medible.",
    pedagogicalExplanation:
      "Los RFCs sin sección **Non-Goals** invitan a debates interminables sobre alcance; sin **Alternatives Considered** parecen caprichos; y sin **Pre-emption** de overhead hacen que Dev diga 'esto nos quita tiempo'. Usa verbos C1 como `decouple`, `enforce`, `rule out`, `amortize` y `offset`.",
    analogyOrMentalModel:
      "Caso de inversión de ingeniería: Costo de no hacer nada → Propuesta acotada (con Non-Goals) → Por qué descartamos el Plan B → Cómo reducimos tu fricción → Retorno medible en 60 días.",
    corePrinciples: [
      "Siempre cuantifica el Cost of Inaction (ej. '14 engineering hours/week lost to flaky reruns').",
      "Incluye al menos 1 Non-Goal explícito para acotar el alcance y bajar fricción.",
      "Documenta 1 alternativa descartada con su trade-off (`ruled out due to...`).",
      "Pre-empts: reconoce el costo real de Dev (~5 min/PR) y explica cómo lo automatizas/amortizas.",
    ],
    bilingualTerminology: [
      {
        en: "Cost of inaction",
        es: "Costo de no actuar",
        definition: "Pérdida medible (horas, incidentes, retrasos) si se mantiene el status quo.",
      },
      {
        en: "Rule out (an alternative)",
        es: "Descartar (una alternativa)",
        definition: "Phrasal verb C1 para justificar técnicamente por qué se rechazó otra opción.",
      },
      {
        en: "Amortize / Offset overhead",
        es: "Amortizar / Compensar el esfuerzo adicional",
        definition: "Léxico Staff para mostrar que el ahorro recurrente supera la inversión inicial.",
      },
      {
        en: "Non-Goal",
        es: "Fuera de alcance explícito",
        definition: "Delimitación deliberada de lo que el RFC NO intenta resolver en esta fase.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Problem & Cost of Inaction: traduce el dolor técnico a horas de ingeniería o incidentes P1 perdidos.",
      "Paso 2 — Proposal & Non-Goals: define el estándar mínimo (`accessibilityIdentifier`/`testTag` vía lint) y excluye pantallas legacy en deprecación.",
      "Paso 3 — Alternatives Considered: descarta una alternativa real (ej. XPath self-healing) citando su trade-off exacto.",
      "Paso 4 — Pre-empt Objection + Rollout/DRI/Metrics: reconoce el esfuerzo por PR, ofrece lint+templates para amortizarlo y fija fase 1 + DRI + meta numérica.",
    ],
    internalMechanisms:
      "Usar conectores concesivos C1 (`While adding identifiers takes ~5 min/PR, a lint rule offsets 90% of the boilerplate`) desarma objeciones antes de que aparezcan en los comentarios del RFC.",
    formulasOrRules: [
      "RFC C1 = Cost of Inaction + Proposal/Non-Goals + Alternatives Ruled Out + Pre-empted Overhead + Rollout/DRI/KPI.",
    ],
    conceptRelationships: [
      "Se practica directamente en los escenarios `Architecture Discussion` y `Negotiation` del Programa B2→C1.",
    ],
    limitationsAndExceptions: [
      "Un RFC demasiado largo (> 2 páginas para un estándar simple) nadie lo lee; prioriza densidad y claridad.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "automation_appium_playwright",
      scenario: "Descartar locators XPath self-healing con lenguaje técnico C1.",
      reasoning:
        "Usamos `evaluated ... but ruled out due to` nombrando dos trade-offs concretos.",
      solution:
        "We evaluated AI self-healing XPath locators, but ruled them out due to execution overhead and the risk of silent false positives.",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario: "Proponer Pact contract testing entre Backend y Mobile con un Non-Goal claro.",
      reasoning:
        "Contrastamos costo de schema drift vs. lentitud de ampliar suites E2E.",
      solution:
        "Proposal: Adopt Pact contract tests as a blocking CI check on `checkout-api`. Non-Goal: Replacing unit tests or covering internal admin endpoints in Phase 1. Expanding full E2E suites was ruled out due to 25+ min feedback loops.",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Mini-RFC completo (200 palabras) para estandarizar `accessibilityIdentifier` / `testTag` obligatorios vía lint en CI.",
      reasoning:
        "Incluimos las 5 secciones Staff con verbos C1 (`enforce`, `rule out`, `offset`, `amortize`).",
      solution:
        "**Problem & Cost of Inaction:** Brittle UI selectors caused 38% of mobile CI reruns last quarter (~14 engineering hours lost weekly).\n**Proposal & Non-Goal:** Enforce mandatory `accessibilityIdentifier` (iOS) and `testTag` (Android) props on new interactive components via CI lint. Non-Goal: Retrofitting legacy screens slated for Q3 deprecation.\n**Alternatives Considered:** Self-healing XPath tools were ruled out due to runtime overhead and silent false positives.\n**Offsetting Developer Overhead:** While adding identifiers adds ~5 minutes per PR, QA Platform will ship lint auto-fix rules and templates to amortize 90% of the setup.\n**Rollout & Success:** Phase 1 covers Checkout & Auth (Weeks 1–2; DRI: QA Architect). Target: cut locator flakiness from 18% to <2% within 60 days.",
    },
  ],
  misconceptions: [
    {
      mistake: "Escribir un RFC de QA sin Non-Goals ni reconocimiento del esfuerzo para Dev.",
      whyItHappens:
        "Se asume que todos comparten la misma prioridad de calidad.",
      incorrectExample:
        "All developers must add testIDs to every screen immediately to help QA.",
      correctedExample:
        "We propose enforcing testIDs on new interactive components (Non-Goal: legacy Q3-deprecated screens), paired with lint templates to offset developer effort and cut CI reruns by 50%.",
      examTrapNote:
        "Los RFCs percibidos como 'favor para QA' fracasan; encuádralos siempre en ahorro de tiempo de CI para ingeniería.",
    },
    {
      mistake: "No documentar alternativas descartadas.",
      whyItHappens:
        "Se piensa que solo importa la solución elegida.",
      incorrectExample:
        "We should use Pact because it is the best tool.",
      correctedExample:
        "We evaluated expanding UI E2E suites and manual API mocks, but ruled them out due to CI latency and schema drift.",
      examTrapNote:
        "Documentar trade-offs demuestra criterio arquitectónico C1/Staff.",
    },
  ],
  comparisonOrVisualMarkdown: `| Verbo Básico | Verbo C1 de Arquitectura | Ejemplo |
| :--- | :--- | :--- |
| \`reject\` | \`rule out\` | \`We ruled out self-healing XPath due to overhead.\` |
| \`make mandatory\` | \`enforce\` | \`Enforce contract checks as a blocking CI gate.\` |
| \`reduce cost over time\` | \`amortize / offset\` | \`Templates offset 90% of the PR boilerplate.\` |
| \`separate\` | \`decouple\` | \`Decouple auth setup from UI tests via API fixtures.\` |`,
  practicalApplication: {
    title: "Mini-RFC Cross-Org de 200 Palabras + Defensa Oral de 60s",
    environmentSetup:
      "Markdown o Google Doc + cronómetro de 60 segundos.",
    prerequisites: [
      "Elegir un estándar real de testabilidad (`testID`, Pact o ephemeral environments).",
    ],
    commandsOrCode: `# Checklist C1 de tu RFC:
# [ ] Cost of Inaction cuantificado (horas o incidentes)
# [ ] Proposal + >= 1 Non-Goal explícito
# [ ] >= 1 alternativa descartada ('ruled out due to...')
# [ ] Objeción de Dev anticipada + amortización
# [ ] Rollout por fases + DRI + KPI numérico`,
    expectedOutputs:
      "Mini-RFC de 180–240 palabras + pitch verbal de 60s defendiendo los trade-offs.",
    verificationSteps: [
      "Confirma que usa al menos 3 verbos C1 (`enforce`, `rule out`, `offset`/`amortize`, `decouple`).",
      "Verifica que queda explícito qué NO se pide hacer (Non-Goal).",
    ],
    troubleshooting: [
      "Si el RFC suena impositivo ('Devs must...'): reemplaza por `We propose...` + beneficio directo para Dev (menos reruns en CI).",
    ],
    deliverables: [
      "Mini-RFC completo de `accessibilityIdentifier` / `testTag` listo para revisión cross-org.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Reemplaza los verbos básicos por léxico C1 (`rule out`, `enforce`, `decouple`): 'We rejected E2E for schemas, want to make lint mandatory, and separate auth from UI.'",
      hint: "Mantén la frase directa y en voz activa.",
      hiddenSolution:
        "We ruled out UI E2E for schema checks, propose enforcing CI lint rules, and will decouple auth setup from UI tests.",
      specificFeedback:
        "Precisión léxica inmediata de Staff Engineer.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Redacta 1 párrafo de 2 frases anticipando la objeción de un Tech Lead: 'Adding testTags slows down our PRs.'",
      hint: "Usa `While adding...` + `offset / amortize` + beneficio en CI.",
      hiddenSolution:
        "While adding `testTag` props adds roughly 5 minutes per PR, QA Platform will provide lint rules and reusable templates to offset 90% of the boilerplate and cut weekly CI reruns in half.",
      specificFeedback:
        "Reconoce el costo real y demuestra retorno neto positivo.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Escribe el mini-RFC (180–240 palabras) para estandarizar `accessibilityIdentifier` / `testTag` obligatorios en componentes nuevos vía CI lint (las 5 secciones completas).",
      hint: "Incluye Cost of Inaction, Non-Goal, alternativa descartada, pre-emption y Rollout/DRI/KPI.",
      hiddenSolution:
        "Problem & Cost of Inaction: Fragile selectors caused 38% of mobile CI reruns last quarter (~14 dev hours/week). Proposal & Non-Goal: Enforce `accessibilityIdentifier`/`testTag` on new interactive components via CI lint. Non-Goal: Retrofitting legacy Q3-deprecated screens. Alternatives Considered: AI self-healing XPaths were ruled out due to latency overhead and silent false positives. Addressing Overhead: While tagging takes ~5 min/PR, QA Platform will ship lint auto-fixes and templates to amortize setup effort. Rollout & Metrics: Phase 1 covers Checkout & Auth (Weeks 1–2; DRI: QA Architect), targeting <2% locator flakiness within 60 days.",
      specificFeedback:
        "RFC conciso, persuasivo y de nivel C1 completo.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking C1] Defiende en 45s en voz alta ante Arquitectura por qué conviene invertir en Pact contract testing en lugar de duplicar la suite E2E.",
      hint: "Usa `Rather than...` y `In exchange for...`.",
      hiddenSolution:
        "Rather than expanding brittle UI E2E suites that add 25 minutes to every PR, we should enforce Pact contract checks in CI. In exchange for a small upfront onboarding investment—which QA Platform will amortize with reusable templates—we eliminate schema drift incidents and cut PR feedback time by 60%.",
      specificFeedback:
        "Argumentación C1 natural y orientada a trade-offs.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Sustitución léxica C1 y párrafo de pre-emption de objeciones.",
    masteryEvaluation:
      "Mini-RFC cross-org completo (5 secciones) con rúbrica >= 80%.",
    certificationSimulation:
      "Defensa oral espontánea de 45s de trade-offs arquitectónicos.",
  },
  consolidation: {
    essentialSummary: [
      "RFC cross-org = Cost of Inaction + Proposal/Non-Goals + Alternatives Ruled Out + Pre-emption + Rollout/DRI/KPI.",
      "Léxico C1 clave: `enforce`, `rule out`, `decouple`, `amortize`, `offset`.",
      "Encuadra estándares de QA como aceleradores de velocidad de CI, no como fricción.",
    ],
    activeRecallQuestions: [
      "¿Por qué una sección `Non-Goals` reduce los debates en un RFC?",
      "¿Qué significa `amortize the setup cost`?",
      "¿Qué 3 elementos cierran la gobernanza de un RFC?",
    ],
    srsCandidates: [
      {
        front: "RFC English C1: ¿Qué 5 secciones garantizan adopción cross-org?",
        back: "1) Problem & Cost of Inaction, 2) Proposal & Non-Goals, 3) Alternatives Ruled Out, 4) Pre-empted Dev Objections, 5) Rollout, DRI & Success Metrics.",
      },
    ],
    connectionsToPrevious: [
      "Culmina el nivel C1 tras `eng-c1-1`.",
    ],
    suggestedNextLessonId: "eng-immersion-speaking",
  },
  structuredResources: [
    {
      source: "Google Engineering Practices — Technical Design Docs",
      author: "Google",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://google.github.io/eng-practices/",
      associatedActivity: "Revisar buenas prácticas de comunicación escrita en revisiones técnicas.",
      recommendationReason: "Estándar de industria para ingeniería de nivel Staff.",
    },
  ],
};

export const ENG_IMMERSION_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B1-C1-DailyVoiceImmersion-Phonetics-TechSymbols",
  cognitiveLevel: "B2",
  officialSyllabusSource:
    "CEFR Companion Volume (B1–C1) — Phonological Control, Self-Correction Routines & Precision Vocabulary",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Consumir videos o apps de forma pasiva crea ilusión de competencia sin mejorar tu habla espontánea. Una rutina diaria corta de producción oral + corrección quirúrgica + dictado de símbolos tech acelera el salto B1→C1.",
    problemItSolves:
      "Convierte la inmersión en un bucle medible (ChatGPT Voice 4 pasos + SRS), corrige confusiones como `did` vs. `done`, elimina pausas al dictar símbolos (`_`, `-`, `:`, `/`) y reemplaza muletillas (`very + adj`) por adjetivos C1.",
    prerequisites: [
      "Acceso a ChatGPT Voice o Speak & Improve + tarjetas SRS activas.",
    ],
    expectedCompetencies: [
      "Ejecutar la rutina de 4 pasos de ChatGPT Voice para extraer y enviar a SRS tus Top 3 errores semanales (B2).",
      "Dictar URLs, correos y endpoints con nombres exactos de símbolos (`underscore`, `hyphen`, `colon`, `forward slash`) (B2).",
      "Distinguir `did` vs. `done`, pronunciar variantes `-ough` y sustituir `very + adj` por léxico C1 (B2/C1).",
    ],
  },
  foundations: {
    formalDefinition:
      "El entrenamiento de producción oral deliberada combina exposición auténtica graduada, conversación acotada con transcripción, auditoría explícita de errores fosilizados y repetición espaciada (SRS).",
    pedagogicalExplanation:
      "Tres micro-habilidades que suben tu fluidez percibida al instante: (1) `did` es Past Simple SOLO (`I did the check yesterday`); `done` es participio y SIEMPRE necesita auxiliar (`I have done it`). (2) Dictar `/api/v2/users_sync:run` sin dudar (`forward slash`, `underscore`, `colon`). (3) Cambiar `very fast / very important` por `rapid / critical`.",
    analogyOrMentalModel:
      "Bucle de entrenamiento deportivo: 4 min sparring (ChatGPT Voice con CC) → revisar video (transcripción) → aislar 3 fallos → repetir en SRS hasta automatizar.",
    corePrinciples: [
      "Rutina ChatGPT Voice 4 pasos: CC activo → roleplay 4 min → transcribir → auditar Top 3 errores B2/C1.",
      "`did` = Past Simple solo (NUNCA `I have did`); `done` = participio con `have/has/had/be` (NUNCA `I done it`).",
      "Símbolos tech en voz alta: `@` at, `_` underscore, `-` hyphen/dash, `:` colon, `/` forward slash, `\\` backslash.",
      "Reemplaza `very + adjetivo` por adjetivos de precisión C1 (`critical`, `unambiguous`, `exhausted`, `rapid`).",
    ],
    bilingualTerminology: [
      {
        en: "Underscore (_) / Hyphen (-)",
        es: "Guion bajo / Guion medio",
        definition: "Esenciales al dictar variables, correos y ramas Git en llamadas.",
      },
      {
        en: "Forward slash (/) / Colon (:)",
        es: "Barra inclinada / Dos puntos",
        definition: "Claves al dictar endpoints REST y puertos (`localhost colon 3000`).",
      },
      {
        en: "did vs. done",
        es: "Pasado simple vs. Participio",
        definition: "`I did it yesterday` vs. `I have already done it`.",
      },
      {
        en: "-ough pronunciation",
        es: "Pronunciación irregular de -ough",
        definition: "`though` /ðoʊ/, `through` /θruː/, `thought` /θɔːt/, `tough` /tʌf/.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Activa subtítulos (CC) en ChatGPT Voice y pide un roleplay de 4 min sobre tu trabajo QA.",
      "Paso 2 — Al finalizar, pide: 'List my top 3 B2/C1 mistakes and rewrite each sentence like a native staff engineer.'",
      "Paso 3 — Envía al menos 2 correcciones a SRS Caja 1 en MasteryHub.",
      "Paso 4 — Practica 2 min en voz alta dictando 1 email + 1 endpoint con símbolos exactos y 3 palabras `-ough`.",
    ],
    internalMechanisms:
      "Cruzar audio + transcripción (CC) cierra la brecha entre lo que crees que dijiste y lo que realmente produjiste bajo presión temporal.",
    formulasOrRules: [
      "I did [X] yesterday · I have done [X] already (NEVER 'I have did' or 'I done').",
      "very important -> critical · very clear -> unambiguous · very fast -> rapid.",
    ],
    conceptRelationships: [
      "Alimenta continuamente el radar de errores recurrentes del Programa Adaptativo B2→C1 (`english-b2-c1-program.ts`).",
    ],
    limitationsAndExceptions: [
      "Ver películas o series sin producción posterior (shadowing o resumen hablado de 60s) es consumo pasivo y no mejora el Speaking por sí solo.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "general_english",
      scenario: "Corregir 'I have did a very important deploy yesterday.'",
      reasoning:
        "`yesterday` exige Simple Past (`did` o mejor el verbo nativo `deployed`/`ran a deployment`), y `very important` sube a `critical`.",
      solution:
        "I ran a critical deployment yesterday (or: I deployed a critical release yesterday).",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario: "Dictar en voz alta `/api_v1-test:run` y `qa_lead@acme.io` en una llamada.",
      reasoning:
        "Usamos los nombres exactos de cada símbolo sin pausas.",
      solution:
        "Forward slash api underscore v1 hyphen test colon run · qa underscore lead at acme dot io.",
    },
    {
      level: "advanced",
      domain: "general_english",
      scenario:
        "Aplicar la rutina de 4 pasos de ChatGPT Voice en una semana laboral ocupada.",
      reasoning:
        "Alineamos micro-sesiones de 10–15 min con extracción de errores reales y SRS.",
      solution:
        "Three times a week, I run a 4-minute ChatGPT Voice roleplay with captions on (e.g., defending a No-Go decision), ask for my top 3 B2/C1 errors with native rewrites, and add the two highest-impact corrections to my MasteryHub SRS Box 1 deck.",
    },
  ],
  misconceptions: [
    {
      mistake: "Decir 'I have did it' o confundir `though`, `through` y `thought` al hablar.",
      whyItHappens:
        "No distinguir V2 (`did`) de V3 (`done`) y leer `-ough` como una sola pronunciación.",
      incorrectExample:
        "I have did the review, thought the build failed.",
      correctedExample:
        "I have done the review, though (/ðoʊ/) the build failed.",
      examTrapNote:
        "Confundir `though` (aunque) con `thought` (pensó/pensamiento) cambia totalmente el significado.",
    },
    {
      mistake: "Creer que ver 2 horas de Netflix con subtítulos en español mejora el Speaking B2.",
      whyItHappens:
        "Ilusión de competencia por comprensión pasiva.",
      incorrectExample:
        "Estudié 2 horas viendo The Office con subtítulos en español.",
      correctedExample:
        "Hice 10 min de shadowing con 1 escena de The Intern (subtítulos en inglés) y grabé un resumen hablado de 60s.",
      examTrapNote:
        "Sin salida activa (speaking/writing) y feedback, el nivel productivo permanece estancado en A2+/B1.",
    },
  ],
  comparisonOrVisualMarkdown: `| Símbolo / Patrón | Pronunciación / Uso Exacto | Ejemplo |
| :--- | :--- | :--- |
| \`_\` / \`-\` / \`:\` / \`/\` | \`underscore\` / \`hyphen\` / \`colon\` / \`forward slash\` | \`/api_v1-test:run\` |
| \`though\` / \`through\` / \`thought\` / \`tough\` | \`/ðoʊ/\` / \`/θruː/\` / \`/θɔːt/\` / \`/tʌf/\` | \`Though it was tough, we got through.\` |
| \`did\` vs. \`done\` | Past Simple vs. Past Participle (\`have/has + done\`) | \`I did it yesterday\` / \`I've done it\` |`,
  practicalApplication: {
    title: "Sesión Activa de 15 Min: Voice 4 Pasos + Dictado Tech + SRS",
    environmentSetup:
      "ChatGPT Voice (CC activado) o Speak & Improve + MasteryHub SRS.",
    prerequisites: [
      "Micrófono funcional en iPhone o Mac.",
    ],
    commandsOrCode: `# Frase de calentamiento en voz alta (repetir 3 veces):
# "Though (/ðoʊ/) the deploy was tough (/tʌf/), we pushed through (/θruː/)
#  and verified forward-slash api underscore v2 colon sync."`,
    expectedOutputs:
      "Top 3 errores detectados en sesión de voz + 2 tarjetas nuevas en SRS Caja 1.",
    verificationSteps: [
      "Confirma que guardaste al menos 2 errores reales en SRS en lugar de solo leer la corrección.",
      "Dicta tu propio correo y 1 endpoint sin pausar en `_`, `-`, `:` ni `/`.",
    ],
    troubleshooting: [
      "Si tienes poca energía hoy: haz solo el Modo 10 Minutos (2 min dictado de símbolos + 4 min Voice + 4 min repaso SRS).",
    ],
    deliverables: [
      "Lista de Top 3 errores de tu sesión de voz + 2 tarjetas SRS.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Elige `did` o `done`: 'Yesterday I ___ the smoke tests, and I have already ___ the final report.'",
      hint: "Pasado simple solo = `did`; después de `have` = `done`.",
      hiddenSolution:
        "Yesterday I did the smoke tests, and I have already done the final report.",
      specificFeedback:
        "Nunca uses `have did` ni `I done` sin auxiliar.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Reemplaza `very` por adjetivos C1 en: 'very important bug', 'very clear spec', 'very fast suite'.",
      hint: "Usa `critical`, `unambiguous / crystal-clear`, `rapid`.",
      hiddenSolution:
        "critical bug · unambiguous (or crystal-clear) spec · rapid (or blazing-fast) suite.",
      specificFeedback:
        "Subir el registro léxico elimina repeticiones escolares de `very`.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Corrige y explica: 'I have did a very important deploy yesterday and checked /api_v1-test:run', y escribe cómo dictarías ese endpoint en voz alta.",
      hint: "Revisa `yesterday` + `have did`, colocación `deploy`, `very important` y los 4 símbolos.",
      hiddenSolution:
        "Correction: 'I ran a critical deployment yesterday and checked /api_v1-test:run.' (Why: `yesterday` requires Past Simple, never `have did`; `deploy` is cleaner as verb `deployed` or `ran a deployment`; `critical` replaces `very important`.) Spoken endpoint: 'forward slash api underscore v1 hyphen test colon run'.",
      specificFeedback:
        "Cubre gramática, colocación profesional, registro C1 y fonética técnica.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B2→C1] Di en voz alta (30s) 3 variaciones naturales de 'How are you?' y dicta tu propio correo profesional más un endpoint de API ficticio.",
      hint: "Usa `How's it going?`, `How have you been?`, `What's new on your end?`.",
      hiddenSolution:
        "Variations: 'How's it going?', 'How have you been?', 'What's new on your end?'. Spoken tech dictation: 'You can reach me at qa underscore architect at company dot com, and hit forward slash v2 forward slash payments colon verify.'",
      specificFeedback:
        "Fluidez natural en apertura y precisión técnica sin titubeos.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Drills de `did/done`, `-ough` y reemplazo de `very`.",
    masteryEvaluation:
      "Corrección explicada + 3 variaciones + plan semanal de Voice 4 pasos (rúbrica >= 80%).",
    certificationSimulation:
      "Dictado oral espontáneo de símbolos tech + apertura natural de 30s.",
  },
  consolidation: {
    essentialSummary: [
      "ChatGPT Voice 4 pasos (CC → roleplay → transcribir → Top 3 errores a SRS) convierte práctica en progreso medible.",
      "`did` = Past Simple; `done` = participio con `have/has/had/be`.",
      "Domina símbolos tech (`underscore`, `hyphen`, `colon`, `forward slash`), `-ough` y adjetivos C1 sin `very`.",
    ],
    activeRecallQuestions: [
      "¿Cuáles son los 4 pasos de la rutina ChatGPT Voice?",
      "¿Cómo se pronuncian `though`, `through`, `thought` y `tough`?",
      "¿Cómo se dictan `_`, `-`, `:` y `/` en inglés?",
    ],
    srsCandidates: [
      {
        front: "Pronunciación -ough: though · through · thought · tough",
        back: "though /ðoʊ/ · through /θruː/ · thought /θɔːt/ · tough /tʌf/",
      },
      {
        front: "Símbolos tech en voz alta: @  _  -  :  /  \\",
        back: "at · underscore · hyphen/dash · colon · forward slash · backslash",
      },
    ],
    connectionsToPrevious: [
      "Cierra el 100% del track `english-progressive` (12/12 módulos COMPLETE) y sostiene la práctica diaria B2→C1.",
    ],
  },
  structuredResources: [
    {
      source: "Cambridge Speak & Improve",
      author: "Cambridge University Press & Assessment",
      resourceType: "tool",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 15,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://speakandimprove.com/",
      associatedActivity: "Completar 1 evaluación oral semanal para medir banda CEFR hablada.",
      recommendationReason: "Herramienta oficial gratuita de Cambridge alineada a CEFR.",
    },
    {
      source: "Rachel's English — American Phonetics & Connected Speech",
      author: "Rachel's English",
      resourceType: "video",
      authorityLevel: "supplementary_third_party",
      language: "en",
      estimatedMinutes: 15,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://rachelsenglish.com/",
      associatedActivity: "Practicar shadowing de weak forms y terminaciones `-ed`/`-ough`.",
      recommendationReason: "Referencia fonética complementaria de alta precisión.",
    },
  ],
};
