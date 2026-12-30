import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 2A — English Progressive Deep Educational Content (A2+ / B1 Foundations)
 * Covers:
 * - eng-a2-1: Access Requests & Environment Unblocking
 * - eng-a2-2: Daily Standup & EOD Updates (Simple Past vs. Present Perfect)
 * - eng-a2-3: Everyday Small Talk & Polite Rescheduling
 * - eng-b1-0: Past Simple vs. Past Continuous (eliminating 'was/were + past verb')
 */

export const ENG_A2_1_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-A2+-B1-PoliteRequests-AccessUnblocking",
  cognitiveLevel: "B1",
  officialSyllabusSource:
    "CEFR Companion Volume (Council of Europe) — Written & Spoken Interaction (A2+–B1: Making Polite Requests & Explaining Practical Needs)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "En equipos internacionales de ingeniería, pedir accesos o desbloqueos con imperativos bruscos ('Give me access') genera fricción, mientras que rodeos largos ('Sorry to bother you, I was wondering if maybe...') retrasan la solución.",
    problemItSolves:
      "Entrega estructuras modales precisas (`Could you please...`, `Would it be possible to...`), preposiciones exactas (`access to`, nunca `access of`) y un formato de 3 partes para desbloquearte en minutos.",
    prerequisites: [
      "Vocabulario básico de entornos de trabajo (staging, logs, permissions, deadline).",
    ],
    expectedCompetencies: [
      "Formular solicitudes corteses y directas usando modales (`Could you`, `Would you mind + -ing`, `Would it be possible to`) (B1).",
      "Usar preposiciones exactas sin calcos del español (`access to`, `blocked by`, `by 4 PM`) (B1).",
      "Pronunciar contracciones y suavizadores con entonación ascendente natural (A2+/B1).",
    ],
  },
  foundations: {
    formalDefinition:
      "En el marco CEFR A2+/B1, una solicitud profesional efectiva combina un verbo modal de cortesía (`Could you` / `Would it be possible to`), el objeto exacto solicitado con su preposición correcta (`access to <resource>`) y el impacto o plazo (`so I can... before 4 PM`).",
    pedagogicalExplanation:
      "En español solemos decir 'necesito acceso DE staging' o '¿puedes darme acceso?'. En inglés técnico, 'access' SIEMPRE lleva la preposición **to** (`access to Datadog`), y el modal **Could you** (pronunciado /kʊdʒuː/ en habla conectada) suena profesional sin ser sumiso. Si usas `Would you mind...?`, el verbo siguiente va en **-ing** (`Would you mind granting me...?`).",
    analogyOrMentalModel:
      "Fórmula de 3 piezas (Ticket Request): [Modal cortés + Acción exacta] + [Impacto/Motivo con `so I can` / `to`] + [Ventana de tiempo con `by` / `before`].",
    corePrinciples: [
      "Usa `access to` (NUNCA `access of`).",
      "`Could you please + infinitive` y `Would you mind + verb-ing` son las dos formas más naturales en ingeniería.",
      "Incluye siempre el impacto real (`so I can verify the hotfix`) y el límite de tiempo (`before the 4 PM freeze`).",
      "En pronunciación, `Could you` se enlaza como /kʊdʒuː/ con entonación ligeramente ascendente al final.",
    ],
    bilingualTerminology: [
      {
        en: "Grant access to",
        es: "Otorgar acceso a",
        definition:
          "Colocación estándar de IT para pedir permisos sobre repositorios, logs o ambientes.",
      },
      {
        en: "Read-only permissions",
        es: "Permisos de solo lectura",
        definition:
          "Nivel mínimo de privilegio para consultar logs/métricas sin modificar configuración.",
      },
      {
        en: "Release freeze / Cut-off",
        es: "Congelamiento de release / Hora límite",
        definition:
          "Momento exacto a partir del cual no se aceptan nuevos cambios en el build.",
      },
      {
        en: "Would you mind + -ing",
        es: "¿Te importaría + infinitivo?",
        definition:
          "Estructura cortés que SIEMPRE exige gerundio (`Would you mind sharing...`).",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Abre con contexto mínimo y modal exacto: `Hi team, could you please grant me read-only access to...`",
      "Paso 2 — Especifica el recurso exacto y el entorno (`Datadog logs for payments-api in staging`) para evitar 4 mensajes de ida y vuelta.",
      "Paso 3 — Explica el bloqueo y el plazo: `I'm currently unable to investigate the Apple Pay timeout, and our release freeze is at 4 PM EST.`",
      "Paso 4 — Cierra breve y cordial: `Thanks in advance!` o `I'd really appreciate it.`",
    ],
    internalMechanisms:
      "Evita el error de concordancia en `Would you mind`: si alguien pregunta `Would you mind sharing the link?`, responder 'Yes' literalmente significa 'Sí, me importa' (negativo); la respuesta natural positiva es `Not at all!` o `Sure, here you go!`.",
    formulasOrRules: [
      "Could you please + [base verb] + [exact resource] + to/so I can [goal] + before [deadline]?",
      "Would you mind + [verb-ing] + ...?",
      "access TO (never 'access of') · depend ON (never 'depend of').",
    ],
    conceptRelationships: [
      "Prepara el terreno para reportar bloqueos en `eng-a2-2` (Daily Standup) y escalaciones técnicas en B1/B2.",
    ],
    limitationsAndExceptions: [
      "No abuses de disculpas excesivas (`I'm so sorry to bother you...`) en Slack de ingeniería; sé directo, respetuoso y orientado a la acción.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "general_english",
      scenario: "Pedirle a un compañero el enlace de una reunión de mañana.",
      reasoning:
        "Usamos `Could you` + verbo base + especificación exacta del enlace.",
      solution:
        "Hi Alex, could you please share the calendar link for tomorrow's sync? Thanks!",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario:
        "Pedir acceso a un grupo de TestFlight en staging antes del corte de las 5 PM.",
      reasoning:
        "Combinamos modal cortés, rol exacto (`tester access to`), propósito (`to validate`) y deadline (`before today's 5 PM cut-off`).",
      solution:
        "Hi team, could you please grant me tester access to the staging TestFlight group? I need it to validate the login hotfix before today's 5 PM cut-off. Thanks in advance!",
    },
    {
      level: "advanced",
      domain: "apis_microservices",
      scenario:
        "Solicitar acceso read-only a Datadog de `payments-api` en staging porque hay un timeout de Apple Pay y el release freeze es a las 4 PM.",
      reasoning:
        "Incluimos servicio exacto, nivel de permiso (least privilege), impacto técnico y hora límite con zona horaria.",
      solution:
        "Hi @platform-ops, could you please grant me read-only access to the `payments-api` Datadog logs in staging? I'm currently blocked from investigating an Apple Pay timeout on iOS, and our release freeze is today at 4 PM EST. Really appreciate your help!",
    },
  ],
  misconceptions: [
    {
      mistake: "Escribir 'access of staging' o 'for to test' por traducción literal del español.",
      whyItHappens:
        "Calco directo de 'acceso de staging' y 'para probar'.",
      incorrectExample:
        "Can you give me access of staging for to test the login?",
      correctedExample:
        "Could you please grant me access to staging to test the login?",
      examTrapNote:
        "Preposiciones (`access to`, `to + infinitive`) son criterio directo de gramática en B1–B2.",
    },
    {
      mistake: "Usar infinitivo después de `Would you mind`.",
      whyItHappens:
        "En español decimos '¿te importaría compartir?' (infinitivo).",
      incorrectExample:
        "Would you mind to share the Datadog link?",
      correctedExample:
        "Would you mind sharing the Datadog link?",
      examTrapNote:
        "Siempre `Would you mind + verb-ing`.",
    },
  ],
  comparisonOrVisualMarkdown: `| Nivel de Registro | Frase Natural | Cuándo usarla |
| :--- | :--- | :--- |
| **Compañero cercano** | \`Could you share the staging URL when you get a chance?\` | Mensajes rápidos 1:1 en Slack |
| **Canal de equipo / Ops** | \`Could you please grant me read-only access to...?\` | Solicitudes de permisos o tickets |
| **Cliente / Stakeholder** | \`Would it be possible to get access to... by 3 PM?\` | Pedidos formales o inter-equipos |`,
  practicalApplication: {
    title: "Escritura + Grabación de Voz de 2 Solicitudes Reales",
    environmentSetup:
      "Notas o Slack draft + grabadora de voz del iPhone/Mac (30 segundos).",
    prerequisites: [
      "Tener un canal real o simulado de Slack y micrófono disponible.",
    ],
    commandsOrCode: `# Checklist de auto-auditoría antes de enviar tu mensaje:
# [ ] ¿Usaste 'access to' (0 instancias de 'access of')?
# [ ] ¿Usaste modal cortés ('Could you please...' / 'Would you mind + -ing')?
# [ ] ¿Indicaste recurso exacto + impacto + deadline con zona horaria?`,
    expectedOutputs:
      "1 mensaje de desbloqueo en Slack (3–4 líneas) + 1 audio de 20s practicando /kʊdʒuː/ con entonación natural.",
    verificationSteps: [
      "Lee el mensaje en voz alta: no debe superar 20 segundos ni contener `for to` ni `access of`.",
      "Verifica que el destinatario puede otorgar el acceso sin tener que preguntarte '¿a qué entorno?' o '¿qué permiso?'.",
    ],
    troubleshooting: [
      "Si tu frase suena brusca (`Give me access now`): reemplaza el imperativo por `Could you please grant me...` y añade el deadline objetivo.",
    ],
    deliverables: [
      "Mensaje técnico en Slack + frase cotidiana de solicitud auditados.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige los 2 errores en esta frase: 'Can you give me access of the repo for to run the tests?'",
      hint: "Revisa la preposición tras `access` y cómo expresar propósito en inglés.",
      hiddenSolution:
        "Could you please grant me access to the repo to run the tests? (Correcciones: `access to` y `to run`, nunca `for to`).",
      specificFeedback:
        "Nunca combines `for` + `to` delante de un verbo en inglés estándar.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Reescribe usando `Would you mind...`: 'Please send me the staging credentials before 3 PM.'",
      hint: "Recuerda la forma del verbo después de `Would you mind`.",
      hiddenSolution:
        "Would you mind sending me the staging credentials before 3 PM?",
      specificFeedback:
        "Perfecto si usaste `sending` (gerundio) y mantuviste el plazo exacto.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta un mensaje de 3 líneas en `#platform-ops` pidiendo acceso de lectura a los logs de Datadog de `payments-api` en staging para investigar un timeout de Apple Pay antes del freeze de las 4 PM EST.",
      hint: "Incluye modal, permiso exacto, impacto y hora límite.",
      hiddenSolution:
        "Hi team, could you please grant me read-only access to the `payments-api` Datadog logs in staging? I'm currently unable to investigate an Apple Pay timeout on iOS, and our release freeze is today at 4 PM EST. Thanks in advance!",
      specificFeedback:
        "Claro, escaneable y con cero ambigüedad para el equipo de plataforma.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B1] Sin leer, di en voz alta en 20 segundos cómo le pedirías a un Tech Lead que te agregue al repositorio privado de iOS y a un barista si pueden cambiar tu café a leche de almendras.",
      hint: "Usa `Could you please add me to...` y `Would it be possible to...`.",
      hiddenSolution:
        "Work: 'Hi Sam, could you please add me to the private iOS repository so I can pull the latest build before QA sign-off?' Everyday: 'Excuse me, would it be possible to have this with almond milk instead? Thank you!'",
      specificFeedback:
        "Alternar entre contexto técnico y cotidiano consolida la fluidez real.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Corrección de preposiciones (`access to`) y `Would you mind + -ing`.",
    masteryEvaluation:
      "Mensaje real en `#platform-ops` + frase cotidiana evaluado con rúbrica ponderada >= 80%.",
    certificationSimulation:
      "Producción espontánea oral de 20s alternando solicitud técnica y cotidiana.",
  },
  consolidation: {
    essentialSummary: [
      "Siempre `access to`, nunca `access of`; propósito con `to + verb`, nunca `for to`.",
      "Usa `Could you please + verb` o `Would you mind + verb-ing`.",
      "Una solicitud profesional incluye: recurso exacto + impacto + plazo.",
    ],
    activeRecallQuestions: [
      "¿Qué forma verbal va SIEMPRE después de `Would you mind`?",
      "¿Qué 3 elementos debe llevar una solicitud de acceso en Slack para evitar repreguntas?",
      "¿Cómo se pronuncia `Could you` en inglés hablado natural?",
    ],
    srsCandidates: [
      {
        front: "Corrige el calco: 'Could you give me access of staging for to test?'",
        back: "Could you please grant me access to staging to test?",
      },
    ],
    connectionsToPrevious: [
      "Módulo base A2+/B1 del track `english-progressive`.",
    ],
    suggestedNextLessonId: "eng-a2-2",
  },
  structuredResources: [
    {
      source: "CEFR Companion Volume — Spoken & Written Interaction (A2+–B1)",
      author: "Council of Europe",
      resourceType: "syllabus",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2020",
      validatedAt: "2026-12-29",
      url: "https://www.coe.int/en/web/common-european-framework-reference-languages",
      associatedActivity: "Revisar descriptores B1 de solicitudes prácticas y transacciones profesionales.",
      recommendationReason: "Marco normativo oficial CEFR.",
    },
    {
      source: "Cambridge Dictionary — Polite Requests & Modals",
      author: "Cambridge University Press",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 15,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://dictionary.cambridge.org/grammar/british-grammar/requests",
      associatedActivity: "Contrastar `Can / Could / Would you mind` en registros formal e informal.",
      recommendationReason: "Referencia gramatical autoritativa de Cambridge.",
    },
  ],
};

export const ENG_A2_2_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B1-Standup-PastSimple-vs-PresentPerfect",
  cognitiveLevel: "B1",
  officialSyllabusSource:
    "CEFR Companion Volume (B1) — Reporting Progress, Completed Actions & Active Blockers (Simple Past vs. Present Perfect)",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "El Daily Standup y el EOD Update son tu vitrina diaria de visibilidad ante liderazgo. Mezclar Simple Past con Present Perfect o decir 'I did a test' hace que tu inglés suene principiante incluso cuando tu trabajo técnico es senior.",
    problemItSolves:
      "Elimina la confusión entre tiempo cerrado (`Yesterday I finished...`) y resultado vigente (`I've completed 80% so far`), y entrega verbos de precisión QA + pronunciación correcta de `-ed`.",
    prerequisites: [
      "Módulo `eng-a2-1` (solicitudes claras y preposiciones base).",
    ],
    expectedCompetencies: [
      "Distinguir Simple Past (marca temporal cerrada) de Present Perfect (impacto actual sin cierre temporal) (B1).",
      "Reportar bloqueos activos con `I'm currently blocked by...` y dueños claros (B1).",
      "Pronunciar correctamente las 3 terminaciones `-ed` (`/t/`, `/d/`, `/ɪd/`) en verbos de QA (`fixed`, `logged`, `tested`) (B1).",
    ],
  },
  foundations: {
    formalDefinition:
      "Simple Past describe acciones completadas en un periodo de tiempo terminado (`yesterday`, `at 2 PM`, `last sprint`); Present Perfect (`have/has + past participle`) conecta una acción pasada con el estado presente (`so far`, `already`, `yet`, `since noon`).",
    pedagogicalExplanation:
      "Regla de oro para tu Daily: si dices CUÁNDO terminó (`yesterday`, `this morning`), usa **Simple Past** (`Yesterday I ran the suite`). Si hablas de avance acumulado hasta ahora (`so far`, `already`, `yet`), usa **Present Perfect** (`I've already logged 2 bugs`; `The fix hasn't been deployed yet`). Y para bloqueos en curso, usa **Present Continuous / passive**: `I'm blocked by...`.",
    analogyOrMentalModel:
      "Simple Past = foto archivada con fecha cerrada en el calendario. Present Perfect = barra de progreso abierta que todavía importa HOY.",
    corePrinciples: [
      "Marca de tiempo cerrada (`yesterday`, `2 hours ago`) ⇒ SIEMPRE Simple Past (nunca `Yesterday I have finished`).",
      "`already`, `yet`, `so far`, `since` ⇒ Present Perfect (`I've completed...`, `It hasn't deployed yet`).",
      "Pronunciación `-ed`: `/t/` tras sonido sordo (`fixed`, `checked`), `/d/` tras sonoro (`logged`, `deployed`), `/ɪd/` SOLO tras `/t/` o `/d/` (`tested`, `updated`, `blocked` es `/t/`!).",
      "Estructura EOD senior: Done → In Progress → Blocker / Next.",
    ],
    bilingualTerminology: [
      {
        en: "So far / Yet / Already",
        es: "Hasta ahora / Todavía / Ya",
        definition:
          "Marcadores típicos de Present Perfect para avances acumulados en un sprint.",
      },
      {
        en: "Blocked by",
        es: "Bloqueado por",
        definition:
          "Preposición exacta para dependencias técnicas (evitar 'I have a blocker with').",
      },
      {
        en: "Smoke suite / Regression pass",
        es: "Suite de humo / Pasada de regresión",
        definition:
          "Colocaciones nativas de QA para reportes diarios profesionales.",
      },
      {
        en: "Intermittent 503 errors",
        es: "Errores 503 intermitentes",
        definition:
          "Forma técnica precisa para describir inestabilidad en staging.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Done (Simple Past o Present Perfect): usa verbos precisos (`completed`, `verified`, `logged`, `reproduced`) en lugar de `did` o `made`.",
      "Paso 2 — In Progress (Present Continuous): `I'm currently running the Android performance suite (70% done).`",
      "Paso 3 — Blocker (`blocked by` + desde cuándo + quién fue notificado): `I'm blocked on KYC by a sandbox outage since noon (@backend notified).`",
      "Paso 4 — Next (`First thing tomorrow, I'll...`): define tu próximo paso accionable sin esperar permiso.",
    ],
    internalMechanisms:
      "Un error clásico de pronunciación de hispanohablantes es pronunciar una sílaba extra `-ed` en verbos como `fixed` (*fix-ed*) o `logged` (*logg-ed*). Solo agregas la sílaba `/ɪd/` cuando el verbo base termina en sonido `/t/` o `/d/` (`test → tested`, `report → reported`, `update → updated`).",
    formulasOrRules: [
      "Yesterday / Last sprint + Simple Past (NEVER Present Perfect).",
      "Already / Yet / So far + Present Perfect (have/has + V3).",
      "-ed pronunciation: /ɪd/ ONLY after /t/ or /d/ (tested, reported, updated).",
    ],
    conceptRelationships: [
      "Prepara el contraste temporal con `eng-b1-0` (Past Simple vs. Past Continuous).",
    ],
    limitationsAndExceptions: [
      "En inglés americano informal a veces se usa Simple Past con `already/yet` (`Did you test it yet?`), pero en estándares CEFR/Cambridge y escritura técnica internacional el Present Perfect (`Have you tested it yet?`) es la forma canónica segura.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "general_english",
      scenario: "Reportar una tarea cerrada ayer y otra pendiente hoy.",
      reasoning:
        "`Yesterday` exige Simple Past (`finished`); `yet` exige Present Perfect negativo (`haven't started`).",
      solution:
        "Yesterday I finished the iOS smoke tests, and I haven't started the Android regression yet.",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario:
        "Standup verbal de 30s reportando avance de notificaciones push y un bug ya registrado en Jira.",
      reasoning:
        "Combinamos Present Perfect (`I've completed`, `I've logged`) con Present Continuous (`I'm currently running`) y `blocked by`.",
      solution:
        "I've completed the iOS push notification regression and logged a duplication bug in Jira. Right now, I'm running the Android performance suite, though I'm blocked on KYC by a sandbox outage since noon.",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "EOD Update escrito en `#mobile-release` para equipo distribuido US/UK.",
      reasoning:
        "Formato escaneable de 3 viñetas con métricas, dueños y primer paso concreto para mañana.",
      solution:
        "EOD Update — Mobile QA:\n• Done: Completed push notification regression on iOS 18 and logged JIRA-412 (duplicate push).\n• In Progress: Running Android performance benchmarks (70% done).\n• Blocker & Next: Blocked on KYC by the external sandbox outage since noon (@platform notified). First thing tomorrow, I'll re-verify KYC once sandbox recovers and finish the Android report.",
    },
  ],
  misconceptions: [
    {
      mistake: "Combinar `yesterday` con Present Perfect (`Yesterday I have finished`).",
      whyItHappens:
        "En español (especialmente España o traducción rápida) se mezclan pretérito perfecto y marcas pasadas.",
      incorrectExample:
        "Yesterday I have tested the checkout API and I have found 2 bugs.",
      correctedExample:
        "Yesterday I tested the checkout API and found 2 bugs.",
      examTrapNote:
        "Regla inflexible en Cambridge B1/B2: nunca Present Perfect con tiempo cerrado (`yesterday`, `last week`, `at 3 PM`).",
    },
    {
      mistake: "Decir 'I did a test' o 'I made a bug' en lugar de colocaciones nativas.",
      whyItHappens:
        "Traducción literal de 'hice una prueba / hice un reporte'.",
      incorrectExample:
        "Today I did the regression test and made a bug in Jira.",
      correctedExample:
        "Today I ran/executed the regression suite and logged/filed a defect in Jira.",
      examTrapNote:
        "Colocaciones profesionales (`run a suite`, `log a defect`, `verify a fix`) marcan la diferencia entre A2 y B2.",
    },
  ],
  comparisonOrVisualMarkdown: `| Tiempo Verbal | Marcadores Clave | Ejemplo QA Correcto |
| :--- | :--- | :--- |
| **Simple Past** | \`yesterday\`, \`at 2 PM\`, \`last sprint\` | \`Yesterday, I verified the iOS login fix.\` |
| **Present Perfect** | \`so far\`, \`already\`, \`yet\`, \`since\` | \`I've logged 2 defects so far; the API fix hasn't deployed yet.\` |
| **Present Continuous** | \`currently\`, \`right now\`, \`still\` | \`I'm currently investigating a flaky checkout test.\` |`,
  practicalApplication: {
    title: "Standup de 45s (Audio) + EOD Update Escrito",
    environmentSetup:
      "Grabadora de voz + borrador en `#mobile-release`.",
    prerequisites: [
      "Tener 3 puntos reales de tu jornada laboral de hoy.",
    ],
    commandsOrCode: `# Práctica de pronunciación -ed (leer en voz alta 3 veces):
# /t/  -> fixed, checked, blocked, pushed, crashed
# /d/  -> logged, deployed, verified, failed, merged
# /ɪd/ -> tested, reported, updated, validated, automated`,
    expectedOutputs:
      "1 audio de 45s sin pronunciar sílaba extra en `fixed/logged/checked` + 1 EOD Update en formato Done/In Progress/Blocker.",
    verificationSteps: [
      "Verifica que no exista ningún `Yesterday I have...` ni `I did a test`.",
      "Escucha tu audio confirmando que `logged` y `fixed` suenan como 1 sola sílaba.",
    ],
    troubleshooting: [
      "Si dudas entre Simple Past y Present Perfect: pregúntate '¿ya terminó el periodo de tiempo que nombré?'. Si sí → Simple Past; si sigue abierto → Present Perfect.",
    ],
    deliverables: [
      "EOD Update escrito + grabación de 45s validada.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Elige la forma correcta: 'Yesterday, I (finished / have finished) the smoke tests, and I (didn't log / haven't logged) the final report yet.'",
      hint: "Mira los marcadores `Yesterday` (cerrado) y `yet` (hasta ahora).",
      hiddenSolution:
        "Yesterday, I finished the smoke tests, and I haven't logged the final report yet.",
      specificFeedback:
        "`Yesterday` siempre exige Simple Past; `yet` exige Present Perfect.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Clasifica la terminación `-ed` (`/t/`, `/d/` o `/ɪd/`) de estos 6 verbos QA: `tested`, `fixed`, `logged`, `updated`, `checked`, `deployed`.",
      hint: "Solo `/t/` y `/d/` al final del verbo base añaden sílaba `/ɪd/`.",
      hiddenSolution:
        "/ɪd/: tested, updated · /t/: fixed, checked · /d/: logged, deployed.",
      specificFeedback:
        "Dominar esta regla elimina de inmediato uno de los acentos más notorios en llamadas técnicas.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Escribe el EOD Update para `#mobile-release`: completaste push notifications en iOS, reportaste bug de duplicación en Jira, sigues corriendo performance en Android, estás bloqueado en KYC por caída del sandbox desde mediodía y mañana retomas KYC.",
      hint: "Usa 3 viñetas (Done, In Progress, Blocker/Next) y `blocked by`.",
      hiddenSolution:
        "• Done: Completed the iOS push notification regression and logged a duplication bug in Jira.\n• In Progress: Currently running Android performance tests.\n• Blocker & Next: Blocked on KYC by the external sandbox outage since noon. Tomorrow morning, I'll re-verify KYC as soon as the sandbox is back up.",
      specificFeedback:
        "Conciso, natural y listo para enviar a cualquier equipo internacional.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B1] Da tu standup real de hoy en 40 segundos en voz alta sin leer, usando al menos 1 Simple Past, 1 Present Perfect y 1 `I'm currently blocked by / working on`.",
      hint: "Conecta ayer → avance acumulado → foco actual.",
      hiddenSolution:
        "Yesterday I wrapped up the API contract checks. So far today, I've verified two hotfixes and logged one edge-case defect. Right now I'm running the mobile regression suite, and next I'll review the CI logs.",
      specificFeedback:
        "Mantener el ritmo bajo 45 segundos entrena concisión ejecutiva.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Selección Simple Past vs. Present Perfect y clasificación `-ed`.",
    masteryEvaluation:
      "EOD Update completo en `#mobile-release` evaluado con rúbrica >= 80%.",
    certificationSimulation:
      "Standup oral espontáneo de 40s combinando los 3 tiempos verbales.",
  },
  consolidation: {
    essentialSummary: [
      "Simple Past para tiempo cerrado (`yesterday`); Present Perfect para estado vigente (`so far`, `yet`, `already`).",
      "Usa verbos QA precisos (`run`, `log`, `verify`, `reproduce`) y `blocked by`.",
      "Pronuncia `-ed` como `/ɪd/` únicamente tras sonidos `/t/` y `/d/`.",
    ],
    activeRecallQuestions: [
      "¿Por qué es incorrecto decir `Yesterday I have deployed the build`?",
      "¿Cómo se pronuncia `-ed` en `fixed`, `logged` y `tested`?",
      "¿Qué 3 secciones componen un EOD Update senior?",
    ],
    srsCandidates: [
      {
        front: "Standup English: ¿Simple Past o Present Perfect con `yesterday` vs. `yet`?",
        back: "`yesterday` → Simple Past ('Yesterday I finished...'). `yet / so far / already` → Present Perfect ('I haven't finished yet').",
      },
    ],
    connectionsToPrevious: [
      "Construye sobre las solicitudes claras de `eng-a2-1`.",
    ],
    suggestedNextLessonId: "eng-a2-3",
  },
  structuredResources: [
    {
      source: "British Council — Present Perfect vs. Past Simple",
      author: "British Council",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/present-perfect",
      associatedActivity: "Completar los 2 bloques interactivos de contraste temporal.",
      recommendationReason: "Referencia pedagógica estándar CEFR B1–B2.",
    },
  ],
};

export const ENG_A2_3_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-A2+-B1-SmallTalk-Rescheduling",
  cognitiveLevel: "B1",
  officialSyllabusSource:
    "CEFR Companion Volume (A2+–B1) — Social Interaction, Making & Changing Arrangements",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Los primeros 30 segundos de una videollamada definen el rapport con tu equipo o entrevistador, y saber reprogramar sin cancelar en seco proyecta madurez profesional.",
    problemItSolves:
      "Elimina aperturas robóticas ('How are you? Fine, and you?') y calcos graves como `assist to the meeting` o `pass the meeting`, reemplazándolos por fórmulas naturales con 2 alternativas y zona horaria.",
    prerequisites: [
      "Módulos `eng-a2-1` y `eng-a2-2`.",
    ],
    expectedCompetencies: [
      "Abrir llamadas profesionales con naturalidad y transicionar suavemente a la agenda (B1).",
      "Reprogramar reuniones ofreciendo disculpa breve + motivo conciso + 2 opciones con zona horaria (B1).",
      "Eliminar falsos amigos frecuentes (`attend` vs. `assist`, `move/push back` vs. `pass`) (B1).",
    ],
  },
  foundations: {
    formalDefinition:
      "En CEFR A2+/B1, el small talk profesional establece rapport breve antes de la transición (`Shall we jump in?`), y el rescheduling efectivo propone alternativas concretas (`Would ... or ... work for you?`) respetando zonas horarias.",
    pedagogicalExplanation:
      "En inglés nunca 'asistes' (`assist` = ayudar) ni 'pasas' (`pass` = aprobar/entregar) una reunión: tú **attend** a meeting y **move / reschedule / push back** a meeting. Al reprogramar, nunca digas solo 'I can't make it' dejando al otro el trabajo de buscar hueco; ofrece siempre 2 horarios claros con zona horaria (`EST`, `GMT`, `COT`).",
    analogyOrMentalModel:
      "Reprogramación en 4 pasos: Disculpa breve → Motivo en 1 frase → 2 opciones con zona horaria → Agradecimiento por flexibilidad.",
    corePrinciples: [
      "`attend` = asistir a una reunión; `assist` = ayudar (falso amigo).",
      "`reschedule / move / push back` = mover una reunión (nunca `pass the meeting`).",
      "Transición natural de small talk a trabajo: `Anyway, shall we jump into the sprint tickets?`",
      "Siempre incluye zona horaria en equipos distribuidos (`10 AM EST / 3 PM GMT`).",
    ],
    bilingualTerminology: [
      {
        en: "Attend a meeting",
        es: "Asistir a una reunión",
        definition: "Verbo correcto (nunca usar el falso amigo `assist`).",
      },
      {
        en: "Push back / Move to",
        es: "Posponer / Mover a",
        definition: "Phrasal verb natural para reprogramar una cita o llamada.",
      },
      {
        en: "Something urgent came up",
        es: "Surgió algo urgente",
        definition:
          "Expresión idiomatica profesional para explicar un imprevisto sin exceso de detalles.",
      },
      {
        en: "Thanks for your flexibility",
        es: "Gracias por tu flexibilidad",
        definition: "Cierre estándar de cortesía al cambiar un horario.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Apertura natural (10–15s): `Hey Sarah, happy Friday! How's your week wrapping up in London?`",
      "Paso 2 — Transición limpia: `Great to hear! Whenever you're ready, shall we dive into the sprint tickets?`",
      "Paso 3 — Reprogramación laboral: `Hi [Name], sorry for the short notice — an urgent Android release blocker just came up, so I won't be able to make our 2 PM sync.`",
      "Paso 4 — Dos alternativas + cierre: `Would tomorrow at 10 AM EST or 3 PM EST work for you instead? Thanks so much for your flexibility!`",
    ],
    internalMechanisms:
      "Usar `I won't be able to make it` suena mucho más natural y cortés que `I can't assist`. Además, `Does [time] work for you?` es la pregunta estándar universal para confirmar agenda.",
    formulasOrRules: [
      "attend (NOT assist) · move/push back (NOT pass) · make it to the meeting.",
      "Sorry for the short notice + [reason] + Would [Option 1 + TZ] or [Option 2 + TZ] work for you?",
    ],
    conceptRelationships: [
      "Complementa las habilidades de interacción oral para entrevistas y stakeholder meetings en B2/C1.",
    ],
    limitationsAndExceptions: [
      "En culturas laborales anglosajonas (US/UK), el small talk suele durar 30–60 segundos; extenderlo demasiado retrasa agendas ajustadas.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "general_english",
      scenario: "Mover una cena con un amigo al sábado.",
      reasoning:
        "Registro cercano pero claro, usando `push back / move` y proponiendo día alternativo.",
      solution:
        "Hey! Something came up at work tonight — any chance we could move dinner to Saturday at 7 PM instead? So sorry for the last-minute change!",
    },
    {
      level: "intermediate",
      domain: "general_english",
      scenario: "Abrir una llamada de viernes con un colega en Londres.",
      reasoning:
        "Saludo cálido + referencia breve al viernes/ciudad + transición suave a los tickets.",
      solution:
        "Hey James, happy Friday! How's your week wrapping up over in London? Whenever you're ready, shall we jump into the sprint tickets?",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Reprogramar una reunión de 2 PM con el Tech Lead por un bloqueo urgente en el release de Android.",
      reasoning:
        "Aplicamos la fórmula de 4 pasos con dos opciones y zona horaria explícita.",
      solution:
        "Hi Mark, sorry for the short notice — an urgent blocker just came up in the Android release, so I won't be able to make our 2 PM sync. Would tomorrow at 9:30 AM EST or 1:00 PM EST work for you instead? Thanks a lot for your flexibility!",
    },
  ],
  misconceptions: [
    {
      mistake: "Decir 'I can't assist to the meeting' o 'Can we pass the meeting to Friday?'",
      whyItHappens:
        "Falsos amigos literales del español ('asistir' y 'pasar').",
      incorrectExample:
        "Sorry, I can't assist to the meeting today. Can we pass it to tomorrow?",
      correctedExample:
        "Sorry, I won't be able to attend (or make) the meeting today. Could we move/reschedule it to tomorrow?",
      examTrapNote:
        "Los falsos amigos `assist/attend` son penalizados directamente en criterio léxico B1–B2.",
    },
    {
      mistake: "Cancelar sin proponer horarios alternativos ni zona horaria.",
      whyItHappens:
        "Se asume que el otro propondrá la nueva hora.",
      incorrectExample:
        "I have a problem at 2, let's talk another day.",
      correctedExample:
        "Something urgent came up at 2 PM — would tomorrow at 10 AM EST or 2 PM EST work for you?",
      examTrapNote:
        "En pragmática profesional, quien reprograma propone las alternativas.",
    },
  ],
  comparisonOrVisualMarkdown: `| Calco del Español (Evitar) | Inglés Natural (Usar) |
| :--- | :--- |
| \`assist to the meeting\` | \`attend the meeting\` / \`make the meeting\` |
| \`pass the meeting to Friday\` | \`move / reschedule / push back the meeting to Friday\` |
| \`I have a compromise\` | \`I have a conflict / prior commitment\` |`,
  practicalApplication: {
    title: "Simulación Oral de Apertura (30s) + 2 Mensajes de Reprogramación",
    environmentSetup:
      "Grabadora de voz + borrador de Slack/WhatsApp.",
    prerequisites: [
      "Verificar tu zona horaria y la de tu contraparte (ej. COT/EST vs. GMT).",
    ],
    commandsOrCode: `# Guion de verificación rápida:
# 1. Audio 30s: saludo + small talk + "shall we jump into..."
# 2. Slack laboral: disculpa + motivo + 2 horarios con TZ + flexibilidad
# 3. Mensaje cotidiano: mover cena/cita sin usar 'assist' ni 'pass'`,
    expectedOutputs:
      "1 grabación de 30s fluida + 2 mensajes sin falsos amigos.",
    verificationSteps: [
      "Busca y elimina cualquier ocurrencia de `assist`, `pass` o `compromise`.",
      "Verifica que el mensaje laboral incluye 2 opciones con zona horaria.",
    ],
    troubleshooting: [
      "Si te quedas en blanco al abrir una llamada: memoriza 1 sola frase comodín (`How's your week going so far?`) + 1 transición (`Shall we dive in?`).",
    ],
    deliverables: [
      "Grabación de 30s + 2 mensajes (laboral y cotidiano) auditados.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige los 2 falsos amigos: 'I can't assist to the triage because I have a compromise, can we pass it to Monday?'",
      hint: "Reemplaza `assist to`, `compromise` y `pass`.",
      hiddenSolution:
        "I can't attend the triage because I have a prior commitment — could we move/reschedule it to Monday?",
      specificFeedback:
        "`attend` no lleva `to`, `compromise` significa acuerdo mutuo (no compromiso de agenda) y `move/reschedule` reemplaza a `pass`.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Escribe una transición natural de 1 frase para pasar de small talk a revisar los tickets del sprint.",
      hint: "Usa `Shall we jump into...` o `Whenever you're ready...`.",
      hiddenSolution:
        "Awesome — whenever you're ready, shall we jump into the sprint tickets?",
      specificFeedback:
        "Suena cálido, colaborativo y directo.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta un mensaje de Slack reprogramando tu reunión de 2 PM con el Tech Lead por un bloqueo urgente de Android, ofreciendo 2 horarios con zona horaria.",
      hint: "Aplica la fórmula de 4 pasos.",
      hiddenSolution:
        "Hi [Name], sorry for the short notice — an urgent Android release blocker just came up, so I won't be able to make our 2 PM sync. Would tomorrow at 10 AM EST or 2:30 PM EST work for you instead? Thanks for your flexibility!",
      specificFeedback:
        "Incluye disculpa proporcional, motivo claro, 2 opciones con TZ y agradecimiento.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B1] Abre en voz alta (25s) una entrevista técnica remota con un Hiring Manager en Londres un lunes por la mañana.",
      hint: "Saluda, agradece el tiempo y pregunta brevemente cómo arrancó su semana.",
      hiddenSolution:
        "Hi! Thanks so much for making the time today. How's your Monday kicking off over in London? I'm really excited to chat about the Mobile QA role.",
      specificFeedback:
        "Natural, seguro y culturalmente apropiado para US/UK.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Corrección de falsos amigos (`assist`, `compromise`, `pass`).",
    masteryEvaluation:
      "Escenario doble (apertura de llamada + reprogramación con 2 horarios/TZ) con rúbrica >= 80%.",
    certificationSimulation:
      "Apertura espontánea oral de 25s para entrevista o reunión internacional.",
  },
  consolidation: {
    essentialSummary: [
      "Usa `attend / make it`, `move / push back` y `prior commitment / conflict`.",
      "Reprogramar bien = disculpa breve + motivo + 2 opciones con TZ + gracias por flexibilidad.",
      "Transiciona del small talk a la agenda con `Shall we jump into...?`.",
    ],
    activeRecallQuestions: [
      "¿Cuál es la diferencia entre `attend` y `assist`?",
      "¿Por qué no debes decir `I have a compromise` para referirte a una cita?",
      "¿Qué 4 elementos debe tener un mensaje de reprogramación profesional?",
    ],
    srsCandidates: [
      {
        front: "Reemplaza los 3 falsos amigos: 'assist to a meeting', 'pass a meeting', 'have a compromise'",
        back: "attend a meeting · move/reschedule/push back a meeting · have a conflict / prior commitment.",
      },
    ],
    connectionsToPrevious: [
      "Completa el bloque A2+ y prepara el salto a precisión temporal en `eng-b1-0`.",
    ],
    suggestedNextLessonId: "eng-b1-0",
  },
  structuredResources: [
    {
      source: "British Council — Making and Changing Arrangements",
      author: "British Council",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 15,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://learnenglish.britishcouncil.org/skills/speaking/b1-speaking/making-plans",
      associatedActivity: "Practicar diálogos cortos de reprogramación con audio.",
      recommendationReason: "Recurso CEFR B1 de referencia para interacción oral.",
    },
  ],
};

export const ENG_B1_0_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "CEFR-B1-PastSimple-vs-PastContinuous-PriorityGap",
  cognitiveLevel: "B1",
  officialSyllabusSource:
    "CEFR Companion Volume (B1) & Cambridge English Grammar — Past Simple vs. Past Continuous (Eliminating 'was/were + past verb')",
  isOfficialSyllabusRequirement: true,
  learningContext: {
    whyItMatters:
      "Esta es la brecha prioritaria detectada en tu historial productivo: usar `was/were + verbo en pasado` (ej. *'was tested'*, *'was crashed'*, *'were went'*) bloquea el salto de A2+/B1 a B2 sólido en entrevistas y reportes de incidentes.",
    problemItSolves:
      "Erradica permanentemente la estructura incorrecta `was/were + past-tense verb` y automatiza el contraste entre acciones en progreso (`was/were + -ing`) y eventos puntuales completados (`Past Simple`).",
    prerequisites: [
      "Conocimiento de verbos irregulares frecuentes en pasado (`went`, `ran`, `broke`, `found`, `wrote`).",
    ],
    expectedCompetencies: [
      "Construir Past Continuous SIEMPRE con `was/were + verb-ing` (0 instancias de `was/were + past verb`) (B1/B2).",
      "Narrar incidentes de QA combinando acción en curso (`while + Past Continuous`) e interrupción (`when + Past Simple`) (B1/B2).",
      "Distinguir acciones simultáneas (ambas Past Continuous) de acciones secuenciales (ambas Past Simple) (B1/B2).",
    ],
  },
  foundations: {
    formalDefinition:
      "Past Continuous (`was/were + verb-ing`) expresa una acción en progreso en un momento específico del pasado; Past Simple (`verb-ed` o forma irregular) expresa una acción completada, puntual o una secuencia de eventos terminados.",
    pedagogicalExplanation:
      "Piensa en una película de un incidente en staging: el **fondo en movimiento** (lo que ya estaba ocurriendo) va en **Past Continuous** (`While the Appium suite was running...`), y el **evento corto que interrumpe** va en **Past Simple** (`...the server crashed`). REGLA NO NEGOCIABLE: en voz activa, después de `was/were` SIEMPRE va **-ing**, NUNCA un verbo en pasado (`was crashed` ❌ → `crashed` ✅; `was tested` ❌ → `was testing` o `tested` ✅).",
    analogyOrMentalModel:
      "Línea de tiempo: ~~~ was running (fondo largo -ing) ~~~ ⚡ crashed! (rayo puntual Past Simple). Nunca mezcles `was` + verbo en pasado en voz activa.",
    corePrinciples: [
      "Regla cero: Past Continuous = `was / were + verb-ing` (JAMÁS `was/were + past-tense verb` en voz activa).",
      "Interrupción: `While + [Past Continuous], [Past Simple]` o `[Past Simple] while [Past Continuous]`.",
      "Simultáneas en progreso: `While Dev was investigating..., QA was re-running...` (ambas Past Continuous).",
      "Secuencia completada: `I reproduced the bug, captured the logs, and filed the ticket` (todas Past Simple).",
    ],
    bilingualTerminology: [
      {
        en: "Past Continuous (was/were + -ing)",
        es: "Pasado continuo (estaba + -ando/-iendo)",
        definition: "Acción en progreso o contexto de fondo en el pasado.",
      },
      {
        en: "Past Simple (V2 / -ed)",
        es: "Pasado simple (acción terminada)",
        definition: "Evento puntual, interrupción o secuencia de pasos completados.",
      },
      {
        en: "While vs. When",
        es: "Mientras vs. Cuando",
        definition:
          "`While` suele introducir la acción larga (-ing); `when` suele introducir el evento corto que interrumpe.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Pregunta de filtro: ¿la acción estaba EN PROGRESO en ese instante o fue un evento TERMINADO/PUNTUAL?",
      "Paso 2 — Si estaba en progreso: usa `was/were + verb-ing` (`I was testing`, `we were running`).",
      "Paso 3 — Si fue puntual o en secuencia: usa Past Simple SOLO sin `was/were` (`I tested`, `it crashed`, `we went`).",
      "Paso 4 — Auditoría anti-fosilización: antes de enviar o hablar, busca cada `was` o `were` y comprueba que la siguiente palabra termine en `-ing` (salvo voz pasiva intencional como `the fix was deployed by Dev`).",
    ],
    internalMechanisms:
      "¿Por qué a veces ves `was deployed`? Eso es **Voz Pasiva** (el sujeto RECIBE la acción: `The build was deployed by Jenkins`). Pero cuando el sujeto REALIZA la acción (voz activa: `I`, `we`, `the app`), decir `I was tested` significa literalmente 'fui probado por alguien', NO 'estaba probando' (`I was testing`) ni 'probé' (`I tested`).",
    formulasOrRules: [
      "ACTIVE Past Continuous: Subject + was/were + verb-ing.",
      "ACTIVE Past Simple: Subject + V2 (NO was/were!).",
      "Interrupted action: While [Subject + was/were + V-ing], [Subject + V2].",
    ],
    conceptRelationships: [
      "Conectado directamente con el detector determinista `past_continuous_past_verb` del Programa Adaptativo B2→C1 (`english-b2-c1-program.ts`).",
    ],
    limitationsAndExceptions: [
      "Los *stative verbs* (verbos de estado como `know`, `understand`, `need`, `want`, `believe`) normalmente NO se usan en Continuous (`I knew`, no `I was knowing`).",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "mobile_android_ios",
      scenario:
        "Narrar un crash mientras el usuario subía un documento.",
      reasoning:
        "Subir el documento era la acción en curso (`was uploading`); el crash fue el evento puntual que interrumpió (`crashed`, sin `was`).",
      solution:
        "The app crashed while the user was uploading the ID document.",
    },
    {
      level: "intermediate",
      domain: "cicd",
      scenario:
        "Describir dos acciones simultáneas durante una caída de staging.",
      reasoning:
        "Ambas acciones ocurrían al mismo tiempo en progreso → ambas usan `was/were + -ing`.",
      solution:
        "While backend engineers were investigating the 503 errors, QA was re-running the smoke tests on Android.",
    },
    {
      level: "advanced",
      domain: "automation_appium_playwright",
      scenario:
        "Narrar un incidente completo en entrevista QA Architect: acción en curso + interrupción + secuencia de acciones de resolución.",
      reasoning:
        "Combinamos Past Continuous (contexto en Kobiton), Past Simple (corte de red) y una cadena de 3 verbos en Past Simple (secuencia completada).",
      solution:
        "While our Appium suite was executing on Kobiton, the staging gateway dropped connections. While Dev was inspecting the load balancer, I was isolating the failing auth flows. Afterward, I reproduced the issue locally, captured the HAR logs, and filed a P1 ticket.",
    },
  ],
  misconceptions: [
    {
      mistake: "Escribir o decir 'I was tested the app when it was crashed' / 'We were went'.",
      whyItHappens:
        "Interferencia al querer enfatizar pasado combinando auxiliar `was/were` + verbo en pasado.",
      incorrectExample:
        "Yesterday I was tested the checkout when the server was crashed.",
      correctedExample:
        "Yesterday I was testing the checkout when the server crashed.",
      examTrapNote:
        "Este error específico bloquea la puerta de certificación B2/C1 en el motor adaptativo de MasteryHub hasta quedar remediado.",
    },
    {
      mistake: "Usar Past Continuous para acciones secuenciales terminadas una tras otra.",
      whyItHappens:
        "Se sobregeneraliza el `-ing` tras corregir el error anterior.",
      incorrectExample:
        "I was opening the app, I was clicking Pay, and I was seeing an error.",
      correctedExample:
        "I opened the app, clicked Pay, and saw an error.",
      examTrapNote:
        "Secuencia de pasos de reproducción = SIEMPRE Past Simple.",
    },
  ],
  comparisonOrVisualMarkdown: `| Situación | Fórmula Exacta | Ejemplo QA |
| :--- | :--- | :--- |
| **Fondo + Interrupción** | \`While + was/were + -ing, + V2\` | \`While the suite was running, staging crashed.\` |
| **2 Acciones Simultáneas** | \`While + was/were + -ing, + was/were + -ing\` | \`While Dev was checking logs, QA was testing iOS.\` |
| **Secuencia Terminada** | \`V2, V2, and V2\` | \`I reproduced the bug, captured logs, and logged a ticket.\` |`,
  practicalApplication: {
    title: "Drill Anti-Fosilización ('was/were + -ing') en el Programa B2→C1",
    environmentSetup:
      "Pestaña 'Programa B2→C1 (8 Habilidades)' de MasteryHub → Escenario `QA Architect Interview · Incident & Flakiness Turnaround`.",
    prerequisites: [
      "Tener a mano 1 incidente real reciente de CI o mobile.",
    ],
    commandsOrCode: `# Auto-auditoría rápida en voz alta (60 segundos):
# 1. "While we were [verb-ing]..., [Past Simple event] happened."
# 2. "While [Team A] was [verb-ing]..., [Team B] was [verb-ing]..."
# 3. "Then I [V2], [V2], and [V2]."
# Regla: 0 ocurrencias de 'was/were + past verb'`,
    expectedOutputs:
      "Producción escrita + oral de 4–5 frases con 0 errores detectados por `analyzeEnglishErrors()`.",
    verificationSteps: [
      "Pega tu borrador en el estudio B2→C1 y pulsa 'Analizar y registrar evidencia'.",
      "Confirma que el detector `past_continuous_past_verb` devuelve 0 alertas.",
    ],
    troubleshooting: [
      "Si el detector marca `was crashed` o `was failed`: elimina `was` (deja `crashed` / `failed`) si es evento puntual, o cámbialo a `was crashing` / `was failing` si estaba en progreso.",
    ],
    deliverables: [
      "Reporte de incidente de 4–5 oraciones validado con 0 errores en el detector determinista.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Corrige los 3 errores en: 'I was went to staging and I was tested the login when it was crashed.'",
      hint: "Secuencia terminada → Past Simple; acción en curso → `was + -ing`; interrupción → Past Simple.",
      hiddenSolution:
        "I went to staging and I was testing the login when it crashed.",
      specificFeedback:
        "Nunca combines `was/were` con `went`, `tested` o `crashed` en voz activa.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Completa con Past Simple o Past Continuous: 'While Jenkins ___ (deploy) v4.2, the mobile suite ___ (fail) with 503 errors.'",
      hint: "El despliegue era el fondo en curso; el fallo fue el evento que ocurrió durante el despliegue.",
      hiddenSolution:
        "While Jenkins was deploying v4.2, the mobile suite failed with 503 errors.",
      specificFeedback:
        "Si el fallo fue repetido y continuo durante todo el despliegue, `was failing` también es gramaticalmente válido como acción simultánea.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Redacta 4 frases narrando un incidente real: (1) acción en curso en Kobiton + interrupción de red; (2) dos acciones simultáneas entre Dev y QA; (3) dos pasos completados en secuencia; (4) una frase con `were + -ing` en una reunión.",
      hint: "Revisa cada `was/were` antes de terminar.",
      hiddenSolution:
        "While our Appium suite was running on Kobiton, the staging API lost connectivity. While Dev was inspecting the gateway logs, QA was isolating the affected tests. After recovery, I reproduced the defect and attached the logs to Jira. During the sprint review, we were discussing how to add retries.",
      specificFeedback:
        "Excelente control de aspecto verbal sin un solo error `was/were + past verb`.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Spontaneous Speaking B1→B2] Responde en voz alta (60s sin leer): 'Tell me about a time a critical test failed right before a release. What were you doing when it happened, and what did you do next?'",
      hint: "Arranca con `While we were running...` y cierra con 3 verbos en Past Simple.",
      hiddenSolution:
        "While we were running the final iOS regression pass before v4.8, Apple Pay suddenly started timing out. While backend was checking the sandbox webhook, I was capturing network traces on a physical iPhone. Once we isolated the expired certificate, I re-ran confirmation tests and signed off on the release.",
      specificFeedback:
        "Esta es la respuesta exacta de nivel B2 sólido que buscan los entrevistadores de QA Architect.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Corrección dirigida de `was/were + past verb` y completación `while/when`.",
    masteryEvaluation:
      "Reporte de incidente de 4–5 frases con rúbrica >= 80% y 0 alertas en `analyzeEnglishErrors`.",
    certificationSimulation:
      "Respuesta espontánea oral de 60s tipo entrevista QA Architect.",
  },
  consolidation: {
    essentialSummary: [
      "Past Continuous activo = SIEMPRE `was/were + verb-ing` (nunca `was/were + past verb`).",
      "Fondo en progreso (`while + -ing`) + evento puntual (`when + Past Simple`).",
      "Acciones simultáneas = ambas Past Continuous; secuencia completada = todas Past Simple.",
    ],
    activeRecallQuestions: [
      "¿Por qué es incorrecto decir `I was tested the app` en voz activa?",
      "¿Qué tiempo verbal usas para 3 pasos de reproducción en secuencia?",
      "¿Cuándo sí es correcto `was deployed`?",
    ],
    srsCandidates: [
      {
        front: "Corrige el error recurrente: 'The pipeline was failed while I was checked the logs.'",
        back: "The pipeline failed while I was checking the logs. (Past Simple = failed; Past Continuous = was checking).",
      },
      {
        front: "Regla de oro Past Continuous vs. Past Simple en voz activa",
        back: "Past Continuous = was/were + verb-ing (acción en curso). Past Simple = V2 solo sin was/were (acción terminada/puntual).",
      },
    ],
    connectionsToPrevious: [
      "Consolida los tiempos del pasado tras `eng-a2-2` y desbloquea los reportes técnicos de `eng-b1-1` y B2.",
    ],
    suggestedNextLessonId: "eng-b1-oct5",
  },
  structuredResources: [
    {
      source: "British Council — Past Continuous and Past Simple",
      author: "British Council",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://learnenglish.britishcouncil.org/grammar/a2-b1-grammar/past-continuous-and-past-simple",
      associatedActivity: "Resolver ejercicios de contraste `when / while`.",
      recommendationReason: "Referencia CEFR oficial para cerrar la brecha prioritaria.",
    },
    {
      source: "Test-English — Past Simple vs. Past Continuous",
      author: "Test-English",
      resourceType: "course",
      authorityLevel: "supplementary_third_party",
      language: "en",
      estimatedMinutes: 15,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://test-english.com/grammar-points/a2/past-continuous-past-simple/",
      associatedActivity: "Completar 15 ítems cronometrados apuntando a >= 90% sin errores `was + V2`.",
      recommendationReason: "Práctica interactiva rápida complementaria.",
    },
  ],
};
