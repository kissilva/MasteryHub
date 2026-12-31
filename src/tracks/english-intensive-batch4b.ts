import type { EnglishIntensiveLessonPack } from "./english-intensive-content";

export const ENGLISH_INTENSIVE_BATCH4B_BY_ID: Record<
  string,
  EnglishIntensiveLessonPack
> = {
  // ── eng-a2-2: Daily Standup & EOD Updates ───────────────────────────────────
  "eng-a2-2": {
    moduleId: "eng-a2-2",
    cefrLevel: "A2",
    topicTitle: "Daily Standup & EOD Updates (Yesterday / Today / Blockers)",
    rules: [
      "Estructura en 3 tiempos del Standup: Ayer = Past Simple ('Yesterday I finished...'); Hoy = 'going to' / 'will' / Present Continuous ('Today I'm focusing on...'); Bloqueo = Present Simple/Continuous ('I'm blocked by...').",
      "En inglés el sujeto SIEMPRE es obligatorio: nunca omitas 'I' o 'It' ('It returns 500', jamás *Returns 500*).",
      "Usa verbos de acción claros en QA: 'verify', 'log a ticket', 'retest', 'run regression', 'follow up with'.",
    ],
    exceptions: [
      "En listas breves de Slack (bullets), se admite omitir 'I' al principio de cada bullet ('- Verified login flow'), pero en habla oral de Daily Standup SIEMPRE di el sujeto completo ('Yesterday I verified...').",
      "'Today' puede combinarse con Past Simple si la parte del día ya terminó ('This morning I ran the smoke suite') o con Present Continuous si sigue en curso ('Today I'm testing checkout').",
    ],
    comparisons: [
      {
        conceptA: "Today I'm going to test payments (plan decidido)",
        conceptB: "Today I'm testing payments (plan ya en curso / agendado)",
        keyDifference:
          "Ambos son naturales en Standup; evita 'Today I test payments' (Present Simple suena a rutina repetitiva, no al plan de hoy).",
      },
      {
        conceptA: "I have a problem with staging (vago)",
        conceptB: "I'm blocked on checkout because staging returns 503 (accionable)",
        keyDifference:
          "Nombrar el flujo afectado y el error concreto permite que el equipo destrabe el bloqueo de inmediato.",
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "Yesterday I finish the login tests and today I test checkout.",
        right: "Yesterday I finished the login tests, and today I'm testing checkout.",
        whyEs: "Marca el pasado (-ed) para ayer y usa Present Continuous / going to para el plan de hoy.",
      },
      {
        wrong: "Is returning error 500 since morning.",
        right: "It has been returning a 500 error since this morning.",
        whyEs: "Falta sujeto obligatorio ('It') y falta Present Perfect Continuous con 'since'.",
      },
      {
        wrong: "I don't have blockers for now.",
        right: "No blockers on my end at the moment.",
        whyEs: "'No blockers on my end' suena mucho más natural e idiomático en equipos distribuidos.",
      },
    ],
    explainedExamples: [
      { id: "a2-2-ex1", domain: "professional_qa", sentence: "Yesterday I completed the Android login regression and logged two minor tickets.", explanationEs: "Pasado cerrado con verbos de acción claros." },
      { id: "a2-2-ex2", domain: "professional_qa", sentence: "Today I'm going to run the Appium checkout suite on iOS 18.", explanationEs: "Plan claro para hoy con 'going to'." },
      { id: "a2-2-ex3", domain: "professional_qa", sentence: "I'm currently blocked by missing test accounts in the staging database.", explanationEs: "Bloqueo específico y accionable." },
      { id: "a2-2-ex4", domain: "professional_qa", sentence: "No blockers on my side; I'll share the EOD report by 5 PM.", explanationEs: "Cierre profesional conciso." },
      { id: "a2-2-ex5", domain: "everyday_life", sentence: "Yesterday I went grocery shopping, and today I'm cooking dinner for my parents.", explanationEs: "Vida diaria: contraste ayer (Past Simple) vs. hoy (Present Continuous)." },
      { id: "a2-2-ex6", domain: "everyday_life", sentence: "This morning I dropped the kids off at school and picked up my dry cleaning.", explanationEs: "Rutina completada esta mañana → Past Simple." },
      { id: "a2-2-ex7", domain: "everyday_life", sentence: "Tonight we're going to watch the new series after dinner.", explanationEs: "Plan concreto para esta noche → 'going to'." },
      { id: "a2-2-ex8", domain: "professional_qa", sentence: "I'm following up with DevOps after standup to restart the mock server.", explanationEs: "Phasal verb natural 'follow up with' para coordinación." },
    ],
    controlledExercises: [
      { id: "a2-2-c1", type: "fill_blank", prompt: "Yesterday I ___ (verify) three bug fixes in Android.", answer: "verified", explanationEs: "'Yesterday' exige Past Simple." },
      { id: "a2-2-c2", type: "fill_blank", prompt: "Today I ___ (focus) on the payment API checks.", answer: "am focusing", explanationEs: "Plan en curso hoy → Present Continuous." },
      { id: "a2-2-c3", type: "error_correction", prompt: "Corrige: 'Is failing on iOS since 9 AM.'", answer: "It has been failing on iOS since 9 AM.", explanationEs: "Sujeto obligatorio 'It' + Present Perfect Continuous." },
      { id: "a2-2-c4", type: "error_correction", prompt: "Corrige: 'Yesterday I do the smoke tests.'", answer: "Yesterday I ran (or did) the smoke tests.", explanationEs: "Pasado simple para ayer; 'ran' es más idiomático para suites." },
      { id: "a2-2-c5", type: "fill_blank", prompt: "I'll ___ (follow) up with Backend right after the call.", answer: "follow", explanationEs: "Después de 'will' va forma base." },
      { id: "a2-2-c6", type: "contrast", prompt: "Elige: 'I ___ (logged/made) a P2 ticket in Jira.'", answer: "logged", explanationEs: "Colocación QA natural: 'log/file a ticket'." },
      { id: "a2-2-c7", type: "transformation", prompt: "Mejora: 'No problems.' → fórmula natural de Standup.", answer: "No blockers on my end.", explanationEs: "Expresión estándar en equipos ágiles." },
      { id: "a2-2-c8", type: "fill_blank", prompt: "Today I'm going to ___ (retest) the coupon fix.", answer: "retest", explanationEs: "'Going to' + forma base." },
      { id: "a2-2-c9", type: "error_correction", prompt: "Corrige: 'Today I test the new checkout screen.'", answer: "Today I'm testing (or going to test) the new checkout screen.", explanationEs: "Plan puntual de hoy → Present Continuous / going to." },
      { id: "a2-2-c10", type: "fill_blank", prompt: "Yesterday evening we ___ (buy) tickets for the concert.", answer: "bought", explanationEs: "Pasado irregular de 'buy'." },
      { id: "a2-2-c11", type: "fill_blank", prompt: "I'm blocked ___ an outdated build on TestFlight.", answer: "by", explanationEs: "'Blocked by [causa]'." },
      { id: "a2-2-c12", type: "error_correction", prompt: "Corrige: 'I finished yesterday the regression.'", answer: "I finished the regression yesterday.", explanationEs: "El marcador temporal va al final o al inicio, nunca entre verbo y objeto." },
      { id: "a2-2-c13", type: "fill_blank", prompt: "By 5 PM, I ___ (share) the final test summary.", answer: "will share", explanationEs: "Compromiso puntual → 'will + base'." },
      { id: "a2-2-c14", type: "contrast", prompt: "Elige: 'We ___ (ran/played) the Appium suite on 4 devices.'", answer: "ran", explanationEs: "En QA se dice 'run/execute a suite'." },
      { id: "a2-2-c15", type: "fill_blank", prompt: "Tonight I'm ___ (cook) pasta for the family.", answer: "cooking", explanationEs: "Plan confirmado para hoy → Present Continuous." },
    ],
    applicationExercises: [
      { id: "a2-2-app1", domain: "professional_qa", scenario: "Daily Standup de 30 segundos.", task: "Redacta tu update con 1 logro de ayer, 1 foco de hoy y 1 bloqueo claro.", modelAnswer: "Yesterday I finished the iOS login regression. Today I'm testing checkout, and I'm blocked by missing staging credentials." },
      { id: "a2-2-app2", domain: "professional_qa", scenario: "Mensaje EOD sin bloqueos.", task: "Escribe un EOD breve con 2 logros y próximo paso para mañana.", modelAnswer: "EOD: Completed Android smoke suite and retested 3 UI fixes. No blockers on my end; tomorrow I'll start payment API checks." },
      { id: "a2-2-app3", domain: "everyday_life", scenario: "Plan del día con tu pareja/familia.", task: "Cuenta qué hiciste esta mañana y qué harás hoy por la tarde.", modelAnswer: "This morning I took the car to the shop and paid the utility bills. This afternoon I'm going to pick up groceries." },
      { id: "a2-2-app4", domain: "everyday_life", scenario: "Coordinación de viaje con amigos.", task: "Reporta qué reservaste ayer y qué vas a confirmar hoy.", modelAnswer: "Yesterday I booked our rental car, and today I'm confirming the hotel check-in time." },
      { id: "a2-2-app5", domain: "professional_qa", scenario: "Seguimiento post-standup.", task: "Pide a un compañero 5 minutos después del standup para destrabar un entorno.", modelAnswer: "Hey Leo, could we sync for five minutes after standup to restart the staging mock server?" },
    ],
    readingActivities: [
      { id: "a2-2-rd1", domain: "professional_qa", title: "Slack #daily-updates Thread", passage: "Yesterday I verified the dark-mode fix on Android 15 and closed Ticket #210. Today I'm running the Appium checkout suite. Blocked by an expired TestFlight build—pinged iOS lead.", question: "What is blocking the QA engineer today?", answer: "An expired TestFlight build." },
      { id: "a2-2-rd2", domain: "everyday_life", title: "Weekend To-Do Note", passage: "Yesterday we packed the suitcases and checked the weather forecast. Today we're picking up snacks for the road trip and filling up the gas tank.", question: "Which two tasks are planned for today?", answer: "Picking up snacks for the road trip and filling up the gas tank." },
    ],
    listeningActivities: [
      { id: "a2-2-ls1", domain: "professional_qa", accent: "en-US", title: "Morning Standup (US)", audioScript: "Morning team. Yesterday I finished the Selenium profile tests and logged one layout bug. Today I'm moving on to payment retries. No blockers on my side.", question: "What is the speaker moving on to today?", answer: "Payment retries." },
      { id: "a2-2-ls2", domain: "everyday_life", accent: "en-GB", title: "Quick Call Before Dinner (UK)", audioScript: "Hi! I finished work early today, so I'm picking up fresh bread on my way home. I'll be back by six thirty.", question: "What time will the speaker be home?", answer: "By 6:30." },
    ],
    writingActivities: [
      { id: "a2-2-wr1", domain: "professional_qa", title: "Concise Slack EOD", prompt: "Write a 35-word EOD update with yesterday/today progress, one clear blocker, and next step.", minWords: 25, modelResponse: "EOD update: Yesterday I wrapped up login regression. Today I ran the Android checkout checks, but I'm blocked by a 503 error on the sandbox API. I'll follow up with Backend tomorrow morning." },
      { id: "a2-2-wr2", domain: "everyday_life", title: "Family Schedule Message", prompt: "Write a 30-word message summarizing what you finished this morning and your plan for tonight.", minWords: 22, modelResponse: "Hi! This morning I finished my errands and picked up the groceries. Tonight I'm going to cook dinner around seven and then watch the new movie with the kids." },
    ],
    speakingActivities: [
      { id: "a2-2-sp1", domain: "professional_qa", title: "30-Second Daily Standup", prompt: "Deliver a clean 30-second standup aloud without omitting subjects ('I', 'It').", timeLimitSeconds: 30, spontaneousCue: "Yesterday I... · Today I'm... · Blocked by / No blockers on my end.", modelResponse: "Hi everyone. Yesterday I verified the iOS login fix and closed two tickets. Today I'm running checkout regression in Appium. No blockers on my end." },
      { id: "a2-2-sp2", domain: "everyday_life", title: "Sharing Your Day Over Coffee", prompt: "Tell a friend in 30 seconds what you did yesterday and what you're doing later today.", timeLimitSeconds: 30, spontaneousCue: "Contrast Past Simple + Present Continuous cleanly.", modelResponse: "Yesterday I went for a long walk in the park and read a book. Today I'm meeting my sister for lunch and catching up on errands." },
    ],
    remediationDrills: [
      "Graba 3 Daily Standups de 30 s cuidando que cada frase tenga sujeto explícito ('I', 'It', 'We').",
      "Practica la posición de los adverbios de tiempo: siempre al principio o al final, nunca entre verbo y objeto.",
    ],
    srsFlashcards: [
      { front: "Corrige: 'Yesterday I finish regression and today I test checkout.'", back: "Yesterday I finished regression, and today I'm testing checkout." },
      { front: "Expresión natural para 'no tengo bloqueos' en Daily Standup", back: "No blockers on my end (at the moment)." },
    ],
  },

  // ── eng-a2-3: Everyday Small Talk & Polite Rescheduling ─────────────────────
  "eng-a2-3": {
    moduleId: "eng-a2-3",
    cefrLevel: "A2",
    topicTitle: "Everyday Small Talk, Warm Openings & Polite Rescheduling",
    rules: [
      "Small talk profesional breve (15–30 s): 'How's your week going?', 'How was your weekend?', 'Great to see you—ready to dive in?'.",
      "Reprogramación clara en 3 pasos: (1) Disculpa breve + motivo concreto, (2) Propuesta de 2 horarios alternativos con zona horaria, (3) Pregunta de confirmación ('Does either of those work for you?').",
      "Preposiciones de tiempo exactas: 'on' + día ('on Thursday'), 'at' + hora ('at 3 PM'), 'in' + mes/parte del día ('in the morning').",
    ],
    exceptions: [
      "Decimos 'in the morning / in the afternoon / in the evening', pero 'at night' y 'at noon / at midnight'.",
      "'How are you doing?' es un saludo de cortesía en inglés, no una pregunta médica literal; responde breve y positivo ('Doing well, thanks! How about you?').",
    ],
    comparisons: [
      { conceptA: "on Thursday at 3 PM", conceptB: "in the afternoon on Thursday", keyDifference: "'On' va con días concretos; 'at' con horas exactas; 'in' con partes del día." },
      { conceptA: "I can't go today, let's talk later (vago)", conceptB: "Something urgent came up—could we move this to Thursday at 10 AM or Friday at 2 PM? (profesional)", keyDifference: "Proponer dos opciones concretas evita 6 mensajes de ida y vuelta." },
    ],
    spanishSpeakerTraps: [
      { wrong: "Let's meet in Thursday at the 3 PM.", right: "Let's meet on Thursday at 3 PM.", whyEs: "Días llevan 'on' y las horas NO llevan artículo 'the'." },
      { wrong: "I have a compromise at 4 PM.", right: "I have a prior commitment (or a conflict) at 4 PM.", whyEs: "Falso amigo: 'compromise' significa acuerdo/cesión mutua, NO compromiso de agenda." },
      { wrong: "Sorry for the inconveniences.", right: "Sorry for the inconvenience.", whyEs: "'Inconvenience' suele usarse en singular en inglés estándar." },
    ],
    explainedExamples: [
      { id: "a2-3-ex1", domain: "professional_qa", sentence: "Hi Sarah, how's your week going so far?", explanationEs: "Apertura cálida y natural antes de una reunión técnica." },
      { id: "a2-3-ex2", domain: "professional_qa", sentence: "Something urgent came up with the release—could we reschedule our sync to Thursday at 11 AM EST?", explanationEs: "Motivo breve + propuesta con día, hora y zona horaria." },
      { id: "a2-3-ex3", domain: "professional_qa", sentence: "Would Tuesday at 2 PM or Wednesday morning work better for you?", explanationEs: "Dos alternativas concretas para acelerar el acuerdo." },
      { id: "a2-3-ex4", domain: "professional_qa", sentence: "Thanks for your flexibility—I'll send the updated calendar invite right away.", explanationEs: "Cierre profesional agradeciendo flexibilidad." },
      { id: "a2-3-ex5", domain: "everyday_life", sentence: "How was your weekend? Did you get a chance to relax?", explanationEs: "Small talk social amigable con colegas o amigos." },
      { id: "a2-3-ex6", domain: "everyday_life", sentence: "I'm running ten minutes late because of traffic—feel free to grab a table.", explanationEs: "Aviso puntual y cortés en encuentro cotidiano." },
      { id: "a2-3-ex7", domain: "everyday_life", sentence: "Could we push dinner back to 8 PM on Saturday?", explanationEs: "Phrasal verb natural 'push back' para posponer una hora." },
      { id: "a2-3-ex8", domain: "everyday_life", sentence: "No worries at all! Next Tuesday works great for me.", explanationEs: "Respuesta cálida aceptando una reprogramación." },
    ],
    controlledExercises: [
      { id: "a2-3-c1", type: "fill_blank", prompt: "Could we move the call ___ Thursday ___ 10 AM?", answer: "to / at", explanationEs: "'Move to [día]' y 'at [hora]'." },
      { id: "a2-3-c2", type: "fill_blank", prompt: "I'm free ___ Friday afternoon.", answer: "on", explanationEs: "Día específico + parte del día → 'on'." },
      { id: "a2-3-c3", type: "error_correction", prompt: "Corrige: 'I have a compromise at 2 PM.'", answer: "I have a prior commitment (or conflict) at 2 PM.", explanationEs: "'Compromise' es falso amigo." },
      { id: "a2-3-c4", type: "error_correction", prompt: "Corrige: 'Let's meet in Monday at the 4 PM.'", answer: "Let's meet on Monday at 4 PM.", explanationEs: "'On Monday' y 'at 4 PM' sin 'the'." },
      { id: "a2-3-c5", type: "fill_blank", prompt: "Sorry for the ___ (inconvenience/inconveniences).", answer: "inconvenience", explanationEs: "Singular natural en inglés." },
      { id: "a2-3-c6", type: "fill_blank", prompt: "How's your week ___ (go) so far?", answer: "going", explanationEs: "Small talk idiomático en Present Continuous." },
      { id: "a2-3-c7", type: "transformation", prompt: "Mejora: 'I can't meet today.' → añade 2 opciones.", answer: "Something urgent came up—could we meet tomorrow at 10 AM or Thursday at 3 PM?", explanationEs: "Siempre ofrece alternativas concretas." },
      { id: "a2-3-c8", type: "fill_blank", prompt: "Does either of those times ___ (work) for you?", answer: "work", explanationEs: "Expresión estándar para confirmar disponibilidad." },
      { id: "a2-3-c9", type: "fill_blank", prompt: "I'm ___ (run) five minutes late for the standup.", answer: "running", explanationEs: "Colocación fija: 'be running late'." },
      { id: "a2-3-c10", type: "contrast", prompt: "Elige: 'I'm available ___ (in/at) the morning, not ___ (in/at) night.'", answer: "in / at", explanationEs: "'In the morning' vs. 'at night'." },
      { id: "a2-3-c11", type: "error_correction", prompt: "Corrige: 'I will assist to the meeting tomorrow.'", answer: "I will attend the meeting tomorrow.", explanationEs: "'Attend' = asistir; 'assist' = ayudar." },
      { id: "a2-3-c12", type: "fill_blank", prompt: "Could we ___ (push) the demo back by 30 minutes?", answer: "push", explanationEs: "'Push back' = posponer." },
      { id: "a2-3-c13", type: "fill_blank", prompt: "Thanks so much for your ___ (flexibility).", answer: "flexibility", explanationEs: "Cierre cortés profesional." },
      { id: "a2-3-c14", type: "error_correction", prompt: "Corrige: 'Does Thursday is good for you?'", answer: "Does Thursday work for you? (or Is Thursday good for you?)", explanationEs: "No mezcles auxiliar 'does' con 'is'." },
      { id: "a2-3-c15", type: "fill_blank", prompt: "I'll send the updated calendar ___ (invite) now.", answer: "invite", explanationEs: "Vocabulario laboral cotidiano." },
    ],
    applicationExercises: [
      { id: "a2-3-app1", domain: "professional_qa", scenario: "Un incidente P1 te impide entrar a una entrevista técnica de práctica.", task: "Reprograma ofreciendo 2 horarios con zona horaria sin usar 'compromise'.", modelAnswer: "Hi Maya, an urgent production issue just came up. Could we reschedule our call to Thursday at 10 AM EST or Friday at 2 PM EST? Thanks for your flexibility!" },
      { id: "a2-3-app2", domain: "professional_qa", scenario: "Inicio de videollamada 1-a-1 con un Tech Lead.", task: "Escribe 2 frases de small talk cálido + transición limpia al tema técnico.", modelAnswer: "Hi Tom, how's your week going? Great to hear—ready to dive into the checkout test plan?" },
      { id: "a2-3-app3", domain: "everyday_life", scenario: "Tráfico camino a cenar con amigos.", task: "Avisa que llegas 15 minutos tarde y sugiere que pidan mesa.", modelAnswer: "Hey everyone, I'm running about 15 minutes late because of traffic. Feel free to grab a table and order drinks!" },
      { id: "a2-3-app4", domain: "everyday_life", scenario: "Cambio de cita médica o personal.", task: "Pide mover una cita del martes por la mañana al jueves por la tarde.", modelAnswer: "Hello, I have a scheduling conflict on Tuesday morning. Could we move my appointment to Thursday afternoon?" },
      { id: "a2-3-app5", domain: "professional_qa", scenario: "Confirmación de nueva hora.", task: "Acepta el cambio de horario de un colega con tono amable.", modelAnswer: "No worries at all! Thursday at 11 AM works great for me—I'll accept the updated invite." },
    ],
    readingActivities: [
      { id: "a2-3-rd1", domain: "professional_qa", title: "Calendar Reschedule Email", passage: "Hi Alex, sorry for the short notice, but a client escalation came up at 2 PM. Could we push our QA architecture sync to Thursday at 10 AM or Friday at 1 PM EST? Thanks for understanding!", question: "Why did the sender ask to reschedule?", answer: "Because a client escalation came up at 2 PM." },
      { id: "a2-3-rd2", domain: "everyday_life", title: "Text From a Friend", passage: "Hey! How was your trip to the coast? If you're free on Sunday afternoon, let's grab coffee around four and catch up!", question: "When does the friend want to meet?", answer: "On Sunday afternoon around 4 PM." },
    ],
    listeningActivities: [
      { id: "a2-3-ls1", domain: "professional_qa", accent: "en-US", title: "Opening a Zoom Call (US)", audioScript: "Hey everyone, happy Friday! How's your week been? Looks like everyone's here, so let's dive into the release checklist.", question: "What day of the week is the call taking place?", answer: "Friday." },
      { id: "a2-3-ls2", domain: "everyday_life", accent: "en-GB", title: "Moving a Dentist Appointment (UK)", audioScript: "Hi, I'm calling to reschedule my appointment on Wednesday at three. Would Thursday morning around ten thirty be available instead?", question: "What new time does the caller request?", answer: "Thursday morning around 10:30." },
    ],
    writingActivities: [
      { id: "a2-3-wr1", domain: "professional_qa", title: "Polite Reschedule Message", prompt: "Write a 35-word Slack message rescheduling a QA review due to a staging outage, offering two specific alternatives.", minWords: 28, modelResponse: "Hi Priya, sorry for the short notice—a staging outage just came up. Could we move our QA review to tomorrow at 11 AM or Thursday at 3 PM EST? Thanks so much for your flexibility!" },
      { id: "a2-3-wr2", domain: "everyday_life", title: "Catching Up & Planning Dinner", prompt: "Write a 30-word message asking a friend about their weekend and suggesting dinner on Saturday at 7 PM.", minWords: 24, modelResponse: "Hey Chris! How was your weekend? It's been a while since we caught up. Are you free for dinner on Saturday at 7 PM at that new Thai place?" },
    ],
    speakingActivities: [
      { id: "a2-3-sp1", domain: "professional_qa", title: "25-Second Warm Call Opening", prompt: "Speak aloud opening a Zoom meeting with small talk and transitioning smoothly to the agenda.", timeLimitSeconds: 25, spontaneousCue: "Greeting + 'How's your week going?' + 'Ready to dive in?'.", modelResponse: "Hi everyone, great to see you! How's your week going so far? Awesome—let's dive right into our Appium regression status." },
      { id: "a2-3-sp2", domain: "everyday_life", title: "Voice Note Running Late", prompt: "Record a 20-second voice note telling a friend you're running 10 minutes late and suggesting they start.", timeLimitSeconds: 20, spontaneousCue: "Use 'running late' and 'feel free to...'.", modelResponse: "Hey! I'm running about ten minutes late because of rain and traffic. Feel free to grab a table and order coffee—I'll be right there!" },
    ],
    remediationDrills: [
      "Practica en voz alta 5 fechas completas combinando on + día + at + hora (ej. 'on Wednesday at 2:30 PM').",
      "Sustituye 'compromise' por 'scheduling conflict / prior commitment' y 'assist' por 'attend'.",
    ],
    srsFlashcards: [
      { front: "Falso amigo: ¿cómo dices 'tengo un compromiso a las 4 PM'?", back: "I have a prior commitment / scheduling conflict at 4 PM. (Nunca 'compromise')." },
      { front: "Preposiciones de tiempo: ___ Thursday, ___ 3 PM, ___ the morning, ___ night", back: "on Thursday · at 3 PM · in the morning · at night" },
    ],
  },

  // ── eng-b1-oct5: QA Requirements Analysis in English ────────────────────────
  "eng-b1-oct5": {
    moduleId: "eng-b1-oct5",
    cefrLevel: "B1",
    topicTitle: "QA Requirements Analysis in English (Ambiguities & Clarifying Questions)",
    rules: [
      "Analiza requisitos ambiguos separando exactamente 4 categorías: (1) Ambiguities, (2) Missing Edge Cases, (3) Clarifying Questions, (4) Testable Acceptance Criteria.",
      "Regla de oro QA: NUNCA inventes reglas de negocio no escritas en el spec; conviértelas en preguntas cerradas de clarificación ('Should the system... or...?').",
      "Usa modales de especificación exactos (RFC 2119): 'must' (obligatorio), 'should' (recomendado), 'may' (opcional) y evita términos subjetivos sin métrica ('fast', 'user-friendly', 'secure').",
    ],
    exceptions: [
      "Cuando una restricción viene de regulación o seguridad estándar (ej. OWASP / PCI-DSS), puedes citarla como 'recommended industry baseline' pero aún así confirmar con Product/Security antes de convertirla en criterio bloqueante.",
      "Las preguntas de clarificación abiertas ('What happens here?') suelen recibir respuestas vagas; ofrece 2 opciones concretas ('Should we block checkout or retry silently?').",
    ],
    comparisons: [
      { conceptA: "The app should load fast (no testeable)", conceptB: "The checkout screen must render in <= 1.5s at p95 on 4G (testeable)", keyDifference: "Un requisito testeable exige umbral numérico, percentil y condición de red/dispositivo." },
      { conceptA: "Inventar una regla ('We will lock after 3 tries')", conceptB: "Preguntar al PM ('Should we lock the account after 3 or 5 failed attempts?')", keyDifference: "QA expone brechas de negocio; Product define la política oficial." },
    ],
    spanishSpeakerTraps: [
      { wrong: "The requirement doesn't specify nothing about timeouts.", right: "The requirement doesn't specify anything about timeouts.", whyEs: "El inglés rechaza doble negación ('doesn't ... nothing' → 'doesn't ... anything')." },
      { wrong: "It is missing the edge case of offline mode.", right: "The spec is missing the offline-mode edge case.", whyEs: "Sujeto claro ('The spec is missing...') en lugar de calco impersonal 'It is missing'." },
      { wrong: "We need to make a clarification about error messages.", right: "We need to clarify the expected error messages.", whyEs: "Verbo directo 'clarify' suena mucho más profesional que 'make a clarification'." },
    ],
    explainedExamples: [
      { id: "b1-oct5-ex1", domain: "professional_qa", sentence: "The spec says checkout must be 'fast', which is ambiguous without a p95 latency target.", explanationEs: "Identifica ambigüedad subjetiva con criterio técnico." },
      { id: "b1-oct5-ex2", domain: "professional_qa", sentence: "Should the app preserve the cart if the user loses connectivity during payment?", explanationEs: "Pregunta de clarificación cerrada sin inventar la regla." },
      { id: "b1-oct5-ex3", domain: "professional_qa", sentence: "Edge case missing: what happens when a coupon expires mid-checkout?", explanationEs: "Caso borde concreto que el PM debe definir." },
      { id: "b1-oct5-ex4", domain: "professional_qa", sentence: "Acceptance criterion: When the API returns 429, the client must display a retry message and disable duplicate taps.", explanationEs: "Criterio verificable con condición + comportamiento esperado." },
      { id: "b1-oct5-ex5", domain: "everyday_life", sentence: "The hotel listing says 'close to downtown', but it doesn't mention the exact walking distance.", explanationEs: "Viajes: detectar ambigüedad cotidiana igual que en un spec." },
      { id: "b1-oct5-ex6", domain: "everyday_life", sentence: "Does the warranty cover accidental water damage, or only manufacturing defects?", explanationEs: "Compras: pregunta cerrada de clarificación antes de comprar." },
      { id: "b1-oct5-ex7", domain: "everyday_life", sentence: "Before we sign the lease, could you clarify whether utilities are included in the monthly rent?", explanationEs: "Vida diaria: uso natural de 'clarify whether...'." },
      { id: "b1-oct5-ex8", domain: "professional_qa", sentence: "The spec doesn't mention anything about maximum file size or unsupported image formats.", explanationEs: "Evita doble negación ('doesn't mention anything')." },
    ],
    controlledExercises: [
      { id: "b1-oct5-c1", type: "error_correction", prompt: "Corrige: 'The spec doesn't say nothing about offline retries.'", answer: "The spec doesn't say anything about offline retries.", explanationEs: "Sin doble negación en inglés." },
      { id: "b1-oct5-c2", type: "fill_blank", prompt: "Could you ___ (clarify) whether expired tokens trigger a modal or silent refresh?", answer: "clarify", explanationEs: "'Clarify whether...' para preguntas binarias claras." },
      { id: "b1-oct5-c3", type: "contrast", prompt: "Elige el más testeable: (A) 'App loads quickly' vs (B) 'Home renders in <= 2s at p95'.", answer: "(B) Home renders in <= 2s at p95", explanationEs: "Incluye métrica medible." },
      { id: "b1-oct5-c4", type: "fill_blank", prompt: "The client ___ (must/might) reject empty passwords before calling the API.", answer: "must", explanationEs: "Regla obligatoria → 'must'." },
      { id: "b1-oct5-c5", type: "error_correction", prompt: "Corrige: 'Is missing the behavior for network timeouts.'", answer: "The spec is missing the behavior for network timeouts.", explanationEs: "Sujeto explícito 'The spec'." },
      { id: "b1-oct5-c6", type: "transformation", prompt: "Convierte en pregunta cerrada: 'Define lockout policy.'", answer: "Should we lock the account after 5 failed attempts or show a CAPTCHA?", explanationEs: "Ofrece opciones claras sin inventar reglas." },
      { id: "b1-oct5-c7", type: "fill_blank", prompt: "The acceptance criteria do not cover ___ (edge) cases like duplicate taps.", answer: "edge", explanationEs: "Terminología estándar: 'edge cases'." },
      { id: "b1-oct5-c8", type: "fill_blank", prompt: "Does the flight ticket include a carry-on bag, ___ only a personal item?", answer: "or", explanationEs: "Pregunta cerrada cotidiana." },
      { id: "b1-oct5-c9", type: "error_correction", prompt: "Corrige: 'We should make a clarification with Product.'", answer: "We should clarify this with Product.", explanationEs: "Verbo directo 'clarify'." },
      { id: "b1-oct5-c10", type: "fill_blank", prompt: "Without a numeric threshold, 'fast response' is ___ (ambiguous).", answer: "ambiguous", explanationEs: "Vocabulario de análisis de requisitos." },
      { id: "b1-oct5-c11", type: "fill_blank", prompt: "What is the expected ___ (behavior) when the user switches from Wi-Fi to 4G?", answer: "behavior", explanationEs: "Colocación QA: 'expected behavior'." },
      { id: "b1-oct5-c12", type: "contrast", prompt: "Elige: 'The form must validate email format ___ (before/after) submitting.'", answer: "before", explanationEs: "Precisión temporal en criterios de aceptación." },
      { id: "b1-oct5-c13", type: "fill_blank", prompt: "Could you confirm ___ (if/whether) partial refunds are supported?", answer: "whether", explanationEs: "'Whether' es más formal y claro en especificaciones." },
      { id: "b1-oct5-c14", type: "error_correction", prompt: "Corrige: 'There isn't no error message defined for 503.'", answer: "There isn't any error message (or There is no error message) defined for 503.", explanationEs: "Evita doble negación." },
      { id: "b1-oct5-c15", type: "fill_blank", prompt: "Before signing, let's verify all ___ (hidden) fees in the contract.", answer: "hidden", explanationEs: "Aplicación cotidiana de lectura crítica." },
    ],
    applicationExercises: [
      { id: "b1-oct5-app1", domain: "professional_qa", scenario: "Historia de usuario ambigua: 'Users should reset passwords quickly and safely.'", task: "Escribe 1 ambigüedad, 1 edge case faltante y 1 pregunta cerrada para el PM sin inventar reglas.", modelAnswer: "Ambiguity: 'quickly and safely' lacks metrics. Missing edge case: expired reset link clicked twice. Question: Should reset links expire after 15 or 30 minutes?" },
      { id: "b1-oct5-app2", domain: "professional_qa", scenario: "Requisito de carga de fotos en app móvil.", task: "Redacta 2 preguntas cerradas sobre tamaño máximo y comportamiento offline.", modelAnswer: "Could you clarify the maximum image size in MB, and whether failed uploads should retry automatically once the device reconnects?" },
      { id: "b1-oct5-app3", domain: "everyday_life", scenario: "Alquiler de auto en vacaciones.", task: "Formula 2 preguntas claras para aclarar seguros y política de combustible.", modelAnswer: "Could you clarify whether full collision coverage is included in this rate, and whether we need to return the car with a full tank?" },
      { id: "b1-oct5-app4", domain: "everyday_life", scenario: "Compra de electrodoméstico online.", task: "Pregunta al vendedor por política de devolución y costo de envío.", modelAnswer: "Does the 30-day return policy cover free return shipping, or does the buyer pay the courier fee?" },
      { id: "b1-oct5-app5", domain: "professional_qa", scenario: "Refinamiento de sprint (grooming).", task: "Reescribe 'Search must be user-friendly' en un criterio de aceptación medible.", modelAnswer: "When a user types >= 3 characters, search results must appear within 500ms at p95 and display a clear empty state if zero items match." },
    ],
    readingActivities: [
      { id: "b1-oct5-rd1", domain: "professional_qa", title: "Draft User Story · Biometric Login", passage: "Story: 'Users should log in smoothly with Face ID. If it fails, show an error.' QA Review: Missing fallback behavior after 3 failed Face ID attempts and no definition of 'smoothly'.", question: "What two gaps did QA identify without inventing business rules?", answer: "Missing fallback behavior after repeated failures and no measurable definition of 'smoothly'." },
      { id: "b1-oct5-rd2", domain: "everyday_life", title: "Gym Membership Fine Print", passage: "Promotion: 'Cancel anytime!' Footnote: 'Requires 30 days' written notice in person before the next billing cycle.'", question: "What ambiguity in the headline is contradicted by the footnote?", answer: "'Cancel anytime' omits the 30-day in-person written notice requirement." },
    ],
    listeningActivities: [
      { id: "b1-oct5-ls1", domain: "professional_qa", accent: "en-GB", title: "Sprint Grooming Clarification (UK)", audioScript: "Good catch on the offline edge case. Let's preserve the cart locally for twenty-four hours and prompt the user to revalidate prices when they reconnect.", question: "How long should the cart be preserved locally?", answer: "For 24 hours." },
      { id: "b1-oct5-ls2", domain: "everyday_life", accent: "en-US", title: "Hotel Front Desk Policy (US)", audioScript: "Free cancellation applies up to forty-eight hours before check-in. After that window, we charge the first night plus tax.", question: "When does the penalty start applying?", answer: "Within 48 hours of check-in." },
    ],
    writingActivities: [
      { id: "b1-oct5-wr1", domain: "professional_qa", title: "4-Category QA Spec Review", prompt: "Review the spec 'Users can apply promo codes easily at checkout' in 45+ words covering Ambiguity, Edge Case, Clarifying Question, and Testable Criterion.", minWords: 35, modelResponse: "Ambiguity: 'easily' is not measurable. Missing edge case: stacking two promo codes or applying an expired code. Clarifying question: Should users be limited to one promo code per order? Criterion: Invalid codes must show an inline error within 500ms without clearing the cart." },
      { id: "b1-oct5-wr2", domain: "everyday_life", title: "Clarifying a Service Quote", prompt: "Write a 35-word email asking a contractor to clarify timeline, materials included, and payment milestones.", minWords: 28, modelResponse: "Hi David, thanks for the quote. Before we proceed, could you clarify whether paint and materials are included in the total price, and whether payment is split 50% upfront and 50% upon completion?" },
    ],
    speakingActivities: [
      { id: "b1-oct5-sp1", domain: "professional_qa", title: "Grooming Call · Exposing Spec Gaps", prompt: "Speak for 45 seconds raising 2 clarifying questions about an ambiguous payment retry story.", timeLimitSeconds: 45, spontaneousCue: "Avoid inventing rules; ask 'Should the system X or Y?'.", modelResponse: "Before we estimate this story, I noticed two gaps. First, should the app retry a timed-out payment automatically or ask the user to confirm? Second, what error message should appear if the card is declined twice?" },
      { id: "b1-oct5-sp2", domain: "everyday_life", title: "Clarifying Tour Details Before Booking", prompt: "Speak for 30 seconds asking a tour agency whether transport, lunch, and entrance tickets are included.", timeLimitSeconds: 30, spontaneousCue: "Use 'Could you clarify whether...' and closed questions.", modelResponse: "Hi, before I book the day tour, could you clarify whether hotel pickup and museum tickets are included in the price, or if we pay those separately?" },
    ],
    remediationDrills: [
      "Toma 3 frases con doble negación ('doesn't have nothing') y reescríbelas con 'doesn't have anything'.",
      "Transforma 3 requisitos subjetivos ('fast', 'easy', 'secure') en criterios medibles con número y condición.",
    ],
    srsFlashcards: [
      { front: "Corrige: 'The spec doesn't say nothing about timeouts.'", back: "The spec doesn't say anything about timeouts." },
      { front: "Las 4 categorías de QA Requirements Analysis sin inventar reglas", back: "1) Ambiguities · 2) Missing Edge Cases · 3) Clarifying Questions · 4) Testable Acceptance Criteria." },
    ],
  },

  // ── eng-b1-2: Escalating Blockers Without Friction ──────────────────────────
  "eng-b1-2": {
    moduleId: "eng-b1-2",
    cefrLevel: "B1",
    topicTitle: "Escalating Blockers Without Friction (Urgency + Impact + Collaborative Tone)",
    rules: [
      "Fórmula de escalación sin fricción: (1) Impacto objetivo en negocio/release, (2) Evidencia verificable (logs, tasa de fallo, tiempo bloqueado), (3) Dueño y petición concreta con plazo ('Could we align by 3 PM?').",
      "Enfócate en el sistema y el riesgo, NUNCA en culpar personas ('The checkout endpoint returns 503', jamás *Backend broke staging again*).",
      "Usa suavizadores calibrados sin debilitar la urgencia: 'Flagging a release blocker:', 'To keep Friday's launch on track, we need...', 'Could we prioritize...'.",
    ],
    exceptions: [
      "No sobre-suavices un P1 real con frases como 'maybe a little bit of an issue' o 'sorry to bother you': mantén cortesía firme y directa.",
      "Cuando escalas a un manager o stakeholder, pon el impacto y la decisión requerida en la PRIMERA línea (BLUF).",
    ],
    comparisons: [
      { conceptA: "You guys broke staging and I can't work! (fricción)", conceptB: "Flagging a blocker: staging checkout has returned 503 since 2 PM, pausing release sign-off. Who can help restart the gateway? (colaborativo)", keyDifference: "El segundo transmite la misma urgencia con cero ataque personal y dispara acción inmediata." },
      { conceptA: "Maybe we have a small problem (demasiado débil)", conceptB: "This is a P1 release blocker affecting 100% of iOS checkout attempts (calibrado)", keyDifference: "Los datos cuantificados transmiten seriedad sin sonar agresivo." },
    ],
    spanishSpeakerTraps: [
      { wrong: "Sorry to bother you, maybe we have a little bit of a blocker.", right: "Flagging a release blocker: checkout is returning 503 and needs attention before 4 PM.", whyEs: "Evita disculparte por reportar calidad o usar debilitadores ('maybe a little bit')." },
      { wrong: "Backend didn't fix it yet so it's their fault.", right: "QA sign-off is currently blocked pending the Backend fix for Ticket #412.", whyEs: "Lenguaje neutro basado en dependencias evita defensividad." },
      { wrong: "I need you fix this urgently now.", right: "Could we prioritize this fix today so we don't slip tomorrow's release?", whyEs: "Verbo modal + impacto en la fecha compartida genera alineación." },
    ],
    explainedExamples: [
      { id: "b1-2-ex1", domain: "professional_qa", sentence: "Flagging a P1 blocker: iOS checkout crashes on 100% of retries, pausing release sign-off.", explanationEs: "Apertura BLUF con severidad, dato e impacto." },
      { id: "b1-2-ex2", domain: "professional_qa", sentence: "To keep tomorrow's release on track, we need the staging gateway restored by 3 PM.", explanationEs: "Conecta la urgencia con una meta compartida del equipo." },
      { id: "b1-2-ex3", domain: "professional_qa", sentence: "I've attached the HAR trace and Crashlytics link so Backend can reproduce this quickly.", explanationEs: "Aporta evidencia accionable en vez de solo quejarse." },
      { id: "b1-2-ex4", domain: "professional_qa", sentence: "If we can't resolve this by 4 PM, we'll need to discuss gating Apple Pay behind a feature flag.", explanationEs: "Plantea contingencia constructiva con hora límite." },
      { id: "b1-2-ex5", domain: "everyday_life", sentence: "Excuse me, our flight leaves in 40 minutes and our bags haven't been tagged yet—could someone help us?", explanationEs: "Viajes: comunicar urgencia real con calma y claridad." },
      { id: "b1-2-ex6", domain: "everyday_life", sentence: "I understand you're busy, but the leak in our apartment has gotten worse since morning—could maintenance come today?", explanationEs: "Hogar: empatía + urgencia objetiva + petición concreta." },
      { id: "b1-2-ex7", domain: "everyday_life", sentence: "Thanks for looking into this; could you confirm who will follow up by 5 PM?", explanationEs: "Servicio al cliente: pedir dueño y plazo sin agresividad." },
      { id: "b1-2-ex8", domain: "professional_qa", sentence: "Appreciate the quick turnaround—I'll retest as soon as the hotfix lands in staging.", explanationEs: "Cierre colaborativo tras destrabar un bloqueo." },
    ],
    controlledExercises: [
      { id: "b1-2-c1", type: "error_correction", prompt: "Corrige el tono: 'You broke the API and ruined my day.'", answer: "Flagging a blocker: the staging API is returning 500 errors, pausing checkout verification.", explanationEs: "Enfócate en el sistema y el impacto, no en culpar." },
      { id: "b1-2-c2", type: "fill_blank", prompt: "To keep Friday's release ___ track, we need this fix by 3 PM.", answer: "on", explanationEs: "Expresión fija: 'keep [X] on track'." },
      { id: "b1-2-c3", type: "error_correction", prompt: "Elimina debilitadores: 'Sorry to bother you, maybe there is a little bit of a crash.'", answer: "Flagging a P1 issue: the app crashes consistently on checkout.", explanationEs: "Claridad firme sin debilitadores." },
      { id: "b1-2-c4", type: "fill_blank", prompt: "QA sign-off is currently ___ (pause) pending the gateway restart.", answer: "paused", explanationEs: "Lenguaje neutro de estado." },
      { id: "b1-2-c5", type: "fill_blank", prompt: "Could we ___ (prioritize) Ticket #412 today?", answer: "prioritize", explanationEs: "Verbo profesional directo." },
      { id: "b1-2-c6", type: "transformation", prompt: "Hazlo accionable: 'Staging is broken.'", answer: "Staging checkout has returned 503 since 1 PM; logs are attached—who can help investigate?", explanationEs: "Incluye qué falla, desde cuándo, evidencia y petición." },
      { id: "b1-2-c7", type: "fill_blank", prompt: "If this isn't resolved ___ 4 PM, we'll need a fallback plan.", answer: "by", explanationEs: "'By + hora' indica fecha límite." },
      { id: "b1-2-c8", type: "error_correction", prompt: "Corrige: 'I need you fix it now.'", answer: "I need you to fix it / Could we get this fixed today?", explanationEs: "'Need someone to + verbo' o modal colaborativo." },
      { id: "b1-2-c9", type: "fill_blank", prompt: "I've ___ (attach) the video and network logs to speed up triage.", answer: "attached", explanationEs: "Evidencia lista para el equipo." },
      { id: "b1-2-c10", type: "contrast", prompt: "Elige: 'Thanks for the quick ___ (turnaround/return) on the hotfix.'", answer: "turnaround", explanationEs: "'Quick turnaround' = respuesta/entrega rápida." },
      { id: "b1-2-c11", type: "fill_blank", prompt: "Could you confirm ___ will own the rollback if errors spike?", answer: "who", explanationEs: "Claridad de responsable." },
      { id: "b1-2-c12", type: "error_correction", prompt: "Corrige: 'It is Backend's fault that QA is delayed.'", answer: "QA verification is currently blocked pending the Backend fix.", explanationEs: "Cero culpas personales." },
      { id: "b1-2-c13", type: "fill_blank", prompt: "We can either wait for the patch ___ gate the feature behind a flag.", answer: "or", explanationEs: "'Either ... or ...' para presentar opciones." },
      { id: "b1-2-c14", type: "fill_blank", prompt: "I understand you're busy, ___ this issue affects all paying customers.", answer: "but", explanationEs: "Contraste cortés y firme." },
      { id: "b1-2-c15", type: "fill_blank", prompt: "I'll retest as soon ___ the build finishes deploying.", answer: "as", explanationEs: "'As soon as' para compromiso inmediato." },
    ],
    applicationExercises: [
      { id: "b1-2-app1", domain: "professional_qa", scenario: "API de pagos caída 3 horas antes de cierre de release.", task: "Redacta una escalación en #release-war-room con impacto, evidencia, plazo y contingencia sin culpar a nadie.", modelAnswer: "Flagging a release blocker: staging payment API has returned 503 since 1 PM (HAR logs attached). To keep today's launch on track, could Backend take a look by 3 PM? Otherwise, we'll need to discuss delaying or gating checkout." },
      { id: "b1-2-app2", domain: "professional_qa", scenario: "Ticket P1 sin asignar desde ayer.", task: "Pide al Engineering Manager asignar dueño con tono colaborativo.", modelAnswer: "Hi Dana, Ticket #509 (iOS crash on token refresh) is still unassigned and blocks v4.8 sign-off. Could you help assign an owner today so we can stay on schedule?" },
      { id: "b1-2-app3", domain: "everyday_life", scenario: "Retraso urgente en aeropuerto con conexión corta.", task: "Pide asistencia prioritaria en mostrador con calma y claridad.", modelAnswer: "Excuse me, our connecting flight boards in 30 minutes and we're still waiting for our reissued boarding passes. Could someone help prioritize this so we don't miss it?" },
      { id: "b1-2-app4", domain: "everyday_life", scenario: "Corte de internet en casa trabajando remoto.", task: "Escala a soporte técnico pidiendo horario concreto de técnico.", modelAnswer: "Hi, our internet has been down since 8 AM and I have client meetings this afternoon. Could you escalate this ticket and confirm when a technician can visit today?" },
      { id: "b1-2-app5", domain: "professional_qa", scenario: "Agradecimiento tras resolución rápida.", task: "Cierra el hilo reconociendo la ayuda y confirmando retest.", modelAnswer: "Thanks for the quick turnaround, team! I'm retesting checkout now and will post sign-off within 20 minutes." },
    ],
    readingActivities: [
      { id: "b1-2-rd1", domain: "professional_qa", title: "Release War-Room Escalation", passage: "Flagging a P1 blocker: Apple Pay fails on 4 of 5 attempts on iOS 18 (video + logs in #488). To protect Friday's launch, we need a fix by 4 PM or alignment on gating Apple Pay behind a feature flag.", question: "What fallback option does QA propose if the fix isn't ready by 4 PM?", answer: "Gating Apple Pay behind a feature flag." },
      { id: "b1-2-rd2", domain: "everyday_life", title: "Property Management Escalation", passage: "Hi team, I reported the heating issue yesterday morning (Ticket #119), and temperatures drop below freezing tonight. Could you confirm a technician window before 5 PM today?", question: "What objective fact establishes the urgency?", answer: "Temperatures drop below freezing tonight and the ticket was reported yesterday morning." },
    ],
    listeningActivities: [
      { id: "b1-2-ls1", domain: "professional_qa", accent: "en-US", title: "Cross-Team Triage Call (US)", audioScript: "Thanks for flagging this early. Since checkout sign-off depends on the gateway fix, I'll pull two backend engineers onto it right now and update the channel at two thirty.", question: "What time will the speaker post an update?", answer: "At 2:30." },
      { id: "b1-2-ls2", domain: "everyday_life", accent: "en-GB", title: "Airline Desk Assistance (UK)", audioScript: "I completely understand you have a tight connection. Let me escalate this to my supervisor right away so we can get you on the next gate transfer.", question: "How does the agent handle the escalation?", answer: "By escalating immediately to their supervisor to arrange the gate transfer." },
    ],
    writingActivities: [
      { id: "b1-2-wr1", domain: "professional_qa", title: "Frictionless Slack Escalation", prompt: "Write a 45-word Slack escalation for a P1 Android crash blocking tomorrow's release, including impact, evidence, deadline, and neutral tone.", minWords: 35, modelResponse: "Flagging a P1 release blocker: Android 15 crashes 100% of the time when applying a discount code (video and logcat attached in #612). To keep tomorrow's launch on track, could Mobile prioritize this by 3 PM? Happy to pair and retest immediately." },
      { id: "b1-2-wr2", domain: "everyday_life", title: "Urgent Customer Service Escalation", prompt: "Write a 35-word message escalating a missing delivery needed for a family event tomorrow, asking for concrete confirmation.", minWords: 28, modelResponse: "Hello, my order #9920 was scheduled for yesterday and is needed for a family event tomorrow morning. Could you escalate this with the courier and confirm an exact delivery window by 4 PM today?" },
    ],
    speakingActivities: [
      { id: "b1-2-sp1", domain: "professional_qa", title: "45-Second Live Blocker Escalation", prompt: "Speak aloud in a standup escalating a staging outage without blaming anyone, giving impact and a concrete deadline.", timeLimitSeconds: 45, spontaneousCue: "Impact first → Evidence → Shared goal ('keep release on track') → Deadline.", modelResponse: "Quick escalation before we wrap up: the staging payment API has been returning 503 since 10 AM, which pauses our release sign-off. Logs are in Jira #440. To stay on track for Friday, could someone from Backend pair with me before 2 PM?" },
      { id: "b1-2-sp2", domain: "everyday_life", title: "Polite Escalation at a Hotel", prompt: "Speak for 30 seconds asking the front desk to escalate a noisy AC unit late at night.", timeLimitSeconds: 30, spontaneousCue: "Stay calm, state impact, propose 2 options (fix or room switch).", modelResponse: "Hi, I understand it's late, but the air conditioning in Room 412 is making a loud rattling noise and we can't sleep. Could maintenance check it quickly, or would it be possible to switch to another room?" },
    ],
    remediationDrills: [
      "Reescribe 3 quejas con tono defensivo en escalaciones neutrales usando 'Flagging a blocker...' y 'To keep [goal] on track...'.",
      "Elimina siempre 'sorry to bother you' y 'maybe a little bit' al reportar defectos P1.",
    ],
    srsFlashcards: [
      { front: "Fórmula de 3 pasos para escalar bloqueos sin fricción", back: "1) Impacto objetivo (BLUF) · 2) Evidencia verificable (logs/tasa) · 3) Petición concreta + plazo + contingencia." },
      { front: "Corrige: 'It is Backend's fault that QA is delayed.'", back: "QA sign-off is currently blocked pending the Backend fix for Ticket #X." },
    ],
  },
};
