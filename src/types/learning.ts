export interface OfficialResource {
  title: string;
  url: string;
}

export interface ModuleExample {
  label: string;
  input?: string;
  output: string;
  note?: string;
}

export interface RubricCriterion {
  id: string;
  label: string;
  weightPercent: number;
  passingStandard: string;
  source: string;
}

export interface ActionableLab {
  title: string;
  durationMinutes: number;
  stack: string[];
  steps: string[];
  deliverable: string;
}

export type DeviceTarget = "iphone" | "mac" | "any";

export type EnergyLevel = "low" | "medium" | "high";

export type AcademyStage =
  | "dummy"
  | "base"
  | "intermedio"
  | "avanzado"
  | "experto";

export type CefrSkill =
  | "listening"
  | "reading"
  | "speaking"
  | "writing"
  | "grammar";

export type MultimediaCategory =
  | "reading"
  | "video"
  | "webinar"
  | "course"
  | "podcast"
  | "music"
  | "movie_series"
  | "tool_app";

export interface GuidedDeepDive {
  eli5Analogy: string;
  coreExplanation: string;
  mentalModel: string;
  commonMistakes: string[];
  source: string;
}

export interface GuidedResource {
  id: string;
  category: MultimediaCategory;
  title: string;
  creator: string;
  url: string;
  deviceTarget: DeviceTarget;
  estimatedMinutes: number;
  whyItFits: string;
  activeTask: string;
}

export interface GuidedIphoneDrill {
  id: string;
  title: string;
  estimatedMinutes: number;
  energyLevel: EnergyLevel;
  prompt: string;
  speechText?: string;
  speechAccent?: "en-US" | "en-GB" | "es-ES" | "de-DE" | "it-IT";
  expectedKeyPoints: string[];
}

export interface GuidedPractice {
  iphone: GuidedIphoneDrill[];
  mac: ActionableLab;
}

export interface GuidedQuizQuestion {
  id: string;
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
}

export interface GuidedLesson {
  id: string;
  stage: AcademyStage;
  deviceTarget: DeviceTarget;
  estimatedMinutes: number;
  energyLevel: EnergyLevel;
  cefrSkills?: CefrSkill[];
  deepDive: GuidedDeepDive;
  resources: GuidedResource[];
  practice: GuidedPractice;
  diagnosticQuiz: GuidedQuizQuestion[];
  assessmentPrompt: string;
  rubricCriteria: RubricCriterion[];
}

export interface BilingualTerm {
  en: string;
  es: string;
  definition: string;
}

export interface WorkedExampleItem {
  level: "basic" | "intermediate" | "advanced";
  domain:
    | "banking_fintech"
    | "mobile_android_ios"
    | "apis_microservices"
    | "automation_appium_playwright"
    | "performance"
    | "security"
    | "cicd"
    | "ai_systems"
    | "general_english";
  scenario: string;
  reasoning: string;
  solution: string;
}

export interface MisconceptionItem {
  mistake: string;
  whyItHappens: string;
  incorrectExample: string;
  correctedExample: string;
  examTrapNote?: string;
}

export interface GuidedLabDeepSpec {
  title: string;
  environmentSetup: string;
  prerequisites: string[];
  commandsOrCode: string;
  expectedOutputs: string;
  verificationSteps: string[];
  troubleshooting: string[];
  deliverables: string[];
}

export interface ProgressiveExerciseItem {
  tier: "beginner" | "intermediate" | "advanced" | "transfer";
  assessmentRole: "formative_practice" | "mastery_check" | "exam_simulation";
  prompt: string;
  hint: string;
  /** Hidden by default in UI until learner attempts active recall. */
  hiddenSolution: string;
  specificFeedback: string;
}

export interface StructuredEducationalResource {
  source: string;
  author: string;
  resourceType: "syllabus" | "book" | "documentation" | "video" | "course" | "paper" | "tool";
  authorityLevel: "official_syllabus" | "official_standard" | "supplementary_third_party";
  language: "en" | "es" | "en/es";
  estimatedMinutes: number;
  version: string;
  validatedAt: string; // YYYY-MM-DD
  url: string;
  associatedActivity: string;
  recommendationReason: string;
}

