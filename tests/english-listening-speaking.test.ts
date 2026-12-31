import { describe, expect, it } from "vitest";
import {
  canStageGrantListeningMastery,
  canStageGrantSpeakingMastery,
  ENGLISH_LISTENING_LAB_BANK,
  ENGLISH_SPEAKING_ROLEPLAYS,
  evaluateListeningAttempt,
  evaluateSpeakingAttempt,
  ORAL_ENGINE_TECHNICAL_LIMITATIONS,
  ORAL_INTERACTION_STAGES,
  recordOralLabEvidence,
} from "@/lib/english-listening-speaking";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";

describe("Prompt 6 — Real Listening & Speaking Engine (A2–C1)", () => {
  it("1. separa estrictamente las 5 etapas orales: reproducir TTS o repetir NUNCA otorga dominio", () => {
    expect(ORAL_INTERACTION_STAGES).toEqual([
      "play_audio",
      "repeat_phrase",
      "comprehend",
      "produce_language",
      "master_competency",
    ]);
    expect(canStageGrantSpeakingMastery("play_audio")).toBe(false);
    expect(canStageGrantSpeakingMastery("repeat_phrase")).toBe(false);
    expect(canStageGrantSpeakingMastery("produce_language")).toBe(false);
    expect(canStageGrantSpeakingMastery("master_competency")).toBe(true);
    expect(canStageGrantListeningMastery("play_audio")).toBe(false);
    expect(canStageGrantListeningMastery("comprehend")).toBe(false);
    expect(canStageGrantListeningMastery("master_competency")).toBe(true);
    expect(ORAL_ENGINE_TECHNICAL_LIMITATIONS.length).toBeGreaterThanOrEqual(3);
  });

  it("2. Listening cubre acentos US y UK (A2–C1), oculta transcripción inicial y evalúa gist, detalle e inferencia", () => {
    const accents = new Set(ENGLISH_LISTENING_LAB_BANK.map((e) => e.accent));
    expect(accents.has("en-US")).toBe(true);
    expect(accents.has("en-GB")).toBe(true);

    for (const ex of ENGLISH_LISTENING_LAB_BANK) {
      expect(ex.transcriptHiddenInitially).toBe(true);
      const qTypes = new Set(ex.questions.map((q) => q.type));
      expect(qTypes.has("gist")).toBe(true);
      expect(qTypes.has("specific_detail")).toBe(true);
      expect(qTypes.has("inference")).toBe(true);
    }

    // Without playing audio, mastery is denied
    const b1Ex = ENGLISH_LISTENING_LAB_BANK.find((e) => e.level === "B1")!;
    const correctIndices = b1Ex.questions.map((q) => q.correctIndex);
    const noAudio = evaluateListeningAttempt(b1Ex, correctIndices, false);
    expect(noAudio.passed).toBe(false);
    expect(noAudio.masteryGranted).toBe(false);

    // With audio played and 100% comprehension/inference -> passes & reveals transcript
    const passed = evaluateListeningAttempt(b1Ex, correctIndices, true);
    expect(passed.passed).toBe(true);
    expect(passed.masteryGranted).toBe(true);
    expect(passed.transcriptRevealed).toBe(true);
    expect(passed.transcript).toBe(b1Ex.audioScript);
    expect(passed.stageAchieved).toBe("master_competency");
  });

  it("3. Speaking nunca aprueba por TTS pasivo, bloquea 'was/were + past verb' y evalúa 6 dimensiones", () => {
    const defectScenario = ENGLISH_SPEAKING_ROLEPLAYS.find(
      (s) => s.id === "sp-role-b1-defect"
    )!;

    // TTS playback only -> strictly 0 and master=false
    const ttsOnly = evaluateSpeakingAttempt({
      scenarioId: defectScenario.id,
      spokenTranscript: defectScenario.modelAnswer,
      producedSpontaneouslyAloud: false,
      ttsPlaybackOnly: true,
    });
    expect(ttsOnly.passed).toBe(false);
    expect(ttsOnly.masteryGranted).toBe(false);
    expect(ttsOnly.stageAchieved).toBe("play_audio");

    // Critical grammar error 'was ran' -> blocked even with high length
    const grammarError = evaluateSpeakingAttempt({
      scenarioId: defectScenario.id,
      spokenTranscript:
        "While I was ran the Appium checkout suite on iOS 18, the app crashed after returning from background with an expired token and blocked the release.",
      producedSpontaneouslyAloud: true,
    });
    expect(grammarError.passed).toBe(false);
    expect(grammarError.masteryGranted).toBe(false);
    expect(grammarError.criticalErrors.length).toBeGreaterThanOrEqual(1);
    expect(grammarError.dimensions.grammar).toBeLessThan(100);

    // Clean spontaneous spoken production -> 100/100 across all 6 dimensions
    const cleanSpoken = evaluateSpeakingAttempt({
      scenarioId: defectScenario.id,
      spokenTranscript:
        "While I was running the iOS checkout suite in Appium, the app crashed right after resuming from background with an expired token, so I logged a P1 blocker with the Crashlytics trace.",
      producedSpontaneouslyAloud: true,
      pronunciationCheckScore: 100,
    });
    expect(cleanSpoken.passed).toBe(true);
    expect(cleanSpoken.masteryGranted).toBe(true);
    expect(cleanSpoken.overallScore).toBe(100);
    expect(cleanSpoken.stageAchieved).toBe("master_competency");
    expect(Object.keys(cleanSpoken.dimensions)).toEqual([
      "fluency",
      "grammar",
      "vocabulary",
      "pronunciation",
      "coherence",
      "contextAppropriateness",
    ]);
  });

  it("4. registra evidencia oral en EnglishAdaptiveState conservando progreso previo", () => {
    const base = createDefaultEnglishAdaptiveState();
    const afterListening = recordOralLabEvidence(base, "listening", 100, true);
    const afterSpeaking = recordOralLabEvidence(
      afterListening,
      "speaking",
      100,
      true
    );

    expect(afterSpeaking.skills.listening.bestScore).toBe(100);
    expect(afterSpeaking.skills.listening.evidenceCount).toBe(1);
    expect(afterSpeaking.skills.speaking.bestScore).toBe(100);
    expect(afterSpeaking.skills.speaking.spontaneousEvidenceCount).toBe(1);
    expect(afterSpeaking.skills.speaking.mcqOnly).toBe(false);
  });
});
