import type { RubricCriterion } from "@/types/learning";
import type { AdaptiveDiagnosticSession } from "@/lib/english-adaptive-diagnostic";
import type { IncompleteEnglishSession } from "@/lib/english-continuity-planner";

export type EnglishSkillKey =
  | "reading"
  | "listening"
  | "writing"
  | "speaking"
  | "grammar"
  | "vocabulary"
  | "pronunciation"
  | "professional_communication";

export type AdaptiveCefrBand = "A2+" | "B1" | "B1+" | "B2" | "B2+" | "C1";

export type RecurringErrorPatternId =
  | "past_continuous_past_verb"
  | "preposition_calque"
  | "spanish_false_friend"
  | "agreement_or_weakener";

export interface SkillProgressRecord {
  skill: EnglishSkillKey;
  currentBand: AdaptiveCefrBand;
  bestScore: number;
  evidenceCount: number;
  spontaneousEvidenceCount: number;
  mcqOnly: boolean;
  lastAssessedAt: string | null;
}

export interface RecurringErrorTracker {
  patternId: RecurringErrorPatternId;
  occurrences: number;
  remediatedCount: number;
  lastSeenAt: string;
  sampleSnippet: string;
}

export interface EnglishAdaptiveState {
  initialDiagnosticDone: boolean;
  skills: Record<EnglishSkillKey, SkillProgressRecord>;
  recurringErrors: Record<string, RecurringErrorTracker>;
  completedScenarioIds: string[];
  nextReassessmentDueAt: string | null;
  diagnosticHistory?: AdaptiveDiagnosticSession[];
  incompleteSession?: IncompleteEnglishSession | null;
}

export interface EnglishSkillMeta {
  key: EnglishSkillKey;
  label: string;
  baselineBand: AdaptiveCefrBand;
  targetBand: AdaptiveCefrBand;
  coreFourSkill: boolean;
  focusDescription: string;
}

export const ENGLISH_EIGHT_SKILLS: EnglishSkillMeta[] = [
  {
    key: "reading",
    label: "Reading",
    baselineBand: "B1",
    targetBand: "C1",
    coreFourSkill: true,
    focusDescription: "RFCs, incident postmortems, OWASP/ISTQB specs and nuanced trade-offs.",
  },
  {
    key: "listening",
    label: "Listening",
    baselineBand: "B1",
    targetBand: "C1",
    coreFourSkill: true,
    focusDescription: "Fast US/UK engineering syncs, connected speech and spontaneous stakeholder Q&A.",
  },
  {
    key: "writing",
    label: "Writing",
    baselineBand: "A2+",
    targetBand: "C1",
    coreFourSkill: true,
    focusDescription: "Executive Release Briefs (BLUF), high-severity bug reports and architectural RFCs.",
  },
  {
    key: "speaking",
    label: "Speaking",
    baselineBand: "A2+",
    targetBand: "C1",
    coreFourSkill: true,
    focusDescription: "Spontaneous production under time constraints without Spanish calques.",
  },
  {
    key: "grammar",
    label: "Grammar",
    baselineBand: "A2+",
    targetBand: "C1",
    coreFourSkill: false,
    focusDescription: "Past Simple vs. Past Continuous (eliminating 'was/were + past verb'), conditionals & prepositions.",
  },
  {
    key: "vocabulary",
    label: "Vocabulary",
    baselineBand: "B1",
    targetBand: "C1",
    coreFourSkill: false,
    focusDescription: "Mobile QA Architect precision verbs (mitigate, isolate, decouple, gate, amortize).",
  },
  {
    key: "pronunciation",
    label: "Pronunciation",
    baselineBand: "B1",
    targetBand: "C1",
    coreFourSkill: false,
    focusDescription: "-ed endings (/t/ /d/ /ɪd/), stress in tech terms, weak forms & connected speech.",
  },
  {
    key: "professional_communication",
    label: "Professional Communication",
    baselineBand: "A2+",
    targetBand: "C1",
    coreFourSkill: false,
    focusDescription: "QA interviews, architecture debates, risk framing, negotiation and mentoring.",
  },
];

