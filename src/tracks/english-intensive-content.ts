import { ENGLISH_INTENSIVE_BATCH4B_BY_ID } from "./english-intensive-batch4b";
import { ENGLISH_INTENSIVE_BATCH4C_BY_ID } from "./english-intensive-batch4c";

export type IntensiveDomain = "professional_qa" | "everyday_life";

export interface ExplainedExample {
  id: string;
  domain: IntensiveDomain;
  sentence: string;
  explanationEs: string;
}

export interface ControlledExercise {
  id: string;
  type: "fill_blank" | "error_correction" | "transformation" | "contrast";
  prompt: string;
  answer: string;
  explanationEs: string;
}

export interface ApplicationExercise {
  id: string;
  domain: IntensiveDomain;
  scenario: string;
  task: string;
  modelAnswer: string;
}

export interface SkillReadingActivity {
  id: string;
  domain: IntensiveDomain;
  title: string;
  passage: string;
  question: string;
  answer: string;
}

export interface SkillListeningActivity {
  id: string;
  domain: IntensiveDomain;
  accent: "en-US" | "en-GB";
  title: string;
  audioScript: string;
  question: string;
  answer: string;
}

export interface SkillWritingActivity {
  id: string;
  domain: IntensiveDomain;
  title: string;
  prompt: string;
  minWords: number;
  modelResponse: string;
}

export interface SkillSpeakingActivity {
  id: string;
  domain: IntensiveDomain;
  title: string;
  prompt: string;
  timeLimitSeconds: number;
  spontaneousCue: string;
  modelResponse: string;
}

export interface EnglishIntensiveLessonPack {
  moduleId: string;
  cefrLevel: "A2" | "B1" | "B2" | "C1";
  topicTitle: string;
  rules: string[];
  exceptions: string[];
  comparisons: { conceptA: string; conceptB: string; keyDifference: string }[];
  spanishSpeakerTraps: { wrong: string; right: string; whyEs: string }[];
  explainedExamples: ExplainedExample[];
  controlledExercises: ControlledExercise[];
  applicationExercises: ApplicationExercise[];
  readingActivities: SkillReadingActivity[];
  listeningActivities: SkillListeningActivity[];
  writingActivities: SkillWritingActivity[];
  speakingActivities: SkillSpeakingActivity[];
  remediationDrills: string[];
  srsFlashcards: { front: string; back: string }[];
}

const ENGLISH_INTENSIVE_BATCH4A_BY_ID: Record<
  string,
  EnglishIntensiveLessonPack
