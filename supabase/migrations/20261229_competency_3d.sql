-- Mastery Hub — Three-Dimensional Competency Architecture Migration (mastery schema)
-- Additive & backward-compatible: preserves mastery.learning_state and mastery.competency_attempts.

CREATE TABLE IF NOT EXISTS mastery.competency_3d_evidence (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id TEXT NOT NULL,
  competency_id TEXT NOT NULL,
  module_id TEXT NOT NULL,
  dimension TEXT NOT NULL CHECK (dimension IN ('knowledge', 'skills', 'professional')),
  assessment_method TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('initial', 'remediation', 'delayed_reassessment', 'transfer_exercise')),
  weighted_score INTEGER NOT NULL CHECK (weighted_score >= 0 AND weighted_score <= 100),
  criterion_scores JSONB NOT NULL DEFAULT '[]'::jsonb,
  mandatory_failure_reasons JSONB NOT NULL DEFAULT '[]'::jsonb,
  passed_mastery_threshold BOOLEAN NOT NULL,
  artifact_reference TEXT,
  remediation_note TEXT,
  content_version TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_competency_3d_user_track_dim
  ON mastery.competency_3d_evidence (user_id, track_id, dimension, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_competency_3d_competency
  ON mastery.competency_3d_evidence (user_id, competency_id, dimension);

ALTER TABLE mastery.competency_3d_evidence ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'mastery'
      AND tablename = 'competency_3d_evidence'
      AND policyname = 'competency_3d_evidence_owner_all'
  ) THEN
    CREATE POLICY competency_3d_evidence_owner_all
      ON mastery.competency_3d_evidence
      FOR ALL
      USING (auth.uid() = user_id)
      WITH CHECK (auth.uid() = user_id);
  END IF;
END
$$;