export type ProfessionalScenarioKind =
  | "qa_interview"
  | "architecture_discussion"
  | "defect_explanation"
  | "stakeholder_meeting"
  | "release_recommendation"
  | "risk_communication"
  | "negotiation"
  | "leadership_mentoring";

export interface EnglishProfessionalScenario {
  id: string;
  kind: ProfessionalScenarioKind;
  title: string;
  targetBand: "B2" | "C1";
  skillsTested: EnglishSkillKey[];
  constraint: string;
  prompt: string;
  spontaneousSpeakingCue: string;
  modelFrame: string;
  rubric: RubricCriterion[];
}

const STANDARD_CEFR_RUBRIC = (contextLabel: string): RubricCriterion[] => [
  {
    id: `${contextLabel}-grammar`,
    label: "Tense/Aspect, Prepositions & Sentence Structure",
    weightPercent: 35,
    passingStandard:
      "Accurate Past Simple vs. Past Continuous (zero 'was/were + past verb'), exact prepositions and natural clause structure.",
    source: "CEFR B2–C1 Grammatical Accuracy",
  },
  {
    id: `${contextLabel}-lexis`,
    label: "Professional Vocabulary & Register",
    weightPercent: 30,
    passingStandard:
      "Uses precise Mobile QA / Architecture terminology without Spanish false friends or hedging weakeners.",
    source: "CEFR B2–C1 Vocabulary Range & Pragmatics",
  },
  {
    id: `${contextLabel}-communicative`,
    label: "Spontaneous Task Achievement & Executive Clarity",
    weightPercent: 35,
    passingStandard:
      "Directly answers the scenario under realistic constraints with BLUF structure, quantified impact and clear next step.",
    source: "CEFR B2–C1 Coherence & Interaction",
  },
];

