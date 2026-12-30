import { describe, expect, it } from "vitest";
import {
  analyzeEnglishErrors,
  createDefaultEnglishAdaptiveState,
  ENGLISH_EIGHT_SKILLS,
  ENGLISH_PROFESSIONAL_SCENARIOS,
  evaluateCefrLevelEligibility,
} from "@/tracks/english-b2-c1-program";
import {
  enqueueMapSrsCard,
  mergeLearningState,
} from "@/lib/mastery-repo";
import { englishProgressiveTrack } from "@/tracks/english-progressive";

describe("English B2→C1 Adaptive Competency Program", () => {
  it("defines all 8 independent language skills with historical learner baselines", () => {
    expect(ENGLISH_EIGHT_SKILLS).toHaveLength(8);
    const byKey = Object.fromEntries(
      ENGLISH_EIGHT_SKILLS.map((s) => [s.key, s])
    );
    expect(byKey.reading.baselineBand).toBe("B1");
    expect(byKey.listening.baselineBand).toBe("B1");
    expect(byKey.writing.baselineBand).toBe("A2+");
    expect(byKey.speaking.baselineBand).toBe("A2+");
    expect(byKey.grammar.baselineBand).toBe("A2+");
    expect(byKey.vocabulary.baselineBand).toBe("B1");
    expect(byKey.pronunciation.baselineBand).toBe("B1");
    expect(byKey.professional_communication.baselineBand).toBe("A2+");
  });

  it("includes all 8 QA Architect professional scenarios with 100%-weighted CEFR rubrics", () => {
    expect(ENGLISH_PROFESSIONAL_SCENARIOS).toHaveLength(8);
    const kinds = new Set(ENGLISH_PROFESSIONAL_SCENARIOS.map((s) => s.kind));
    expect(kinds).toEqual(
      new Set([
        "qa_interview",
        "architecture_discussion",
        "defect_explanation",
        "stakeholder_meeting",
        "release_recommendation",
        "risk_communication",
        "negotiation",
        "leadership_mentoring",
      ])
    );

    for (const scenario of ENGLISH_PROFESSIONAL_SCENARIOS) {
      const totalWeight = scenario.rubric.reduce(
        (sum, c) => sum + c.weightPercent,
        0
      );
      expect(totalWeight).toBe(100);
    }
  });

  it("detects recurring 'was/were + past-tense verb', preposition calques, false friends and weakeners", () => {
    const sample =
      "Yesterday I was tested the checkout flow when it was crashed. It depends of access of staging so I will make a question and I am agree.";
    const errors = analyzeEnglishErrors(sample);
    const ids = errors.map((e) => e.patternId);

    expect(ids).toContain("past_continuous_past_verb");
    expect(ids).toContain("preposition_calque");
    expect(ids).toContain("spanish_false_friend");
    expect(ids).toContain("agreement_or_weakener");

    const cleanSample =
      "While we were running the iOS regression suite, the sandbox API returned 503 errors. It depends on staging access, so I agree we should isolate auth fixtures.";
    expect(analyzeEnglishErrors(cleanSample)).toHaveLength(0);
  });

  it("never certifies B2 or C1 from MCQ-only results or without spontaneous speaking and remediated blockers", () => {
    const state = createDefaultEnglishAdaptiveState();

    // Even with 95% scores and B2 bands, mcqOnly=true must block B2
    for (const skill of ["reading", "listening", "writing", "speaking"] as const) {
      state.skills[skill] = {
        ...state.skills[skill],
        currentBand: "B2",
        bestScore: 95,
        evidenceCount: 2,
        spontaneousEvidenceCount: 0,
        mcqOnly: true,
      };
    }

    const mcqBlocked = evaluateCefrLevelEligibility(state, "B2");
    expect(mcqBlocked.eligible).toBe(false);
    expect(mcqBlocked.blockingReasons.some((r) => r.includes("MCQ"))).toBe(true);
    expect(
      mcqBlocked.blockingReasons.some((r) => r.includes("espontánea"))
    ).toBe(true);

    // Provide non-MCQ evidence + spontaneous speaking, but leave unresolved 'was/were + past verb'
    for (const skill of ["reading", "listening", "writing", "speaking"] as const) {
      state.skills[skill].mcqOnly = false;
    }
    state.skills.speaking.spontaneousEvidenceCount = 1;
    state.recurringErrors.past_continuous_past_verb = {
      patternId: "past_continuous_past_verb",
      occurrences: 2,
      remediatedCount: 1,
      lastSeenAt: "2026-12-29T00:00:00.000Z",
      sampleSnippet: "was tested",
    };

    const grammarBlocked = evaluateCefrLevelEligibility(state, "B2");
    expect(grammarBlocked.eligible).toBe(false);
    expect(
      grammarBlocked.blockingReasons.some((r) =>
        r.includes("was/were + past-tense verb")
      )
    ).toBe(true);

    // Remediate the recurring error -> B2 becomes eligible, C1 still requires C1 band & 2 spontaneous evidences
    state.recurringErrors.past_continuous_past_verb.remediatedCount = 2;
    expect(evaluateCefrLevelEligibility(state, "B2").eligible).toBe(true);
    expect(evaluateCefrLevelEligibility(state, "C1").eligible).toBe(false);

    // Upgrade all 4 core skills to C1 + 2 spontaneous evidences -> C1 eligible
    for (const skill of ["reading", "listening", "writing", "speaking"] as const) {
      state.skills[skill].currentBand = "C1";
    }
    state.skills.speaking.spontaneousEvidenceCount = 2;
    expect(evaluateCefrLevelEligibility(state, "C1").eligible).toBe(true);
  });

  it("integrates detected error remediation into existing Leitner SRS and preserves all legacy lesson IDs", () => {
    const detected = analyzeEnglishErrors("We were went to staging.");
    expect(detected).toHaveLength(1);

    const { cards, added } = enqueueMapSrsCard([], {
      trackId: "english-progressive",
      mapId: `err-${detected[0].patternId}`,
      mapTitle: "Remediación · past_continuous_past_verb",
      front: detected[0].srsFront,
      back: detected[0].srsBack,
    });
    expect(added).toBe(true);
    expect(cards).toHaveLength(1);
    expect(cards[0].box).toBe(1);

    // Preserve legacy state merge compatibility
    const merged = mergeLearningState({
      masteredTrackModules: { "english-progressive": ["eng-a2-1"] },
    });
    expect(merged.englishAdaptiveState).toBeDefined();
    expect(merged.masteredTrackModules["english-progressive"]).toEqual([
      "eng-a2-1",
    ]);

    // Preserve existing lesson IDs in englishProgressiveTrack
    const allLessonIds = englishProgressiveTrack.levels.flatMap((l) =>
      l.modules.map((m) => m.id)
    );
    expect(allLessonIds).toEqual(
      expect.arrayContaining([
        "eng-a2-1",
        "eng-a2-2",
        "eng-b1-1",
        "eng-b1-2",
        "eng-b2-1",
        "eng-b2-2",
        "eng-c1-1",
        "eng-c1-2",
        "eng-immersion-speaking",
      ])
    );
  });
});
