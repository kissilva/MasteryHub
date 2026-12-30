export type CompetencyDimension = "knowledge" | "skills" | "professional";

export type DimensionMasteryStatus =
  | "not_assessed"
  | "in_progress"
  | "demonstrated"
  | "mastered"
  | "retention_confirmed";

export interface DimensionRubricCriterion {
  id: string;
  label: string;
  weightPercent: number;
  mandatory: boolean;
  minimumScore: number;
}

export interface DimensionThresholdConfig {
  dimension: CompetencyDimension;
  /** Some learning objectives do not pedagogically require all 3 dimensions. */
  applicable: boolean;
  mandatory: boolean;
  demonstratedThreshold: number;
  masteredThreshold: number;
  minEvidenceCount: number;
  retentionIntervalDays: number;
  assessmentMethods: string[];
  rubricCriteria: DimensionRubricCriterion[];
}

export interface Competency3dDefinition {
  id: string;
  trackId: string;
  moduleId: string;
  title: string;
  contentVersion: string;
  prerequisites: string[];
  dimensions: Record<CompetencyDimension, DimensionThresholdConfig>;
}

export interface DimensionCriterionScore {
  criterionId: string;
  score: number;
}

export interface DimensionEvidenceRecord {
  id: string;
  competencyId: string;
  dimension: CompetencyDimension;
  assessmentMethod: string;
  kind: "initial" | "remediation" | "delayed_reassessment" | "transfer_exercise";
  weightedScore: number;
  criterionScores: DimensionCriterionScore[];
  mandatoryFailureReasons: string[];
  passedMasteryThreshold: boolean;
  artifactReference?: string;
  remediationNote?: string;
  contentVersion: string;
  createdAt: string;
}

export interface DimensionProgressState {
  dimension: CompetencyDimension;
  status: DimensionMasteryStatus;
  bestScore: number;
  latestScore: number | null;
  evidenceCount: number;
  lastAssessedAt: string | null;
  lastRetentionConfirmedAt: string | null;
  nextRetentionDueAt: string | null;
  blockingReasons: string[];
  explanation: string;
}

export interface Competency3dProgressRecord {
  competencyId: string;
  trackId: string;
  moduleId: string;
  overallStatus: DimensionMasteryStatus;
  dimensions: Record<CompetencyDimension, DimensionProgressState>;
  evidenceHistory: DimensionEvidenceRecord[];
  statusExplanation: string;
}

export interface TrackCompetency3dState {
  trackId: string;
  schemaVersion: "3d-v1";
  recordsByCompetencyId: Record<string, Competency3dProgressRecord>;
}

export interface DimensionMaturitySummary {
  dimension: CompetencyDimension;
  applicableCount: number;
  assessedCount: number;
  masteredCount: number;
  retentionConfirmedCount: number;
  maturityPercent: number;
}

export interface Competency3dDashboardSnapshot {
  trackId: string;
  trackTitle: string;
  maturityByDimension: Record<CompetencyDimension, DimensionMaturitySummary>;
  totalEvidenceCount: number;
  weakestCompetencies: Array<{
    competencyId: string;
    title: string;
    overallStatus: DimensionMasteryStatus;
    weakestDimension: CompetencyDimension;
    reason: string;
  }>;
  criticalGaps: Array<{
    competencyId: string;
    title: string;
    dimension: CompetencyDimension;
    reason: string;
  }>;
  retentionDueCount: number;
  retentionConfirmedCount: number;
  recommendedNextAction: {
    competencyId: string;
    moduleId: string;
    title: string;
    dimension: CompetencyDimension;
    reason: string;
  } | null;
  competencies: Array<{
    definition: Competency3dDefinition;
    record: Competency3dProgressRecord;
  }>;
}
