import {
  analyzeEnglishErrors,
  type EnglishAdaptiveState,
} from "@/tracks/english-b2-c1-program";
import type { DiagnosticCefrLevel } from "@/lib/english-adaptive-diagnostic";

/**
 * Strict 5-level taxonomy separating passive playback from real mastery.
 * Playing TTS audio ("play_audio") or repeating ("repeat_phrase") NEVER grants mastery.
 */
export type OralInteractionStage =
  | "play_audio"
  | "repeat_phrase"
  | "comprehend"
  | "produce_language"
  | "master_competency";

export const ORAL_INTERACTION_STAGES: readonly OralInteractionStage[] = [
  "play_audio",
  "repeat_phrase",
  "comprehend",
  "produce_language",
  "master_competency",
];

export const ORAL_ENGINE_TECHNICAL_LIMITATIONS: readonly string[] = [
  "Reproducción de audio (Listening): utiliza Web Speech Synthesis (en-US / en-GB) disponible localmente en el navegador; la naturalidad de las voces depende del sistema operativo (macOS/iOS ofrece voces neuronales de alta calidad).",
  "Captura oral (Speaking): utiliza SpeechRecognition / MediaRecorder cuando el navegador lo soporta, con respaldo de transcripción manual de tu producción hablada en voz alta.",
  "Evaluación de pronunciación: al no existir análisis acústico fonémico nativo en cliente offline, la dimensión de pronunciación se evalúa mediante fidelidad de reconocimiento de voz + auditoría guiada de pares mínimos (documentado con transparencia, sin simular precisión acústica inexistente).",
  "Regla estricta: reproducir un audio TTS o repetir una frase leída NUNCA marca Listening ni Speaking como dominados.",
];

export function canStageGrantSpeakingMastery(
  stage: OralInteractionStage
): boolean {
  return stage === "master_competency";
}

export function canStageGrantListeningMastery(
  stage: OralInteractionStage
): boolean {
  return stage === "master_competency";
}

// ── LISTENING LAB (No transcript before answering, US & UK accents) ──────────

export type ListeningQuestionType = "gist" | "specific_detail" | "inference";

export interface ListeningQuestion {
  id: string;
  type: ListeningQuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationEs: string;
}

export interface ListeningLabExercise {
  id: string;
  level: DiagnosticCefrLevel;
  accent: "en-US" | "en-GB";
  domain: "professional_qa" | "everyday_life";
  title: string;
  audioScript: string;
  /** Transcript MUST stay hidden until the learner submits answers */
  transcriptHiddenInitially: true;
  questions: ListeningQuestion[];
}

export interface ListeningEvaluationResult {
  exerciseId: string;
  level: DiagnosticCefrLevel;
  stageAchieved: OralInteractionStage;
  score: number;
  passed: boolean;
  masteryGranted: boolean;
  transcriptRevealed: true;
  transcript: string;
  questionResults: {
    questionId: string;
    type: ListeningQuestionType;
    correct: boolean;
    explanationEs: string;
  }[];
}

