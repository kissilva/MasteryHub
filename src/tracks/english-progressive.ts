import type { LearningTrack } from "./types";
import {
  ENG_A2_1_DEEP_CONTENT,
  ENG_A2_2_DEEP_CONTENT,
  ENG_A2_3_DEEP_CONTENT,
  ENG_B1_0_DEEP_CONTENT,
} from "./english-deep-content-batch2a";
import {
  ENG_B1_OCT5_DEEP_CONTENT,
  ENG_B1_1_DEEP_CONTENT,
  ENG_B1_2_DEEP_CONTENT,
  ENG_B2_1_DEEP_CONTENT,
} from "./english-deep-content-batch2b";
import {
  ENG_B2_2_DEEP_CONTENT,
  ENG_C1_1_DEEP_CONTENT,
  ENG_C1_2_DEEP_CONTENT,
  ENG_IMMERSION_DEEP_CONTENT,
} from "./english-deep-content-batch2c";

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
            {
              title: "Curso-Ingles.com, EngVid, PlayPhrase.me, Cambridge & BBC Learning English",
              url: "https://www.playphrase.me/",
            },
            {
              title: "5 Webs Gratis de Speaking: Speak & Improve (Cambridge), Speechace, SmallTalk2Me & Rachel's English",
              url: "https://speakandimprove.com/",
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
          deepContent: ENG_A2_1_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "enga21-c1",
              label: "Modales de cortesía y preposiciones exactas",
              weightPercent: 40,
              passingStandard:
                "Usa 'Could you please' / 'Would you mind + -ing' y 'access to' (0 calcos como 'access of' o 'for to').",
              source: "CEFR A2+–B1 Grammar & Pragmatics",
            },
            {
              id: "enga21-c2",
              label: "Claridad técnica del recurso, bloqueo y plazo",
              weightPercent: 35,
              passingStandard:
                "Especifica read-only logs de payments-api en staging, impacto Apple Pay y deadline 4 PM.",
              source: "Google Technical Writing",
            },
            {
              id: "enga21-c3",
              label: "Naturalidad en registro cotidiano",
              weightPercent: 25,
              passingStandard:
                "Incluye frase corta natural pidiendo el enlace de la reunión de mañana.",
              source: "CEFR A2+–B1 Interaction",
            },
          ],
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
          deepContent: ENG_A2_2_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "enga22-c1",
              label: "Simple Past vs. Present Perfect y Present Continuous",
              weightPercent: 40,
              passingStandard:
                "Usa tiempos verbales exactos sin mezclar tiempo cerrado con Present Perfect.",
              source: "CEFR B1 Grammar",
            },
            {
              id: "enga22-c2",
              label: "Colocaciones profesionales QA y bloqueos",
              weightPercent: 35,
              passingStandard:
                "Usa verbos precisos (completed, logged, running) y 'blocked by' (0 calcos).",
              source: "CEFR B1 Lexis",
            },
            {
              id: "enga22-c3",
              label: "Formato EOD escaneable y siguiente paso",
              weightPercent: 25,
              passingStandard:
                "Estructura clara Done / In Progress / Blocker con primer paso accionable para mañana.",
              source: "Async Engineering Communication",
            },
          ],
        },
        {
          id: "eng-a2-3",
          title: "Everyday Small Talk & Polite Rescheduling",
          subtitle: "Conversación natural al inicio de llamadas y reprogramación clara",
          cognitiveLevel: "A2+",
          objectives: [
            "Abrir llamadas con naturalidad sin sonar robótico ni traducir del español",
            "Reprogramar reuniones proponiendo alternativas concretas con horarios y zona horaria",
            "Evitar calcos comunes ('I can't assist', 'pass the meeting', 'how are you going?')",
          ],
          officialResources: [
            {
              title: "Cambridge Dictionary — Rescheduling & Arrangements",
              url: "https://dictionary.cambridge.org/grammar/british-grammar/future",
            },
            {
              title: "British Council — Making and Changing Arrangements",
              url: "https://learnenglish.britishcouncil.org/skills/speaking/b1-speaking/changing-plans",
            },
          ],
          theoryMarkdown: `### 1. Small Talk Natural al Inicio de Llamadas (30–60 segundos)

En equipos distribuidos (US/EU), saltar directo al tema sin saludo suena brusco, pero extenderse demasiado frena la reunión. Usa **3 bloques ligeros**:

- **Apertura cálida (elige una)**:
  - \`Hey everyone, how's your week going so far?\`
  - \`Good morning! Hope you had a great weekend.\`
  - \`Hi [Name], how are things on your end?\`
- **Respuesta natural (sin sonar de libro)**:
  - \`Pretty good, thanks! Busy week with the release, how about you?\`
  - \`Doing well, thanks for asking. Just wrapping up some morning testing.\`
- **Transición limpia a la agenda**:
  - \`Whenever you're ready, we can jump into the sprint items.\`
  - \`Alright, let's dive in so we stay on time.\`

### 2. Fórmula de 4 Pasos para Reprogramar sin Fricción

Nunca digas solo *"I can't make it"* sin ofrecer salida. Usa la fórmula **Apologize → Brief Reason → 2 Concrete Options → Appreciation**:

1. **Aviso y disculpa breve**:
   - \`Hi [Name], I'm really sorry for the short notice, but something urgent came up on my end.\`
   - \`Would you mind if we moved our 1:1 to tomorrow?\`
2. **Propuesta con 2 horarios + zona horaria**:
   - \`Would Thursday at 10:00 AM EST or Friday at 2:00 PM EST work for you?\`
   - \`If neither of those works, feel free to suggest a time that suits you better.\`
3. **Confirmación y cierre cortés**:
   - \`I've updated the calendar invite—let me know if that works. Thanks so much for your flexibility!\`

### 3. Errores Comunes (Spanish Calques)
- ❌ *"I can't assist to the meeting"* → ✅ *"I won't be able to attend / make it to the meeting."* (*assist* = ayudar, no asistir).
- ❌ *"Can we pass the meeting to Friday?"* → ✅ *"Can we move / push the meeting to Friday?"*
- ❌ *"What time is good for you? I am free in the morning."* (vago) → ✅ *"Does 9:30 AM or 11:00 AM CET work for you?"*
- ❌ *"Sorry for the molestation / inconvenience of my change"* → ✅ *"Sorry for the inconvenience / short notice."*`,
          examples: [
            {
              label: "Work · Rescheduling a Sync with a Product Manager",
              input: "Avisar con poca anticipación que surgió un incidente en staging y mover la reunión a mañana o pasado.",
              output:
                "Hi Sarah, sorry for the short notice, but an urgent staging issue just came up and I won't be able to make our 3 PM sync today. Would tomorrow at 10:00 AM EST or Thursday at 1:30 PM EST work for you instead? Thanks a lot for your flexibility!",
              note: "Usa 'make our 3 PM sync' (natural), da razón breve, ofrece 2 opciones con zona horaria y agradece.",
            },
            {
              label: "Everyday · Rescheduling a Dentist Appointment",
              input: "Reprogramar una cita personal por un imprevisto laboral y pedir opciones esta semana.",
              output:
                "Hello, I have an appointment scheduled for Tuesday at 4:00 PM under my name, Alex Silva. Unfortunately, a work conflict came up and I need to reschedule. Do you have any openings on Wednesday afternoon or Friday morning? Thank you so much for your help.",
              note: "'Do you have any openings on...?' es la forma más idiomática para citas médicas o servicios.",
            },
          ],
          actionableLab: {
            title: "Simulación de Apertura de Llamada + Reprogramación Dual (Trabajo y Vida Cotidiana)",
            durationMinutes: 20,
            stack: ["Voice Recorder / Notes", "Google Calendar (referencia de zonas horarias)"],
            steps: [
              "Graba en voz alta un audio de 30 segundos abriendo una videollamada de lunes con un compañero en EE. UU. y haciendo la transición a la agenda.",
              "Redacta un mensaje de Slack para reprogramar un bug triage con un Engineering Manager ofreciendo 2 bloques concretos con zona horaria.",
              "Redacta un segundo mensaje breve (estilo WhatsApp/SMS) para mover una cena o cita personal al fin de semana sin usar 'assist' ni 'pass'.",
              "Relee ambos textos verificando: 0 calcos del español, disculpa proporcional, 2 opciones claras y cierre agradeciendo flexibilidad.",
            ],
            deliverable: "1 grabación de 30s de apertura natural + 2 mensajes listos para enviar (laboral y cotidiano) auditados contra la lista de calcos.",
          },
          assessmentPrompt:
            "Escenario doble (responde en inglés): (1) Escribe un breve saludo de apertura (2–3 frases) para iniciar una llamada del viernes con un colega en Londres antes de pasar a revisar los tickets del sprint. (2) Redacta un mensaje de Slack para reprogramar tu reunión de hoy a las 2 PM con el Tech Lead porque surgió un bloqueo urgente en el release de Android; ofrece exactamente dos horarios alternativos con zona horaria y agradece la flexibilidad.",
          deepContent: ENG_A2_3_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "enga23-c1",
              label: "Small talk natural y transición a agenda",
              weightPercent: 35,
              passingStandard:
                "Saludo cálido sin sonar robótico y transición suave hacia los tickets del sprint.",
              source: "CEFR A2+–B1 Spoken Interaction",
            },
            {
              id: "enga23-c2",
              label: "Reprogramación con 2 alternativas y zona horaria",
              weightPercent: 40,
              passingStandard:
                "Disculpa breve, motivo conciso, 2 horarios con zona horaria y agradecimiento por flexibilidad.",
              source: "CEFR B1 Pragmatics",
            },
            {
              id: "enga23-c3",
              label: "Cero falsos amigos del español",
              weightPercent: 25,
              passingStandard:
                "Usa attend/make it y move/reschedule sin 'assist', 'pass' ni 'compromise'.",
              source: "CEFR B1 Vocabulary",
            },
          ],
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
          deepContent: ENG_B1_0_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engb10-c1",
              label: "Cero errores 'was/were + past-tense verb'",
              weightPercent: 40,
              passingStandard:
                "Usa estrictamente was/were + verb-ing en voz activa y Past Simple solo para eventos puntuales.",
              source: "CEFR B1–B2 Tense & Aspect",
            },
            {
              id: "engb10-c2",
              label: "Contraste interrupción, simultaneidad y secuencia",
              weightPercent: 35,
              passingStandard:
                "Cubre correctamente los 4 hechos requeridos usando while/when y tiempos apropiados.",
              source: "CEFR B1 Narrative Precision",
            },
            {
              id: "engb10-c3",
              label: "Claridad técnica QA en el reporte",
              weightPercent: 25,
              passingStandard:
                "Vocabulario preciso de QA/CI-CD con redacción clara y natural.",
              source: "CEFR B1–B2 Professional Register",
            },
          ],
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
          deepContent: ENG_B1_OCT5_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engoct5-c1",
              label: "Clasificación exacta en 4 categorías sin inventar reglas",
              weightPercent: 40,
              passingStandard:
                "Clasifica correctamente Compliance, Non-compliance, Undetermined e Identified risks sin asumir reglas no escritas.",
              source: "ISTQB Static Testing & CEFR B1+",
            },
            {
              id: "engoct5-c2",
              label: "Precisión lingüística en inglés técnico",
              weightPercent: 35,
              passingStandard:
                "Usa 'The requirement does not define whether...', 0 dobles negaciones y vocabulario técnico preciso.",
              source: "CEFR B1+ Grammar & Lexis",
            },
            {
              id: "engoct5-c3",
              label: "Preguntas accionables al BA/PO",
              weightPercent: 25,
              passingStandard:
                "Formula 1 pregunta concreta y verificable por cada caso Undetermined.",
              source: "Google Technical Writing",
            },
          ],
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
          deepContent: ENG_B1_1_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engb11-c1",
              label: "Título estructurado y pasos en modo imperativo",
              weightPercent: 35,
              passingStandard:
                "Título sigue fórmula observable y pasos usan imperativo limpio sin 'you have to'.",
              source: "Mozilla Bug Writing Guidelines",
            },
            {
              id: "engb11-c2",
              label: "Contraste Actual vs. Expected ('instead of + -ing')",
              weightPercent: 40,
              passingStandard:
                "Describe hechos observables (unresponsive, blank) usando 'instead of + verb-ing' y 'should'.",
              source: "CEFR B1+ Grammar",
            },
            {
              id: "engb11-c3",
              label: "Impacto y reproducibilidad cuantificada",
              weightPercent: 25,
              passingStandard:
                "Incluye reproducibilidad 4/5 en Pixel 7 (Android 14) y severidad justificada.",
              source: "ISTQB Defect Management",
            },
          ],
        },
        {
          id: "eng-b1-2",
          title: "Escalating Blockers Without Friction",
          subtitle: "Comunicar urgencia y dependencias manteniendo tono colaborativo",
          cognitiveLevel: "B1+",
          objectives: [
            "Escalar bloqueos enfocándose en impacto de entrega y opciones, nunca en culpas personales",
            "Usar condicionales tipo 1 (riesgo real) y tipo 2 (escenario hipotético) para proyectar impacto en el calendario",
            "Cerrar toda escalación con un dueño claro (owner) y un horario límite (cut-off)",
          ],
          officialResources: [
            {
              title: "British Council — Conditionals in Professional Contexts",
              url: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar/conditionals-zero-first-second",
            },
            {
              title: "Atlassian — Effective Team Communication & Escalations",
              url: "https://www.atlassian.com/team-playbook",
            },
          ],
          theoryMarkdown: `### 1. Cómo Escalar sin Sonar Acusatorio

Escalar tarde rompe el release; escalar mal rompe la relación con Dev/Backend. El secreto es cambiar el sujeto de **la persona** al **sistema y al impacto**:

- ❌ *"Backend still hasn't fixed the endpoint, so we can't test."* (culpa)
- ✅ *"QA is currently blocked on the checkout suite because the staging endpoint is returning 503s."* (hecho observable + impacto)

### 2. Fórmula B1+ de Escalación en 4 Partes (**B-I-A-N**)

1. **Blocker (Hecho objetivo + desde cuándo)**:
   - \`Heads-up: we're currently blocked on [scope] due to [specific issue] since [time].\`
2. **Impact con First Conditional (Riesgo real en el calendario)**:
   - Estructura: \`If + Present Simple, ... will + base verb\`
   - \`If this isn't resolved by 3 PM EST, we will miss today's regression cut-off.\`
   - \`Unless we get a stable build before noon, the release sign-off will slip to tomorrow.\`
3. **Action / Options con Second Conditional (Alternativas o mitigación)**:
   - Estructura: \`If + Past Simple, ... would + base verb\`
   - \`If we mocked the payment callback in staging, we would at least be able to validate the UI flow today.\`
4. **Next Step + Owner claro**:
   - \`@backend-oncall could you share an ETA? I'm happy to pair for 10 minutes to reproduce it.\`

### 3. Errores Comunes al Escalar en Inglés
- ❌ *"If this will not be fixed today, we miss the release."* → ✅ *"If this isn't fixed today, we'll miss the release."* (nunca \`will\` dentro de la cláusula \`if\`).
- ❌ *"It depends of DevOps"* → ✅ *"It depends on DevOps."*
- ❌ *"Please fix this ASAP!"* (agresivo/vago) → ✅ *"Could we prioritize this before the 4 PM freeze, or should we align on a revised timeline?"*`,
          examples: [
            {
              label: "Slack · Escalating a Staging Outage to Backend & PM",
              input: "El entorno de pagos en staging devuelve 500 desde las 11 AM. Si no se arregla antes de las 3 PM, no llegamos al code freeze.",
              output:
                "Heads-up @backend-oncall @pm-lead — QA is currently blocked on the payment regression suite because the staging `/v2/charges` endpoint has been returning 500 errors since 11:00 AM. If staging isn't restored by 3:00 PM EST, we'll miss today's release sign-off window. In the meantime, I've attached the request IDs in the thread. Could you share an ETA or let us know if we should switch to the QA2 sandbox?",
              note: "Sin culpas, usa Present Perfect Continuous ('has been returning'), First Conditional limpio y propone alternativa.",
            },
            {
              label: "Jira / Slack · Proposing a Workaround with Second Conditional",
              input: "Falta una credencial de Apple Pay sandbox. Si usáramos un mock temporal, podríamos cubrir el 80% de la suite hoy.",
              output:
                "Quick update on the Apple Pay blocker: we're still waiting on the sandbox merchant certificate from Ops. If we enabled a temporary mock response in staging, we would be able to cover 80% of the checkout cases today and leave only the live token check for tomorrow morning. @mobile-lead would that workaround be feasible on your side?",
              note: "Second Conditional ('If we enabled..., we would be able to...') para plantear una opción constructiva.",
            },
          ],
          actionableLab: {
            title: "Reescritura de 3 Escalaciones Blameless con Condicionales",
            durationMinutes: 25,
            stack: ["Slack Drafts", "Jira Ticket Template"],
            steps: [
              "Toma 3 mensajes típicos de escalación bruscos (ej. 'DevOps didn't deploy yet', 'API is broken again', 'We can't test because of missing data') y reescríbelos con el marco B-I-A-N.",
              "Incluye obligatoriamente un First Conditional ('If + present, will...') para marcar la fecha límite real del release.",
              "Incluye un Second Conditional ('If + past, would...') ofreciendo un plan B o workaround parcial.",
              "Verifica que ningún mensaje use 'depend of', 'if it will', ni tono imperativo seco ('fix ASAP').",
            ],
            deliverable: "3 plantillas listas de escalación (Infra, Backend, Producto) con impacto cuantificado, owner y plan B.",
          },
          assessmentPrompt:
            "Escenario (Slack #release-coordination): Estás bloqueado desde las 10:00 AM en la suite de regresión de iOS porque el nuevo build en TestFlight crashea al iniciar sesión con Google OAuth. Si no recibes un build corregido antes de las 4:00 PM EST, el envío a App Store Connect se retrasará 24 horas. Escribe un mensaje de escalación colaborativo (4–5 líneas) dirigido a @ios-lead y @pm que incluya: (1) el bloqueo objetivo, (2) el impacto con First Conditional, (3) una alternativa parcial usando Second Conditional, y (4) una solicitud clara de ETA.",
          deepContent: ENG_B1_2_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engb12-c1",
              label: "First & Second Conditionals sin errores",
              weightPercent: 40,
              passingStandard:
                "Usa First Conditional para el corte 4 PM (sin 'will' tras 'if') y Second Conditional para el workaround.",
              source: "CEFR B1+–B2 Conditionals",
            },
            {
              id: "engb12-c2",
              label: "Tono blameless (marco B-I-A-N)",
              weightPercent: 35,
              passingStandard:
                "Enfoca en el sistema/impacto sin culpar personas ni usar 'ASAP' ni 'depend of'.",
              source: "CEFR B2 Professional Pragmatics",
            },
            {
              id: "engb12-c3",
              label: "Owner y solicitud clara de ETA",
              weightPercent: 25,
              passingStandard:
                "Etiqueta @ios-lead y @pm con solicitud concreta de ETA y ventana horaria.",
              source: "Engineering Escalation Playbook",
            },
          ],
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
            "Aplicar técnicas de hedging estratégico ('While I see the value in...', 'My concern is that...') sin perder firmeza",
            "Proponer trade-offs basados en riesgo en lugar de bloqueos rígidos ('No, we can't')",
            "Usar conectores de contraste B2 ('While', 'Although', 'That said', 'Given that') con precisión",
          ],
          officialResources: [
            {
              title: "Harvard Business Review — Communicating Risk Clearly",
              url: "https://hbr.org/",
            },
            {
              title: "Cambridge Dictionary — Hedging & Diplomatic Language",
              url: "https://dictionary.cambridge.org/grammar/british-grammar/hedging",
            },
          ],
          theoryMarkdown: `### 1. Por qué el "No" Directo Falla en Equipos Senior

Decir *"No, we can't ship this, it's too risky"* te posiciona como un cuello de botella. Un Senior QA Architect nunca bloquea por capricho: **hace visible el costo del riesgo y transfiere el trade-off a una decisión compartida**.

### 2. Fórmula de Pushback Diplomático en 4 Pasos (**A-C-E-O**)

1. **Align / Acknowledge (Valida el objetivo de negocio)**:
   - \`I completely understand the urgency to hit Friday's marketing launch.\`
   - \`While I see the value in shipping the new checkout flow this week...\`
2. **Concern (Nombra el riesgo con hedging estratégico, no con debilidad)**:
   - \`...my main concern is that we haven't validated offline recovery on Android 14/15 yet.\`
   - \`That said, shipping without payment retry coverage exposes us to silent charge failures.\`
3. **Evidence (Dato concreto, no opinión)**:
   - \`In our last smoke run, 3 out of 10 interrupted transactions left the UI stuck in a pending state.\`
4. **Options / Trade-off (2 caminos claros + recomendación)**:
   - \`Option A: Ship on Friday behind a feature flag at 5% rollout while we finish the edge-case suite.\`
   - \`Option B: Push the release by 24 hours so we can ship to 100% with full sign-off. I recommend Option A.\`

### 3. Conectores y Matices Clave (B2)
- **Contraste elegante**: \`While [A], [B]\` · \`That said, ...\` · \`Given that [fact], we'd be taking on [risk].\`
- **Evita sonar pasivo o inseguro**:
  - ❌ *"Maybe I think it could be a little bit risky if we release..."* (demasiado débil)
  - ✅ *"My concern is that releasing without this check introduces a high-severity regression risk."*
- **Evita sonar combativo**:
  - ❌ *"You guys added scope too late, so QA won't sign off."*
  - ✅ *"Given the late scope addition, we can either narrow the release to the core flow or extend QA sign-off by one day."*`,
          examples: [
            {
              label: "PR / Slack · Pushing Back on Late Scope Addition",
              input: "Un PM pide meter un cambio de cupones el día antes del freeze sin tiempo para regresión completa.",
              output:
                "I completely understand wanting to include the promo-code update in v4.10 for next week's campaign. That said, my concern is that the discount engine touches both cart totals and tax calculation, and we don't have enough runway to run full regression before tomorrow's freeze. We have two options: (1) ship v4.10 on schedule and push promo codes via a fast-follow patch on Monday, or (2) extend the freeze by 24 hours to cover the full payment matrix. Given the revenue risk, I'd strongly recommend Option 1.",
              note: "Alinea con la campaña, explica el blast radius técnico y entrega 2 opciones claras con recomendación.",
            },
            {
              label: "Sprint Planning · Challenging Untestable Acceptance Criteria",
              input: "Una historia dice 'la app debe cargar rápido' sin métricas ni criterios claros.",
              output:
                "While the goal of improving feed load time makes total sense, 'fast' is currently too ambiguous to sign off on objectively. Could we define a concrete threshold—for example, P95 under 1.2 seconds on a mid-tier Android device over 4G—before pulling this into the sprint? That way both Dev and QA are aligned on what 'done' looks like.",
              note: "Usa 'While...' + pregunta colaborativa + propuesta medible.",
            },
          ],
          actionableLab: {
            title: "Matriz de Pushback Diplomático (3 Escenarios de Presión)",
            durationMinutes: 25,
            stack: ["Markdown Notes", "Voice Recorder"],
            steps: [
              "Redacta una respuesta con el marco A-C-E-O para un PM que pide saltarse la regresión en Android 13 por falta de tiempo.",
              "Redacta un comentario de PR en inglés solicitando pruebas unitarias o de contrato antes de aprobar un cambio crítico en autenticación.",
              "Lee ambas respuestas en voz alta y elimina cualquier debilitador innecesario ('just', 'maybe', 'a little bit', 'I guess').",
              "Verifica que cada respuesta incluya al menos un conector B2 ('While...', 'That said...', 'Given that...') y 2 opciones de trade-off.",
            ],
            deliverable: "2 respuestas escritas (Slack + PR review) aplicando A-C-E-O con trade-offs explícitos y recomendación.",
          },
          assessmentPrompt:
            "Escenario (Slack #product-mobile): Faltan 6 horas para el release freeze de v5.2 y el Product Lead pide incluir un cambio de último minuto en el flujo de suscripción anual que aún no ha pasado por pruebas de renovación ni cancelación en iOS. Escribe tu respuesta en inglés (5–6 líneas) aplicando la fórmula A-C-E-O: valida el objetivo de negocio, expresa tu preocupación con hedging firme y evidencia de riesgo, propón dos opciones concretas (ej. feature flag o fast-follow) y cierra con tu recomendación.",
          deepContent: ENG_B2_1_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engb21-c1",
              label: "Estructura A-C-E-O y trade-offs concretos",
              weightPercent: 40,
              passingStandard:
                "Valida objetivo de negocio, expone riesgo con evidencia y ofrece 2 opciones + recomendación clara.",
              source: "CEFR B2 Negotiation",
            },
            {
              id: "engb21-c2",
              label: "Conectores B2 y hedging estratégico firme",
              weightPercent: 35,
              passingStandard:
                "Usa While/That said/Given that sin 'Although...but' ni debilitadores ('maybe', 'a little bit').",
              source: "Cambridge B2 Grammar & Pragmatics",
            },
            {
              id: "engb21-c3",
              label: "Tono colaborativo y ejecutivo",
              weightPercent: 25,
              passingStandard:
                "Firme en riesgo de ingresos/App Store sin sonar combativo ni pasivo.",
              source: "CEFR B2–C1 Register",
            },
          ],
        },
        {
          id: "eng-b2-2",
          title: "Post-Incident & Root Cause Summaries",
          subtitle: "Redactar postmortems blameless y acciones preventivas",
          cognitiveLevel: "B2+",
          objectives: [
            "Usar voz pasiva y construcciones impersonales para mantener un tono 100% blameless",
            "Distinguir con precisión entre causa raíz (root cause), factor contribuyente y acción correctiva (CAPA)",
            "Narrar líneas de tiempo de incidentes con precisión temporal (Past Simple + Past Perfect)",
          ],
          officialResources: [
            {
              title: "Google SRE Book — Postmortem Culture",
              url: "https://sre.google/sre-book/postmortem-culture/",
            },
            {
              title: "Atlassian — Incident Postmortem Templates & Best Practices",
              url: "https://www.atlassian.com/incident-management/postmortem",
            },
          ],
          theoryMarkdown: `### 1. Cultura Blameless en Inglés Técnico

Un postmortem busca arreglar **sistemas, procesos y barreras de calidad**, jamás señalar personas. Lingüísticamente, esto se logra usando **voz pasiva** y **sujetos de sistema**:

- ❌ *"John deployed the wrong config and broke iOS login for 40 minutes."*
- ✅ *"An outdated OAuth redirect URI was deployed to production, resulting in a 40-minute iOS login outage."*

### 2. Anatomía de un Post-Incident Summary (5 Bloques)

1. **Impact Summary (Qué, quién, cuánto tiempo)**:
   - \`Between 14:10 and 14:52 UTC, 18% of iOS users experienced HTTP 401 errors during checkout.\`
2. **Root Cause (La causa técnica primaria — 1–2 frases)**:
   - \`The root cause was a breaking schema change in the token-refresh response that had not been validated by contract tests.\`
3. **Contributing Factors (Por qué las defensas no lo atraparon)**:
   - \`Staging traffic did not mirror production token expiration windows, and the canary alert threshold was set too high.\`
4. **Resolution / Mitigation (Cómo se restauró el servicio)**:
   - \`Traffic was rolled back to v4.11.2 within 12 minutes of detection, immediately restoring normal login rates.\`
5. **Preventive Action Items (Owner + Fecha + Tipo)**:
   - \`Add Pact contract verification to the CI pipeline (Owner: QA Platform, Due: Oct 18).\`

### 3. Tiempos Verbales y Trampas Comunes
- **Past Perfect (\`had + participle\`)** para fallos previos al incidente: *"The schema change **had been merged** without updating the mock fixtures."*
- **Past Simple** para la secuencia del incidente: *"Alerts **fired** at 14:15 UTC, and the on-call engineer **initiated** a rollback at 14:22 UTC."*
- ❌ Confundir *symptom* con *root cause*: *"The root cause was that users couldn't log in"* → Eso es el **impacto**, no la causa raíz.
- ❌ Acciones vagas (*"Be more careful next time"*) → Siempre define un cambio sistémico verificable (*"Enforce automated schema diff checks in PRs"*).`,
          examples: [
            {
              label: "Postmortem · Executive Summary & Root Cause",
              input: "Un cambio en el campo 'price' (de número a string) tumbó el carrito en Android durante 25 minutos porque no había contract tests.",
              output:
                "**Impact:** From 09:15 to 09:40 UTC, Android clients on v4.9 experienced a 100% crash rate when opening the cart screen (~12,400 affected sessions).\n**Root Cause:** A backend deployment changed the `price` field in `/v3/cart` from a numeric value to a formatted string, triggering an unhandled deserialization exception on Android.\n**Contributing Factor:** Contract tests between the pricing service and mobile clients had not been enforced in the release pipeline.\n**Mitigation:** The backend change was rolled back at 09:38 UTC, restoring normal crash-free rates within two minutes.",
              note: "Observa voz pasiva blameless ('was rolled back', 'had not been enforced') y separación exacta entre impacto, causa raíz y factor contribuyente.",
            },
            {
              label: "Action Items · Systemic & Measurable CAPA",
              input: "Definir 2 acciones preventivas reales después del incidente anterior.",
              output:
                "**Action Items:**\n1. **Detect:** Add JSON schema backward-compatibility checks as a required CI gate on `pricing-api` PRs (Owner: Backend Lead, Due: Friday).\n2. **Prevent:** Implement defensive parsing and fallback UI state on Android cart models so malformed payloads degrade gracefully instead of crashing (Owner: Android Lead, Due: Next Sprint).",
              note: "Acciones concretas, asignables y enfocadas en sistemas (Detect / Prevent), nunca en 'revisar mejor'.",
            },
          ],
          actionableLab: {
            title: "Redacción de Postmortem Blameless de 1 Página",
            durationMinutes: 30,
            stack: ["Markdown / Confluence", "Incident Timeline Notes"],
            steps: [
              "Elige un incidente real pasado (o un escenario de fallo de push notifications en producción por certificado expirado).",
              "Redacta las 5 secciones en inglés: Impact, Root Cause, Contributing Factors, Mitigation y 2 Action Items.",
              "Audita cada oración para eliminar nombres propios o lenguaje acusatorio, reemplazándolos por voz pasiva o sujetos técnicos.",
              "Verifica el uso correcto de Past Perfect para describir condiciones que ya existían antes del incidente.",
            ],
            deliverable: "Documento breve de postmortem en inglés (180–220 palabras) 100% blameless y con 2 acciones preventivas medibles.",
          },
          assessmentPrompt:
            "Escenario (Postmortem interno en inglés): Ayer entre las 16:00 y las 16:35 UTC, el 30% de los usuarios en iOS no pudo completar pagos porque se desplegó una actualización del SDK de antifraude con una API key de sandbox en lugar de producción. Las pruebas smoke en staging pasaron porque staging usa la key de sandbox, y el monitoreo tardó 15 minutos en alertar. Redacta un Post-Incident Summary en inglés con 4 secciones claras: Impact, Root Cause, Contributing Factors y 2 Action Items preventivos (100% blameless, usando voz pasiva y Past Perfect donde corresponda).",
          deepContent: ENG_B2_2_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engb22-c1",
              label: "Tono 100% blameless (voz pasiva y sujetos técnicos)",
              weightPercent: 35,
              passingStandard:
                "Cero culpas personales; usa voz pasiva y Past Perfect para condiciones previas.",
              source: "Google SRE & CEFR B2+",
            },
            {
              id: "engb22-c2",
              label: "Separación Impact vs. Root Cause vs. Contributing Factors",
              weightPercent: 35,
              passingStandard:
                "Cuantifica impacto (30% iOS, 16:00–16:35 UTC) separado de causa raíz técnica y factores contribuyentes.",
              source: "CEFR B2+ Analytical Writing",
            },
            {
              id: "engb22-c3",
              label: "Action Items sistémicos (CAPA con Owner/Due)",
              weightPercent: 30,
              passingStandard:
                "Define 2 acciones verificables (Prevent/Detect) sin vaguedades como 'be more careful'.",
              source: "SRE Incident Management",
            },
          ],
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
            "Aplicar el principio de la pirámide invertida (BLUF: Bottom Line Up Front) para audiencia VP/C-level",
            "Cuantificar riesgo residual, blast radius y criterios objetivos de rollback en las primeras 24–48h",
            "Dominar el registro ejecutivo C1: densidad alta, cero relleno y decisión inequívoca (Go / Conditional Go / No-Go)",
          ],
          officialResources: [
            {
              title: "PlainLanguage.gov — Executive Summaries & BLUF",
              url: "https://www.plainlanguage.gov/guidelines/",
            },
            {
              title: "Google Technical Writing — Document Structure for Decision Makers",
              url: "https://developers.google.com/tech-writing/two",
            },
          ],
          theoryMarkdown: `### 1. El Estándar Ejecutivo C1: BLUF en 150 Palabras

Un VP of Engineering no lee 12 párrafos de logs para descubrir al final si el release sale o no. En comunicación ejecutiva C1, **la recomendación va en la primera línea** y cada oración justifica la decisión con señales medibles.

### 2. Plantilla Go / Conditional Go / No-Go (4 Bloques)

1. **Decision / BLUF (1 frase contundente)**:
   - \`Recommendation: **Conditional Go** for Mobile v4.12 (iOS & Android), subject to a 10% phased rollout.\`
   - \`Recommendation: **No-Go** for v4.12 until P0 crash #4812 is resolved and re-verified.\`
2. **Quality Signals (Evidencia compacta)**:
   - \`99.85% crash-free sessions across 1,200 internal beta runs; 100% pass rate on P0 checkout and auth flows.\`
3. **Residual Risk & Blast Radius (Honestidad calibrada)**:
   - \`Residual risk: Elevated P95 latency (+380 ms) on low-end Android devices (<3 GB RAM), representing ~4% of active sessions.\`
4. **Mitigation & Rollback Trigger (Criterio binario)**:
   - \`Mitigation: New image pipeline is gated behind the \`fast_img_v2\` kill switch. Automatic rollback trigger: crash-free rate drops below 99.5% or checkout error rate exceeds 0.8% within the first 24 hours.\`

### 3. Vocabulario Ejecutivo C1 & Errores a Evitar
- **Términos de precisión**: \`blast radius\`, \`phased rollout\`, \`kill switch\`, \`residual risk\`, \`rollback trigger\`, \`sign-off criteria\`.
- ❌ **Enterrar la conclusión** (*"First we tested login, then we found 3 bugs, so in conclusion I think maybe Conditional Go"*).
- ❌ **Criterios de rollback subjetivos** (*"If users complain a lot, we will rollback"*) → Usa umbrales numéricos y ventana de tiempo.
- ❌ **Exceso de jerga sin impacto** (*"NullPointerException in RecyclerView Adapter"*) → Traduce a impacto (*"Feed crash affecting 6% of Android 13 users"*).`,
          examples: [
            {
              label: "Email · Conditional Go Brief to VP of Engineering",
              input: "Recomendar Conditional Go para v4.12 con riesgo de latencia en Android low-end, feature flag y rollback automático.",
              output:
                "**Recommendation: Conditional Go** for Mobile v4.12, gated via a 10% phased rollout.\n\n**Quality Signals:** All P0 regression suites (auth, checkout, push) passed at 100% across iOS 18 and Android 15, with 99.9% crash-free sessions in Dogfood.\n\n**Residual Risk:** Low-end Android devices (<3 GB RAM, ~5% of DAU) show a +350 ms P95 latency spike on the new catalog view.\n\n**Mitigation & Rollback Criteria:** The catalog redesign is isolated behind the `catalog_v2` kill switch. We will halt rollout and revert immediately if crash-free sessions dip below 99.5% or checkout conversion drops >1.5% within 24 hours. DRI: @mobile-oncall.",
              note: "110 palabras exactas, BLUF en negrita, blast radius cuantificado (~5% DAU) y trigger binario de rollback.",
            },
            {
              label: "Slack · Decisive No-Go Brief",
              input: "Recomendar No-Go por un crash reproducible en renovación de sesión iOS y dar fecha estimada de re-evaluación.",
              output:
                "**Recommendation: No-Go** for iOS v4.13 today.\n\n**Blocking Risk:** A 100% reproducible crash occurs when resuming the app after an expired JWT token, directly impacting returning users during peak checkout hours.\n\n**Path to Green:** Engineering has isolated the race condition in `AuthSessionManager`; a hotfix build is expected by 18:00 UTC. QA will execute a targeted 90-minute verification pass and issue an updated Go/No-Go by 20:00 UTC.",
              note: "Firme, sin drama, explica el 'Path to Green' con hora exacta de re-evaluación.",
            },
          ],
          actionableLab: {
            title: "Simulación de Release Readiness Brief (Límite Estricto de 150 Palabras)",
            durationMinutes: 25,
            stack: ["Word Counter", "Release Metrics Dashboard (mock)"],
            steps: [
              "Redacta un brief de Conditional Go para un release móvil real o hipotético respetando un máximo estricto de 150 palabras.",
              "Asegúrate de incluir: decisión en la primera línea, 2 métricas de calidad, blast radius en % de usuarios, mitigación con feature flag y 2 triggers numéricos de rollback.",
              "Pasa tu borrador por una auditoría de concisión: elimina toda palabra de relleno y reemplaza frases pasivas largas por verbos de precisión ('isolated behind', 'gated via', 'revert immediately').",
              "Léelo en voz alta en menos de 60 segundos verificando cadencia ejecutiva.",
            ],
            deliverable: "1 brief ejecutivo de <=150 palabras listo para enviar a VP/Product + versión hablada de 60 segundos.",
          },
          assessmentPrompt:
            "Escenario (Email al VP of Engineering & Product Lead): Escribe un Release Readiness Brief en inglés (máximo 150 palabras) recomendando un **Conditional Go** para la versión 5.0 de la app móvil. Incluye obligatoriamente: (1) recomendación BLUF en la primera línea, (2) señales de calidad (99.8% crash-free en beta y 100% pass en pagos/login), (3) riesgo residual cuantificado (fallo intermitente en notificaciones push silenciosas en iOS 17, ~3% de usuarios activos), y (4) mitigación con rollout gradual + criterio numérico de rollback en las primeras 24 horas y DRI.",
          deepContent: ENG_C1_1_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engc11-c1",
              label: "Estructura BLUF y límite <= 150 palabras",
              weightPercent: 35,
              passingStandard:
                "Decisión Conditional Go en la primera línea con densidad C1 sin relleno y <= 150 palabras.",
              source: "CEFR C1 Executive Writing",
            },
            {
              id: "engc11-c2",
              label: "Señales de calidad y riesgo residual cuantificado",
              weightPercent: 35,
              passingStandard:
                "Reporta 99.8% crash-free, 100% pagos/login y ~3% blast radius en iOS 17.",
              source: "Google Technical Writing",
            },
            {
              id: "engc11-c3",
              label: "Mitigación, rollback numérico 24h y DRI",
              weightPercent: 30,
              passingStandard:
                "Incluye rollout gradual / kill switch, umbral binario de rollback en 24h y DRI explícito.",
              source: "CEFR C1 Decision Framing",
            },
          ],
        },
        {
          id: "eng-c1-2",
          title: "Architectural RFCs & Cross-Org Alignment",
          subtitle: "Persuadir a equipos de iOS, Android y Backend para adoptar estándares de testabilidad",
          cognitiveLevel: "C1",
          objectives: [
            "Articular trade-offs de ingeniería y costo de inacción con precisión léxica C1",
            "Anticipar objeciones de equipos hermanos (iOS, Android, Backend) antes de que frenen el RFC",
            "Cerrar propuestas con gobernanza clara: DRI, plan de adopción por fases y métricas de éxito",
          ],
          officialResources: [
            {
              title: "Google Engineering Practices — Technical Design Docs",
              url: "https://google.github.io/eng-practices/",
            },
            {
              title: "Pragmatic Engineer — Writing Effective RFCs",
              url: "https://blog.pragmaticengineer.com/scaling-engineering-teams-via-writing-things-down-rfcs/",
            },
          ],
          theoryMarkdown: `### 1. Cómo Escribir RFCs que Otros Equipos Sí Adoptan

Los RFCs de QA fallan cuando se leen como *"reglas extra que ralentizan a Dev"*. Un RFC nivel C1/Staff encuadra la propuesta como **acelerador de velocidad de entrega** y **reducción de retrabajo**.

### 2. Estructura Persuasiva de un RFC Cross-Org (5 Secciones)

1. **Problem Statement & Cost of Inaction**:
   - Cuantifica el dolor actual en horas o incidentes: \`Over the past quarter, brittle UI selectors caused 38% of CI reruns, costing ~14 engineering hours per week.\`
2. **Proposal & Non-Goals (Delimita alcance para reducir resistencia)**:
   - \`We propose enforcing stable \`testID\` / \`accessibilityIdentifier\` contracts on all interactive components.\`
   - \`Non-goal: Retrofitting legacy screens scheduled for deprecation in Q3.\`
3. **Trade-offs & Alternatives Considered (Muestra rigor de Staff Engineer)**:
   - \`We evaluated XPath-based self-healing locators, but ruled them out due to execution overhead and silent false positives.\`
4. **Anticipating Objections (Pre-emption)**:
   - \`While adding identifiers introduces ~5 minutes per PR, a lint rule + component template automates 90% of the boilerplate.\`
5. **Rollout Plan, DRI & Success Metrics**:
   - \`Phase 1 (Weeks 1–2): Checkout & Auth flows (DRI: Mobile QA). Target: reduce locator-related flakiness from 18% to <2% within 60 days.\`

### 3. Léxico C1 de Arquitectura & Alineación
- **Verbos de precisión**: \`enforce\`, \`standardize\`, \`decouple\`, \`mitigate\`, \`rule out\`, \`amortize\`, \`instrument\`.
- **Conectores de argumento avanzado**: \`Notwithstanding...\`, \`To offset this overhead...\`, \`By decoupling X from Y, we eliminate...\`.
- **Error común**: escribir un RFC sin sección **Non-Goals** ni **Trade-offs** — eso invita a debates infinitos en los comentarios del doc.`,
          examples: [
            {
              label: "RFC · Proposal & Trade-offs for Contract Testing",
              input: "Proponer Pact contract testing entre Backend y Mobile, descartando ampliar la suite E2E por lentitud y flakiness.",
              output:
                "**Problem & Cost of Inaction:** Schema drift between Backend and Mobile caused 4 P1 regressions last quarter, each requiring an emergency hotfix.\n**Proposal:** Adopt consumer-driven contract testing (Pact) as a blocking CI check for `checkout-api` and `auth-api`.\n**Alternatives Considered:** Expanding our full-stack Appium E2E suite was ruled out because it adds 25+ minutes to PR feedback loops and suffers from environment flakiness.\n**Non-Goal:** Replacing existing unit tests or covering internal admin endpoints in Phase 1.",
              note: "Compara alternativas objetivamente ('ruled out because...'), delimita Non-Goals y cuantifica el costo de inacción.",
            },
            {
              label: "RFC · Anticipating Dev Objections & Defining Success",
              input: "Responder por adelantado a la objeción de que 'esto añade fricción al PR' y cerrar con métricas y DRI.",
              output:
                "**Addressing Developer Overhead:** While authoring initial consumer contracts requires an estimated 2–3 hours per squad, the QA Platform team will provide reusable templates and pair during onboarding to amortize the setup cost.\n**Rollout & Success Metrics:** Phase 1 covers Checkout (Weeks 1–3; DRI: QA Architect & Checkout Tech Lead). Success is defined as zero schema-related production incidents and a 50% reduction in staging integration defects within one quarter.",
              note: "Usa 'amortize the setup cost', reconoce el esfuerzo real y cierra con DRI + métrica trimestral.",
            },
          ],
          actionableLab: {
            title: "Borrador de RFC Cross-Org de 1 Página (Testabilidad Móvil)",
            durationMinutes: 30,
            stack: ["Markdown / Google Docs", "Architecture Decision Record (ADR) Template"],
            steps: [
              "Define un estándar cross-org concreto (ej. `testID` obligatorio en iOS/Android, o entornos efímeros por PR para APIs móviles).",
              "Redacta las 5 secciones del RFC en inglés: Problem & Cost of Inaction, Proposal + Non-Goals, Alternatives Considered, Pre-empted Objection y Rollout/DRI/Metrics.",
              "Asegúrate de usar al menos 4 verbos de precisión C1 ('decouple', 'rule out', 'enforce', 'amortize', 'offset').",
              "Revisa el texto desde la perspectiva de un Staff iOS Engineer escéptico: ¿queda claro qué NO se le pide hacer y qué gana su equipo?",
            ],
            deliverable: "RFC conciso en inglés (220–280 palabras) listo para revisión de arquitectura entre iOS, Android y Backend.",
          },
          assessmentPrompt:
            "Escenario (RFC técnico en inglés para iOS, Android y Backend): Redacta un mini-RFC (180–240 palabras) proponiendo estandarizar `accessibilityIdentifier` / `testTag` obligatorios en todos los componentes interactivos nuevos mediante una regla de lint en CI. Tu RFC debe incluir explícitamente: (1) Problem Statement con costo de inacción cuantificado, (2) Proposal + 1 Non-Goal claro, (3) 1 alternativa descartada con su trade-off, (4) respuesta anticipada a la objeción de fricción para Devs, y (5) plan por fases con DRI y métrica de éxito.",
          deepContent: ENG_C1_2_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engc12-c1",
              label: "Cost of Inaction, Proposal y Non-Goal",
              weightPercent: 35,
              passingStandard:
                "Cuantifica el dolor actual, propone estándar CI lint y delimita al menos 1 Non-Goal.",
              source: "Google Eng Practices & CEFR C1",
            },
            {
              id: "engc12-c2",
              label: "Alternativa descartada y pre-emption de overhead",
              weightPercent: 35,
              passingStandard:
                "Descarta 1 alternativa con trade-off ('ruled out due to...') y amortiza la objeción de Dev.",
              source: "CEFR C1 Persuasive Argumentation",
            },
            {
              id: "engc12-c3",
              label: "Gobernanza (Rollout, DRI, KPI) y léxico C1",
              weightPercent: 30,
              passingStandard:
                "Cierra con fases, DRI y métrica numérica usando verbos C1 de precisión.",
              source: "CEFR C1 Lexis",
            },
          ],
        },
      ],
    },
    {
      id: "eng-immersion-toolbox",
      code: "Inmersión & Drills",
      title: "Rutinas ChatGPT Voice, Speaking Gratis, Pelis/Series & Micro-Gramática",
      description:
        "Sistema práctico de inmersión A2–C1: rutina ChatGPT Voice (4 pasos), 5 webs de speaking, películas por nivel, escritura y bloque rápido de pronunciación y vocabulario tech.",
      modules: [
        {
          id: "eng-immersion-speaking",
          title: "Rutina ChatGPT Voice (4 Pasos), 5 Webs de Speaking, Inmersión & Bloque Tech",
          subtitle: "De práctica pasiva a producción oral diaria + escritura asistida + símbolos y tiempos verbales",
          cognitiveLevel: "A2–C1",
          objectives: [
            "Ejecutar la rutina de 4 pasos con ChatGPT Voice para detectar tus 3 errores críticos de nivel cada semana",
            "Combinar las 6 webs base, 5 webs gratuitas de speaking, herramientas de escritura (DeepL/Reverso/Grammarly/Linguee) y pelis/series por nivel",
            "Dominar el bloque de precisión rápida: pronunciación -ough, símbolos tech (@ : - _ / *), 12 tiempos verbales, did vs. done y alternativas a 'very'",
          ],
          officialResources: [
            {
              title: "Cambridge Speak & Improve — Evaluación Oral con IA Gratuita",
              url: "https://speakandimprove.com/",
            },
            {
              title: "Speechace & SmallTalk2Me — Pronunciación y Speaking Gratis",
              url: "https://smalltalk2.me/",
            },
            {
              title: "Rachel's English — Fonética y Ritmo Americano",
              url: "https://rachelsenglish.com/",
            },
            {
              title: "PlayPhrase.me — Escucha Frases Reales en Películas",
              url: "https://www.playphrase.me/",
            },
            {
              title: "DeepL, Reverso Context, WordReference, Linguee & ProWritingAid",
              url: "https://www.deepl.com/",
            },
            {
              title: "7 Charlas TED sobre Aprendizaje de Idiomas (Lonsdale, Machová, Efromovich, Youlden, Doner)",
              url: "https://www.ted.com/topics/language",
            },
          ],
          theoryMarkdown: `### 1. Rutina ChatGPT Voice de 4 Pasos (Sirve para Inglés y Alemán)
1. **Activa subtítulos (CC)** en ChatGPT Voice para cruzar audio y escritura en tiempo real.
2. **Roleplay de profesor (3–6 min):** pide una conversación acotada a tu contexto real (daily standup, entrevista o vida cotidiana).
3. **Transcribe el audio** y revisa tus frases exactas.
4. **Auditoría quirúrgica:** pídele *"Lista mis Top 3 errores críticos de nivel B2/C1 y reescribe cada frase como un nativo"*.

### 2. Rutina Intensiva por 5 Habilidades + Herramientas Gratuitas
- **Ciclo intensivo:** 30 min fonética + 200–300 palabras base + 20–30 min gramática + práctica con nativos + repetición espaciada (SRS) + lectura diaria en inglés.
- **6 webs gratuitas base:** \`curso-ingles.com\`, \`sesame.com\`, \`engvid.com\`, \`playphrase.me\`, \`cambridgeenglish.org\`, \`bbc.co.uk/learningenglish\`.
- **5 webs gratis de speaking:** *Speak & Improve* (Cambridge), *Test-English*, *Speechace*, *SmallTalk2Me*, *Rachel's English*.
- **Escritura y traducción de precisión:** Reverso, WordReference, Grammarly, ProWritingAid, Thesaurus, Linguee y DeepL.

### 3. Inmersión Graduada: Pelis sin Subtítulos, Series y 7 TED Talks
- **Películas sin subtítulos por nivel:** *Finding Nemo* (**A1–A2**), *Forrest Gump* (**B1**), *The Intern* (**B2**).
- **Series de inmersión:** *Friends*, *Big Mouth*, *The Office*, *Sense8* (más aprendizaje con canciones).
- **7 TED Talks de políglotas:** Chris Lonsdale, Lydia Machová, Sid Efromovich, Marc Green, Matthew Youlden, Tim Doner y Marianna Pascal.

### 4. Bloque Rápido de Precisión (Entrevistas Tech & B1→C1)
- **Símbolos tech en voz alta:** \`@\` (*at*), \`:\` (*colon*), \`-\` (*hyphen / dash*), \`_\` (*underscore*), \`/\` (*forward slash*), \`\\\` (*backslash*), \`*\` (*asterisk*).
- **Trampa \`-ough\`:** *though* (/ðoʊ/), *through* (/θruː/), *thought* (/θɔːt/), *tough* (/tʌf/), *cough* (/kɒf/).
- **\`did\` vs. \`done\`:** \`did\` = Past Simple (*"I did the regression yesterday"*); \`done\` = Past Participle con *have/has/had/be* (*"I have already done it"*).
- **Alternativas a *"very"*:** *very fast* → \`rapid / blazing-fast\`, *very important* → \`critical / pivotal\`, *very clear* → \`crystal-clear / unambiguous\`, *very tired* → \`exhausted\`.
- **Variaciones naturales de *"How are you?"*:** *"How's it going?"*, *"How have you been?"*, *"What's new on your end?"* (y Past Tense challenge + mapa de los 12 tiempos verbales + 7 consejos B2).`,
          examples: [
            {
              label: "Dictado de Símbolos Tech en Llamada con EE.UU.",
              input: "Mi correo es qa_lead-2026@acme.io y el endpoint es /api/v2/users:sync.",
              output:
                "My email is qa underscore lead hyphen 2026 at acme dot io, and the endpoint is forward slash api forward slash v2 forward slash users colon sync.",
              note: "Dominar underscore, hyphen, colon y forward slash evita pausas incómodas en pair programming y entrevistas.",
            },
          ],
          actionableLab: {
            title: "Sesión de 20 Min: ChatGPT Voice (4 Pasos) + Dictado de Símbolos + Speak & Improve",
            durationMinutes: 20,
            stack: ["ChatGPT Voice (CC)", "Speak & Improve / PlayPhrase.me", "SRS"],
            steps: [
              "Haz 4 minutos de roleplay en ChatGPT Voice con CC activado sobre un incidente técnico o actualización de sprint.",
              "Pide al final los Top 3 errores críticos de tu nivel y guarda al menos 2 correcciones en tus tarjetas SRS.",
              "Practica en voz alta 5 frases con `did` vs. `done`, 3 palabras con `-ough` y dicta un endpoint + email usando los nombres exactos de símbolos (`@`, `_`, `-`, `:`, `/`, `*`).",
              "Reemplaza 4 combinaciones con 'very' por adjetivos precisos C1 en tu último borrador de correo usando Reverso o Thesaurus.",
            ],
            deliverable:
              "Top 3 errores detectados por ChatGPT Voice + 2 tarjetas SRS creadas + dictado fluido de símbolos tech.",
          },
          assessmentPrompt:
            "Responde en inglés natural (B2–C1): (1) Corrige y explica: 'I have did a very important deploy yesterday and checked /api_v1-test:run'. (2) Escribe 3 variaciones naturales de 'How are you?' para abrir una llamada con un colega en EE.UU. (3) Explica brevemente cómo aplicarías la rutina de 4 pasos de ChatGPT Voice esta semana.",
          deepContent: ENG_IMMERSION_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "engimm-c1",
              label: "Corrección gramatical (did/done, yesterday, C1 lexis)",
              weightPercent: 40,
              passingStandard:
                "Elimina 'have did' con 'yesterday', mejora colocación de deploy y reemplaza 'very important'.",
              source: "CEFR B2–C1 Grammar & Lexis",
            },
            {
              id: "engimm-c2",
              label: "Dictado de símbolos tech y variaciones naturales",
              weightPercent: 30,
              passingStandard:
                "Nombra correctamente forward slash, underscore, hyphen, colon y da 3 aperturas naturales.",
              source: "CEFR B2 Phonology & Pragmatics",
            },
            {
              id: "engimm-c3",
              label: "Plan accionable de rutina Voice 4 pasos + SRS",
              weightPercent: 30,
              passingStandard:
                "Explica cómo ejecutará CC, roleplay, transcripción y auditoría de Top 3 errores hacia SRS.",
              source: "Active Recall & Deliberate Practice",
            },
          ],
        },
      ],
    },
  ],
};