export const ENGLISH_PROFESSIONAL_SCENARIOS: EnglishProfessionalScenario[] = [
  {
    id: "en-scen-qa-interview",
    kind: "qa_interview",
    title: "QA Architect Interview · Incident & Flakiness Turnaround",
    targetBand: "B2",
    skillsTested: ["speaking", "grammar", "professional_communication"],
    constraint: "90 seconds spoken or 120 words max · Past Simple vs. Past Continuous",
    prompt:
      "Tell me about a time your mobile test suite was failing intermittently right before a release. What were you doing when the outage happened, and what did you change permanently?",
    spontaneousSpeakingCue:
      "Speak for 60s without reading: use 'was/were + -ing' for background context and Past Simple for completed actions.",
    modelFrame:
      "While we were running the iOS regression suite, the sandbox API started returning 503s. We isolated the auth setup into API fixtures and cut flakiness from 18% to under 1%.",
    rubric: STANDARD_CEFR_RUBRIC("qa-interview"),
  },
  {
    id: "en-scen-architecture",
    kind: "architecture_discussion",
    title: "Technical Architecture Discussion · Contract vs. E2E Trade-off",
    targetBand: "C1",
    skillsTested: ["speaking", "writing", "vocabulary", "professional_communication"],
    constraint: "130 words max · Must contrast 2 alternatives with trade-offs",
    prompt:
      "Backend wants to rely solely on UI E2E tests for mobile checkout changes. Propose shifting schema checks to consumer-driven contract tests and explain the trade-off.",
    spontaneousSpeakingCue:
      "Defend your recommendation aloud in 45s using 'Rather than...' and 'In exchange for...'.",
    modelFrame:
      "Rather than expanding brittle UI E2E suites, we should enforce Pact contract checks in CI, trading minor initial setup for 60% faster PR feedback.",
    rubric: STANDARD_CEFR_RUBRIC("arch-disc"),
  },
  {
    id: "en-scen-defect",
    kind: "defect_explanation",
    title: "Defect Explanation · High-Severity iOS Background Crash",
    targetBand: "B2",
    skillsTested: ["writing", "grammar", "vocabulary"],
    constraint: "80–110 words · Reproduction, expected vs. actual, business impact",
    prompt:
      "Explain to an iOS Tech Lead why a crash occurring when returning from background with an expired token is a P1 release blocker.",
    spontaneousSpeakingCue:
      "Walk through the reproduction steps aloud in 30 seconds with clear sequencing connectors.",
    modelFrame:
      "When a user resumes the app after token expiration, the checkout screen crashes 100% of the time on iOS 18 instead of prompting re-authentication.",
    rubric: STANDARD_CEFR_RUBRIC("defect-exp"),
  },
  {
    id: "en-scen-stakeholder",
    kind: "stakeholder_meeting",
    title: "Stakeholder Meeting · Handling 'QA Always Delays Releases'",
    targetBand: "C1",
    skillsTested: ["speaking", "listening", "professional_communication"],
    constraint: "60 seconds · Validate shared goal, present data, offer 2 options",
    prompt:
      "A Product Director interrupts you saying QA is slowing down the launch. Respond calmly with evidence and two clear decision paths.",
    spontaneousSpeakingCue:
      "Deliver your response aloud with downward inflection and zero defensive tone.",
    modelFrame:
      "I share the goal of shipping today. However, Apple Pay currently fails on 4 out of 5 attempts; we can either gate Apple Pay behind a feature flag today or wait 4 hours for the fix.",
    rubric: STANDARD_CEFR_RUBRIC("stakeholder"),
  },
  {
    id: "en-scen-release",
    kind: "release_recommendation",
    title: "Release Recommendation · Conditional Go Brief (BLUF)",
    targetBand: "C1",
    skillsTested: ["writing", "reading", "professional_communication"],
    constraint: "<= 140 words · BLUF first line + numeric rollback trigger",
    prompt:
      "Write a Conditional Go recommendation for mobile v5.0 given 99.8% crash-free beta sessions and a 3% push notification delay on low-end Android.",
    spontaneousSpeakingCue:
      "Read your BLUF headline and rollback trigger aloud in under 25 seconds.",
    modelFrame:
      "Recommendation: Conditional Go for v5.0 via 10% phased rollout. Automatic rollback triggers if error rate exceeds 1% within 24 hours.",
    rubric: STANDARD_CEFR_RUBRIC("release-rec"),
  },
  {
    id: "en-scen-risk",
    kind: "risk_communication",
    title: "Risk Communication · Translating p99 & Blast Radius",
    targetBand: "B2",
    skillsTested: ["writing", "speaking", "vocabulary"],
    constraint: "90 words · No raw jargon without business impact",
    prompt:
      "Explain to non-technical leadership why a p99 checkout latency spike from 800ms to 4.2s threatens conversion even though average latency looks normal.",
    spontaneousSpeakingCue:
      "Explain p99 vs. average in 30s using a concrete customer checkout analogy.",
    modelFrame:
      "Although average latency looks healthy, the slowest 1% of checkouts now take over 4 seconds, putting high-value peak-hour transactions at risk of abandonment.",
    rubric: STANDARD_CEFR_RUBRIC("risk-comm"),
  },
  {
    id: "en-scen-negotiation",
    kind: "negotiation",
    title: "Negotiation · Scope & Testability Contract with Dev Lead",
    targetBand: "C1",
    skillsTested: ["speaking", "writing", "professional_communication"],
    constraint: "100 words · Acknowledge overhead + propose amortized solution",
    prompt:
      "Negotiate adding mandatory accessibilityIdentifier / testTag props in new PRs after Dev pushes back citing extra effort.",
    spontaneousSpeakingCue:
      "Pre-empt the developer overhead objection aloud in 40 seconds.",
    modelFrame:
      "While adding identifiers takes ~5 minutes per PR, we can provide a lint rule and template to automate 90% of it and cut weekly CI reruns in half.",
    rubric: STANDARD_CEFR_RUBRIC("negotiation"),
  },
  {
    id: "en-scen-leadership",
    kind: "leadership_mentoring",
    title: "Leadership & Mentoring · Coaching a Mid-Level QA Engineer",
    targetBand: "C1",
    skillsTested: ["speaking", "listening", "professional_communication"],
    constraint: "100 words · Constructive, specific, actionable feedback",
    prompt:
      "Mentor a QA engineer who relies on hardcoded sleeps and brittle XPaths in PRs, guiding them toward resilient locators without discouraging them.",
    spontaneousSpeakingCue:
      "Deliver constructive 1-on-1 feedback aloud in 45 seconds.",
    modelFrame:
      "Your coverage of edge cases is thorough. To make the suite resilient in CI, let's replace hardcoded waits with web-first assertions and pair on role-based locators for 20 minutes.",
    rubric: STANDARD_CEFR_RUBRIC("leadership"),
  },
];