> = {
  // ── PRIORITY PENDING TOPIC: eng-b1-0 (Past Simple vs. Past Continuous) ──────
  "eng-b1-0": {
    moduleId: "eng-b1-0",
    cefrLevel: "B1",
    topicTitle: "Past Simple vs. Past Continuous (Narración de Incidentes y Vida Cotidiana)",
    rules: [
      "Past Simple (V-ed / irregular): acciones terminadas en un momento concreto del pasado, secuencias rápidas de eventos y eventos que interrumpen.",
      "Past Continuous (was/were + V-ing): acciones en progreso en un momento específico del pasado, telón de fondo de una historia y dos acciones simultáneas largas con 'while'.",
      "Interrupción clásica: [While + Past Continuous], [Past Simple] — o — [Past Continuous] + [when + Past Simple].",
      "REGLA CERO-TOLERANCIA: JAMÁS combinar 'was/were' con un verbo en Past Simple ('was ran', 'were went', 'was tested' en voz activa). Después de was/were siempre va V-ing en Past Continuous.",
    ],
    exceptions: [
      "Stative verbs (know, believe, want, need, own, understand, remember, seem) normalmente NO usan Past Continuous incluso si describen un estado prolongado ('I knew the token was expired', nunca *I was knowing*).",
      "Acciones cortas instantáneas (crash, drop, arrive, realize, click) suelen ir en Past Simple porque ocurren en un punto y no como proceso de fondo.",
      "Voz pasiva en pasado ('The build was deployed by CI') usa was/were + participio pasado (V3) y NO es Past Continuous; el sujeto recibe la acción, no la ejecuta.",
    ],
    comparisons: [
      {
        conceptA: "Past Simple (I tested the build)",
        conceptB: "Past Continuous (I was testing the build)",
        keyDifference:
          "Past Simple presenta la prueba como hecho completado; Past Continuous abre la escena 'en medio de la acción' para mostrar contexto o interrupción.",
      },
      {
        conceptA: "While + Past Continuous",
        conceptB: "When + Past Simple",
        keyDifference:
          "'While' introduce la acción larga en progreso; 'when' suele introducir el evento puntual que interrumpe.",
      },
      {
        conceptA: "Two sequential Past Simple actions",
        conceptB: "Two simultaneous Past Continuous actions",
        keyDifference:
          "'I clicked pay and the app crashed' (primero 1, luego 2) vs. 'While I was running iOS tests, Ana was checking backend logs' (ambas al mismo tiempo).",
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "I was ran the Appium suite when the API crashed.",
        right: "I was running the Appium suite when the API crashed.",
        whyEs: "Nunca combines was/were con Past Simple; Past Continuous exige siempre V-ing.",
      },
      {
        wrong: "I was knowing that staging had an issue.",
        right: "I knew that staging had an issue.",
        whyEs: "'Know' es verbo de estado (stative) y rechaza forma continua.",
      },
      {
        wrong: "During I was driving to the airport, it started raining.",
        right: "While I was driving to the airport, it started raining.",
        whyEs: "'During' va seguido de sustantivo (during the flight); ante cláusula con sujeto+verbo se usa 'while'.",
      },
      {
        wrong: "When the bug appeared, I was reproduce it twice.",
        right: "When the bug appeared, I reproduced it twice.",
        whyEs: "Acción secuencial completada después del evento → Past Simple, y nunca 'was + infinitivo'.",
      },
    ],
    explainedExamples: [
      {
        id: "b1-0-ex1",
        domain: "professional_qa",
        sentence: "While I was running the Appium checkout suite on iOS 18, the staging API returned 503.",
        explanationEs: "Acción larga en progreso (was running) interrumpida por un fallo puntual (returned).",
      },
      {
        id: "b1-0-ex2",
        domain: "professional_qa",
        sentence: "We were investigating a memory leak in Android when the CI runner timed out.",
        explanationEs: "Telón de fondo (were investigating) + interrupción exacta introducida por 'when' (timed out).",
      },
      {
        id: "b1-0-ex3",
        domain: "professional_qa",
        sentence: "While QA was validating the hotfix, DevOps was monitoring Crashlytics in real time.",
        explanationEs: "Dos acciones prolongadas ocurriendo simultáneamente con 'while'.",
      },
      {
        id: "b1-0-ex4",
        domain: "professional_qa",
        sentence: "I reproduced the bug, captured the HAR logs, and filed a P1 ticket in Jira.",
        explanationEs: "Secuencia rápida de tres acciones terminadas → todas en Past Simple.",
      },
      {
        id: "b1-0-ex5",
        domain: "professional_qa",
        sentence: "At 3:15 PM yesterday, the Selenium grid was still executing the payment regression.",
        explanationEs: "Momento exacto del pasado con acción en progreso → Past Continuous.",
      },
      {
        id: "b1-0-ex6",
        domain: "everyday_life",
        sentence: "We were walking to the boarding gate when the airline announced a gate change.",
        explanationEs: "Viajes: acción en curso (were walking) interrumpida por el anuncio (announced).",
      },
      {
        id: "b1-0-ex7",
        domain: "everyday_life",
        sentence: "While my kids were watching a movie, I cooked dinner and answered two messages.",
        explanationEs: "Familia: acción de fondo continua + acciones completadas en paralelo.",
      },
      {
        id: "b1-0-ex8",
        domain: "everyday_life",
        sentence: "I tried on two jackets, checked the price, and bought the blue one.",
        explanationEs: "Compras: cadena secuencial de hechos terminados → Past Simple.",
      },
      {
        id: "b1-0-ex9",
        domain: "everyday_life",
        sentence: "It was raining heavily when we left the theater, so we ordered a cab.",
        explanationEs: "Entretenimiento/clima: atmósfera de fondo (was raining) + eventos puntuales (left, ordered).",
      },
      {
        id: "b1-0-ex10",
        domain: "professional_qa",
        sentence: "I knew the sandbox token was expired, so I refreshed it before rerunning the suite.",
        explanationEs: "Excepción de verbo de estado: 'knew' en Past Simple (nunca *was knowing*).",
      },
    ],
    controlledExercises: [
      { id: "b1-0-c1", type: "fill_blank", prompt: "While I ___ (run) the Appium tests, the emulator froze.", answer: "was running", explanationEs: "Acción en progreso interrumpida → was + V-ing." },
      { id: "b1-0-c2", type: "fill_blank", prompt: "The pipeline ___ (fail) while the team was deploying the mock server.", answer: "failed", explanationEs: "Evento puntual que interrumpe → Past Simple." },
      { id: "b1-0-c3", type: "error_correction", prompt: "Corrige: 'Yesterday I was ran the login suite when it crashed.'", answer: "Yesterday I was running the login suite when it crashed.", explanationEs: "Elimina 'was + pasado'; usa 'was running'." },
      { id: "b1-0-c4", type: "error_correction", prompt: "Corrige: 'They were went to the hotel when the taxi stopped.'", answer: "They were going to the hotel when the taxi stopped.", explanationEs: "Past Continuous usa 'were going', jamás 'were went'." },
      { id: "b1-0-c5", type: "fill_blank", prompt: "At 9 PM last night, we ___ (have) dinner with my parents.", answer: "were having", explanationEs: "Acción en progreso en una hora exacta pasada." },
      { id: "b1-0-c6", type: "fill_blank", prompt: "I ___ (know) the endpoint was down before the standup started.", answer: "knew", explanationEs: "'Know' es stative verb → Past Simple." },
      { id: "b1-0-c7", type: "contrast", prompt: "Elige: 'I ___ (open) Jira, ___ (attach) the video, and ___ (ping) the tech lead.'", answer: "opened / attached / pinged", explanationEs: "Tres pasos secuenciales terminados → Past Simple." },
      { id: "b1-0-c8", type: "fill_blank", prompt: "While Ana ___ (review) the PR, Carlos ___ (fix) the flaky locator.", answer: "was reviewing / was fixing", explanationEs: "Dos acciones largas simultáneas → Past Continuous en ambas." },
      { id: "b1-0-c9", type: "error_correction", prompt: "Corrige: 'During I was waiting at Gate 12, my flight got delayed.'", answer: "While I was waiting at Gate 12, my flight got delayed.", explanationEs: "Usa 'while' delante de sujeto + verbo." },
      { id: "b1-0-c10", type: "transformation", prompt: "Une con 'when': (1) I was testing Apple Pay. (2) The app crashed.", answer: "I was testing Apple Pay when the app crashed.", explanationEs: "Past Continuous + when + Past Simple." },
      { id: "b1-0-c11", type: "transformation", prompt: "Une con 'while': (1) We were shopping at the mall. (2) We met an old friend.", answer: "While we were shopping at the mall, we met an old friend.", explanationEs: "While + Past Continuous, Past Simple." },
      { id: "b1-0-c12", type: "fill_blank", prompt: "What ___ you ___ (do) when the production alert went off?", answer: "were / doing", explanationEs: "Pregunta en Past Continuous sobre acción en progreso." },
      { id: "b1-0-c13", type: "error_correction", prompt: "Corrige: 'I was not understand why the API returned 500.'", answer: "I did not understand why the API returned 500.", explanationEs: "'Understand' es stative verb y negación en Past Simple usa 'did not + base'." },
      { id: "b1-0-c14", type: "fill_blank", prompt: "She ___ (drop) her phone while she ___ (get) off the train.", answer: "dropped / was getting", explanationEs: "Acción instantánea (dropped) durante acción en curso (was getting)." },
      { id: "b1-0-c15", type: "contrast", prompt: "Distingue: 'The hotfix ___ (deploy) at 4 PM' (voz pasiva) vs 'CI ___ (deploy) the build at 4 PM' (en progreso).", answer: "was deployed / was deploying", explanationEs: "Voz pasiva (was + V3) vs Past Continuous activo (was + V-ing)." },
      { id: "b1-0-c16", type: "error_correction", prompt: "Corrige: 'We were tested the new checkout flow all afternoon yesterday.'", answer: "We were testing the new checkout flow all afternoon yesterday.", explanationEs: "Voz activa en progreso exige 'were testing'." },
    ],
    applicationExercises: [
      {
        id: "b1-0-app1",
        domain: "professional_qa",
        scenario: "Incidente en vivo durante pruebas móviles con Appium.",
        task: "Escribe 3 frases narrando qué suite estabas corriendo, qué error la interrumpió y qué dos acciones hiciste inmediatamente después.",
        modelAnswer: "While I was running the iOS checkout suite in Appium, the payment sandbox threw a 503 error. I captured the device logs and notified Backend in Slack.",
      },
      {
        id: "b1-0-app2",
        domain: "professional_qa",
        scenario: "Trabajo paralelo en release day.",
        task: "Describe 2 acciones simultáneas (QA + DevOps) usando 'while' + Past Continuous en ambas cláusulas.",
        modelAnswer: "While I was verifying the Android push notifications, DevOps was scaling the staging database cluster.",
      },
      {
        id: "b1-0-app3",
        domain: "everyday_life",
        scenario: "Contratiempo en un viaje al aeropuerto.",
        task: "Cuenta en 2–3 frases qué estabas haciendo cuando recibiste una notificación de cambio de puerta y cómo reaccionaste.",
        modelAnswer: "I was buying coffee near Gate 8 when I received an alert about a gate change. I grabbed my backpack and walked quickly to Gate 18.",
      },
      {
        id: "b1-0-app4",
        domain: "everyday_life",
        scenario: "Noche de cine en familia.",
        task: "Describe una interrupción cotidiana (llamada, lluvia o corte de luz) usando Past Continuous + Past Simple.",
        modelAnswer: "We were watching the final scene of the movie when the power went out, so we lit candles and talked for an hour.",
      },
      {
        id: "b1-0-app5",
        domain: "professional_qa",
        scenario: "Retrospectiva de bug intermitente.",
        task: "Usa un verbo de estado ('knew' o 'realized') junto a Past Continuous para explicar cuándo detectaste la causa raíz.",
        modelAnswer: "While we were replaying the failed Selenium trace, I realized the test user already had an expired session token.",
      },
      {
        id: "b1-0-app6",
        domain: "everyday_life",
        scenario: "Conversación social de lunes por la mañana.",
        task: "Resume tu fin de semana combinando 1 escena en progreso y 2 acciones completadas.",
        modelAnswer: "On Saturday afternoon, while my kids were playing soccer in the park, I caught up with an old friend and we grabbed lunch nearby.",
      },
    ],
    readingActivities: [
      {
        id: "b1-0-rd1",
        domain: "professional_qa",
        title: "Postmortem Clip · Checkout Outage on Release Eve",
        passage:
          "At 4:10 PM, QA engineers were running the final Appium smoke suite on iOS 18 while Backend was migrating rate-limit rules in staging. Suddenly, checkout requests started timing out. Because QA was recording network traces in real time, the team isolated the misconfigured rule in twelve minutes and restored staging.",
        question: "Why was the team able to isolate the root cause in only twelve minutes?",
        answer: "Because QA was already recording network traces in real time while the outage occurred.",
      },
      {
        id: "b1-0-rd2",
        domain: "everyday_life",
        title: "Weekend Travel Note · Missed Train Recovery",
        passage:
          "We were standing in line for coffee at the station when the departure board suddenly flashed 'Final Call' for Platform 4. We left the line, ran down the stairs, and boarded the train ten seconds before the doors closed.",
        question: "Which action was already in progress before the departure board changed?",
        answer: "They were standing in line for coffee at the station.",
      },
    ],
    listeningActivities: [
      {
        id: "b1-0-ls1",
        domain: "professional_qa",
        accent: "en-US",
        title: "QA Standup Update (US)",
        audioScript:
          "Yesterday afternoon I was executing the Selenium regression for coupon codes when the sandbox gateway restarted unexpectedly. I waited five minutes, reran the failed specs, and confirmed everything passed.",
        question: "What interrupted the Selenium regression, and what did the engineer do right after?",
        answer: "The sandbox gateway restarted unexpectedly; the engineer waited five minutes, reran the failed specs, and confirmed they passed.",
      },
      {
        id: "b1-0-ls2",
        domain: "everyday_life",
        accent: "en-GB",
        title: "Catching Up With a Friend (UK)",
        audioScript:
          "You won't believe what happened on Sunday. While we were having lunch outside near the river, a massive storm rolled in out of nowhere. Everyone grabbed their plates and rushed inside the café.",
        question: "What were they doing when the storm arrived?",
        answer: "They were having lunch outside near the river.",
      },
    ],
    writingActivities: [
      {
        id: "b1-0-wr1",
        domain: "professional_qa",
        title: "Slack Incident Timeline",
        prompt: "Write a 40-word Slack incident summary describing what QA was testing when staging failed, what DevOps was doing in parallel, and the final outcome.",
        minWords: 30,
        modelResponse:
          "Quick incident summary: While I was running the Android checkout suite in Appium, the staging payment API returned 503 errors. While I was collecting HAR logs, DevOps was restarting the gateway. We reran the suite at 3:30 PM and all checks passed.",
      },
      {
        id: "b1-0-wr2",
        domain: "everyday_life",
        title: "Travel Story Message",
        prompt: "Write a short message (35+ words) to a friend about an unexpected moment during a recent trip using at least 2 Past Continuous and 2 Past Simple verbs.",
        minWords: 30,
        modelResponse:
          "On our last trip, we were walking through the old market when it suddenly started pouring. While we were waiting under a bakery awning, we smelled fresh croissants, went inside, and ended up having the best breakfast of the trip.",
      },
    ],
    speakingActivities: [
      {
        id: "b1-0-sp1",
        domain: "professional_qa",
        title: "QA Interview · 'Tell Me About an Unexpected Release Blocker'",
        prompt: "Speak for 60 seconds narrating an incident using Past Continuous for context and Past Simple for actions and resolution.",
        timeLimitSeconds: 60,
        spontaneousCue: "Zero 'was/were + past verb'; anchor with 'While we were...' and 'When X happened, I...'.",
        modelResponse:
          "Right before our v4.2 release, while I was running the iOS regression suite, the login screen froze after token refresh. I isolated the steps, shared the Crashlytics trace with mobile devs, and we verified the fix within two hours.",
      },
      {
        id: "b1-0-sp2",
        domain: "everyday_life",
        title: "Social Small Talk · Unexpected Weekend Moment",
        prompt: "Speak for 45 seconds describing a funny or surprising interruption from your weekend.",
        timeLimitSeconds: 45,
        spontaneousCue: "Open with 'While I was...' and finish with two clear Past Simple actions.",
        modelResponse:
          "While I was cooking pasta on Sunday, my neighbor knocked on the door with a lost puppy. We checked its collar, called the owner, and reunited them ten minutes later.",
      },
    ],
    remediationDrills: [
      "Reescribe en voz alta 5 frases empezando por 'While I was [V-ing]...' y terminando con ', [evento puntual en Past Simple]'.",
      "Audita tus últimos 3 mensajes en inglés buscando la secuencia prohibida 'was/were + verbo terminado en -ed o pasado irregular'.",
    ],
    srsFlashcards: [
      {
        front: "Corrige el error crítico: 'While I was ran the suite, the API crashed.'",
        back: "While I was running the suite, the API crashed. (Past Continuous = was/were + V-ing).",
      },
      {
        front: "¿Por qué 'I was knowing the token expired' es incorrecto?",
        back: "'Know' es un verbo de estado (stative) → usa Past Simple: 'I knew the token was expired.'",
      },
    ],
  },

  // ── PRIORITY CORE MODULE: eng-b1-1 (Async EOD Updates & Present Perfect vs Past Simple) ──
  "eng-b1-1": {
    moduleId: "eng-b1-1",
    cefrLevel: "B1",
    topicTitle: "Async EOD Updates, Escalations & Present Perfect vs. Past Simple",
    rules: [
      "Present Perfect (have/has + V3): acciones recientes con impacto presente, progreso acumulado sin fecha cerrada ('I have completed 80% of the regression') o duración hasta hoy ('has been returning 503 since 2 PM').",
      "Past Simple: acciones atadas a un marcador temporal cerrado ('yesterday', 'at 2 PM', 'last sprint', 'two hours ago').",
      "Preposiciones exactas en QA: 'blocked by', 'depend on', 'access to', 'impact on', 'aligned with'.",
    ],
    exceptions: [
      "Con 'since + punto de inicio' o 'for + duración hasta ahora', el inglés exige Present Perfect (Simple o Continuous), nunca Present Simple ('The API has been down since 2 PM', nunca *is down since 2 PM*).",
      "En inglés estadounidense cotidiano, 'just / already / yet' a veces aparecen con Past Simple ('Did you deploy yet?'), pero en comunicación internacional formal Present Perfect ('Have you deployed yet?') es siempre el estándar más seguro.",
    ],
    comparisons: [
      {
        conceptA: "I finished the login suite yesterday (Past Simple)",
        conceptB: "I have finished the login suite (Present Perfect)",
        keyDifference:
          "Past Simple ubica el hecho en un tiempo cerrado ('yesterday'); Present Perfect resalta que el resultado está listo AHORA para el equipo.",
      },
      {
        conceptA: "for + duration (for two hours)",
        conceptB: "since + starting point (since 2 PM)",
        keyDifference:
          "'For' mide cantidad de tiempo; 'since' marca el instante exacto de inicio.",
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "The staging API is returning 503 since 2 PM.",
        right: "The staging API has been returning 503 since 2 PM.",
        whyEs: "En español decimos 'está devolviendo desde las 2', pero en inglés una acción que empezó en el pasado y sigue ahora requiere Present Perfect Continuous.",
      },
      {
        wrong: "The release depends of DevOps.",
        right: "The release depends on DevOps.",
        whyEs: "'Depend' siempre rige la preposición 'on', nunca 'of'.",
      },
      {
        wrong: "Yesterday I have logged two bugs.",
        right: "Yesterday I logged two bugs.",
        whyEs: "'Yesterday' cierra el tiempo pasado → Past Simple obligatorio.",
      },
    ],
    explainedExamples: [
      { id: "b1-1-ex1", domain: "professional_qa", sentence: "I have completed the Android login regression and logged two minor UI bugs.", explanationEs: "Resultado listo ahora sin marcador cerrado → Present Perfect." },
      { id: "b1-1-ex2", domain: "professional_qa", sentence: "The payment sandbox has been returning 503 errors since 2 PM.", explanationEs: "Bloqueo iniciado a las 2 PM que continúa activo → Present Perfect Continuous + since." },
      { id: "b1-1-ex3", domain: "professional_qa", sentence: "Yesterday I paired with Backend to reproduce the token timeout.", explanationEs: "'Yesterday' obliga a usar Past Simple." },
      { id: "b1-1-ex4", domain: "professional_qa", sentence: "We have been waiting for staging credentials for three hours.", explanationEs: "Duración acumulada hasta ahora → for + Present Perfect Continuous." },
      { id: "b1-1-ex5", domain: "everyday_life", sentence: "Have you booked the flights for our summer trip yet?", explanationEs: "Viajes: pregunta sobre tarea esperada hasta ahora → Present Perfect + yet." },
      { id: "b1-1-ex6", domain: "everyday_life", sentence: "I bought the concert tickets last Friday before they sold out.", explanationEs: "Entretenimiento: 'last Friday' es tiempo cerrado → Past Simple." },
      { id: "b1-1-ex7", domain: "everyday_life", sentence: "We have lived in this neighborhood for five years and love the local cafés.", explanationEs: "Familia/vida diaria: duración hasta el presente → Present Perfect + for." },
      { id: "b1-1-ex8", domain: "professional_qa", sentence: "QA sign-off depends on fixing the P1 checkout crash in staging.", explanationEs: "Preposición exacta 'depends on' en escalación técnica." },
    ],
    controlledExercises: [
      { id: "b1-1-c1", type: "fill_blank", prompt: "The staging endpoint ___ (return) 503 errors since 10 AM.", answer: "has been returning", explanationEs: "Acción continua desde un punto pasado hasta ahora." },
      { id: "b1-1-c2", type: "fill_blank", prompt: "Last week we ___ (migrate) our Appium suite to Xcode 16.", answer: "migrated", explanationEs: "'Last week' es tiempo cerrado → Past Simple." },
      { id: "b1-1-c3", type: "error_correction", prompt: "Corrige: 'The build is failing since two hours.'", answer: "The build has been failing for two hours.", explanationEs: "Present Perfect Continuous + 'for' para duración." },
      { id: "b1-1-c4", type: "error_correction", prompt: "Corrige: 'Our timeline depends of the API fix.'", answer: "Our timeline depends on the API fix.", explanationEs: "'Depend on', nunca 'depend of'." },
      { id: "b1-1-c5", type: "fill_blank", prompt: "I ___ already ___ (attach) the Crashlytics logs to Jira.", answer: "have / attached", explanationEs: "Resultado completado relevante ahora." },
      { id: "b1-1-c6", type: "contrast", prompt: "Elige for/since: 'We have tested this feature ___ Monday / ___ three days.'", answer: "since / for", explanationEs: "Since = punto inicial; for = duración." },
      { id: "b1-1-c7", type: "error_correction", prompt: "Corrige: 'Yesterday I have attended the release sync.'", answer: "Yesterday I attended the release sync.", explanationEs: "'Yesterday' exige Past Simple." },
      { id: "b1-1-c8", type: "fill_blank", prompt: "___ you ___ (receive) access to the staging environment yet?", answer: "Have / received", explanationEs: "Pregunta con 'yet' → Present Perfect." },
      { id: "b1-1-c9", type: "transformation", prompt: "Pasa a Present Perfect: 'I finished 90% of the regression.' (enfatizando estado actual)", answer: "I have finished 90% of the regression.", explanationEs: "Conecta avance acumulado con el presente." },
      { id: "b1-1-c10", type: "fill_blank", prompt: "We are currently blocked ___ a missing feature flag in staging.", answer: "by", explanationEs: "Colocación pasiva estándar: 'blocked by'." },
      { id: "b1-1-c11", type: "fill_blank", prompt: "She ___ (buy) a new suitcase two days ago.", answer: "bought", explanationEs: "'Two days ago' → Past Simple." },
      { id: "b1-1-c12", type: "error_correction", prompt: "Corrige: 'I work in mobile QA since 2020.'", answer: "I have worked (or have been working) in mobile QA since 2020.", explanationEs: "Duración hasta hoy requiere Present Perfect." },
      { id: "b1-1-c13", type: "fill_blank", prompt: "They ___ (not/deploy) the hotfix yet.", answer: "haven't deployed", explanationEs: "Negación con 'yet' → Present Perfect." },
      { id: "b1-1-c14", type: "contrast", prompt: "Elige: 'Did you ___ (make/ask) a question during the demo?'", answer: "ask", explanationEs: "Colocación natural: 'ask a question', nunca 'make a question'." },
      { id: "b1-1-c15", type: "fill_blank", prompt: "We have been waiting for the refund ___ last Tuesday.", answer: "since", explanationEs: "'Last Tuesday' es punto de inicio → since." },
    ],
    applicationExercises: [
      { id: "b1-1-app1", domain: "professional_qa", scenario: "EOD update en Slack #mobile-qa.", task: "Redacta 3 bullets: qué completaste hoy (Present Perfect), qué fallo viste ayer (Past Simple) y qué te bloquea desde las 2 PM.", modelAnswer: "EOD: I have completed Android login regression. Yesterday I logged 2 minor UI bugs. Currently blocked by staging checkout returning 503 since 2 PM." },
      { id: "b1-1-app2", domain: "professional_qa", scenario: "Escalación de dependencia a DevOps.", task: "Pide apoyo usando 'depends on' y 'has been failing for...'.", modelAnswer: "Hi DevOps, our release sign-off depends on the staging mock gateway, which has been failing for three hours. Could you take a look?" },
      { id: "b1-1-app3", domain: "everyday_life", scenario: "Planificación de viaje familiar.", task: "Escribe 2 frases: 1 cosa que ya reservaste (Present Perfect) y 1 que compraste ayer (Past Simple).", modelAnswer: "I have already booked the hotel for our trip, and yesterday I bought the train tickets online." },
      { id: "b1-1-app4", domain: "everyday_life", scenario: "Seguimiento de envío de compra.", task: "Reclama amablemente a soporte porque tu pedido lleva retrasado desde el lunes.", modelAnswer: "Hello, my order #8421 has been delayed since Monday. Could you share an updated delivery estimate?" },
      { id: "b1-1-app5", domain: "professional_qa", scenario: "Resumen de progreso semanal para PM.", task: "Combina Present Perfect ('have automated') con un logro puntual de la semana pasada ('last week we reduced').", modelAnswer: "We have automated 15 checkout journeys this sprint. Last week we reduced CI execution time by 30%." },
    ],
    readingActivities: [
      {
        id: "b1-1-rd1",
        domain: "professional_qa",
        title: "Async Release Channel Update",
        passage:
          "Hi team, we have verified all iOS payment flows and closed four P2 defects. However, the staging webhook service has been timing out since 11:30 AM, so final sign-off depends on Backend restoring the queue.",
        question: "Why hasn't final QA sign-off been granted yet?",
        answer: "Because the staging webhook service has been timing out since 11:30 AM and Backend must restore the queue.",
      },
      {
        id: "b1-1-rd2",
        domain: "everyday_life",
        title: "Family Group Chat · Dinner Plans",
        passage:
          "I have already picked up the dessert from the bakery, and Mom called ten minutes ago to say she's on her way. Have you set the table yet?",
        question: "Which action happened at a specific past time?",
        answer: "Mom called ten minutes ago.",
      },
    ],
    listeningActivities: [
      {
        id: "b1-1-ls1",
        domain: "professional_qa",
        accent: "en-GB",
        title: "End-of-Day Voice Note (UK)",
        audioScript:
          "Quick voice update before I log off: I've wrapped up the Selenium smoke suite and raised two minor tickets. The API sandbox has been down for two hours, so I'll resume checkout tests first thing tomorrow.",
        question: "How long has the API sandbox been down?",
        answer: "For two hours.",
      },
      {
        id: "b1-1-ls2",
        domain: "everyday_life",
        accent: "en-US",
        title: "Checking In Before a Flight (US)",
        audioScript:
          "Hey, I've already checked in online and downloaded our boarding passes. Yesterday I confirmed the airport shuttle for 6 AM, so we're all set.",
        question: "What did the speaker confirm yesterday?",
        answer: "The airport shuttle for 6 AM.",
      },
    ],
    writingActivities: [
      {
        id: "b1-1-wr1",
        domain: "professional_qa",
        title: "Structured EOD Update + Escalation",
        prompt: "Write a 40-word EOD update combining Present Perfect (completed today), Past Simple (closed yesterday), and Present Perfect Continuous (active blocker with 'since').",
        minWords: 30,
        modelResponse:
          "EOD Update: I have completed the iOS profile regression and verified the accessibility fixes. Yesterday I closed two layout bugs from Sprint 14. I am currently blocked because the staging payment API has been returning 503 since 2 PM.",
      },
      {
        id: "b1-1-wr2",
        domain: "everyday_life",
        title: "Customer Support Follow-Up",
        prompt: "Write a 35-word message to a store explaining you ordered shoes last week and have been waiting for a tracking link since Tuesday.",
        minWords: 28,
        modelResponse:
          "Hi support team, I ordered a pair of running shoes last Friday (Order #3092). I have been waiting for a tracking link since Tuesday. Could you please check the shipping status?",
      },
    ],
    speakingActivities: [
      {
        id: "b1-1-sp1",
        domain: "professional_qa",
        title: "Daily Standup · 45-Second Status & Blocker",
        prompt: "Deliver a crisp 45-second standup covering yesterday (Past Simple), today's progress (Present Perfect), and one blocker using 'blocked by' and 'since'.",
        timeLimitSeconds: 45,
        spontaneousCue: "Zero 'is down since'; use 'has been down since'.",
        modelResponse:
          "Morning everyone. Yesterday I finished the Android login suite. Today I have automated three checkout checks, but I'm blocked by the staging gateway, which has been timing out since 9 AM.",
      },
      {
        id: "b1-1-sp2",
        domain: "everyday_life",
        title: "Planning a Weekend Gathering",
        prompt: "Tell a friend in 30 seconds what you have already prepared and what you bought yesterday.",
        timeLimitSeconds: 30,
        spontaneousCue: "Contrast 'I've already...' with 'Yesterday I...'.",
        modelResponse:
          "I've already invited everyone and cleaned the living room. Yesterday I bought snacks and drinks, so we're ready for Saturday night.",
      },
    ],
    remediationDrills: [
      "Convierte 5 frases de 'is + V-ing + since' a 'has been + V-ing + since/for'.",
      "Practica en voz alta 'depends on', 'access to', 'blocked by' en 3 frases reales de tu trabajo.",
    ],
    srsFlashcards: [
      {
        front: "Corrige: 'The staging API is returning 503 since 2 PM.'",
        back: "The staging API has been returning 503 since 2 PM.",
      },
      {
        front: "Preposición correcta: 'depend ___', 'access ___', 'blocked ___'",
        back: "depend on · access to · blocked by",
      },
    ],
  },

  // ── PRIORITY FOUNDATION MODULE: eng-a2-1 (Access Requests & Polite Directness) ──
  "eng-a2-1": {
    moduleId: "eng-a2-1",
    cefrLevel: "A2",
    topicTitle: "Polite Requests, Modals (Could/Would) & Access / Everyday Needs",
    rules: [
      "Peticiones corteses profesionales: 'Could you please + infinitivo?' o 'Would you mind + V-ing?' (nunca imperativo seco 'Give me access').",
      "Estructura de solicitud accionable: Saludo breve + qué necesitas exactamente + por qué / urgencia (so I can / because) + agradecimiento.",
      "Después de modales (can, could, would, should, must) SIEMPRE va el verbo en forma base sin 'to' ('Could you grant...', nunca *Could you to grant*).",
    ],
    exceptions: [
      "'Would you mind + V-ing?' significa literalmente '¿te importaría...?' — por eso responder 'Not at all / No, go ahead' significa SÍ acepto.",
      "'I need access to [system]' lleva la preposición 'to' (nunca *access of* ni *access at*).",
    ],
    comparisons: [
      {
        conceptA: "Could you please grant me access?",
        conceptB: "Would you mind granting me access?",
        keyDifference:
          "'Could you' usa verbo base ('grant'); 'Would you mind' usa gerundio ('granting') y suena ligeramente más diplomático.",
      },
      {
        conceptA: "Give me access to staging (abrupto)",
        conceptB: "Could you please grant me read-only access to staging? (profesional)",
        keyDifference:
          "Añadir modal + 'please' + alcance exacto ('read-only') cambia un comando rudo en una petición profesional clara.",
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "Can you to give me access of Firebase?",
        right: "Could you please grant me access to Firebase?",
        whyEs: "Sin 'to' después de modal ('can/could') y 'access to' en lugar de 'access of'.",
      },
      {
        wrong: "I need it for investigate a crash.",
        right: "I need it to investigate a crash.",
        whyEs: "Propósito + verbo en inglés usa 'to + infinitivo' (nunca 'for + infinitivo').",
      },
      {
        wrong: "Please send me the link, thanks.",
        right: "Could you please share the link so I can verify the fix? Thanks!",
        whyEs: "Agregar propósito ('so I can...') evita ambigüedad y acelera la respuesta.",
      },
    ],
    explainedExamples: [
      { id: "a2-1-ex1", domain: "professional_qa", sentence: "Hi DevOps, could you please grant me read-only access to Firebase Crashlytics staging?", explanationEs: "Modal cortés + verbo base + alcance exacto + 'access to'." },
      { id: "a2-1-ex2", domain: "professional_qa", sentence: "I need access to the iOS project to investigate a checkout crash before tomorrow's release.", explanationEs: "Propósito expresado con 'to + infinitivo' (to investigate)." },
      { id: "a2-1-ex3", domain: "professional_qa", sentence: "Would you mind sharing the Postman collection for the payment API?", explanationEs: "'Would you mind' seguido de V-ing (sharing)." },
      { id: "a2-1-ex4", domain: "professional_qa", sentence: "Could we schedule a quick 15-minute call to review the Appium logs?", explanationEs: "Propuesta colaborativa profesional con propósito claro." },
      { id: "a2-1-ex5", domain: "everyday_life", sentence: "Could I have a window seat if one is available, please?", explanationEs: "Viajes: petición educada en mostrador de aerolínea." },
      { id: "a2-1-ex6", domain: "everyday_life", sentence: "Would you mind checking if you have this jacket in medium?", explanationEs: "Compras: uso natural de 'Would you mind + V-ing'." },
      { id: "a2-1-ex7", domain: "everyday_life", sentence: "Could you tell me how to get to the nearest subway station?", explanationEs: "Viajes/calle: petición cortés indirecta." },
      { id: "a2-1-ex8", domain: "everyday_life", sentence: "Could we split the bill by card, please?", explanationEs: "Restaurante/social: petición directa y amable." },
    ],
    controlledExercises: [
      { id: "a2-1-c1", type: "fill_blank", prompt: "Could you please ___ (grant) me access to staging?", answer: "grant", explanationEs: "Modal 'could' + forma base sin 'to'." },
      { id: "a2-1-c2", type: "fill_blank", prompt: "Would you mind ___ (send) the test credentials?", answer: "sending", explanationEs: "'Would you mind' siempre exige V-ing." },
      { id: "a2-1-c3", type: "error_correction", prompt: "Corrige: 'I need access of the Android repo.'", answer: "I need access to the Android repo.", explanationEs: "'Access to', nunca 'access of'." },
      { id: "a2-1-c4", type: "error_correction", prompt: "Corrige: 'Could you to share the staging URL?'", answer: "Could you share the staging URL?", explanationEs: "Nunca 'to' después de un verbo modal." },
      { id: "a2-1-c5", type: "error_correction", prompt: "Corrige: 'I need this token for test the checkout API.'", answer: "I need this token to test the checkout API.", explanationEs: "Propósito + verbo usa 'to test', no 'for test'." },
      { id: "a2-1-c6", type: "transformation", prompt: "Hazlo cortés: 'Give me read-only access to Jira.'", answer: "Could you please grant me read-only access to Jira?", explanationEs: "Reemplaza imperativo por 'Could you please...'." },
      { id: "a2-1-c7", type: "fill_blank", prompt: "Could I ___ (check) in early for my room?", answer: "check", explanationEs: "Modal + infinitivo sin 'to'." },
      { id: "a2-1-c8", type: "fill_blank", prompt: "Would you mind ___ (lower) the volume a bit?", answer: "lowering", explanationEs: "Gerundio obligatorio tras 'mind'." },
      { id: "a2-1-c9", type: "contrast", prompt: "Elige: 'I am calling ___ (for/to) confirm my appointment.'", answer: "to", explanationEs: "Verbo de propósito → 'to confirm'." },
      { id: "a2-1-c10", type: "contrast", prompt: "Elige: 'This ticket is ___ (for/to) the payment gateway bug.'", answer: "for", explanationEs: "Ante sustantivo ('the bug') sí se usa 'for'." },
      { id: "a2-1-c11", type: "fill_blank", prompt: "Could you please add me ___ the #mobile-qa Slack channel?", answer: "to", explanationEs: "'Add someone to a channel'." },
      { id: "a2-1-c12", type: "error_correction", prompt: "Corrige: 'Would you mind to open the window?'", answer: "Would you mind opening the window?", explanationEs: "Usa 'opening', nunca 'to open'." },
      { id: "a2-1-c13", type: "transformation", prompt: "Hazlo profesional: 'Send me the logs now.'", answer: "Could you please share the logs when you have a moment so I can investigate?", explanationEs: "Tono colaborativo + propósito." },
      { id: "a2-1-c14", type: "fill_blank", prompt: "Could we ___ (move) the meeting to 3 PM?", answer: "move", explanationEs: "Modal + base verb." },
      { id: "a2-1-c15", type: "error_correction", prompt: "Corrige: 'I want a coffee, give me it.'", answer: "Could I have a coffee, please?", explanationEs: "Fórmula natural y cortés en cafeterías." },
    ],
    applicationExercises: [
      { id: "a2-1-app1", domain: "professional_qa", scenario: "Necesitas acceso a Firebase Crashlytics en staging.", task: "Redacta un mensaje de Slack para DevOps pidiendo acceso read-only y explicando el motivo.", modelAnswer: "Hi DevOps, could you please grant me read-only access to Firebase Crashlytics staging for the iOS project so I can investigate a checkout crash before tomorrow's release? Thanks!" },
      { id: "a2-1-app2", domain: "professional_qa", scenario: "Petición de colección Postman a Backend.", task: "Usa 'Would you mind + V-ing' para pedir la colección actualizada de endpoints.", modelAnswer: "Hi Alex, would you mind sharing the updated Postman collection for the checkout API so I can verify the new status codes?" },
      { id: "a2-1-app3", domain: "everyday_life", scenario: "Check-in en hotel con llegada tarde.", task: "Pide confirmación de late check-in y una habitación silenciosa.", modelAnswer: "Hello, could you please confirm if late check-in is available tonight? Also, would you mind assigning a quiet room away from the elevator?" },
      { id: "a2-1-app4", domain: "everyday_life", scenario: "Devolución en tienda de ropa.", task: "Pide cambiar una talla o recibir reembolso educadamente.", modelAnswer: "Excuse me, could I exchange this jacket for a larger size, or get a refund if it's out of stock?" },
      { id: "a2-1-app5", domain: "professional_qa", scenario: "Reprogramar una demo interna.", task: "Pide mover una reunión 30 minutos explicando el motivo.", modelAnswer: "Hi team, could we move today's demo by 30 minutes to finish verifying the Android build?" },
    ],
    readingActivities: [
      {
        id: "a2-1-rd1",
        domain: "professional_qa",
        title: "IT Access Policy Snippet",
        passage:
          "To request staging access, post in #infra-support specifying the project name, permission level (read-only or editor), and business reason. Requests without a clear reason are automatically paused.",
        question: "What three details must every staging access request include?",
        answer: "The project name, permission level (read-only or editor), and business reason.",
      },
      {
        id: "a2-1-rd2",
        domain: "everyday_life",
        title: "Hotel Reception Reply",
        passage:
          "Dear Guest, we have noted your 11:30 PM arrival. Our front desk operates 24/7, so late check-in is no problem. Please bring a photo ID to collect your key card.",
        question: "What does the guest need to show upon arrival?",
        answer: "A photo ID.",
      },
    ],
    listeningActivities: [
      {
        id: "a2-1-ls1",
        domain: "professional_qa",
        accent: "en-US",
        title: "DevOps Quick Reply (US)",
        audioScript:
          "Hey, I just granted you read-only access to the iOS Crashlytics project. Refresh your dashboard in two minutes and ping me if you still can't view the checkout logs.",
        question: "What level of access was granted, and when should the user refresh?",
        answer: "Read-only access; refresh the dashboard in two minutes.",
      },
      {
        id: "a2-1-ls2",
        domain: "everyday_life",
        accent: "en-GB",
        title: "Café Order Clarification (UK)",
        audioScript:
          "Sorry, we've just run out of oat milk. Would you mind having almond milk in your latte instead, or would you prefer a regular Americano?",
        question: "What two alternatives does the barista offer?",
        answer: "Almond milk in the latte, or a regular Americano.",
      },
    ],
    writingActivities: [
      {
        id: "a2-1-wr1",
        domain: "professional_qa",
        title: "Slack Access Request",
        prompt: "Write a 30-word Slack message to #infra-support requesting read-only access to staging logs to debug an Android login issue.",
        minWords: 25,
        modelResponse:
          "Hi team, could you please grant me read-only access to the Android staging logs? I need them to investigate a login crash before tomorrow's release. Thanks in advance!",
      },
      {
        id: "a2-1-wr2",
        domain: "everyday_life",
        title: "Restaurant Reservation Request",
        prompt: "Write a 25-word message asking a restaurant for a table for four on Saturday at 8 PM near a quiet corner.",
        minWords: 20,
        modelResponse:
          "Hello, could I book a table for four this Saturday at 8 PM? Would you mind seating us in a quiet corner if available? Thank you!",
      },
    ],
    speakingActivities: [
      {
        id: "a2-1-sp1",
        domain: "professional_qa",
        title: "Asking a Dev Lead for Environment Help",
        prompt: "Speak for 25 seconds asking a backend lead to share staging API credentials so you can run your Postman tests.",
        timeLimitSeconds: 25,
        spontaneousCue: "Use 'Could you please...' + 'to run' (never 'for run').",
        modelResponse:
          "Hi Sam, could you please share the staging API credentials? I need them to run the checkout Postman suite before our afternoon sync. Thanks!",
      },
      {
        id: "a2-1-sp2",
        domain: "everyday_life",
        title: "At the Airport Check-In Counter",
        prompt: "Speak for 25 seconds asking politely for an aisle seat and confirming your luggage tag.",
        timeLimitSeconds: 25,
        spontaneousCue: "Use 'Could I have...' and 'Would you mind checking...'.",
        modelResponse:
          "Hi, could I have an aisle seat if one is available? Also, would you mind checking if my bag goes straight through to Madrid?",
      },
    ],
    remediationDrills: [
      "Crea 3 peticiones con 'Could you please + verbo base' y 3 con 'Would you mind + V-ing'.",
      "Reemplaza siempre 'for + verbo' por 'to + verbo' al explicar el propósito de tu solicitud.",
    ],
    srsFlashcards: [
      {
        front: "Corrige: 'Can you to give me access of staging for test checkout?'",
        back: "Could you please grant me access to staging to test checkout?",
      },
      {
        front: "Estructura exacta tras 'Would you mind...'",
        back: "Would you mind + V-ing (ej. 'Would you mind sharing the logs?').",
      },
    ],
  },
};