export interface DeepEducationalContent {
  learningObjectiveId: string;
  cognitiveLevel: "K1" | "K2" | "K3" | "K4" | "B1" | "B2" | "C1" | "Apply" | "Analyze" | "Evaluate";
  officialSyllabusSource: string;
  isOfficialSyllabusRequirement: boolean;
  /** A. Learning context */
  learningContext: {
    whyItMatters: string;
    problemItSolves: string;
    prerequisites: string[];
    expectedCompetencies: string[];
  };
  /** B. Foundations */
  foundations: {
    formalDefinition: string;
    pedagogicalExplanation: string;
    analogyOrMentalModel: string;
    corePrinciples: string[];
    bilingualTerminology: BilingualTerm[];
  };
  /** C. Detailed instruction */
  detailedInstruction: {
    stepByStep: string[];
    internalMechanisms: string;
    formulasOrRules?: string[];
    conceptRelationships: string[];
    limitationsAndExceptions: string[];
  };
  /** D. Worked examples (min 3: basic, intermediate, advanced) */
  workedExamples: WorkedExampleItem[];
  /** E. Misconceptions & exam traps */
  misconceptions: MisconceptionItem[];
  /** F. Comparisons / visual representation */
  comparisonOrVisualMarkdown: string;
  /** G. Practical application */
  practicalApplication: GuidedLabDeepSpec;
  /** H. Progressive exercises (beginner -> intermediate -> advanced -> transfer) */
  progressiveExercises: ProgressiveExerciseItem[];
  /** I. Assessment separation (formative vs mastery vs certification simulation) */
  assessmentSeparation: {
    formativeCheck: string;
    masteryEvaluation: string;
    certificationSimulation?: string;
  };
  /** J. Consolidation */
  consolidation: {
    essentialSummary: string[];
    activeRecallQuestions: string[];
    srsCandidates: Array<{ front: string; back: string }>;
    connectionsToPrevious: string[];
    suggestedNextLessonId?: string;
  };
  /** Structured resource registry distinguishing official vs supplementary */
  structuredResources: StructuredEducationalResource[];
}

export interface Module {
  id: string;
  title: string;
  subtitle?: string;
  cognitiveLevel?: string;
  stage?: AcademyStage;
  deviceTarget?: DeviceTarget;
  estimatedMinutes?: number;
  energyLevel?: EnergyLevel;
  cefrSkills?: CefrSkill[];
  objectives: string[];
  officialResources: OfficialResource[];
  theoryMarkdown: string;
  examples: ModuleExample[];
  actionableLab?: ActionableLab;
  guidedLesson?: GuidedLesson;
  deepContent?: DeepEducationalContent;
  assessmentPrompt: string;
  rubricCriteria?: RubricCriterion[];
  /** True when the module is a roadmap stub ready to be authored on-demand by Gemini */
  isDraft?: boolean;
}

export interface TrackLevel {
  id: string;
  code: string;
  title: string;
  description: string;
  modules: Module[];
}

export interface DiagnosticQuestion {
  id: string;
  levelCode: string;
  topic: string;
  prompt: string;
  context?: string;
}

export type TrackAccentColor = "emerald" | "amber" | "sky" | "violet" | "rose";

export type TrackIconName =
  | "languages"
  | "shield-check"
  | "cpu"
  | "layers"
  | "sparkles";

export interface LearningTrack {
  id: string;
  title: string;
  subtitle: string;
  icon: TrackIconName;
  accentColor: TrackAccentColor;
  evaluatorSystemPrompt: string;
  diagnosticQuestions: DiagnosticQuestion[];
  levels: TrackLevel[];
  isCustom?: boolean;
}

// --- Competency-Based Learning Engine Types ---

export type CompetencyCognitiveLevel =
  | "K1"
  | "K2"
  | "K3"
  | "K4"
  | "Apply"
  | "Analyze"
  | "Evaluate"
  | "Create";

export type AssessmentMethod =
  | "conceptual_rubric"
  | "practical_lab"
  | "transfer_scenario"
  | "diagnostic_interview";

export interface MasteryGateConfig {
  minWeightedScore: number;
  minCriticalCriterionScore: number;
  criticalCriterionIds: string[];
  requiresPracticalEvidence: boolean;
  requiresConceptualAssessment: boolean;
  allowPassiveCompletion: false;
}

