import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LEARNING_TRACKS } from "@/tracks";
import {
  auditAllTracks,
  auditModuleDepth,
  type TrackDepthAuditSummary,
} from "@/lib/content-depth-audit";
import type { Module } from "@/types/learning";

describe("Content Depth Audit Engine & Real Curriculum Telemetry", () => {
  it("audits 100% of tracks and modules deterministically and enforces anti-inflation rules", () => {
    const summaries: TrackDepthAuditSummary[] = auditAllTracks(LEARNING_TRACKS);
    expect(summaries.length).toBe(LEARNING_TRACKS.length);

    const totalModules = summaries.reduce((sum, s) => sum + s.moduleCount, 0);
    expect(totalModules).toBeGreaterThanOrEqual(40);

    // Optional doc generation when AUDIT_WRITE_DOCS=1 is set
    if (process.env.AUDIT_WRITE_DOCS === "1") {
      const outPath = path.resolve(
        __dirname,
        "../.audit-snapshot.json"
      );
      fs.writeFileSync(outPath, JSON.stringify(summaries, null, 2), "utf-8");
    }

    // Anti-inflation rule: a module with ONLY assessmentPrompt + officialResources is NEVER COMPLETE
    const thinModule: Module = {
      id: "thin-test-mod",
      title: "Thin Module",
      objectives: ["Understand X"],
      officialResources: [
        { title: "Official Spec", url: "https://example.com/spec" },
        { title: "Guide", url: "https://example.com/guide" },
      ],
      theoryMarkdown: "Short summary definition only.",
      examples: [],
      assessmentPrompt: "Explain X in 150 words with examples and trade-offs.",
      rubricCriteria: [
        {
          id: "c1",
          label: "Accuracy",
          weightPercent: 50,
          passingStandard: "Accurate",
          source: "Spec",
        },
        {
          id: "c2",
          label: "Clarity",
          weightPercent: 50,
          passingStandard: "Clear",
          source: "Spec",
        },
      ],
    };

    const thinAudit = auditModuleDepth(LEARNING_TRACKS[0], thinModule, "L1");
    expect(thinAudit.classification).not.toBe("COMPLETE");
    expect(thinAudit.classification).not.toBe("NEEDS IMPROVEMENT");
    expect(thinAudit.totalScore).toBeLessThanOrEqual(45);
    expect(thinAudit.loCoverageStatus).toBe("Missing");
  });

  it("detects outdated terminology (e.g. gemini-2.0-flash or pesticide paradox without Tests wear out)", () => {
    const outdatedMod: Module = {
      id: "outdated-mod",
      title: "Outdated Test",
      objectives: ["Apply principles"],
      officialResources: [{ title: "Ref", url: "https://example.com" }],
      theoryMarkdown:
        "Usamos gemini-2.0-flash y aplicamos la paradoja del pesticida en pruebas repetidas. ".repeat(
          10
        ),
      examples: [],
      assessmentPrompt: "Explain the principle.",
    };

    const res = auditModuleDepth(LEARNING_TRACKS[0], outdatedMod, "L1");
    expect(res.outdatedFlags.length).toBeGreaterThanOrEqual(2);
    expect(res.loCoverageStatus).toBe("Incorrect/Outdated");
    expect(res.classification).not.toBe("COMPLETE");
  });

  it("verifies Batch 1A + 1B + 1C (ALL 10/10 ISTQB modules: CTFL v4.0 + CT-MAT + CT-AI) reach COMPLETE (>= 90/100) with full A–J schema and zero outdated flags", () => {
    const istqbTrack = LEARNING_TRACKS.find((t) => t.id === "istqb-path");
    expect(istqbTrack).toBeDefined();

    const allIstqbModules = istqbTrack!.levels.flatMap((l) =>
      l.modules.map((m) => ({ mod: m, levelCode: l.code }))
    );
    expect(allIstqbModules).toHaveLength(10);

    for (const { mod, levelCode } of allIstqbModules) {
      const audit = auditModuleDepth(istqbTrack!, mod, levelCode);
      expect(audit.outdatedFlags).toHaveLength(0);
      expect(audit.hasDeepContent).toBe(true);
      expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
      expect(audit.hasMisconceptions).toBe(true);
      expect(audit.hasProgressiveExercises).toBe(true);
      expect(audit.hasHiddenSolutions).toBe(true);
      expect(audit.totalScore).toBeGreaterThanOrEqual(90);
      expect(audit.classification).toBe("COMPLETE");
      expect(audit.loCoverageStatus).toBe("Complete");
    }
  });

  it("verifies Batch 2A + 2B + 2C (ALL 12/12 English Progressive modules) reach COMPLETE (>= 90/100)", () => {
    const engTrack = LEARNING_TRACKS.find((t) => t.id === "english-progressive");
    expect(engTrack).toBeDefined();

    const allEngModules = engTrack!.levels.flatMap((l) =>
      l.modules.map((m) => ({ mod: m, levelCode: l.code }))
    );
    expect(allEngModules).toHaveLength(12);

    for (const { mod, levelCode } of allEngModules) {
      const audit = auditModuleDepth(engTrack!, mod, levelCode);
      expect(audit.outdatedFlags).toHaveLength(0);
      expect(audit.hasDeepContent).toBe(true);
      expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
      expect(audit.hasMisconceptions).toBe(true);
      expect(audit.hasProgressiveExercises).toBe(true);
      expect(audit.hasHiddenSolutions).toBe(true);
      expect(audit.totalScore).toBeGreaterThanOrEqual(90);
      expect(audit.classification).toBe("COMPLETE");
      expect(audit.loCoverageStatus).toBe("Complete");
    }
  });

  it("verifies Batch 3A + 3B (ALL 6/6 QA Automation & DevOps modules) reach COMPLETE (>= 90/100)", () => {
    const qaaTrack = LEARNING_TRACKS.find((t) => t.id === "qa-automation-devops");
    expect(qaaTrack).toBeDefined();

    const allQaaModules = qaaTrack!.levels.flatMap((l) =>
      l.modules.map((m) => ({ mod: m, levelCode: l.code }))
    );
    expect(allQaaModules).toHaveLength(6);

    for (const { mod, levelCode } of allQaaModules) {
      const audit = auditModuleDepth(qaaTrack!, mod, levelCode);
      expect(audit.outdatedFlags).toHaveLength(0);
      expect(audit.hasDeepContent).toBe(true);
      expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
      expect(audit.hasMisconceptions).toBe(true);
      expect(audit.hasProgressiveExercises).toBe(true);
      expect(audit.hasHiddenSolutions).toBe(true);
      expect(audit.totalScore).toBeGreaterThanOrEqual(90);
      expect(audit.classification).toBe("COMPLETE");
      expect(audit.loCoverageStatus).toBe("Complete");
    }
  });

  it("verifies Batch 5A (ALL 5/5 AI for QA Roadmap modules) reach COMPLETE (>= 90/100)", () => {
    const aiQaTrack = LEARNING_TRACKS.find((t) => t.id === "ai-for-qa-roadmap");
    expect(aiQaTrack).toBeDefined();

    const allAiQaModules = aiQaTrack!.levels.flatMap((l) =>
      l.modules.map((m) => ({ mod: m, levelCode: l.code }))
    );
    expect(allAiQaModules).toHaveLength(5);

    for (const { mod, levelCode } of allAiQaModules) {
      const audit = auditModuleDepth(aiQaTrack!, mod, levelCode);
      expect(audit.outdatedFlags).toHaveLength(0);
      expect(audit.hasDeepContent).toBe(true);
      expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
      expect(audit.hasMisconceptions).toBe(true);
      expect(audit.hasProgressiveExercises).toBe(true);
      expect(audit.hasHiddenSolutions).toBe(true);
      expect(audit.totalScore).toBeGreaterThanOrEqual(90);
      expect(audit.classification).toBe("COMPLETE");
      expect(audit.loCoverageStatus).toBe("Complete");
    }
  });

  it("verifies Batch 5B (ALL 9/9 AI Quality, Agentic AI & Evals modules) reach COMPLETE (>= 90/100)", () => {
    const aiQualityTrack = LEARNING_TRACKS.find((t) => t.id === "ai-quality-evals");
    expect(aiQualityTrack).toBeDefined();

    const allAiQualityModules = aiQualityTrack!.levels.flatMap((l) =>
      l.modules.map((m) => ({ mod: m, levelCode: l.code }))
    );
    expect(allAiQualityModules).toHaveLength(9);

    for (const { mod, levelCode } of allAiQualityModules) {
      const audit = auditModuleDepth(aiQualityTrack!, mod, levelCode);
      expect(audit.outdatedFlags).toHaveLength(0);
      expect(audit.hasDeepContent).toBe(true);
      expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
      expect(audit.hasMisconceptions).toBe(true);
      expect(audit.hasProgressiveExercises).toBe(true);
      expect(audit.hasHiddenSolutions).toBe(true);
      expect(audit.totalScore).toBeGreaterThanOrEqual(90);
      expect(audit.classification).toBe("COMPLETE");
      expect(audit.loCoverageStatus).toBe("Complete");
    }
  });

  it("verifies Batch 4A + 4B + 4C (ALL 18/18 Systems Architecture modules) reach COMPLETE (>= 90/100)", () => {
    const sysTrack = LEARNING_TRACKS.find((t) => t.id === "systems-architecture");
    expect(sysTrack).toBeDefined();

    const targetModules = sysTrack!.levels.flatMap((l) =>
      l.modules.map((m) => ({ mod: m, levelCode: l.code }))
    );

    expect(targetModules).toHaveLength(18);

    for (const { mod, levelCode } of targetModules) {
      const audit = auditModuleDepth(sysTrack!, mod, levelCode);
      expect(audit.outdatedFlags).toHaveLength(0);
      expect(audit.hasDeepContent).toBe(true);
      expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
      expect(audit.hasMisconceptions).toBe(true);
      expect(audit.hasProgressiveExercises).toBe(true);
      expect(audit.hasHiddenSolutions).toBe(true);
      expect(audit.totalScore).toBeGreaterThanOrEqual(90);
      expect(audit.classification).toBe("COMPLETE");
      expect(audit.loCoverageStatus).toBe("Complete");
    }
  });

  it("verifies Batch 6A-1 (Oratory 4/4 + PMBOK/Scrum 3/3 + Negotiation 3/3 = 10 modules) reach COMPLETE (>= 90/100)", () => {
    const trackIds = [
      "oratory-vocal-presence",
      "pmbok-scrum-master",
      "negotiation-influence",
    ];
    let totalChecked = 0;

    for (const trackId of trackIds) {
      const track = LEARNING_TRACKS.find((t) => t.id === trackId);
      expect(track).toBeDefined();

      for (const level of track!.levels) {
        for (const mod of level.modules) {
          const audit = auditModuleDepth(track!, mod, level.code);
          expect(audit.outdatedFlags).toHaveLength(0);
          expect(audit.hasDeepContent).toBe(true);
          expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
          expect(audit.hasMisconceptions).toBe(true);
          expect(audit.hasProgressiveExercises).toBe(true);
          expect(audit.hasHiddenSolutions).toBe(true);
          expect(audit.totalScore).toBeGreaterThanOrEqual(90);
          expect(audit.classification).toBe("COMPLETE");
          expect(audit.loCoverageStatus).toBe("Complete");
          totalChecked++;
        }
      }
    }

    expect(totalChecked).toBe(10);
  });

  it("verifies Batch 6B (Finanzas CO 3/3 + Derecho Tech 3/3 + Health 3/3 = 9 modules) reach COMPLETE (>= 90/100)", () => {
    const trackIds = [
      "finanzas-impuestos-co",
      "derecho-tech-practico",
      "health-sleep-energy",
    ];
    let totalChecked = 0;

    for (const trackId of trackIds) {
      const track = LEARNING_TRACKS.find((t) => t.id === trackId);
      expect(track).toBeDefined();

      for (const level of track!.levels) {
        for (const mod of level.modules) {
          const audit = auditModuleDepth(track!, mod, level.code);
          expect(audit.outdatedFlags).toHaveLength(0);
          expect(audit.hasDeepContent).toBe(true);
          expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
          expect(audit.hasMisconceptions).toBe(true);
          expect(audit.hasProgressiveExercises).toBe(true);
          expect(audit.hasHiddenSolutions).toBe(true);
          expect(audit.totalScore).toBeGreaterThanOrEqual(90);
          expect(audit.classification).toBe("COMPLETE");
          expect(audit.loCoverageStatus).toBe("Complete");
          totalChecked++;
        }
      }
    }

    expect(totalChecked).toBe(9);
  });

  it("verifies Batch 6C-1 (German 4/4 + Portuguese 3/3 + Italian 2/2 = 9 modules) reach COMPLETE (>= 90/100)", () => {
    const trackIds = [
      "german-progressive",
      "portuguese-progressive",
      "italian-progressive",
    ];
    let totalChecked = 0;

    for (const trackId of trackIds) {
      const track = LEARNING_TRACKS.find((t) => t.id === trackId);
      expect(track).toBeDefined();

      for (const level of track!.levels) {
        for (const mod of level.modules) {
          const audit = auditModuleDepth(track!, mod, level.code);
          expect(audit.outdatedFlags).toHaveLength(0);
          expect(audit.hasDeepContent).toBe(true);
          expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
          expect(audit.hasMisconceptions).toBe(true);
          expect(audit.hasProgressiveExercises).toBe(true);
          expect(audit.hasHiddenSolutions).toBe(true);
          expect(audit.totalScore).toBeGreaterThanOrEqual(90);
          expect(audit.classification).toBe("COMPLETE");
          expect(audit.loCoverageStatus).toBe("Complete");
          totalChecked++;
        }
      }
    }

    expect(totalChecked).toBe(9);
  });

  it("verifies Batch 6C-2 (Japanese 3/3 + Music 3/3 = 6 modules) and 100% platform-wide COMPLETE (94/94 across all 17 tracks)", () => {
    const batchTrackIds = ["japanese-progressive", "music-foundations"];
    let batchChecked = 0;

    for (const trackId of batchTrackIds) {
      const track = LEARNING_TRACKS.find((t) => t.id === trackId);
      expect(track).toBeDefined();

      for (const level of track!.levels) {
        for (const mod of level.modules) {
          const audit = auditModuleDepth(track!, mod, level.code);
          expect(audit.outdatedFlags).toHaveLength(0);
          expect(audit.hasDeepContent).toBe(true);
          expect(audit.workedExampleCount).toBeGreaterThanOrEqual(3);
          expect(audit.hasMisconceptions).toBe(true);
          expect(audit.hasProgressiveExercises).toBe(true);
          expect(audit.hasHiddenSolutions).toBe(true);
          expect(audit.totalScore).toBeGreaterThanOrEqual(90);
          expect(audit.classification).toBe("COMPLETE");
          expect(audit.loCoverageStatus).toBe("Complete");
          batchChecked++;
        }
      }
    }

    expect(batchChecked).toBe(6);

    // Platform-wide 100% gate: ALL 94/94 modules across ALL 17 tracks must be COMPLETE
    const summaries = auditAllTracks(LEARNING_TRACKS);
    expect(summaries).toHaveLength(17);

    const totalModules = summaries.reduce((sum, s) => sum + s.moduleCount, 0);
    const totalComplete = summaries.reduce(
      (sum, s) => sum + s.countsByClassification.COMPLETE,
      0,
    );
    const totalNeedsImprovement = summaries.reduce(
      (sum, s) => sum + s.countsByClassification["NEEDS IMPROVEMENT"],
      0,
    );
    const totalIncomplete = summaries.reduce(
      (sum, s) => sum + s.countsByClassification.INCOMPLETE,
      0,
    );
    const totalPlaceholder = summaries.reduce(
      (sum, s) => sum + s.countsByClassification.PLACEHOLDER,
      0,
    );
    const totalOutdated = summaries.reduce(
      (sum, s) =>
        sum + s.modules.filter((m) => m.outdatedFlags.length > 0).length,
      0,
    );

    expect(totalModules).toBe(94);
    expect(totalComplete).toBe(94);
    expect(totalNeedsImprovement).toBe(0);
    expect(totalIncomplete).toBe(0);
    expect(totalPlaceholder).toBe(0);
    expect(totalOutdated).toBe(0);
  });
});
