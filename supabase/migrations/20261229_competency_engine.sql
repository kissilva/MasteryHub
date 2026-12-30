-- Mastery Hub — Competency-Based Learning Engine Migration (mastery schema only)
-- Additive & backward-compatible: preserves mastery.learning_state JSONB and all existing tables.

CREATE TABLE IF NOT EXISTS mastery.competency_attempts (
  id TEXT PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  track_id TEXT NOT NULL,
  competency_id TEXT NOT NULL,
  module_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('initial', 'remediation', 'delayed_reassessment', 'transfer_exercise')),
  weighted_score INTEGER NOT NULL CHECK (weighted_score >= 0 AND weighted_score <= 100),
  passed BOOLEAN NOT NULL,
  criterion_scores JSONB NOT NULL DEFAULT '[]'::jsonb,
  errors JSONB NOT NULL DEFAULT '[]'::jsonb,
  remediation_summary TEXT,
  practical_evidence_note TEXT,
  content_version TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_competency_attempts_user_track
  ON mastery.competency_attempts (user_id, track_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_competency_attempts_competency
  ON mastery.competency_attempts (user_id, competency_id);

ALTER TABLE mastery.competency_attempts ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'mastery'
      AND tablename = 'competency_attempts'
      AND policyname = 'competency_attempts_owner_all'
  ) THEN
    CREATE POLICY competency_attempts_owner_all
      ON mastery.competency_attempts
      FOR ALL
      USING (auth.uid() = user_id)
      WITH CHECK (auth.uid() = user_id);
  END IF;
END
$$;