export interface CompetencyObjective {
  id: string;
  trackId: string;
  moduleId: string;
  description: string;
  parentCompetencyId: string | null;
  prerequisiteIds: string[];
  cognitiveLevel: CompetencyCognitiveLevel;
  assessmentMethod: AssessmentMethod;
  masteryCriteria: MasteryGateConfig;
  relatedResources: OfficialResource[];
  contentVersion: string;
}

export interface CompetencyDiagnosticRecord {
  trackId: string;
  completedAt: string;
  knownConcepts: string[];
  knowledgeGaps: string[];
  practicalWeaknesses: string[];
  confidenceLevel: 1 | 2 | 3 | 4 | 5;
  previousAttemptCount: number;
  recommendedStartCompetencyId: string;
}

export interface CompetencyAttemptRecord {
  id: string;
  trackId: string;
  competencyId: string;
  moduleId: string;
  kind: "initial" | "remediation" | "delayed_reassessment" | "transfer_exercise";
  weightedScore: number;
  passed: boolean;
  criterionScores: Array<{
    criterionId: string;
    score: number;
    evidence: string;
  }>;
  errors: string[];
  remediationSummary: string | null;
  practicalEvidenceNote: string | null;
  contentVersion: string;
  createdAt: string;
}

export interface CompetencyEvidenceRecord {
  competencyId: string;
  moduleId: string;
  status: "not_started" | "in_progress" | "mastered" | "needs_reassessment";
  masteredAt: string | null;
  masteringAttemptId: string | null;
  practicalEvidenceSubmitted: boolean;
  practicalEvidenceNote: string | null;
  delayedReassessmentDueAt: string | null;
  transferExercisePassed: boolean;
  contentVersion: string;
}

export interface TrackCompetencyState {
  trackId: string;
  diagnostic: CompetencyDiagnosticRecord | null;
  evidenceByCompetency: Record<string, CompetencyEvidenceRecord>;
  attempts: CompetencyAttemptRecord[];
}

// --- Learning Modes ---

export type LearningMode = "standard" | "feynman" | "active-recall" | "timed";

// --- Evaluation & Remediation Types ---

export interface EvaluationGap {
  concept: string;
  explanation: string;
  correction: string;
  flashcardFront: string;
  flashcardBack: string;
}

export interface EvaluationResult {
  score: number;
  passed: boolean; // Determined by the active track's passing threshold.
  strengths: string[];
  gaps: EvaluationGap[];
  polishedResponse: string;
  nuanceNotes: string;
  remediationExercise: string | null;
  transcript?: string | null;
}

export interface DiagnosticLevelAssessment {
  levelCode: string;
  status: "mastered" | "gaps" | "not_reached";
  score: number;
  note: string;
}

export interface DiagnosticResult {
  estimatedLevelCode: string;
  overallScore: number;
  summary: string;
  recommendedStartModuleId: string;
  levelBreakdown: DiagnosticLevelAssessment[];
  strengths: string[];
  gaps: EvaluationGap[];
}

// --- Attempt History ---

export interface AttemptRecord {
  id: string;
  trackId: string;
  moduleId: string;
  moduleTitle: string;
  mode: LearningMode;
  isRemediation: boolean;
  usedAudio: boolean;
  score: number;
  passed: boolean;
  gapCount: number;
  createdAt: string;
}

// --- SRS (Leitner Box) Types ---

export const LEITNER_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;

export interface SrsCard {
  id: string;
  trackId: string;
  moduleId: string;
  moduleTitle: string;
  concept: string;
  front: string;
  back: string;
  box: 1 | 2 | 3 | 4 | 5;
  nextReviewAt: string; // ISO date string
  lastReviewedAt: string | null;
  createdAt: string;
  reviewCount: number;
  lapses: number;
}

// --- Gap History / Audit Log ---

export interface GapLogEntry {
  id: string;
  trackId: string;
  moduleId: string;
  moduleTitle: string;
  concept: string;
  explanation: string;
  correction: string;
  polishedResponse: string;
  nuanceNotes: string;
  createdAt: string;
  resolved: boolean;
}