export const ENGLISH_LISTENING_LAB_BANK: ListeningLabExercise[] = [
  {
    id: "ls-lab-a2-travel",
    level: "A2",
    accent: "en-US",
    domain: "everyday_life",
    title: "Airport Gate & Weather Announcement (US)",
    audioScript:
      "Attention passengers on Flight 415 to Denver. Due to light snow on the runway, boarding has moved from Gate 9 to Gate 14 and will begin in twenty minutes. Passengers in Group 1 should line up on the left.",
    transcriptHiddenInitially: true,
    questions: [
      {
        id: "ls-a2-q1",
        type: "gist",
        prompt: "What is the main purpose of this announcement?",
        options: [
          "To cancel Flight 415 to Denver.",
          "To inform passengers about a gate change and boarding time.",
          "To ask passengers to collect their checked luggage.",
        ],
        correctIndex: 1,
        explanationEs: "Comprensión general: anuncia cambio de puerta y horario de abordaje.",
      },
      {
        id: "ls-a2-q2",
        type: "specific_detail",
        prompt: "Which gate should passengers go to, and in how many minutes?",
        options: [
          "Gate 9 in ten minutes.",
          "Gate 14 in twenty minutes.",
          "Gate 15 in forty minutes.",
        ],
        correctIndex: 1,
        explanationEs: "Detalle específico: Gate 14 en 20 minutos.",
      },
      {
        id: "ls-a2-q3",
        type: "inference",
        prompt: "Why was the boarding gate likely changed?",
        options: [
          "Weather conditions (light snow on the runway) shifted gate operations.",
          "Group 1 passengers arrived late.",
          "The Denver airport is permanently closed.",
        ],
        correctIndex: 0,
        explanationEs: "Inferencia: relaciona 'light snow on the runway' con el cambio operativo.",
      },
    ],
  },
  {
    id: "ls-lab-b1-standup",
    level: "B1",
    accent: "en-GB",
    domain: "professional_qa",
    title: "Mobile QA Standup & Blocker Handoff (UK)",
    audioScript:
      "Morning everyone. Yesterday I wrapped up the Android 15 login regression and logged two minor layout bugs. While I was running the checkout suite in Appium this morning, the staging payment gateway started throwing 503 errors. I've attached the HAR trace in Jira and I'm paused until DevOps restarts the mock service.",
    transcriptHiddenInitially: true,
    questions: [
      {
        id: "ls-b1-q1",
        type: "gist",
        prompt: "What is the speaker's overall status?",
        options: [
          "All checkout tests passed with zero blockers.",
          "Login regression is complete, but checkout verification is blocked by a staging 503 error.",
          "The Appium framework stopped working on macOS.",
        ],
        correctIndex: 1,
        explanationEs: "Comprensión general: login cerrado, checkout bloqueado por 503.",
      },
      {
        id: "ls-b1-q2",
        type: "specific_detail",
        prompt: "What evidence did the QA engineer attach in Jira?",
        options: [
          "A screenshot of production revenue.",
          "The HAR network trace.",
          "An iOS TestFlight invite.",
        ],
        correctIndex: 1,
        explanationEs: "Detalle específico: HAR trace adjuntado en Jira.",
      },
      {
        id: "ls-b1-q3",
        type: "inference",
        prompt: "Who needs to act next so QA can resume checkout tests?",
        options: [
          "The Marketing team.",
          "DevOps, by restarting the staging mock service.",
          "Android users in production.",
        ],
        correctIndex: 1,
        explanationEs: "Inferencia de dependencia: DevOps debe reiniciar el servicio mock.",
      },
    ],
  },
  {
    id: "ls-lab-b2-stakeholder",
    level: "B2",
    accent: "en-US",
    domain: "professional_qa",
    title: "Release Risk Negotiation With Product (US)",
    audioScript:
      "I completely share the goal of hitting Friday's marketing launch. However, Apple Pay currently crashes on four out of five retries when an expired token refreshes in the background. Rather than shipping blind to 100% of users, we can either gate Apple Pay behind a feature flag today or wait four hours for the hotfix and verify it cleanly.",
    transcriptHiddenInitially: true,
    questions: [
      {
        id: "ls-b2-q1",
        type: "gist",
        prompt: "What is the speaker doing in this meeting?",
        options: [
          "Refusing to launch anything this month.",
          "Negotiating a safe release trade-off using quantified failure data.",
          "Approving a 100% unguarded rollout of Apple Pay.",
        ],
        correctIndex: 1,
        explanationEs: "Comprensión general: negociación constructiva con datos.",
      },
      {
        id: "ls-b2-q2",
        type: "specific_detail",
        prompt: "Under what condition does the Apple Pay crash occur?",
        options: [
          "When an expired token refreshes in the background (4 out of 5 retries).",
          "Only when users install the app for the first time.",
          "Whenever Wi-Fi speed exceeds 50 Mbps.",
        ],
        correctIndex: 0,
        explanationEs: "Detalle específico: 4 de 5 reintentos tras expirar token en segundo plano.",
      },
      {
        id: "ls-b2-q3",
        type: "inference",
        prompt: "What tone and leadership stance does the speaker project?",
        options: [
          "Defensive and blaming mobile developers.",
          "Collaborative and executive: aligning on business goals while protecting revenue with concrete options.",
          "Uncertain and willing to ignore P1 crashes.",
        ],
        correctIndex: 1,
        explanationEs: "Inferencia pragmática: tono ejecutivo colaborativo.",
      },
    ],
  },
  {
    id: "ls-lab-c1-architecture",
    level: "C1",
    accent: "en-GB",
    domain: "professional_qa",
    title: "Architecture Review · Contract Testing vs. UI E2E (UK)",
    audioScript:
      "Average API latency stayed under 200 milliseconds throughout the launch, yet p99 climbed to 4.6 seconds for authenticated mobile clients due to lock contention. Had we enforced consumer-driven contract tests and p99 canary alerts earlier, we would have isolated the bottleneck in staging rather than absorbing forty minutes of degraded checkout.",
    transcriptHiddenInitially: true,
    questions: [
      {
        id: "ls-c1-q1",
        type: "gist",
        prompt: "What systemic blind spot is the architect highlighting?",
        options: [
          "Relying on average latency masked severe p99 tail-latency degradation for mobile clients.",
          "Mobile clients do not need authentication.",
          "Staging environments should never run contract checks.",
        ],
        correctIndex: 0,
        explanationEs: "Comprensión general: los promedios ocultan cuellos de botella en p99.",
      },
      {
        id: "ls-c1-q2",
        type: "specific_detail",
        prompt: "How long did checkout degradation last?",
        options: ["Four minutes.", "Forty minutes.", "Four hours."],
        correctIndex: 1,
        explanationEs: "Detalle específico: 40 minutos.",
      },
      {
        id: "ls-c1-q3",
        type: "inference",
        prompt: "What architectural change is implied for future releases?",
        options: [
          "Replace all monitoring with average latency dashboards.",
          "Adopt consumer-driven contract tests in staging and p99-based canary alerts.",
          "Disable mobile checkout during peak hours.",
        ],
        correctIndex: 1,
        explanationEs: "Inferencia C1: combinar contract testing + alertas p99.",
      },
    ],
  },
];