export const ENGLISH_INTENSIVE_PACKS_BY_MODULE_ID: Record<
  string,
  EnglishIntensiveLessonPack
> = {
  ...ENGLISH_INTENSIVE_BATCH4A_BY_ID,
  ...ENGLISH_INTENSIVE_BATCH4B_BY_ID,
  ...ENGLISH_INTENSIVE_BATCH4C_BY_ID,
};

export interface EnglishIntensiveCoverageRow {
  moduleId: string;
  cefrLevel: string;
  status: "COMPLETE_INTENSIVE" | "PENDING_EXPANSION";
  examplesCount: number;
  controlledExercisesCount: number;
  applicationExercisesCount: number;
  skillsCovered: {
    reading: number;
    listening: number;
    writing: number;
    speaking: number;
  };
  missingRequirements: string[];
}

export function evaluateIntensivePackCompleteness(
  pack: EnglishIntensiveLessonPack
): string[] {
  const missing: string[] = [];
  if (pack.explainedExamples.length < 8) {
    missing.push(`Ejemplos insuficientes (${pack.explainedExamples.length}/8+)`);
  }
  if (pack.controlledExercises.length < 15) {
    missing.push(
      `Ejercicios controlados insuficientes (${pack.controlledExercises.length}/15+)`
    );
  }
  if (pack.applicationExercises.length < 5) {
    missing.push(
      `Ejercicios de aplicación insuficientes (${pack.applicationExercises.length}/5+)`
    );
  }
  if (pack.readingActivities.length < 2) missing.push("Faltan actividades de Reading (min 2)");
  if (pack.listeningActivities.length < 2) missing.push("Faltan actividades de Listening (min 2)");
  if (pack.writingActivities.length < 2) missing.push("Faltan actividades de Writing (min 2)");
  if (pack.speakingActivities.length < 2) missing.push("Faltan actividades de Speaking (min 2)");

  const hasQa = pack.explainedExamples.some((e) => e.domain === "professional_qa");
  const hasEveryday = pack.explainedExamples.some((e) => e.domain === "everyday_life");
  if (!hasQa || !hasEveryday) {
    missing.push("Debe incluir ejemplos tanto profesionales QA como cotidianos");
  }
  return missing;
}
