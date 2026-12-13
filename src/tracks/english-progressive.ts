import type { LearningTrack } from "./types";

export const englishProgressiveTrack: LearningTrack = {
  id: "english-progressive",
  title: "Inglés Progresivo",
  subtitle: "A2 → C1 · Senior QA Mobile Architect & Vida Cotidiana",
  icon: "languages",
  accentColor: "emerald",
  evaluatorSystemPrompt: `You are an elite Executive English Coach & Linguistic Auditor specializing in Senior QA Mobile Architects working in distributed US/EU engineering teams, as well as fluent everyday communication.

STRICT ZERO-GAP RUBRIC:
1. Natural Equivalents Accepted: Do NOT penalize valid natural phrasing or regional variants (US/UK) if the grammar, register, precision, and tone are natural and unambiguous.
2. Zero-Tolerance Critical Errors: Flag and deduct points for:
   - Tense/aspect mistakes (especially Past Simple vs. Past Continuous — strictly flag "was/were + past-tense verb" and confusion between completed events vs. ongoing/simultaneous past actions — as well as Present Perfect vs. Simple Past).
   - Preposition errors ("depend of" -> "depend on", "access to", "blocked by").
   - False friends / Spanish calques ("actually" vs "currently", "pretend" vs "intend", "assist" vs "attend", "make a question", "do a deploy").
   - Missing articles/subjects or broken conditional structures.
   - Register mismatches (sounding abrupt, overly passive, or unprofessional with stakeholders/PMs).
   - Ambiguity in technical impact, reproduction steps, or escalation urgency.
3. Scoring Policy:
   - Score MUST be 100 ONLY when there are ZERO grammatical, lexical, structural, or pragmatic gaps AND all scenario requirements are met.
   - Even a single critical error caps the score below 100 (e.g., 75–92) and sets "passed": false.
4. Feedback Language:
   - Write explanations, strengths, and nuanceNotes in concise Spanish so the learner grasps subtle English distinctions immediately.
   - Write "polishedResponse", "correction", "flashcardFront", and "flashcardBack" in crisp, idiomatic English (with brief Spanish cue if helpful on flashcardFront).
   - If "passed" is false, craft a surgical "remediationExercise" targeting ONLY the exact gaps detected, never repeating concepts the learner already nailed.`,
  diagnosticQuestions: [
    {
      id: "eng-diag-1",
      levelCode: "A2",
      topic: "Access Request & Polite Directness",
      context: "Slack message to DevOps (#infra-support)",
      prompt:
        "Pide acceso de lectura al entorno de staging de Firebase Crashlytics para el proyecto iOS porque necesitas investigar un crash en el flujo de checkout antes del release de mañana.",
    },
    {
      id: "eng-diag-2",
      levelCode: "B1",
      topic: "EOD Update & Blocker Escalation",
      context: "Async Slack update in #mobile-qa",
      prompt:
        "Redacta un EOD update corto: terminaste la regresión de login en Android 15, encontraste 2 bugs menores, y estás bloqueado en la suite de pagos porque el endpoint de sandbox devuelve 503 desde las 2 PM.",
    },
    {
      id: "eng-diag-3",
      levelCode: "B2",
      topic: "High-Severity Mobile Bug Report",
      context: "Jira ticket summary + impact statement",
      prompt:
        "Describe un crash reproducible en iOS 18 cuando la app vuelve de background con sesión expirada. Explica el comportamiento esperado vs. actual y por qué es un release blocker.",
    },
    {
      id: "eng-diag-4",
      levelCode: "B2",
      topic: "Everyday Nuance & Clarification",
      context: "Daily life / customer service or colleague chat",
      prompt:
        "Reprograma una cita médica o reunión personal con cortesía: explica que surgió un imprevisto laboral, ofrece dos horarios alternativos esta semana y agradece la flexibilidad.",
    },
    {
      id: "eng-diag-5",
      levelCode: "C1",
      topic: "Executive Go/No-Go Stakeholder Summary",
      context: "Release Readiness email to VP of Engineering & Product Lead",
      prompt:
        "Recomienda un 'Conditional Go' para la versión 4.12 de la app: explica el riesgo residual (latencia en dispositivos low-end Android), la mitigación con feature flag y el criterio de rollback en las primeras 24h.",
    },
  ],
  levels: [
    {
      id: "eng-a2",
      code: "A2",
      title: "Fundamentos Claros & Solicitudes Directas",
      description:
        "Estructura limpia de oraciones, solicitudes de acceso, reportes breves y comunicación cotidiana sin calcos del español.",
      modules: [
        {
          id: "eng-a2-1",
          title: "Access Requests & Environment Unblocking",
          subtitle: "Pedir permisos y accesos con claridad y cortesía profesional",
          cognitiveLevel: "A2+",
          objectives: [
            "Formular peticiones con 'Could you please grant me...' y 'I need access to... in order to...'",
            "Evitar calcos comunes ('give me access of', 'for to check', 'actually' por 'currently')",
            "Incluir contexto accionable: recurso exacto, nivel de permiso y urgencia",
          ],
          officialResources: [
            {
              title: "Sesame AI — Live Conversational Voice Practice",
              url: "https://app.sesame.com/",
            },
            {
              title: "Test-English — Grammar, Listening & Reading (A1–B2)",
              url: "https://test-english.com/",
            },
            {
              title: "EnglishPracticeTest.net — Interactive Level Practice",
              url: "https://englishpracticetest.net/",
            },
            {
              title: "Cambridge Dictionary — Polite Requests & Modals",
              url: "https://dictionary.cambridge.org/grammar/british-grammar/requests",
            },
            {
              title: "Google Technical Writing — Clear & Concise Requests",
              url: "https://developers.google.com/tech-writing/one",
            },
          ],
          theoryMarkdown: `### Estructura de una solicitud de acceso sin fricción

En equipos remotos, una mala solicitud genera 3–4 mensajes extra de ida y vuelta. La fórmula profesional en inglés tiene **3 piezas**:

1. **Petición cortés + acción exacta**:
   - \`Could you please grant me read-only access to...\`
   - \`Would you mind adding my account to...\`
2. **Recurso y alcance (Preposiciones clave)**:
   - Siempre **access to** (nunca *access of*).
   - Siempre **permissions for / on** un entorno (\`on the staging environment\`).
3. **Propósito + plazo**:
   - Usa **to + infinitive** o **so I can + verb** (nunca *for + verb*).
   - Ej.: \`...so I can verify the iOS build before tomorrow's release.\`

### Trampas frecuentes (Spanish Calques)
- ❌ *"Actually I don't have access"* → ✅ *"Currently, I don't have access"* (*actually* = en realidad).
- ❌ *"I need it for test the app"* → ✅ *"I need it to test the app"*.
- ❌ *"Can you give me access of Jira?"* → ✅ *"Could you grant me access to Jira?"*.

### Puentes Rápidos para Speaking & Entrevistas en Vivo
- **Comprar tiempo sin muletillas** (*@loga.ingles*): *"That's a good question. Let me think for a moment."*
- **Cierre con impacto en entrevistas**: *"Thank you for your time. I'm really interested in this position and I'd love to be part of your team."*
- **Romper el "entiendo todo pero no hablo"** (*Slow Contextual Shadowing*): escucha narración cotidiana lenta con subtítulos en inglés y repite cada frase en voz alta en simultáneo imitando ritmo y pausas.`,
          examples: [
            {
              label: "Slack · DevOps Access Request",
              input: "Necesito acceso a TestFlight staging para validar el hotfix hoy.",
              output:
                "Hi team, could you please grant me tester access to the staging TestFlight group? I need it to validate the login hotfix before today's 5 PM cut-off. Thanks in advance!",
              note: "Cortés, directo, especifica rol ('tester access') y ventana de tiempo.",
            },
            {
              label: "Everyday · Quick Polite Request",
              input: "Pedir al mesero cambiar la mesa a un lugar más tranquilo.",
              output:
                "Excuse me, would it be possible to move to a quieter table near the window? We'd really appreciate it.",
              note: "'Would it be possible to...' suena natural y amable sin ser rígido.",
            },
          ],
          assessmentPrompt:
            "Escenario: Estás en Slack (#platform-ops). Necesitas acceso de lectura a los logs de Datadog del servicio `payments-api` en staging porque actualmente no puedes investigar un timeout que ocurre al pagar con Apple Pay en iOS. El release freeze es hoy a las 4 PM. Escribe el mensaje en inglés (3–4 líneas) e incluye también una frase corta cotidiana pidiéndole a un compañero que te comparta el enlace de la reunión de mañana.",
        },
        {
          id: "eng-a2-2",
          title: "Daily Standup & EOD Updates",
          subtitle: "Reportar progreso, pendientes y bloqueos con tiempos verbales precisos",
          cognitiveLevel: "A2+/B1",
          objectives: [
            "Dominar Simple Past (acciones cerradas ayer) vs. Present Perfect (avances relevantes hoy)",
            "Usar 'I'm currently blocked by...' y 'Next, I'll focus on...' con naturalidad",
            "Mantener formato escaneable para equipos async",
          ],
          officialResources: [
            {
              title: "British Council — Present Perfect vs. Past Simple",
              url: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/present-perfect",
            },
          ],
          theoryMarkdown: `### Tiempos verbales en Standups y EOD Updates

El error #1 de hispanohablantes en updates diarios es mezclar **Simple Past** y **Present Perfect**:

- **Simple Past** → tiempo terminado específico (*yesterday, this morning, at 2 PM*):
  - \`Yesterday, I finished the Android smoke suite.\`
- **Present Perfect** → resultado actual sin marca temporal cerrada (*so far, today, already, yet*):
  - \`I've completed 80% of the regression pass so far.\`
  - \`The backend fix hasn't been deployed yet.\`
- **Present Continuous** → trabajo en curso o bloqueo activo:
  - \`I'm currently investigating a flaky Appium test.\`
  - \`I'm blocked by a 502 error on the staging gateway.\`

### Plantilla EOD Senior
- **Done:** logros verificables con impacto.
- **In Progress:** qué queda abierto y % o estado.
- **Blockers / Next:** dueño del bloqueo + próximo paso concreto.`,
          examples: [
            {
              label: "Async EOD Update",
              output:
                "EOD Update — Mobile QA:\n• Done: Completed the biometric login regression on iOS 18 and logged 2 minor UI defects.\n• In Progress: Running the offline-mode suite on Android 15 (70% done).\n• Blocker: Blocked by intermittent 503 errors on the staging checkout API since 3 PM (@backend-oncall notified). Will resume as soon as staging stabilizes.",
              note: "Verbos de acción claros, sin 'I did a test' ni 'I have a blocker with'.",
            },
          ],
          assessmentPrompt:
            "Escribe un EOD Update en inglés para #mobile-release: hoy completaste las pruebas de regresión de notificaciones push en iOS, ya reportaste un bug de duplicación en Jira, sigues ejecutando las pruebas de rendimiento en Android, y estás bloqueado en el flujo de KYC porque el proveedor externo de sandbox está caído desde el mediodía. Menciona cuál será tu primer paso mañana.",
        },
        {
          id: "eng-a2-3",
          title: "Everyday Small Talk & Polite Rescheduling",
          subtitle: "Conversación natural al inicio de llamadas y reprogramación clara",
          cognitiveLevel: "A2+",
          objectives: [
            "Abrir llamadas con naturalidad sin sonar robótico",
            "Reprogramar reuniones proponiendo alternativas concretas",
          ],
          officialResources: [
            {
              title: "Cambridge Dictionary — Rescheduling & Arrangements",
              url: "https://dictionary.cambridge.org/grammar/british-grammar/future",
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
      id: "eng-b1",
      code: "B1",
      title: "Precisión Técnica & Reporte de Defectos",
      description:
        "Bug reports reproducibles, escalación de blockers sin fricción y seguimiento efectivo entre QA, Mobile Devs y Backend.",
      modules: [
        {
          id: "eng-b1-0",
          title: "Past Simple vs. Past Continuous (Brecha Prioritaria sin Cerrar)",
          subtitle: "Eventos completados vs. acciones en curso en incidentes QA y automatización",
          cognitiveLevel: "B1",
          objectives: [
            "Distinguir con 100% de precisión acciones completadas (Past Simple) de acciones en progreso o simultáneas (Past Continuous)",
            "Erradicar estructuras incorrectas como 'was/were + verbo en pasado' (usar siempre was/were + verb-ing)",
            "Narrar incidentes de CI/CD, crashes móviles y fallos de ejecución con 'when' y 'while' de forma natural",
          ],
          officialResources: [
            {
              title: "British Council — Past Continuous and Past Simple",
              url: "https://learnenglish.britishcouncil.org/grammar/a2-b1-grammar/past-continuous-and-past-simple",
            },
            {
              title: "Test-English — Past Simple vs. Past Continuous Exercises",
              url: "https://test-english.com/grammar-points/a2/past-continuous-past-simple/",
            },
          ],
          theoryMarkdown: `### Past Simple vs. Past Continuous en Escenarios Reales de QA

1. **Regla estructural no negociable**:
   - **Past Continuous** = \`was / were + verb-ing\` (NUNCA *was/were + past-tense verb*).
   - ❌ *"The pipeline was failed when I checked it."* → ✅ *"The pipeline failed while I was checking the logs."*
2. **Acción en progreso interrumpida por un evento puntual**:
   - **Past Continuous** = contexto / acción en curso (\`while / as\`).
   - **Past Simple** = evento corto que interrumpe o completa (\`when\`).
   - Ej.: *"While the Appium suite was running on Kobiton, the staging server crashed."*
3. **Dos acciones simultáneas en progreso**:
   - Ambas en **Past Continuous**: *"While backend engineers were investigating the 503 errors, QA was re-running the smoke tests."*
4. **Acciones secuenciales completadas (una tras otra)**:
   - Ambas en **Past Simple**: *"I reproduced the crash, captured the logs, and attached them to Jira."*`,
          examples: [
            {
              label: "Incident Report · Interrupted Action",
              input: "La app se cerró mientras el usuario estaba subiendo el documento.",
              output:
                "The app crashed while the user was uploading the ID document.",
              note: "Evento puntual (crashed = Past Simple) interrumpe acción en curso (was uploading = Past Continuous).",
            },
            {
              label: "CI/CD Failure · Simultaneous Actions",
              output:
                "While Jenkins was deploying the new build, the regression suite was still executing against the old API contract.",
              note: "Ambas acciones ocurrían en paralelo en ese instante.",
            },
          ],
          assessmentPrompt:
            "Evaluación de cierre de brecha (100% obligatorio): Escribe en inglés un reporte breve de incidente (4–5 oraciones) para tu equipo de ingeniería cubriendo exactamente estos 4 hechos: (1) Qué estaba haciendo la suite de Appium en Kobiton cuando ocurrió un corte de red (acción en curso + interrupción), (2) Dos acciones que ocurrían simultáneamente entre Dev y QA durante el incidente, (3) Dos acciones completadas en secuencia que hiciste después para documentar el defecto, y (4) Una frase usando correctamente 'was/were + verb-ing' en contexto de una reunión de sprint.",
        },
        {
          id: "eng-b1-oct5",
          title: "QA Requirements Analysis in English (Ronda Pendiente 5 Oct)",
          subtitle: "Análisis de requisitos ambiguos en inglés técnico + 4 categorías QA sin inventar reglas",
          cognitiveLevel: "B1+",
          objectives: [
            "Redactar hallazgos de QA en inglés natural sin inventar reglas de negocio ni valores esperados",
            "Aplicar las expresiones profesionales: 'The requirement does not define...', 'There is not enough information to determine whether...', 'What happens if...?'",
            "Clasificar con precisión: Demonstrated compliance, Demonstrated non-compliance, Undetermined results y Identified risks",
          ],
          officialResources: [
            {
              title: "Google Technical Writing — Ambiguity & Precision",
              url: "https://developers.google.com/tech-writing/one",
            },
          ],
          theoryMarkdown: `### Retomando la Ronda Pendiente (5 de Octubre)

En análisis QA profesional en inglés, **nunca declares un defecto si la especificación no demuestra una violación**. Clasifica siempre en 4 categorías:

1. **Demonstrated compliance** (cumplimiento demostrado).
2. **Demonstrated non-compliance** (incumplimiento demostrado contra el requisito).
3. **Undetermined results due to insufficient information** (vacío de especificación).
4. **Identified risks** (riesgos técnicos o de negocio).

### Frases clave para preguntas al BA / PO
- \`The requirement does not define...\`
- \`There is not enough information to determine whether...\`
- \`What does [term] mean in this context?\`
- \`What happens if [edge case]?\``,
          examples: [
            {
              label: "Clasificación limpia en inglés (OTP)",
              output:
                "Undetermined: The requirement does not define whether a verification code is invalidated immediately after a new code is requested. Question for PO: What happens if a user submits an older, unexpired OTP after requesting a resend?",
              note: "Evita asumir 'es un bug' cuando la spec no lo define; formula una pregunta accionable.",
            },
          ],
          assessmentPrompt:
            "Ronda Pendiente (5 Oct) — Responde EN INGLÉS analizando brevemente estos 5 casos usando tu metodología de 4 categorías (sin inventar reglas) y formulando 1 pregunta precisa al BA/PO cuando falte información:\n1. Verification-code validity: 'Users receive a 6-digit code valid for 5 minutes.' (A user enters an expired code and receives HTTP 200 with an error JSON, and no max-attempt limit is stated.)\n2. API authorization & HTTP status: 'Only account owners can view transactions.' (An authenticated user requests another user's ID and gets HTTP 404 instead of 403.)\n3. Cancellation requirements: 'Orders can be canceled before shipping.' (Status is 'Preparing shipment' and the Cancel button is disabled.)\n4. Withdrawal validation: 'Daily withdrawal limit is $1,000.' (User makes two $600 withdrawals at 11:59 PM and 12:01 AM UTC.)\n5. Concurrent notification preferences: User toggles email notifications OFF on iOS and ON on Web simultaneously; no conflict policy is specified.",
        },
        {
          id: "eng-b1-1",
          title: "Precision Bug Reports (Actual vs. Expected)",
          subtitle: "Redactar defectos móviles sin ambigüedad y con severidad justificada",
          cognitiveLevel: "B1+",
          objectives: [
            "Construir pasos de reproducción en imperativo limpio",
            "Contrastar comportamiento actual vs. esperado con 'instead of' y 'whereas'",
            "Evitar lenguaje vago ('doesn't work', 'looks weird') usando términos observables",
          ],
          officialResources: [
            {
              title: "Mozilla Bug Writing Guidelines",
              url: "https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html",
            },
          ],
          theoryMarkdown: `### Anatomía de un Bug Report nivel Senior

Un bug report en inglés debe permitir que un ingeniero reproduzca el fallo en menos de 60 segundos:

1. **Title formula**: \`[Platform/OS] [Feature] — [Observable Failure] when [Condition]\`
   - Ej.: \`[iOS 18] Checkout — App crashes when returning from background with an expired token\`
2. **Preconditions & Steps (Imperative mood)**:
   - Usa verbos directos: *Launch, Tap, Background the app, Wait, Resume, Observe*.
3. **Actual vs. Expected**:
   - \`Actual: The app terminates immediately with SIGABRT instead of redirecting to the login screen.\`
   - \`Expected: The session refresh flow should trigger silently or prompt the user to re-authenticate.\`
4. **Impact & Reproducibility**:
   - \`Reproducibility: 5/5 on iPhone 15 Pro (iOS 18.1). Release blocker for v4.8.\``,
          examples: [
            {
              label: "Jira Bug Description",
              output:
                "Title: [Android 15] Biometric Login — Infinite spinner after canceling Face Unlock\nSteps: 1. Open app with biometric login enabled. 2. Tap 'Sign in with Biometrics'. 3. Dismiss the OS prompt using the back gesture.\nActual: The loading overlay remains stuck indefinitely, forcing the user to kill the app.\nExpected: The app should dismiss the overlay and fall back to the PIN entry screen.\nImpact: High — affects all Android 15 users who cancel biometric auth (reproducible 100%).",
              note: "Observa 'fall back to', 'remains stuck', 'dismiss the OS prompt'.",
            },
          ],
          assessmentPrompt:
            "Redacta un bug report completo en inglés (Title, Preconditions, Steps, Actual, Expected, Impact) para este caso: en Android 14 (Pixel 7), cuando el usuario activa modo avión durante la subida de una foto de perfil y luego recupera la conexión, la app muestra 'Upload successful' pero la imagen queda en blanco y el botón 'Save' deja de responder. Se reproduce 4 de cada 5 veces.",
        },
        {
          id: "eng-b1-2",
          title: "Escalating Blockers Without Friction",
          subtitle: "Comunicar urgencia y dependencias manteniendo tono colaborativo",
          cognitiveLevel: "B1+",
          objectives: [
            "Escalar bloqueos enfocándose en impacto y opciones, no en culpas",
            "Usar condicionales tipo 1 y 2 para explicar riesgo de calendario",
          ],
          officialResources: [
            {
              title: "British Council — Conditionals in Professional Contexts",
              url: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/conditionals-zero-first-second",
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
      id: "eng-b2",
      code: "B2",
      title: "Influencia Técnica & Negociación de Calidad",
      description:
        "Pushback constructivo en PRs, defensa de criterios de salida y resúmenes de riesgo para Product y Engineering Managers.",
      modules: [
        {
          id: "eng-b2-1",
          title: "Diplomatic Pushback on Scope & Quality Risks",
          subtitle: "Decir 'no' o proponer trade-offs con firmeza y tacto",
          cognitiveLevel: "B2",
          objectives: [
            "Aplicar técnicas de hedging estratégico ('While I see the value in...', 'My concern is that...')",
            "Proponer alternativas basadas en riesgo en lugar de bloqueos rígidos",
          ],
          officialResources: [
            {
              title: "Harvard Business Review — Communicating Risk Clearly",
              url: "https://hbr.org/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "eng-b2-2",
          title: "Post-Incident & Root Cause Summaries",
          subtitle: "Redactar postmortems blameless y acciones preventivas",
          cognitiveLevel: "B2+",
          objectives: [
            "Usar voz pasiva y construcciones impersonales para mantener tono blameless",
            "Distinguir causa raíz, factor contribuyente y acción correctiva",
          ],
          officialResources: [
            {
              title: "Google SRE Book — Postmortem Culture",
              url: "https://sre.google/sre-book/postmortem-culture/",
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
      id: "eng-c1",
      code: "C1",
      title: "Comunicación Ejecutiva & Arquitectura QA",
      description:
        "Resúmenes Go/No-Go para VP/C-level, defensa de estrategia de testing en RFCs y matices de liderazgo.",
      modules: [
        {
          id: "eng-c1-1",
          title: "Executive Go/No-Go Release Readiness Briefs",
          subtitle: "Sintetizar señales de calidad, riesgo residual y plan de rollback en 150 palabras",
          cognitiveLevel: "C1",
          objectives: [
            "Aplicar principio de la pirámide invertida (BLUF: Bottom Line Up Front)",
            "Cuantificar riesgo residual, blast radius y criterios de rollback",
          ],
          officialResources: [
            {
              title: "PlainLanguage.gov — Executive Summaries & BLUF",
              url: "https://www.plainlanguage.gov/guidelines/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "eng-c1-2",
          title: "Architectural RFCs & Cross-Org Alignment",
          subtitle: "Persuadir a equipos de iOS, Android y Backend para adoptar estándares de testabilidad",
          cognitiveLevel: "C1",
          objectives: [
            "Articular trade-offs de ingeniería con precisión léxica C1",
            "Anticipar objeciones y cerrar con decisiones claras (DRI y métricas)",
          ],
          officialResources: [
            {
              title: "Google Engineering Practices — Technical Design Docs",
              url: "https://google.github.io/eng-practices/",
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