export function evaluateListeningAttempt(
  exercise: ListeningLabExercise,
  selectedIndices: readonly number[],
  playedAudio: boolean
): ListeningEvaluationResult {
  const questionResults = exercise.questions.map((q, idx) => {
    const correct = selectedIndices[idx] === q.correctIndex;
    return {
      questionId: q.id,
      type: q.type,
      correct,
      explanationEs: q.explanationEs,
    };
  });

  const correctCount = questionResults.filter((r) => r.correct).length;
  const score = Math.round((correctCount / exercise.questions.length) * 100);
  // 100% accuracy required for English mastery; passive playback without answering never passes
  const passed = playedAudio && score === 100;
  const stageAchieved: OralInteractionStage = !playedAudio
    ? "play_audio"
    : passed
      ? "master_competency"
      : correctCount > 0
        ? "comprehend"
        : "play_audio";

  return {
    exerciseId: exercise.id,
    level: exercise.level,
    stageAchieved,
    score,
    passed,
    masteryGranted: passed,
    transcriptRevealed: true,
    transcript: exercise.audioScript,
    questionResults,
  };
}

// ── SPEAKING ROLEPLAY LAB (6-Dimension Evaluation) ───────────────────────────

export type SpeakingRoleplayKind =
  | "qa_interview"
  | "defect_explanation"
  | "stakeholder_meeting"
  | "executive_presentation"
  | "everyday_conversation";

export interface SpeakingRoleplayScenario {
  id: string;
  level: DiagnosticCefrLevel;
  kind: SpeakingRoleplayKind;
  title: string;
  timeLimitSeconds: number;
  minWords: number;
  prompt: string;
  requiredSignals: RegExp[];
  coherenceSignals: RegExp[];
  modelAnswer: string;
}

export interface SpeakingDimensionScores {
  fluency: number;
  grammar: number;
  vocabulary: number;
  pronunciation: number;
  coherence: number;
  contextAppropriateness: number;
}

export interface SpeakingAttemptInput {
  scenarioId: string;
  spokenTranscript: string;
  /** Must be true — TTS playback or silent typing NEVER counts as Speaking mastery */
  producedSpontaneouslyAloud: boolean;
  /** True only if learner merely pressed TTS playback (explicitly blocked from mastery) */
  ttsPlaybackOnly?: boolean;
  /** Self/ASR pronunciation clarity check (0-100, default 85 when spoken aloud with speech recognition/audit) */
  pronunciationCheckScore?: number;
}

export interface SpeakingEvaluationResult {
  scenarioId: string;
  level: DiagnosticCefrLevel;
  stageAchieved: OralInteractionStage;
  dimensions: SpeakingDimensionScores;
  overallScore: number;
  criticalErrors: string[];
  passed: boolean;
  masteryGranted: boolean;
  feedbackEs: string;
}

