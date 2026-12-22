import { describe, expect, it } from "vitest";
import { GUIDED_LESSONS_BY_MODULE_ID } from "@/tracks/guided-lessons-seed";
import { LEARNING_TRACKS, getAllTrackModules } from "@/tracks";

describe("GuidedLesson Contracts (Dummy -> Experto)", () => {
  it("valida que cada GuidedLesson tenga deepDive completo, 0 recursos pasivos y rúbrica que sume 100%", () => {
    const entries = Object.entries(GUIDED_LESSONS_BY_MODULE_ID);
    expect(entries.length).toBeGreaterThanOrEqual(4);

    for (const [moduleId, lesson] of entries) {
      expect(lesson.deepDive.eli5Analogy.trim().length).toBeGreaterThan(20);
      expect(lesson.deepDive.coreExplanation.trim().length).toBeGreaterThan(40);
      expect(lesson.deepDive.mentalModel.trim().length).toBeGreaterThan(10);
      expect(lesson.deepDive.commonMistakes.length).toBeGreaterThanOrEqual(2);
      expect(lesson.deepDive.source.trim().length).toBeGreaterThan(5);

      expect(lesson.resources.length).toBeGreaterThanOrEqual(3);
      for (const res of lesson.resources) {
        expect(res.title.trim().length).toBeGreaterThan(0);
        expect(res.creator.trim().length).toBeGreaterThan(0);
        expect(res.url.startsWith("http")).toBe(true);
        expect(res.whyItFits.trim().length).toBeGreaterThan(5);
        expect(res.activeTask.trim().length).toBeGreaterThan(10);
      }

      expect(lesson.practice.iphone.length).toBeGreaterThanOrEqual(1);
      expect(lesson.practice.mac.steps.length).toBeGreaterThanOrEqual(2);
      expect(lesson.diagnosticQuiz.length).toBeGreaterThanOrEqual(1);

      const weightSum = lesson.rubricCriteria.reduce(
        (sum, c) => sum + c.weightPercent,
        0
      );
      expect(weightSum, `Rubric sum for ${moduleId}`).toBe(100);
    }
  });

  it("hidrata los módulos prioritarios de Inglés, IA para QA e ISTQB con guidedLesson en LEARNING_TRACKS", () => {
    const allModules = LEARNING_TRACKS.flatMap((t) =>
      getAllTrackModules(t).map((e) => e.module)
    );
    for (const moduleId of Object.keys(GUIDED_LESSONS_BY_MODULE_ID)) {
      const found = allModules.find((m) => m.id === moduleId);
      expect(found, `Module ${moduleId} should exist`).toBeDefined();
      expect(found?.guidedLesson?.id).toBe(
        GUIDED_LESSONS_BY_MODULE_ID[moduleId].id
      );
    }
  });
});
