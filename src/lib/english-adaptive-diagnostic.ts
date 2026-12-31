import {
  analyzeEnglishErrors,
  type AdaptiveCefrBand,
  type EnglishAdaptiveState,
  type EnglishSkillKey,
} from "@/tracks/english-b2-c1-program";
import { createClientId } from "@/lib/utils";

export type DiagnosticSkillKey =
  | "grammar"
  | "vocabulary"
  | "reading"
  | "listening"
  | "writing"
  | "speaking";

export type DiagnosticCefrLevel = "A2" | "B1" | "B2" | "C1";

export type DiagnosticDomainContext = "professional_qa" | "everyday_life";

export type DiagnosticItemKind =
  | "mcq_comprehension"
  | "mcq_inference"
  | "listening_audio"
  | "open_production";

export type DiagnosticConfidenceLevel = "low" | "medium" | "high";

export const DIAGNOSTIC_CORE_SKILLS: DiagnosticSkillKey[] = [
  "grammar",
  "vocabulary",
  "reading",
  "listening",
  "writing",
  "speaking",
];

export const DIAGNOSTIC_OFFICIAL_DISCLAIMER =
  "Estimación diagnóstica interna orientativa (MCER A2–C1). No constituye una certificación oficial ni reemplaza exámenes acreditados (Cambridge, IELTS, TOEFL).";

export interface AdaptiveDiagnosticItem {
  id: string;
  skill: DiagnosticSkillKey;
  level: DiagnosticCefrLevel;
  kind: DiagnosticItemKind;
  context: DiagnosticDomainContext;
  contextLabel: string;
  prompt: string;
  /** Reading passage or listening audio script (hidden until answered when kind === "listening_audio") */
  stimulusText?: string;
  audioAccent?: "en-US" | "en-GB";
  /** For MCQ / Listening comprehension & inference items */
  options?: string[];
  correctOptionIndex?: number;
  /** For open_production items */
  minWords?: number;
  requiredSignals?: RegExp[];
  sampleTarget?: string;
  focusConcept: string;
  recommendedModuleId: string;
}

export interface DiagnosticItemAnswer {
  itemId: string;
  selectedOptionIndex?: number;
  openResponseText?: string;
  spokenAloud?: boolean;
}

export interface EvaluatedDiagnosticAnswer {
  itemId: string;
  skill: DiagnosticSkillKey;
  level: DiagnosticCefrLevel;
  kind: DiagnosticItemKind;
  context: DiagnosticDomainContext;
  correct: boolean;
  score: number;
  criticalErrors: string[];
  feedback: string;
  focusConcept: string;
  recommendedModuleId: string;
}

export interface DiagnosticSkillReport {
  skill: DiagnosticSkillKey;
  estimatedCefrLevel: DiagnosticCefrLevel;
  evidence: string[];
  strengths: string[];
  errors: string[];
  gaps: string[];
  confidence: DiagnosticConfidenceLevel;
  confidenceScore: number;
  recommendedPath: string[];
  itemsAttempted: number;
  isPartial: boolean;
}

export interface AdaptiveDiagnosticSession {
  id: string;
  completedAt: string;
  isPartial: boolean;
  assessedSkills: DiagnosticSkillKey[];
  reports: Partial<Record<DiagnosticSkillKey, DiagnosticSkillReport>>;
  answers: EvaluatedDiagnosticAnswer[];
  disclaimer: string;
}