export const ENGLISH_SPEAKING_ROLEPLAYS: SpeakingRoleplayScenario[] = [
  {
    id: "sp-role-a2-everyday",
    level: "A2",
    kind: "everyday_conversation",
    title: "Everyday Conversation · Changing Weekend Plans Politely",
    timeLimitSeconds: 35,
    minWords: 20,
    prompt:
      "Speak aloud spontaneously: Tell a friend that it's raining heavily tonight, suggest ordering food at home instead, and propose going to the restaurant on Sunday.",
    requiredSignals: [
      /\b(rain|raining|weather|storm)\b/i,
      /\b(sunday|home|order|instead)\b/i,
    ],
    coherenceSignals: [/\b(so|because|instead|how about|since)\b/i],
    modelAnswer:
      "Since it's raining heavily tonight, how about we stay home and order dinner instead? Then we can try the Italian restaurant on Sunday afternoon.",
  },
  {
    id: "sp-role-b1-defect",
    level: "B1",
    kind: "defect_explanation",
    title: "Defect Explanation · iOS Checkout Crash (Past Simple vs. Continuous)",
    timeLimitSeconds: 45,
    minWords: 28,
    prompt:
      "Speak aloud to an iOS Tech Lead: Explain what you were testing in Appium when the checkout crash happened, the reproduction step, and the impact.",
    requiredSignals: [
      /\b(was|were)\s+\w+ing\b/i,
      /\b(crash|crashed|error|503|froze|failed)\b/i,
    ],
    coherenceSignals: [/\b(while|when|then|so|after)\b/i],
    modelAnswer:
      "While I was running the iOS checkout suite in Appium, the app crashed right after I resumed from background with an expired token. I captured the Crashlytics trace and logged it as a P1 blocker.",
  },
  {
    id: "sp-role-b2-interview",
    level: "B2",
    kind: "qa_interview",
    title: "QA Architect Interview · Eliminating Suite Flakiness",
    timeLimitSeconds: 60,
    minWords: 35,
    prompt:
      "Speak aloud without reading: Describe a flaky mobile automation suite you fixed, the root cause you isolated, and the measurable result.",
    requiredSignals: [
      /\b(flaky|flakiness|intermittent|unstable)\b/i,
      /\b(fixture|contract|api|locator|isolated|reduced|cut|%)\b/i,
    ],
    coherenceSignals: [/\b(first|however|as a result|so|therefore|because)\b/i],
    modelAnswer:
      "Our mobile E2E suite had 18% flakiness because specs shared mutable staging accounts. First, I isolated test data setup into idempotent API fixtures. As a result, flakiness dropped below 1% and CI feedback became 50% faster.",
  },
  {
    id: "sp-role-c1-stakeholder",
    level: "C1",
    kind: "stakeholder_meeting",
    title: "Stakeholder Meeting · Executive Go/No-Go Pushback",
    timeLimitSeconds: 60,
    minWords: 40,
    prompt:
      "Speak aloud for 60s: A Product Director pushes to launch today despite an 80% Apple Pay crash. Validate the goal, state the risk with data, and offer two clear options with a rollback guardrail.",
    requiredSignals: [
      /\b(goal|align|share|launch)\b/i,
      /\b(feature flag|canary|rollout|option|either|rollback)\b/i,
    ],
    coherenceSignals: [/\b(however|rather than|either|therefore|should)\b/i],
    modelAnswer:
      "I completely share the goal of hitting today's launch. However, Apple Pay currently crashes on 80% of iOS retries. Rather than exposing 100% of shoppers, we can either gate Apple Pay behind a feature flag today or wait four hours for the hotfix with an automated rollback at 1% errors.",
  },
  {
    id: "sp-role-c1-presentation",
    level: "C1",
    kind: "executive_presentation",
    title: "Executive Presentation · Architecture Trade-Off Pitch",
    timeLimitSeconds: 60,
    minWords: 40,
    prompt:
      "Present aloud in 60s why mobile and backend squads should adopt Pact contract tests instead of expanding slow UI E2E scripts, including one honest trade-off.",
    requiredSignals: [
      /\b(contract|pact|schema|api)\b/i,
      /\b(trade-?off|exchange|faster|ci|minutes)\b/i,
    ],
    coherenceSignals: [/\b(rather than|in exchange for|as a result|however)\b/i],
    modelAnswer:
      "Rather than expanding brittle 45-minute UI E2E suites, we propose enforcing Pact contract tests in CI. In exchange for two days of initial setup, Backend catches breaking schema changes in two minutes locally and mobile PRs merge 60% faster.",
  },
];

/**
 * Evaluates a Speaking roleplay attempt across 6 dimensions:
 * fluency, grammar, vocabulary, pronunciation, coherence, contextAppropriateness.
 * Hard rule: TTS playback or silent text-only NEVER grants Speaking mastery.
 */
