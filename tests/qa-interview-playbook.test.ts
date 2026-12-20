import { describe, expect, it } from "vitest";
import { QA_INTERVIEW_PLAYBOOK } from "@/tracks/qa-interview-playbook";
import { enqueueMapSrsCard, mergeLearningState } from "@/lib/mastery-repo";

describe("Senior QA Interview Playbook (C1)", () => {
  it("desacopla completamente nombres propios (Huge / Joe) y expone toda la estructura Q1-Q11", () => {
    const serialized = JSON.stringify(QA_INTERVIEW_PLAYBOOK);
    expect(serialized).not.toMatch(/\bHuge\b/i);
    expect(serialized).not.toMatch(/\bJoe\b/i);
    expect(serialized).toContain("[Company]");
    expect(serialized).toContain("[Interviewer]");

    expect(QA_INTERVIEW_PLAYBOOK.level).toBe("C1");
    expect(QA_INTERVIEW_PLAYBOOK.pronunciation.map((p) => p.word)).toEqual([
      "Appium",
      "Accessibility",
      "Strategy",
      "Architecture",
    ]);
    expect(QA_INTERVIEW_PLAYBOOK.rescuePhrases).toHaveLength(4);
    expect(QA_INTERVIEW_PLAYBOOK.questions).toHaveLength(11);
    expect(QA_INTERVIEW_PLAYBOOK.reverseInterview).toHaveLength(2);
    expect(QA_INTERVIEW_PLAYBOOK.preCallChecklist).toHaveLength(6);

    const questionIds = new Set<string>();
    for (const q of QA_INTERVIEW_PLAYBOOK.questions) {
      expect(questionIds.has(q.id)).toBe(false);
      questionIds.add(q.id);
      expect(q.keyBullets).toHaveLength(3);
      expect(q.fullScript.trim().length).toBeGreaterThan(50);
    }
  });

  it("envía preguntas (Q1-Q11) y pronunciación a SRS Caja 1 deduplicando por id", () => {
    const now = new Date("2026-12-20T12:00:00.000Z");
    const q1 = QA_INTERVIEW_PLAYBOOK.questions[0];
    const pron = QA_INTERVIEW_PLAYBOOK.pronunciation[0];

    const firstQuestion = enqueueMapSrsCard(
      [],
      {
        trackId: QA_INTERVIEW_PLAYBOOK.trackId,
        mapId: q1.id,
        mapTitle: `${q1.code} · ${q1.title}`,
        front: `${q1.code}: ${q1.question}`,
        back: q1.keyBullets.join("\n"),
      },
      now
    );
    expect(firstQuestion.added).toBe(true);
    expect(firstQuestion.card.box).toBe(1);
    expect(firstQuestion.card.nextReviewAt).toBe("2026-12-21");

    const dupQuestion = enqueueMapSrsCard(
      firstQuestion.cards,
      {
        trackId: QA_INTERVIEW_PLAYBOOK.trackId,
        mapId: q1.id,
        mapTitle: `${q1.code} · ${q1.title}`,
        front: "Otro texto distinto para Q1",
        back: q1.keyBullets.join("\n"),
      },
      now
    );
    expect(dupQuestion.added).toBe(false);
    expect(dupQuestion.cards).toHaveLength(1);

    const firstPron = enqueueMapSrsCard(
      firstQuestion.cards,
      {
        trackId: QA_INTERVIEW_PLAYBOOK.trackId,
        mapId: pron.id,
        mapTitle: `Pronunciation · ${pron.word}`,
        front: `Pronuncia correctamente: ${pron.word}`,
        back: `${pron.phoneticGuide} · ${pron.commonTrap ?? ""}`,
      },
      now
    );
    expect(firstPron.added).toBe(true);
    expect(firstPron.cards).toHaveLength(2);

    const dupPron = enqueueMapSrsCard(
      firstPron.cards,
      {
        trackId: QA_INTERVIEW_PLAYBOOK.trackId,
        mapId: pron.id,
        mapTitle: `Pronunciation · ${pron.word}`,
        front: "Otro front",
        back: pron.phoneticGuide,
      },
      now
    );
    expect(dupPron.added).toBe(false);
    expect(dupPron.cards).toHaveLength(2);
  });

  it("persiste interviewChecklist de forma retrocompatible en mergeLearningState", () => {
    const legacy = mergeLearningState({});
    expect(legacy.interviewChecklist).toEqual({});

    const saved = mergeLearningState({
      interviewChecklist: { "qa-pre-1": true, "qa-pre-4": true },
    });
    expect(saved.interviewChecklist).toEqual({
      "qa-pre-1": true,
      "qa-pre-4": true,
    });
  });
});
