import { describe, expect, it } from "vitest";
import {
  ADAPTIVE_DIAGNOSTIC_BANK,
  applyDiagnosticSessionToAdaptiveState,
  buildSkillDiagnosticReport,
  DIAGNOSTIC_CORE_SKILLS,
  DIAGNOSTIC_OFFICIAL_DISCLAIMER,
  evaluateDiagnosticAnswer,
  finalizeDiagnosticSession,
  getItemsForDiagnosticSkill,
  getNextAdaptiveItem,
  type EvaluatedDiagnosticAnswer,
} from "@/lib/english-adaptive-diagnostic";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";

describe("Prompt 2 — Multidimensional Adaptive CEFR Diagnostic (A2–C1)", () => {
  it("1. cubre las 6 habilidades independientemente en niveles A2–C1 combinando contextos QA y vida cotidiana", () => {
    for (const skill of DIAGNOSTIC_CORE_SKILLS) {
      const items = getItemsForDiagnosticSkill(skill);
      expect(items).toHaveLength(4);
      expect(items.map((i) => i.level)).toEqual(["A2", "B1", "B2", "C1"]);
    }

    const contexts = new Set(ADAPTIVE_DIAGNOSTIC_BANK.map((i) => i.context));
    expect(contexts.has("professional_qa")).toBe(true);
    expect(contexts.has("everyday_life")).toBe(true);

    const kinds = new Set(ADAPTIVE_DIAGNOSTIC_BANK.map((i) => i.kind));
    expect(kinds.has("mcq_comprehension")).toBe(true);
    expect(kinds.has("mcq_inference")).toBe(true);
    expect(kinds.has("listening_audio")).toBe(true);
    expect(kinds.has("open_production")).toBe(true);
  });

  it("2. no asume nivel A2: inicia en B1 neutro y adapta dificultad hacia arriba (B2→C1) o hacia abajo (A2)", () => {
    // First item is always neutral B1, never A2
    const firstGrammar = getNextAdaptiveItem("grammar", []);
    expect(firstGrammar?.level).toBe("B1");

    // Passing B1 steps up to B2
    const b1Pass = evaluateDiagnosticAnswer(firstGrammar!, {
      itemId: firstGrammar!.id,
      selectedOptionIndex: firstGrammar!.correctOptionIndex,
    });
    expect(b1Pass.correct).toBe(true);
    const secondUp = getNextAdaptiveItem("grammar", [b1Pass]);
    expect(secondUp?.level).toBe("B2");

    // Missing B1 steps down to A2
    const b1Fail = evaluateDiagnosticAnswer(firstGrammar!, {
      itemId: firstGrammar!.id,
      selectedOptionIndex: 0, // intentionally wrong ("was ran")
    });
    expect(b1Fail.correct).toBe(false);
    const secondDown = getNextAdaptiveItem("grammar", [b1Fail]);
    expect(secondDown?.level).toBe("A2");
  });

  it("3. anti-inflación: nunca asigna C1 por 1–2 respuestas aisladas y exige evidencia progresiva completa", () => {
    const c1Reading = getItemsForDiagnosticSkill("reading").find(
      (i) => i.level === "C1"
    )!;
    const singleC1Pass = evaluateDiagnosticAnswer(c1Reading, {
      itemId: c1Reading.id,
      selectedOptionIndex: c1Reading.correctOptionIndex,
    });
    expect(singleC1Pass.correct).toBe(true);

    // Only 1 correct C1 answer MUST NOT yield C1 and MUST have low confidence
    const sparseReport = buildSkillDiagnosticReport(
      "reading",
      [singleC1Pass],
      true
    );
    expect(sparseReport.estimatedCefrLevel).not.toBe("C1");
    expect(sparseReport.confidence).toBe("low");

    // Passing B1 -> B2 -> C1 (3 progressive items incl. C1 inference) yields C1 with high confidence
    const rItems = getItemsForDiagnosticSkill("reading");
    const fullAnswers: EvaluatedDiagnosticAnswer[] = ["B1", "B2", "C1"].map(
      (lvl) => {
        const item = rItems.find((i) => i.level === lvl)!;
        return evaluateDiagnosticAnswer(item, {
          itemId: item.id,
          selectedOptionIndex: item.correctOptionIndex,
        });
      }
    );
    const fullReport = buildSkillDiagnosticReport("reading", fullAnswers, false);
    expect(fullReport.estimatedCefrLevel).toBe("C1");
    expect(fullReport.confidence).toBe("high");
    expect(fullReport.evidence).toHaveLength(3);
  });

  it("4. detecta 'was/were + past verb' en producción abierta y recomienda eng-b1-0 sin borrar historial previo", () => {
    const b2Grammar = getItemsForDiagnosticSkill("grammar").find(
      (i) => i.level === "B2"
    )!;
    const badProd = evaluateDiagnosticAnswer(b2Grammar, {
      itemId: b2Grammar.id,
      openResponseText:
        "While I was ran the Appium regression suite on iOS, the payment API crashed with 503 errors so I paused the pipeline.",
    });
    expect(badProd.correct).toBe(false);
    expect(
      badProd.criticalErrors.some((e) =>
        e.includes("past_continuous_past_verb")
      )
    ).toBe(true);

    const partialSession1 = finalizeDiagnosticSession(
      [badProd],
      new Date("2026-12-30T10:00:00.000Z")
    );
    expect(partialSession1.isPartial).toBe(true);
    expect(partialSession1.disclaimer).toBe(DIAGNOSTIC_OFFICIAL_DISCLAIMER);
    expect(partialSession1.reports.grammar?.recommendedPath).toContain(
      "eng-b1-0"
    );

    // Persist first partial diagnostic, then a second reassessment -> history MUST accumulate
    const initial = createDefaultEnglishAdaptiveState();
    const afterFirst = applyDiagnosticSessionToAdaptiveState(
      initial,
      partialSession1
    );
    expect(afterFirst.initialDiagnosticDone).toBe(true);
    expect(afterFirst.diagnosticHistory).toHaveLength(1);
    expect(afterFirst.recurringErrors.past_continuous_past_verb?.occurrences).toBe(
      1
    );

    // Second partial diagnostic on Reading (C1) differentiates levels by skill without erasing session 1
    const rItems = getItemsForDiagnosticSkill("reading");
    const readingC1Answers = ["B1", "B2", "C1"].map((lvl) => {
      const item = rItems.find((i) => i.level === lvl)!;
      return evaluateDiagnosticAnswer(item, {
        itemId: item.id,
        selectedOptionIndex: item.correctOptionIndex,
      });
    });
    const partialSession2 = finalizeDiagnosticSession(
      readingC1Answers,
      new Date("2026-12-31T10:00:00.000Z")
    );
    const afterSecond = applyDiagnosticSessionToAdaptiveState(
      afterFirst,
      partialSession2
    );

    expect(afterSecond.diagnosticHistory).toHaveLength(2);
    expect(afterSecond.diagnosticHistory?.[0].id).toBe(partialSession2.id);
    expect(afterSecond.diagnosticHistory?.[1].id).toBe(partialSession1.id);
    // Differentiated levels per skill: Reading reached C1 while Grammar stayed A2+
    expect(afterSecond.skills.reading.currentBand).toBe("C1");
    expect(afterSecond.skills.grammar.currentBand).toBe("A2+");
  });

  it("5. Speaking requiere producción en voz alta (no texto pasivo) y rechaza respuestas cortas", () => {
    const spB1 = getItemsForDiagnosticSkill("speaking").find(
      (i) => i.level === "B1"
    )!;
    const passiveTextOnly = evaluateDiagnosticAnswer(spB1, {
      itemId: spB1.id,
      openResponseText:
        "While I was testing the checkout screen on Android, an unexpected bug appeared and I logged it with video evidence for the mobile team.",
      spokenAloud: false,
    });
    expect(passiveTextOnly.correct).toBe(false);
    expect(
      passiveTextOnly.criticalErrors.some((e) => e.includes("voz alta"))
    ).toBe(true);

    const validSpoken = evaluateDiagnosticAnswer(spB1, {
      itemId: spB1.id,
      openResponseText:
        "While I was testing the checkout screen on Android, an unexpected bug appeared and I logged it with video evidence for the mobile team.",
      spokenAloud: true,
    });
    expect(validSpoken.correct).toBe(true);
  });
});
