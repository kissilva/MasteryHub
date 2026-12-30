import { describe, expect, it } from "vitest";
import {
  buildCompetency3dDashboard,
  buildTrack3dCompetencies,
  createEmptyTrackCompetency3dState,
  recordDimensionEvidence,
} from "@/lib/competency-3d-engine";
import { LEARNING_TRACKS } from "@/tracks";
import { aiForQaTrack } from "@/tracks/ai-for-qa-roadmap";
import { englishProgressiveTrack } from "@/tracks/english-progressive";

describe("Three-Dimensional Competency Architecture (Knowledge / Skills / Professional)", () => {
  it("maps ALL existing tracks without duplicating content or changing track/module IDs", () => {
    expect(LEARNING_TRACKS.length).toBeGreaterThanOrEqual(6);
    for (const track of LEARNING_TRACKS) {
      const defs = buildTrack3dCompetencies(track);
      const originalModuleIds = track.levels.flatMap((l) =>
        l.modules.map((m) => m.id)
      );
      expect(defs.map((d) => d.moduleId)).toEqual(originalModuleIds);
      expect(defs.every((d) => d.trackId === track.id)).toBe(true);
    }
  });

  it("proves Knowledge mastery CANNOT establish Practical Skills or Professional Competency mastery", () => {
    const defs = buildTrack3dCompetencies(aiForQaTrack);
    // Pick a competency where Knowledge, Skills, and Professional are all mandatory
    const target =
      defs.find(
        (d) =>
          d.dimensions.knowledge.mandatory &&
          d.dimensions.skills.mandatory &&
          d.dimensions.professional.mandatory
      ) ?? defs[0];

    expect(target.dimensions.knowledge.mandatory).toBe(true);
    expect(target.dimensions.skills.mandatory).toBe(true);

    let state = createEmptyTrackCompetency3dState(aiForQaTrack.id);
    const kRes = recordDimensionEvidence(state, {
      definition: target,
      dimension: "knowledge",
      assessmentMethod: "Conceptual explanation",
      kind: "initial",
      criterionScores: target.dimensions.knowledge.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: 98,
      })),
    });
    state = kRes.state;

    // Knowledge is mastered, but Skills & Professional remain not_assessed, and overall is NOT mastered
    expect(kRes.record.dimensions.knowledge.status).toBe("mastered");
    expect(kRes.record.dimensions.skills.status).toBe("not_assessed");
    expect(kRes.record.overallStatus).not.toBe("mastered");
    expect(kRes.record.overallStatus).not.toBe("retention_confirmed");
  });

  it("proves Practical Skills mastery CANNOT automatically establish Professional Competency mastery", () => {
    const defs = buildTrack3dCompetencies(aiForQaTrack);
    const target = defs.find(
      (d) =>
        d.dimensions.knowledge.mandatory &&
        d.dimensions.skills.mandatory &&
        d.dimensions.professional.mandatory
    )!;
    expect(target).toBeDefined();

    let state = createEmptyTrackCompetency3dState(aiForQaTrack.id);
    // Master both Knowledge and Skills
    state = recordDimensionEvidence(state, {
      definition: target,
      dimension: "knowledge",
      assessmentMethod: "Case analysis",
      kind: "initial",
      criterionScores: target.dimensions.knowledge.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: 95,
      })),
    }).state;

    const sRes = recordDimensionEvidence(state, {
      definition: target,
      dimension: "skills",
      assessmentMethod: "Practical laboratory",
      kind: "initial",
      criterionScores: target.dimensions.skills.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: 96,
      })),
    });
    state = sRes.state;

    expect(sRes.record.dimensions.knowledge.status).toBe("mastered");
    expect(sRes.record.dimensions.skills.status).toBe("mastered");
    expect(sRes.record.dimensions.professional.status).toBe("not_assessed");
    // Overall status MUST stay bounded by unassessed Professional dimension
    expect(sRes.record.overallStatus).toBe("in_progress");
    expect(sRes.record.statusExplanation).toContain("professional");
  });

  it("proves missing evidence NEVER counts as mastery and critical rubric failures block mastery even with high overall score", () => {
    const defs = buildTrack3dCompetencies(aiForQaTrack);
    const target = defs[0];
    const emptyDash = buildCompetency3dDashboard(aiForQaTrack, undefined, []);
    expect(emptyDash.maturityByDimension.knowledge.masteredCount).toBe(0);
    expect(emptyDash.maturityByDimension.skills.masteredCount).toBe(0);

    // High weighted score (85%) but mandatory criterion below its minimumScore (75% vs 80%)
    const state = createEmptyTrackCompetency3dState(aiForQaTrack.id);
    const skillsCriteria = target.dimensions.skills.rubricCriteria;
    const failedCritical = recordDimensionEvidence(state, {
      definition: target,
      dimension: "skills",
      assessmentMethod: "Practical laboratory",
      kind: "initial",
      criterionScores: [
        { criterionId: skillsCriteria[0].id, score: 75 }, // mandatory min is 80!
        { criterionId: skillsCriteria[1].id, score: 100 }, // pushes weighted avg to 85%
      ],
    });

    expect(failedCritical.evidence.weightedScore).toBe(85);
    expect(failedCritical.evidence.mandatoryFailureReasons.length).toBeGreaterThan(0);
    expect(failedCritical.evidence.passedMasteryThreshold).toBe(false);
    expect(failedCritical.record.dimensions.skills.status).toBe("in_progress");
  });

  it("isolates tracks independently, preserves historical legacy progress, and scopes delayed retention to the target dimension", () => {
    const aiDefs = buildTrack3dCompetencies(aiForQaTrack);
    const target = aiDefs[0];

    let aiState = createEmptyTrackCompetency3dState(aiForQaTrack.id);
    const t0 = "2026-12-01T10:00:00.000Z";
    const t20 = "2026-12-21T10:00:00.000Z";

    // Master Knowledge & Skills at t0
    aiState = recordDimensionEvidence(aiState, {
      definition: target,
      dimension: "knowledge",
      assessmentMethod: "Active recall",
      kind: "initial",
      criterionScores: target.dimensions.knowledge.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: 90,
      })),
      nowIso: t0,
    }).state;

    aiState = recordDimensionEvidence(aiState, {
      definition: target,
      dimension: "skills",
      assessmentMethod: "Practical laboratory",
      kind: "initial",
      criterionScores: target.dimensions.skills.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: 92,
      })),
      nowIso: t0,
    }).state;

    // Delayed retention reassessment ONLY for Knowledge at t20
    const retRes = recordDimensionEvidence(aiState, {
      definition: target,
      dimension: "knowledge",
      assessmentMethod: "Delayed reassessment",
      kind: "delayed_reassessment",
      criterionScores: target.dimensions.knowledge.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: 88,
      })),
      nowIso: t20,
    });
    aiState = retRes.state;

    // Knowledge becomes retention_confirmed; Skills remains mastered (NOT auto-confirmed!)
    expect(retRes.record.dimensions.knowledge.status).toBe("retention_confirmed");
    expect(retRes.record.dimensions.skills.status).toBe("mastered");

    // Different tracks remain completely independent
    const secondTrack = LEARNING_TRACKS.find((t) => t.id !== aiForQaTrack.id)!;
    const istqbDash = buildCompetency3dDashboard(secondTrack, undefined, []);
    expect(istqbDash.totalEvidenceCount).toBe(0);
    expect(istqbDash.maturityByDimension.knowledge.masteredCount).toBe(0);

    // Historical legacy mastered module in English is preserved as knowledge demonstrated without fabricating Skills/Professional mastery
    const englishDash = buildCompetency3dDashboard(
      englishProgressiveTrack,
      undefined,
      ["eng-b2-1"]
    );
    const b2Entry = englishDash.competencies.find(
      (c) => c.definition.moduleId === "eng-b2-1"
    );
    expect(b2Entry?.record.dimensions.knowledge.status).toBe("demonstrated");
    expect(b2Entry?.record.dimensions.skills.status).toBe("not_assessed");
    expect(b2Entry?.record.dimensions.professional.status).toBe("not_assessed");
  });
});