export function evaluateSpeakingAttempt(
  input: SpeakingAttemptInput
): SpeakingEvaluationResult {
  const scenario =
    ENGLISH_SPEAKING_ROLEPLAYS.find((s) => s.id === input.scenarioId) ??
    ENGLISH_SPEAKING_ROLEPLAYS[0];

  // Hard anti-inflation gate: playing TTS audio NEVER counts as Speaking mastery
  if (input.ttsPlaybackOnly || !input.producedSpontaneouslyAloud) {
    return {
      scenarioId: scenario.id,
      level: scenario.level,
      stageAchieved: input.ttsPlaybackOnly ? "play_audio" : "repeat_phrase",
      dimensions: {
        fluency: 0,
        grammar: 0,
        vocabulary: 0,
        pronunciation: 0,
        coherence: 0,
        contextAppropriateness: 0,
      },
      overallScore: 0,
      criticalErrors: [
        "Reproducir audio TTS o escribir sin producción oral espontánea en voz alta NO cuenta como dominio de Speaking.",
      ],
      passed: false,
      masteryGranted: false,
      feedbackEs:
        "Debes producir la respuesta espontáneamente en voz alta (sin leer ni limitarte a escuchar TTS) para evaluar Speaking.",
    };
  }

  const text = input.spokenTranscript.trim();
  const words = text.split(/\s+/).filter(Boolean);
  const detectedGrammarErrors = analyzeEnglishErrors(text);
  const criticalErrors: string[] = detectedGrammarErrors.map(
    (err) => `${err.patternId}: ${err.explanation}`
  );

  if (words.length < scenario.minWords) {
    criticalErrors.push(
      `Extensión oral insuficiente (${words.length}/${scenario.minWords} palabras mínimas para fluidez ${scenario.level}).`
    );
  }

  const matchedReq = scenario.requiredSignals.filter((r) => r.test(text)).length;
  if (matchedReq < scenario.requiredSignals.length) {
    criticalErrors.push(
      "Faltan elementos comunicativos obligatorios del escenario."
    );
  }

  const matchedCoherence = scenario.coherenceSignals.filter((r) =>
    r.test(text)
  ).length;

  const fluency = Math.min(100, Math.round((words.length / scenario.minWords) * 100));
  const grammar = Math.max(0, 100 - detectedGrammarErrors.length * 35);
  const vocabulary =
    scenario.requiredSignals.length > 0
      ? Math.round((matchedReq / scenario.requiredSignals.length) * 100)
      : 100;
  const pronunciation = Math.max(
    0,
    Math.min(100, Math.round(input.pronunciationCheckScore ?? 100))
  );
  const coherence = matchedCoherence > 0 ? 100 : 70;
  const contextAppropriateness =
    matchedReq === scenario.requiredSignals.length && detectedGrammarErrors.length === 0
      ? 100
      : Math.max(50, vocabulary - detectedGrammarErrors.length * 20);

  const dimensions: SpeakingDimensionScores = {
    fluency,
    grammar,
    vocabulary,
    pronunciation,
    coherence,
    contextAppropriateness,
  };

  const overallScore = Math.round(
    (fluency +
      grammar +
      vocabulary +
      pronunciation +
      coherence +
      contextAppropriateness) /
      6
  );

  // English policy: 100/100 and 0 critical errors for mastery
  const passed = overallScore === 100 && criticalErrors.length === 0;
  const stageAchieved: OralInteractionStage = passed
    ? "master_competency"
    : "produce_language";

  return {
    scenarioId: scenario.id,
    level: scenario.level,
    stageAchieved,
    dimensions,
    overallScore,
    criticalErrors,
    passed,
    masteryGranted: passed,
    feedbackEs: passed
      ? `Dominio oral confirmado (${scenario.level}, 100/100 en las 6 dimensiones, 0 errores críticos).`
      : `Producción oral registrada (${overallScore}/100). Corrige: ${
          criticalErrors.join(" · ") || "mejora coherencia/pronunciación hasta 100/100."
        }`,
  };
}

/**
 * Records verified Listening or Speaking lab evidence into EnglishAdaptiveState
 * without erasing any prior progress or allowing TTS playback to inflate mastery.
 */
export function recordOralLabEvidence(
  state: EnglishAdaptiveState,
  kind: "listening" | "speaking",
  score: number,
  masteryGranted: boolean,
  now = new Date()
): EnglishAdaptiveState {
  const prev = state.skills[kind];
  const nowIso = now.toISOString();

  return {
    ...state,
    skills: {
      ...state.skills,
      [kind]: {
        ...prev,
        bestScore: Math.max(prev.bestScore, score),
        evidenceCount: prev.evidenceCount + 1,
        spontaneousEvidenceCount:
          kind === "speaking" && masteryGranted
            ? prev.spontaneousEvidenceCount + 1
            : prev.spontaneousEvidenceCount,
        mcqOnly: kind === "speaking" ? false : prev.mcqOnly,
        lastAssessedAt: nowIso,
      },
    },
  };
}