// --- Daily Routine & Consistency ---

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  minutes: number;
  srsReviewed: number;
  evaluations: number;
}

export interface RoutineSettings {
  dailyGoalMinutes: number;
  dailySrsGoal: number;
  dailyEvaluationsGoal: number;
  preferredMode: LearningMode;
  streakDays: number;
  longestStreak: number;
  lastActiveDate: string | null;
  activityByDate: Record<string, DailyActivity>;
}

// --- Per-Track Persistent State ---

export interface ActiveRemediation {
  moduleId: string;
  exercise: string;
  previousScore: number;
  previousGaps: EvaluationGap[];
  previousPolishedResponse: string;
  previousNuanceNotes: string;
  attempts: number;
  updatedAt: string;
}

export interface GeneratedModuleContent {
  objectives: string[];
  theoryMarkdown: string;
  examples: ModuleExample[];
  assessmentPrompt: string;
  generatedAt: string;
}

export interface TrackProgress {
  trackId: string;
  estimatedLevel: string | null;
  diagnosticCompleted: boolean;
  diagnosticSummary: string | null;
  diagnosticScore: number | null;
  diagnosticLevelBreakdown: DiagnosticLevelAssessment[];
  masteredModuleIds: string[];
  /** Modules unlocked via diagnostic placement or sequential mastery */
  unlockedModuleIds: string[];
  activeModuleId: string | null;
  activeRemediation: ActiveRemediation | null;
  srsCards: SrsCard[];
  gapLog: GapLogEntry[];
  attemptHistory: AttemptRecord[];
  generatedModules: Record<string, GeneratedModuleContent>;
  lastActivityAt: string | null;
}

export interface UserProgressStore {
  version: number;
  updatedAt: string;
  routine: RoutineSettings;
  customTracks: LearningTrack[];
  tracks: Record<string, TrackProgress>;
  hub: HubProgressState;
}

// --- Mastery Hub Areas & Migrated Notion Workspaces ---

export type HubArea =
  | "tracks"
  | "programs"
  | "playbooks"
  | "languages"
  | "leadership"
  | "cornell";

export type ItemStatus = "todo" | "in_progress" | "done";

export type CornellLinkType =
  | "general"
  | "track"
  | "module"
  | "program"
  | "playbook"
  | "language"
  | "leadership"
  | "book"
  | "work";

export interface CornellNote {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  recall: string;
  notes: string;
  summary: string;
  linkType: CornellLinkType;
  linkId?: string;
  linkLabel?: string;
  createdAt: string;
  updatedAt: string;
}

export type PlaybookCategory =
  | "troubleshooting"
  | "tooling"
  | "copilot"
  | "architecture"
  | "strategy";

export interface PlaybookCommand {
  label: string;
  command: string;
}

export interface PlaybookEntry {
  id: string;
  title: string;
  subtitle: string;
  category: PlaybookCategory;
  tags: string[];
  contentMarkdown: string;
  commands?: PlaybookCommand[];
  links?: OfficialResource[];
  isCustom?: boolean;
  updatedAt?: string;
}

export interface LanguageMonthlyReflection {
  monthLabel: string;
  goal: string;
  achieved: string;
  difficulties: string;
  nextFocus: string;
}

export interface LeadershipReflection {
  id: string;
  date: string; // YYYY-MM-DD
  competencyId: string;
  applied: string;
  toStrengthen: string;
}

export interface HubProgressState {
  programCompletedSessions: string[];
  programCheckedItems: Record<string, boolean>;
  careerTaskStatus: Record<string, ItemStatus>;
  demoProjectStatus: Record<string, ItemStatus>;
  expressSprintChecked: Record<string, boolean>;
  courseStatus: Record<string, ItemStatus>;
  customPlaybooks: PlaybookEntry[];
  languageHabits: Record<string, boolean>;
  languageMilestones: Record<string, boolean>;
  languageWeeklyChecks: Record<string, boolean>;
  languageMonthlyReflection: LanguageMonthlyReflection;
  podcastFavorites: string[];
  leadershipCheckedItems: Record<string, boolean>;
  leadershipMonthlyThemeId: string;
  leadershipReflections: LeadershipReflection[];
  cornellNotes: CornellNote[];
}