export const ADAPTIVE_DIAGNOSTIC_BANK: AdaptiveDiagnosticItem[] = [
  // ── GRAMMAR (A2 → C1) ───────────────────────────────────────────────────────
  {
    id: "diag-gr-a2",
    skill: "grammar",
    level: "A2",
    kind: "mcq_comprehension",
    context: "everyday_life",
    contextLabel: "Viajes y vida cotidiana",
    prompt:
      "Choose the natural sentence to describe a completed trip last weekend:",
    options: [
      "We went to the airport early, checked our bags, and boarded on time.",
      "We were went to the airport early and check our bags on time.",
      "We have went to the airport early yesterday morning.",
      "We go to the airport early and boarded on time.",
    ],
    correctOptionIndex: 0,
    focusConcept: "Past Simple para acciones terminadas",
    recommendedModuleId: "eng-a2-1",
  },
  {
    id: "diag-gr-b1",
    skill: "grammar",
    level: "B1",
    kind: "mcq_comprehension",
    context: "professional_qa",
    contextLabel: "Mobile QA · Appium & CI/CD",
    prompt:
      "Select the grammatically accurate sentence describing an interruption during an Appium run:",
    options: [
      "While the Appium suite was ran on iOS 18, the staging API crashed.",
      "While the Appium suite was running on iOS 18, the staging API crashed.",
      "While the Appium suite ran on iOS 18, the staging API was crashing every second.",
      "During the Appium suite was running on iOS 18, the staging API crashed.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Past Simple vs. Past Continuous (interrupciones)",
    recommendedModuleId: "eng-b1-0",
  },
  {
    id: "diag-gr-b2",
    skill: "grammar",
    level: "B2",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "QA · Defectos & Pipelines CI/CD",
    prompt:
      "Write 2–3 sentences in English explaining what you were testing in Selenium/Appium when an API 503 error interrupted the pipeline, and what action you took afterwards (use Past Continuous + Past Simple without 'was/were + past verb').",
    minWords: 16,
    requiredSignals: [/\b(was|were)\s+\w+ing\b/i, /\b(when|while)\b/i],
    sampleTarget:
      "While I was running the checkout regression in Appium, the payment API returned 503 errors. I paused the release pipeline and shared the logs with backend.",
    focusConcept: "Producción espontánea Past Continuous + Past Simple",
    recommendedModuleId: "eng-b1-0",
  },
  {
    id: "diag-gr-c1",
    skill: "grammar",
    level: "C1",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "Arquitectura QA & Condicionales Mixtos",
    prompt:
      "Write 2–3 sentences using a third or mixed conditional (or inversion 'Had we...') to explain how adding contract tests earlier would have prevented yesterday's production outage.",
    minWords: 18,
    requiredSignals: [
      /\b(had\s+we|if\s+we\s+had)\b/i,
      /\b(would\s+have|wouldn't\s+have|would\s+not\s+have|would\s+be)\b/i,
    ],
    sampleTarget:
      "Had we enforced consumer-driven contract tests in CI last quarter, we would have caught the schema change before release and avoided yesterday's checkout outage.",
    focusConcept: "Condicionales avanzados / inversión en retrospectivas",
    recommendedModuleId: "eng-c1-1",
  },

  // ── VOCABULARY (A2 → C1) ────────────────────────────────────────────────────
  {
    id: "diag-voc-a2",
    skill: "vocabulary",
    level: "A2",
    kind: "mcq_comprehension",
    context: "everyday_life",
    contextLabel: "Compras y vida cotidiana",
    prompt:
      "At a store, you want to ask if you can return a jacket if it doesn't fit. Which word fits best? 'Can I get a ___ if the size is wrong?'",
    options: ["refund", "recipe", "billboard", "schedule"],
    correctOptionIndex: 0,
    focusConcept: "Vocabulario cotidiano de compras y devoluciones",
    recommendedModuleId: "eng-a2-2",
  },
  {
    id: "diag-voc-b1",
    skill: "vocabulary",
    level: "B1",
    kind: "mcq_comprehension",
    context: "professional_qa",
    contextLabel: "QA · Falsos amigos y colocaciones",
    prompt:
      "Choose the sentence with ZERO Spanish false friends or calques:",
    options: [
      "I am actually running the Selenium suite and I will assist the release meeting.",
      "I am currently running the Selenium suite and I will attend the release meeting.",
      "I pretend to make a deploy after I do a question to DevOps.",
      "The release depends of the QA sign-off in staging.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Falsos amigos (currently/attend) y preposiciones (depend on)",
    recommendedModuleId: "eng-b1-1",
  },
  {
    id: "diag-voc-b2",
    skill: "vocabulary",
    level: "B2",
    kind: "mcq_inference",
    context: "professional_qa",
    contextLabel: "APIs, Riesgo y Stakeholders",
    prompt:
      "A Tech Lead says: 'The flaky test suite is eroding developer trust, so we need to quarantine unstable specs before gating PRs.' What does 'quarantine' mean in this context?",
    options: [
      "Delete all end-to-end tests permanently from the repository.",
      "Isolate unstable tests into a non-blocking lane while fixing root causes so CI stays reliable.",
      "Disable API authentication in staging during code review.",
      "Run every mobile test manually on a single device.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Colocaciones precisas de ingeniería QA y CI/CD",
    recommendedModuleId: "eng-b2-1",
  },
  {
    id: "diag-voc-c1",
    skill: "vocabulary",
    level: "C1",
    kind: "mcq_inference",
    context: "professional_qa",
    contextLabel: "Arquitectura y Negociación Ejecutiva",
    prompt:
      "In an architecture review: 'We should decouple test data provisioning from UI flows to amortize setup overhead and reduce blast radius.' Which paraphrase is most accurate?",
    options: [
      "Run all UI clicks inside a single giant test file to save time.",
      "Separate data creation from UI steps via APIs so setup cost is shared and failures stay contained.",
      "Replace automated API assertions with manual exploratory checklists.",
      "Increase retry counts to hide intermittent backend timeouts.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Léxico arquitectónico C1 (decouple, amortize, blast radius)",
    recommendedModuleId: "eng-c1-2",
  },

  // ── READING (A2 → C1) ───────────────────────────────────────────────────────
  {
    id: "diag-rd-a2",
    skill: "reading",
    level: "A2",
    kind: "mcq_comprehension",
    context: "everyday_life",
    contextLabel: "Familia y planificación de fin de semana",
    stimulusText:
      "Message from Sarah: 'The museum closes at 5 PM on Sundays, so let's leave home at 1:30 PM after lunch. If it rains, we can take the subway instead of walking through the park.'",
    prompt: "Why does Sarah suggest leaving at 1:30 PM?",
    options: [
      "Because the subway stops running at 2 PM.",
      "Because the museum closes at 5 PM and they want to go after lunch.",
      "Because the park is closed on Sundays.",
      "Because lunch takes four hours.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Comprensión literal de mensajes cotidianos",
    recommendedModuleId: "eng-a2-3",
  },
  {
    id: "diag-rd-b1",
    skill: "reading",
    level: "B1",
    kind: "mcq_comprehension",
    context: "professional_qa",
    contextLabel: "Reporte de defecto móvil",
    stimulusText:
      "Bug Report #418: On Android 15, switching from Wi-Fi to 4G during checkout causes the payment screen to spin indefinitely. Retrying on Wi-Fi succeeds, and backend logs show no duplicate charges.",
    prompt: "What is confirmed by the backend logs?",
    options: [
      "Users are being charged twice when switching networks.",
      "The issue only happens on Wi-Fi networks.",
      "No duplicate payments were created despite the infinite spinner.",
      "Android 15 is not supported by the checkout API.",
    ],
    correctOptionIndex: 2,
    focusConcept: "Comprensión específica en reportes técnicos QA",
    recommendedModuleId: "eng-b1-2",
  },
  {
    id: "diag-rd-b2",
    skill: "reading",
    level: "B2",
    kind: "mcq_inference",
    context: "everyday_life",
    contextLabel: "Entretenimiento y crítica cultural",
    stimulusText:
      "Review excerpt: 'While the film's cinematography is breathtaking, its third act rushes through three unresolved subplots, leaving viewers admiring the visuals more than caring about the characters' fate.'",
    prompt: "What can be inferred about the reviewer's overall assessment?",
    options: [
      "The reviewer disliked both the visual style and the ending.",
      "The film excels visually, but weak pacing in the ending reduces emotional impact.",
      "The third act was too slow and had no subplots.",
      "The reviewer recommends skipping the first two acts.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Inferencia de matiz y postura del autor (B2)",
    recommendedModuleId: "eng-b2-2",
  },
  {
    id: "diag-rd-c1",
    skill: "reading",
    level: "C1",
    kind: "mcq_inference",
    context: "professional_qa",
    contextLabel: "Postmortem y Arquitectura de Confiabilidad",
    stimulusText:
      "Postmortem note: 'Average API latency remained below 220ms throughout the launch, yet p99 spiked to 4.8s for authenticated mobile clients due to lock contention on the session refresh table. Teams relying solely on mean metrics delayed mitigation by 40 minutes.'",
    prompt: "What is the primary systemic lesson implied by this postmortem?",
    options: [
      "Mean latency is sufficient as long as it stays under 250ms.",
      "Tail-latency alerts (p99) by client segment are essential because averages mask severe user-facing bottlenecks.",
      "Mobile authentication should be disabled during launches.",
      "Session refresh tables do not affect authenticated endpoints.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Inferencia sistémica en RFCs y postmortems (C1)",
    recommendedModuleId: "eng-c1-1",
  },

  // ── LISTENING (A2 → C1, sin transcripción inicial) ──────────────────────────
  {
    id: "diag-ls-a2",
    skill: "listening",
    level: "A2",
    kind: "listening_audio",
    context: "everyday_life",
    contextLabel: "Viajes · Anuncio de aeropuerto (US)",
    audioAccent: "en-US",
    stimulusText:
      "Attention passengers on Flight 204 to Chicago. Boarding has moved from Gate 12 to Gate 18 and will begin in fifteen minutes. Please have your boarding pass ready.",
    prompt: "Listen to the announcement (no transcript first). Where should passengers go now?",
    options: [
      "Gate 12 in five minutes.",
      "Gate 18 in fifteen minutes.",
      "Gate 20 immediately.",
      "Baggage claim after boarding.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Comprensión auditiva de detalles concretos (A2)",
    recommendedModuleId: "eng-a2-2",
  },
  {
    id: "diag-ls-b1",
    skill: "listening",
    level: "B1",
    kind: "listening_audio",
    context: "professional_qa",
    contextLabel: "Daily Standup QA (UK)",
    audioAccent: "en-GB",
    stimulusText:
      "Morning everyone. Yesterday I finished the login regression on iOS, and I was running the checkout suite when the sandbox returned 503 errors. I'm blocked until DevOps restarts the mock gateway.",
    prompt: "What is currently blocking the QA engineer?",
    options: [
      "The login regression on iOS failed completely.",
      "The sandbox mock gateway is returning 503 errors and needs a DevOps restart.",
      "They haven't started writing test cases yet.",
      "Production traffic overloaded the iOS login screen.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Comprensión de bloqueos en Daily Standup (UK)",
    recommendedModuleId: "eng-b1-1",
  },
  {
    id: "diag-ls-b2",
    skill: "listening",
    level: "B2",
    kind: "listening_audio",
    context: "everyday_life",
    contextLabel: "Conversación social · Cambio de planes (US)",
    audioAccent: "en-US",
    stimulusText:
      "Honestly, I'd love to try that new Italian place tonight, but since the rain hasn't let up and parking downtown is a nightmare on Fridays, how about we order in and save it for Sunday lunch?",
    prompt: "What is the speaker's real intention?",
    options: [
      "They never want to visit the Italian restaurant.",
      "They want to postpone going to the restaurant until Sunday lunch and stay home tonight.",
      "They want to drive downtown right now despite the rain.",
      "They are upset because the restaurant is closed on Fridays.",
    ],
    correctOptionIndex: 1,
    focusConcept: "Comprensión de propuestas indirectas e idioma cotidiano (B2)",
    recommendedModuleId: "eng-b2-1",
  },
  {
    id: "diag-ls-c1",
    skill: "listening",
    level: "C1",
    kind: "listening_audio",
    context: "professional_qa",
    contextLabel: "Stakeholder Go/No-Go Review (UK)",
    audioAccent: "en-GB",
    stimulusText:
      "I hear the pressure to hit Friday's marketing milestone. That said, shipping without a feature flag on the new billing flow exposes 100% of users to an unverified migration. If we gate it at 10% with an automated rollback, we protect both the timeline and revenue.",
    prompt: "What can be inferred about the speaker's recommendation?",
    options: [
      "Cancel the release indefinitely regardless of business goals.",
      "Ship to 100% of users immediately to satisfy marketing.",
      "Approve a conditional phased rollout (10% with feature flag and automated rollback) to balance launch date and risk.",
      "Skip verification of the billing migration altogether.",
    ],
    correctOptionIndex: 2,
    focusConcept: "Inferencia ejecutiva y negociación de riesgo en audio (C1)",
    recommendedModuleId: "eng-c1-2",
  },

  // ── WRITING (A2 → C1) ───────────────────────────────────────────────────────
  {
    id: "diag-wr-a2",
    skill: "writing",
    level: "A2",
    kind: "open_production",
    context: "everyday_life",
    contextLabel: "Viajes · Mensaje al hotel",
    prompt:
      "Write a short message (20+ words) to a hotel reception saying your flight arrives late at 11 PM and asking if late check-in is available.",
    minWords: 16,
    requiredSignals: [/\b(arrive|arriving|flight|late)\b/i, /\b(check-?in|room)\b/i],
    sampleTarget:
      "Hello, my flight arrives late tonight around 11 PM. Could you please confirm if late check-in is available for my reservation?",
    focusConcept: "Mensajes claros de solicitud cotidiana (A2)",
    recommendedModuleId: "eng-a2-1",
  },
  {
    id: "diag-wr-b1",
    skill: "writing",
    level: "B1",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "Slack QA · Bloqueo en API",
    prompt:
      "Write a concise Slack update (25+ words) explaining that you finished Android login testing, found 1 minor UI bug, and are blocked on checkout because the staging API returns 503.",
    minWords: 20,
    requiredSignals: [
      /\b(login|android)\b/i,
      /\b(503|blocked|staging)\b/i,
    ],
    sampleTarget:
      "EOD update: I finished Android login regression and logged 1 minor UI bug. I am currently blocked on checkout because the staging API has been returning 503 errors since 2 PM.",
    focusConcept: "Actualización estructurada de estado y bloqueos (B1)",
    recommendedModuleId: "eng-b1-1",
  },
  {
    id: "diag-wr-b2",
    skill: "writing",
    level: "B2",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "Reporte P1 · Impacto y Reproducción",
    prompt:
      "Write a clear bug summary (30+ words) for an iOS Tech Lead explaining why a crash after background token expiration is a P1 release blocker, including reproduction and user impact.",
    minWords: 24,
    requiredSignals: [
      /\b(crash|crashes|crashing)\b/i,
      /\b(token|background|checkout|impact|blocker)\b/i,
    ],
    sampleTarget:
      "P1 Blocker: When a user returns from background with an expired token, the iOS app crashes consistently instead of prompting re-authentication. This blocks returning shoppers from completing checkout.",
    focusConcept: "Redacción técnica de impacto y severidad (B2)",
    recommendedModuleId: "eng-b2-1",
  },
  {
    id: "diag-wr-c1",
    skill: "writing",
    level: "C1",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "Executive Release Brief (BLUF + Rollback)",
    prompt:
      "Write a C1 Executive Release Recommendation (35+ words) using BLUF (Bottom Line Up Front), stating a Conditional Go via phased rollout and an explicit numeric rollback trigger.",
    minWords: 28,
    requiredSignals: [
      /\b(conditional go|phased|canary|rollout|feature flag)\b/i,
      /\b(rollback|trigger|%)\b/i,
    ],
    sampleTarget:
      "Recommendation: Conditional Go for v5.0 via a 10% phased rollout. Beta crash-free rate is 99.8%, though low-end Android shows minor push delays. We will trigger an automatic rollback if error rates exceed 1% within 24 hours.",
    focusConcept: "Comunicación ejecutiva BLUF y gobernanza de riesgo (C1)",
    recommendedModuleId: "eng-c1-2",
  },

  // ── SPEAKING (A2 → C1) ──────────────────────────────────────────────────────
  {
    id: "diag-sp-a2",
    skill: "speaking",
    level: "A2",
    kind: "open_production",
    context: "everyday_life",
    contextLabel: "Conversación social · Fin de semana",
    prompt:
      "Say aloud (and transcribe your spontaneous answer, 18+ words): What did you do last weekend with your family or friends, and what did you enjoy most?",
    minWords: 15,
    requiredSignals: [/\b(last weekend|went|had|watched|ate|visited|spent|enjoyed)\b/i],
    sampleTarget:
      "Last weekend I went to a quiet park with my family, had coffee together, and watched a movie at home in the evening.",
    focusConcept: "Narración oral básica de experiencias pasadas (A2)",
    recommendedModuleId: "eng-a2-3",
  },
  {
    id: "diag-sp-b1",
    skill: "speaking",
    level: "B1",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "Entrevista QA · Incidente en Past Continuous/Simple",
    prompt:
      "Speak aloud without reading and write your exact spoken transcript (25+ words): Describe a time you were testing a mobile app when an unexpected bug appeared and how you reported it.",
    minWords: 20,
    requiredSignals: [/\b(was|were)\s+\w+ing\b/i, /\b(bug|crash|error|issue|failed)\b/i],
    sampleTarget:
      "While I was testing the checkout screen on Android, the app froze after I applied a coupon. I captured the logs, recorded a video, and reported it immediately to the mobile lead.",
    focusConcept: "Producción oral espontánea de incidentes (B1)",
    recommendedModuleId: "eng-b1-0",
  },
  {
    id: "diag-sp-b2",
    skill: "speaking",
    level: "B2",
    kind: "open_production",
    context: "everyday_life",
    contextLabel: "Opinión estructurada · Trabajo remoto vs. oficina",
    prompt:
      "Speak aloud for 45s and capture your spoken transcript (30+ words): Give a balanced opinion comparing remote work and office collaboration, using at least one contrast connector (however, although, whereas, on the other hand).",
    minWords: 25,
    requiredSignals: [
      /\b(however|although|whereas|on the other hand|while)\b/i,
      /\b(remote|office|team|focus|collaboration)\b/i,
    ],
    sampleTarget:
      "Remote work gives me deep focus for complex debugging; however, occasional in-person sessions accelerate architecture alignment with the team.",
    focusConcept: "Expresión oral estructurada con contraste y matiz (B2)",
    recommendedModuleId: "eng-b2-2",
  },
  {
    id: "diag-sp-c1",
    skill: "speaking",
    level: "C1",
    kind: "open_production",
    context: "professional_qa",
    contextLabel: "Stakeholder Negotiation · Defender Calidad sin Fricción",
    prompt:
      "Speak aloud for 60s and capture your spoken transcript (35+ words): A Product Director says QA is slowing down the launch. Validate the shared business goal, state the concrete risk with data, and offer two clear options.",
    minWords: 30,
    requiredSignals: [
      /\b(goal|align|understand|share)\b/i,
      /\b(option|either|feature flag|rollout|risk|delay)\b/i,
    ],
    sampleTarget:
      "I completely share the goal of hitting today's launch window. However, Apple Pay currently fails on 80% of iOS retries. We can either ship today with Apple Pay behind a feature flag or wait four hours for the hotfix.",
    focusConcept: "Negociación ejecutiva espontánea con opciones calibradas (C1)",
    recommendedModuleId: "eng-c1-2",
  },
];

const LEVEL_ORDER: DiagnosticCefrLevel[] = ["A2", "B1", "B2", "C1"];

export function getItemsForDiagnosticSkill(
  skill: DiagnosticSkillKey
): AdaptiveDiagnosticItem[] {
  return ADAPTIVE_DIAGNOSTIC_BANK.filter((item) => item.skill === skill);
}

/**
 * Evaluates a single diagnostic answer deterministically.
 * Supports MCQ comprehension/inference, listening audio items, and open production
 * with recurring-error detection (was/were + past verb, prepositions, false friends).
 */
export function evaluateDiagnosticAnswer(
  item: AdaptiveDiagnosticItem,
  answer: DiagnosticItemAnswer
): EvaluatedDiagnosticAnswer {
  if (item.kind !== "open_production") {
    const isCorrect = answer.selectedOptionIndex === item.correctOptionIndex;
    return {
      itemId: item.id,
      skill: item.skill,
      level: item.level,
      kind: item.kind,
      context: item.context,
      correct: isCorrect,
      score: isCorrect ? 100 : 0,
      criticalErrors: isCorrect
        ? []
        : [`Respuesta incorrecta en ${item.focusConcept} (${item.level}).`],
      feedback: isCorrect
        ? `Correcto (${item.level}): evidencia sólida en ${item.focusConcept}.`
        : `Brecha detectada (${item.level}): refuerza ${item.focusConcept}.`,
      focusConcept: item.focusConcept,
      recommendedModuleId: item.recommendedModuleId,
    };
  }

  const text = (answer.openResponseText ?? "").trim();
  const words = text.split(/\s+/).filter(Boolean);
  const minWords = item.minWords ?? 15;
  const detectedErrors = analyzeEnglishErrors(text);
  const criticalErrors: string[] = detectedErrors.map(
    (err) => `${err.patternId}: ${err.explanation} (${err.correctionRule})`
  );

  if (words.length < minWords) {
    criticalErrors.push(
      `Producción insuficiente (${words.length}/${minWords} palabras mínimas requeridas).`
    );
  }

  const requiredSignals = item.requiredSignals ?? [];
  const matchedSignals = requiredSignals.filter((regex) => regex.test(text)).length;
  if (requiredSignals.length > 0 && matchedSignals < requiredSignals.length) {
    criticalErrors.push(
      `Faltan elementos obligatorios del escenario (${item.focusConcept}).`
    );
  }

  if (item.skill === "speaking" && answer.spokenAloud === false) {
    criticalErrors.push(
      "Para evidencia de Speaking debes producir la respuesta en voz alta, no solo texto pasivo."
    );
  }

  const signalRatio =
    requiredSignals.length > 0 ? matchedSignals / requiredSignals.length : 1;
  const lengthRatio = Math.min(1, words.length / minWords);
  const rawScore = Math.round(
    (signalRatio * 60 + lengthRatio * 40) - detectedErrors.length * 25
  );
  const score = Math.max(0, Math.min(100, rawScore));
  const correct = criticalErrors.length === 0 && score >= 80;

  return {
    itemId: item.id,
    skill: item.skill,
    level: item.level,
    kind: item.kind,
    context: item.context,
    correct,
    score,
    criticalErrors,
    feedback: correct
      ? `Producción sólida (${item.level}) sin errores críticos en ${item.focusConcept}.`
      : `Brechas detectadas (${item.level}): ${criticalErrors.join(" ")}`,
    focusConcept: item.focusConcept,
    recommendedModuleId: item.recommendedModuleId,
  };
}

/**
 * Adaptive item selector (does NOT assume A2):
 * Starts at neutral B1. Steps up to B2 -> C1 on pass; steps down to A2 on miss at B1.
 * Returns null when sufficient adaptive evidence has been collected for this skill.
 */
export function getNextAdaptiveItem(
  skill: DiagnosticSkillKey,
  previousAnswersForSkill: readonly EvaluatedDiagnosticAnswer[]
): AdaptiveDiagnosticItem | null {
  const skillItems = getItemsForDiagnosticSkill(skill);
  const answeredIds = new Set(previousAnswersForSkill.map((a) => a.itemId));

  const findByLevel = (level: DiagnosticCefrLevel) =>
    skillItems.find((item) => item.level === level && !answeredIds.has(item.id)) ??
    null;

  // Step 1: Neutral midpoint B1 (never assume A2)
  if (previousAnswersForSkill.length === 0) {
    return findByLevel("B1") ?? skillItems[0] ?? null;
  }

  const last = previousAnswersForSkill[previousAnswersForSkill.length - 1];

  // If started at B1 and missed -> probe A2 to calibrate A2 vs B1
  if (last.level === "B1" && !last.correct) {
    return findByLevel("A2");
  }

  // If passed B1 -> step up to B2
  if (last.level === "B1" && last.correct) {
    return findByLevel("B2");
  }

  // If passed B2 -> step up to C1
  if (last.level === "B2" && last.correct) {
    return findByLevel("C1");
  }

  // If missed B2 -> probe A2 only if we still need lower-bound verification (optional stop at B1)
  if (last.level === "B2" && !last.correct) {
    return null;
  }

  // If evaluated A2 or C1 -> adaptive sequence for this skill is complete
  return null;
}

/**
 * Produces a conservative, anti-inflation CEFR estimate for a single skill.
 * Anti-inflation rules:
 * - Never assigns C1 from just 1-2 quick answers (requires >= 3 items including B2 & C1 passed).
 * - Differentiates confidence (low/medium/high) based on item count and production/inference evidence.
 */
export function buildSkillDiagnosticReport(
  skill: DiagnosticSkillKey,
  answersForSkill: readonly EvaluatedDiagnosticAnswer[],
  isPartial: boolean
): DiagnosticSkillReport {
  const passedByLevel = new Set<DiagnosticCefrLevel>(
    answersForSkill.filter((a) => a.correct).map((a) => a.level)
  );
  const failedItems = answersForSkill.filter((a) => !a.correct);
  const hasOpenOrInferencePassAtC1 = answersForSkill.some(
    (a) =>
      a.level === "C1" &&
      a.correct &&
      (a.kind === "open_production" ||
        a.kind === "mcq_inference" ||
        a.kind === "listening_audio")
  );
  const totalCriticalErrors = answersForSkill.reduce(
    (sum, a) => sum + a.criticalErrors.length,
    0
  );

  // Conservative CEFR band estimation (never inflate to C1 on sparse evidence)
  let estimatedCefrLevel: DiagnosticCefrLevel = "A2";
  if (
    answersForSkill.length >= 3 &&
    passedByLevel.has("B1") &&
    passedByLevel.has("B2") &&
    passedByLevel.has("C1") &&
    hasOpenOrInferencePassAtC1 &&
    totalCriticalErrors === 0
  ) {
    estimatedCefrLevel = "C1";
  } else if (passedByLevel.has("B1") && passedByLevel.has("B2")) {
    estimatedCefrLevel = "B2";
  } else if (passedByLevel.has("B1")) {
    estimatedCefrLevel = "B1";
  } else if (passedByLevel.has("A2")) {
    estimatedCefrLevel = "A2";
  } else {
    estimatedCefrLevel = "A2";
  }

  // Confidence calibration
  const itemsAttempted = answersForSkill.length;
  const hasProductionOrInference = answersForSkill.some(
    (a) => a.kind === "open_production" || a.kind === "mcq_inference"
  );
  let confidenceScore = Math.min(95, itemsAttempted * 28 + (hasProductionOrInference ? 15 : 0));
  if (itemsAttempted <= 1) {
    confidenceScore = Math.min(confidenceScore, 40);
  }
  const confidence: DiagnosticConfidenceLevel =
    confidenceScore >= 75 ? "high" : confidenceScore >= 50 ? "medium" : "low";

  const evidence = answersForSkill.map(
    (a) =>
      `[${a.level} · ${a.kind}] ${a.correct ? "Aprobado" : "Brecha"} (${a.score}/100) — ${a.focusConcept}`
  );
  const strengths = answersForSkill
    .filter((a) => a.correct)
    .map((a) => `Dominio demostrado en ${a.focusConcept} (${a.level}).`);
  const errors = answersForSkill.flatMap((a) => a.criticalErrors);
  const gaps = failedItems.map(
    (a) => `Reforzar ${a.focusConcept} (nivel ${a.level}).`
  );

  // Build recommended path (preserving eng-b1-0 when Past Simple/Continuous gap appears)
  const recommendedPathSet = new Set<string>();
  for (const failed of failedItems) {
    recommendedPathSet.add(failed.recommendedModuleId);
  }
  if (errors.some((e) => e.includes("past_continuous_past_verb"))) {
    recommendedPathSet.add("eng-b1-0");
  }
  if (recommendedPathSet.size === 0) {
    const nextIdx = Math.min(
      LEVEL_ORDER.length - 1,
      LEVEL_ORDER.indexOf(estimatedCefrLevel) + 1
    );
    const nextLevel = LEVEL_ORDER[nextIdx];
    const fallbackByLevel: Record<DiagnosticCefrLevel, string> = {
      A2: "eng-a2-1",
      B1: "eng-b1-0",
      B2: "eng-b2-1",
      C1: "eng-c1-1",
    };
    recommendedPathSet.add(fallbackByLevel[nextLevel]);
  }

  return {
    skill,
    estimatedCefrLevel,
    evidence,
    strengths:
      strengths.length > 0
        ? strengths
        : ["Base inicial identificada; listo para construir evidencia progresiva."],
    errors,
    gaps,
    confidence,
    confidenceScore,
    recommendedPath: Array.from(recommendedPathSet),
    itemsAttempted,
    isPartial,
  };
}

export function finalizeDiagnosticSession(
  answers: readonly EvaluatedDiagnosticAnswer[],
  now = new Date()
): AdaptiveDiagnosticSession {
  const assessedSkills = Array.from(
    new Set(answers.map((a) => a.skill))
  ) as DiagnosticSkillKey[];
  const isPartial = assessedSkills.length < DIAGNOSTIC_CORE_SKILLS.length;
  const reports: Partial<Record<DiagnosticSkillKey, DiagnosticSkillReport>> = {};

  for (const skill of assessedSkills) {
    const skillAnswers = answers.filter((a) => a.skill === skill);
    reports[skill] = buildSkillDiagnosticReport(skill, skillAnswers, isPartial);
  }

  return {
    id: createClientId("diag"),
    completedAt: now.toISOString(),
    isPartial,
    assessedSkills,
    reports,
    answers: [...answers],
    disclaimer: DIAGNOSTIC_OFFICIAL_DISCLAIMER,
  };
}

function mapDiagnosticLevelToAdaptiveBand(
  level: DiagnosticCefrLevel
): AdaptiveCefrBand {
  if (level === "A2") return "A2+";
  return level;
}

/**
 * Persists a diagnostic session into EnglishAdaptiveState without deleting prior history.
 * Updates each assessed skill independently while keeping all 8 skills intact.
 */
export function applyDiagnosticSessionToAdaptiveState(
  state: EnglishAdaptiveState,
  session: AdaptiveDiagnosticSession
): EnglishAdaptiveState {
  const nextSkills = { ...state.skills };
  const nextRecurringErrors = { ...state.recurringErrors };

  for (const skill of session.assessedSkills) {
    const report = session.reports[skill];
    if (!report) continue;

    const current = nextSkills[skill];
    const skillAnswers = session.answers.filter((a) => a.skill === skill);
    const hasSpontaneous = skillAnswers.some(
      (a) => a.kind === "open_production" && a.correct
    );
    const avgScore =
      skillAnswers.length > 0
        ? Math.round(
            skillAnswers.reduce((sum, a) => sum + a.score, 0) /
              skillAnswers.length
          )
        : current.bestScore;

    nextSkills[skill] = {
      ...current,
      currentBand: mapDiagnosticLevelToAdaptiveBand(report.estimatedCefrLevel),
      bestScore: Math.max(current.bestScore, avgScore),
      evidenceCount: current.evidenceCount + skillAnswers.length,
      spontaneousEvidenceCount:
        current.spontaneousEvidenceCount + (hasSpontaneous ? 1 : 0),
      mcqOnly:
        current.spontaneousEvidenceCount + (hasSpontaneous ? 1 : 0) === 0,
      lastAssessedAt: session.completedAt,
    };

    // Track recurring grammar/lexical patterns discovered during open diagnostic production
    for (const errText of report.errors) {
      if (errText.startsWith("past_continuous_past_verb")) {
        const prev = nextRecurringErrors["past_continuous_past_verb"];
        nextRecurringErrors["past_continuous_past_verb"] = {
          patternId: "past_continuous_past_verb",
          occurrences: (prev?.occurrences ?? 0) + 1,
          remediatedCount: prev?.remediatedCount ?? 0,
          lastSeenAt: session.completedAt,
          sampleSnippet: errText.slice(0, 140),
        };
      }
    }
  }

  // Feed professional_communication when QA professional items are passed
  const passedQaCount = session.answers.filter(
    (a) => a.context === "professional_qa" && a.correct
  ).length;
  if (passedQaCount > 0) {
    const prof = nextSkills.professional_communication;
    nextSkills.professional_communication = {
      ...prof,
      evidenceCount: prof.evidenceCount + passedQaCount,
      lastAssessedAt: session.completedAt,
    };
  }

  const prevHistory = state.diagnosticHistory ?? [];

  return {
    ...state,
    initialDiagnosticDone: true,
    skills: nextSkills,
    recurringErrors: nextRecurringErrors,
    diagnosticHistory: [session, ...prevHistory].slice(0, 20),
  };
}

export const DIAGNOSTIC_SKILL_LABELS: Record<DiagnosticSkillKey, string> = {
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  reading: "Reading",
  listening: "Listening",
  writing: "Writing",
  speaking: "Speaking",
};

export const DIAGNOSTIC_SKILL_KEYS_LIST: readonly EnglishSkillKey[] =
  DIAGNOSTIC_CORE_SKILLS;