export interface DetectedLanguageError {
  patternId: RecurringErrorPatternId;
  matchedText: string;
  explanation: string;
  correctionRule: string;
  remediationDrill: string;
  srsFront: string;
  srsBack: string;
}

const ERROR_PATTERNS: Array<{
  patternId: RecurringErrorPatternId;
  regex: RegExp;
  explanation: string;
  correctionRule: string;
  remediationDrill: string;
  srsFront: string;
  srsBack: string;
}> = [
  {
    patternId: "past_continuous_past_verb",
    regex:
      /\b(?:was|were)\s+(?:went|did|had|made|saw|came|took|got|gave|found|told|worked|tested|checked|fixed|deployed|crashed|failed|started|ran|wrote|sent)\b/gi,
    explanation:
      "Error recurrente detectado: 'was/were + verbo en pasado' en lugar de Past Continuous ('was/were + -ing') o Past Simple directo.",
    correctionRule:
      "Usa 'was/were + verb-ing' para acción en progreso en pasado (ej. 'I was testing') o Past Simple solo ('I tested / I went') para acción terminada.",
    remediationDrill:
      "Reescribe 3 frases contrastando fondo en progreso + interrupción: 'While I was [verb-ing], the build [Past Simple]'.",
    srsFront:
      "Corrige el error 'was/were + past verb': 'I was tested the app when it was crashed.'",
    srsBack:
      "I was testing the app when it crashed. (Past Continuous = was/were + -ing; Past Simple = crashed).",
  },
  {
    patternId: "preposition_calque",
    regex:
      /\b(?:depend(?:s|ed|ing)?\s+of|access\s+of|consist(?:s|ed)?\s+on|for\s+to\s+\w+|in\s+the\s+other\s+hand)\b/gi,
    explanation:
      "Calco de preposición del español detectado (ej. 'depend of', 'access of', 'for to').",
    correctionRule:
      "Usa 'depend on', 'access to', 'consist of', 'to + infinitive' y 'on the other hand'.",
    remediationDrill:
      "Redacta 3 frases técnicas reales usando 'depend on', 'access to' y 'on the other hand'.",
    srsFront:
      "Corrige las preposiciones: 'It depends of having access of staging for to test.'",
    srsBack:
      "It depends on having access to staging to test (or: in order to test).",
  },
  {
    patternId: "spanish_false_friend",
    regex:
      /\b(?:make\s+a\s+question|do\s+a\s+deploy|assist\s+to\s+the\s+meeting|pretend\s+to\s+release)\b/gi,
    explanation:
      "Falso amigo o colocación literal del español detectada.",
    correctionRule:
      "Usa 'ask a question', 'deploy / run a deployment', 'attend the meeting', 'intend / plan to release'.",
    remediationDrill:
      "Sustituye 3 calcos por colocaciones nativas de ingeniería en tu próximo update de Slack.",
    srsFront:
      "Reemplaza los calcos: 'make a question', 'do a deploy', 'assist to the meeting'",
    srsBack:
      "ask a question · deploy / run a deployment · attend the meeting",
  },
  {
    patternId: "agreement_or_weakener",
    regex: /\b(?:I\s+am\s+agree|maybe\s+a\s+little\s+bit|more\s+better)\b/gi,
    explanation:
      "Error de concordancia ('I am agree') o debilitador innecesario en registro profesional.",
    correctionRule:
      "Usa 'I agree' (nunca 'I am agree'), 'better' (nunca 'more better') y afirmaciones directas basadas en datos.",
    remediationDrill:
      "Graba 2 frases expresando acuerdo y una recomendación ejecutiva sin debilitadores.",
    srsFront:
      "Corrige: 'I am agree that this is more better, maybe a little bit.'",
    srsBack:
      "I agree that this approach is significantly better.",
  },
];

export function analyzeEnglishErrors(text: string): DetectedLanguageError[] {
  const found: DetectedLanguageError[] = [];
  for (const rule of ERROR_PATTERNS) {
    const match = text.match(rule.regex);
    if (match && match.length > 0) {
      found.push({
        patternId: rule.patternId,
        matchedText: match[0],
        explanation: rule.explanation,
        correctionRule: rule.correctionRule,
        remediationDrill: rule.remediationDrill,
        srsFront: rule.srsFront,
        srsBack: rule.srsBack,
      });
    }
  }
  return found;
}

export function createDefaultEnglishAdaptiveState(): EnglishAdaptiveState {
  const skills = {} as Record<EnglishSkillKey, SkillProgressRecord>;
  for (const meta of ENGLISH_EIGHT_SKILLS) {
    skills[meta.key] = {
      skill: meta.key,
      currentBand: meta.baselineBand,
      bestScore: 0,
      evidenceCount: 0,
      spontaneousEvidenceCount: 0,
      mcqOnly: true,
      lastAssessedAt: null,
    };
  }
  return {
    initialDiagnosticDone: false,
    skills,
    recurringErrors: {},
    completedScenarioIds: [],
    nextReassessmentDueAt: null,
    diagnosticHistory: [],
    incompleteSession: null,
  };
}

export interface CefrEligibilityReport {
  targetBand: "B2" | "C1";
  eligible: boolean;
  blockingReasons: string[];
}

const BAND_ORDER: AdaptiveCefrBand[] = ["A2+", "B1", "B1+", "B2", "B2+", "C1"];

function bandAtLeast(
  actual: AdaptiveCefrBand,
  required: AdaptiveCefrBand
): boolean {
  return BAND_ORDER.indexOf(actual) >= BAND_ORDER.indexOf(required);
}

/**
 * Critical Requirement:
 * NEVER assign B2 or C1 based on multiple-choice results alone.
 * Requires spontaneous communication evidence, consistent performance across all 4 core skills,
 * and remediation of active recurring grammar blockers (such as 'was/were + past verb').
 */
export function evaluateCefrLevelEligibility(
  state: EnglishAdaptiveState,
  targetBand: "B2" | "C1"
): CefrEligibilityReport {
  const blockingReasons: string[] = [];
  const coreSkills: EnglishSkillKey[] = [
    "reading",
    "listening",
    "writing",
    "speaking",
  ];
  const minSpontaneous = targetBand === "C1" ? 2 : 1;
  const minScore = 80;

  for (const skill of coreSkills) {
    const rec = state.skills[skill];
    if (!rec || rec.mcqOnly || rec.evidenceCount === 0) {
      blockingReasons.push(
        `La habilidad '${skill}' no tiene evidencia abierta verificada (el MCQ por sí solo no otorga ${targetBand}).`
      );
    } else if (
      rec.bestScore < minScore ||
      !bandAtLeast(rec.currentBand, targetBand)
    ) {
      blockingReasons.push(
        `La habilidad '${skill}' está en ${rec.currentBand} (${rec.bestScore}%): requiere consistencia ${targetBand} (>= ${minScore}%).`
      );
    }
  }

  const speakingRec = state.skills.speaking;
  if (!speakingRec || speakingRec.spontaneousEvidenceCount < minSpontaneous) {
    blockingReasons.push(
      `Se requiere al menos ${minSpontaneous} evidencia(s) de comunicación espontánea oral para certificar ${targetBand}.`
    );
  }

  const pastVerbError = state.recurringErrors.past_continuous_past_verb;
  if (pastVerbError && pastVerbError.occurrences > pastVerbError.remediatedCount) {
    blockingReasons.push(
      "Persiste el error recurrente 'was/were + past-tense verb' sin remediación completa."
    );
  }

  return {
    targetBand,
    eligible: blockingReasons.length === 0,
    blockingReasons,
  };
}
