import { useState } from "react";
import { Headphones, Info, Mic, Volume2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  ENGLISH_LISTENING_LAB_BANK,
  ENGLISH_SPEAKING_ROLEPLAYS,
  evaluateListeningAttempt,
  evaluateSpeakingAttempt,
  ORAL_ENGINE_TECHNICAL_LIMITATIONS,
  recordOralLabEvidence,
  type ListeningEvaluationResult,
  type SpeakingEvaluationResult,
} from "@/lib/english-listening-speaking";
import type { EnglishAdaptiveState } from "@/tracks/english-b2-c1-program";

interface EnglishListeningSpeakingLabProps {
  state: EnglishAdaptiveState;
  onUpdateState: (next: EnglishAdaptiveState) => void;
}

export function EnglishListeningSpeakingLab({
  state,
  onUpdateState,
}: EnglishListeningSpeakingLabProps) {
  const [activeTab, setActiveTab] = useState<"listening" | "speaking">(
    "listening"
  );

  // Listening state
  const [listeningId, setListeningId] = useState(
    ENGLISH_LISTENING_LAB_BANK[0].id
  );
  const [playedAudio, setPlayedAudio] = useState(false);
  const [listeningAnswers, setListeningAnswers] = useState<
    Record<number, number>
  >({});
  const [listeningResult, setListeningResult] =
    useState<ListeningEvaluationResult | null>(null);

  // Speaking state
  const [speakingId, setSpeakingId] = useState(
    ENGLISH_SPEAKING_ROLEPLAYS[0].id
  );
  const [spokenTranscript, setSpokenTranscript] = useState("");
  const [producedAloud, setProducedAloud] = useState(true);
  const [speakingResult, setSpeakingResult] =
    useState<SpeakingEvaluationResult | null>(null);

  const activeListening =
    ENGLISH_LISTENING_LAB_BANK.find((e) => e.id === listeningId) ??
    ENGLISH_LISTENING_LAB_BANK[0];
  const activeSpeaking =
    ENGLISH_SPEAKING_ROLEPLAYS.find((s) => s.id === speakingId) ??
    ENGLISH_SPEAKING_ROLEPLAYS[0];

  const playListeningAudio = (rate = 1.0) => {
    setPlayedAudio(true);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activeListening.audioScript);
    utterance.lang = activeListening.accent;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const handleSelectListening = (id: string) => {
    setListeningId(id);
    setPlayedAudio(false);
    setListeningAnswers({});
    setListeningResult(null);
  };

  const handleEvaluateListening = () => {
    const indices = activeListening.questions.map(
      (_, idx) => listeningAnswers[idx] ?? -1
    );
    const result = evaluateListeningAttempt(
      activeListening,
      indices,
      playedAudio
    );
    setListeningResult(result);
    onUpdateState(
      recordOralLabEvidence(
        state,
        "listening",
        result.score,
        result.masteryGranted
      )
    );
  };

  const handleEvaluateSpeaking = () => {
    if (spokenTranscript.trim().length < 10) return;
    const result = evaluateSpeakingAttempt({
      scenarioId: activeSpeaking.id,
      spokenTranscript,
      producedSpontaneouslyAloud: producedAloud,
    });
    setSpeakingResult(result);
    onUpdateState(
      recordOralLabEvidence(
        state,
        "speaking",
        result.overallScore,
        result.masteryGranted
      )
    );
  };

  const allListeningAnswered =
    activeListening.questions.every(
      (_, idx) => listeningAnswers[idx] !== undefined
    );

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Headphones className="h-4 w-4 text-[var(--accent-learn-ink)]" />
            Laboratorio Real de Listening & Speaking (A2–C1)
          </CardTitle>
          <div className="flex gap-1.5">
            <Button
              type="button"
              size="sm"
              variant={activeTab === "listening" ? "default" : "outline"}
              onClick={() => setActiveTab("listening")}
            >
              <Headphones className="h-3.5 w-3.5 mr-1" />
              Listening (US/UK)
            </Button>
            <Button
              type="button"
              size="sm"
              variant={activeTab === "speaking" ? "default" : "outline"}
              onClick={() => setActiveTab("speaking")}
            >
              <Mic className="h-3.5 w-3.5 mr-1" />
              Speaking (6 dims)
            </Button>
          </div>
        </div>
        <CardDescription>
          Listening sin transcripción inicial (revelada tras responder) y
          Speaking espontáneo evaluado en 6 dimensiones. Reproducir TTS nunca
          otorga dominio.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {activeTab === "listening" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {ENGLISH_LISTENING_LAB_BANK.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectListening(item.id)}
                  className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-medium cursor-pointer ${
                    item.id === activeListening.id
                      ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                      : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {item.level} · {item.accent} · {item.title.split("·")[0].trim()}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {activeListening.title}
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  Transcripción oculta hasta enviar respuestas · Acento{" "}
                  <strong>{activeListening.accent}</strong>
                </p>
              </div>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => playListeningAudio(0.85)}
                >
                  <Volume2 className="h-3.5 w-3.5 mr-1" />
                  0.85x
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => playListeningAudio(1.0)}
                >
                  <Volume2 className="h-3.5 w-3.5 mr-1" />
                  Reproducir 1.0x
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {activeListening.questions.map((q, qIdx) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {qIdx + 1}. {q.prompt}
                    </p>
                    <Badge variant="default">{q.type}</Badge>
                  </div>
                  <div className="space-y-1">
                    {q.options.map((opt, optIdx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setListeningAnswers((prev) => ({
                            ...prev,
                            [qIdx]: optIdx,
                          }))
                        }
                        className={`w-full text-left rounded-lg border p-2 text-xs cursor-pointer ${
                          listeningAnswers[qIdx] === optIdx
                            ? "border-[var(--accent-learn)] bg-[var(--accent-learn)]/10 text-[var(--ink-primary)] font-semibold"
                            : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <Button
                type="button"
                size="sm"
                disabled={!playedAudio || !allListeningAnswered}
                onClick={handleEvaluateListening}
              >
                Evaluar comprensión y revelar transcripción
              </Button>
            </div>

            {listeningResult && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={listeningResult.passed ? "done" : "amber"}>
                    Score: {listeningResult.score}/100 ·{" "}
                    {listeningResult.passed ? "Dominado" : "Reforzar"}
                  </Badge>
                  <Badge variant="default">
                    Etapa: {listeningResult.stageAchieved}
                  </Badge>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <strong>Transcripción revelada para análisis:</strong>{" "}
                  {listeningResult.transcript}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {ENGLISH_SPEAKING_ROLEPLAYS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setSpeakingId(sc.id);
                    setSpeakingResult(null);
                  }}
                  className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-medium cursor-pointer ${
                    sc.id === activeSpeaking.id
                      ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                      : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {sc.level} · {sc.title.split("·")[0].trim()}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  {activeSpeaking.title}
                </p>
                <Badge variant="learn">
                  {activeSpeaking.timeLimitSeconds}s · min{" "}
                  {activeSpeaking.minWords} palabras
                </Badge>
              </div>
              <p className="text-xs text-[var(--ink-secondary)]">
                {activeSpeaking.prompt}
              </p>
              <Textarea
                value={spokenTranscript}
                onChange={(e) => setSpokenTranscript(e.target.value)}
                rows={4}
                placeholder="Habla en voz alta espontáneamente y registra aquí tu transcripción oral..."
              />
              <label className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={producedAloud}
                  onChange={(e) => setProducedAloud(e.target.checked)}
                />
                Produje esta respuesta espontáneamente en voz alta (no solo TTS
                ni lectura pasiva).
              </label>
              <div className="flex justify-end">
                <Button
                  type="button"
                  size="sm"
                  disabled={spokenTranscript.trim().length < 10}
                  onClick={handleEvaluateSpeaking}
                >
                  Evaluar Speaking (6 dimensiones)
                </Button>
              </div>
            </div>

            {speakingResult && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={speakingResult.passed ? "done" : "amber"}>
                    Score global: {speakingResult.overallScore}/100 ·{" "}
                    {speakingResult.passed ? "Dominado" : "En progreso"}
                  </Badge>
                  <Badge variant="default">
                    Etapa: {speakingResult.stageAchieved}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[11px]">
                  <span>Fluidez: {speakingResult.dimensions.fluency}%</span>
                  <span>Gramática: {speakingResult.dimensions.grammar}%</span>
                  <span>
                    Vocabulario: {speakingResult.dimensions.vocabulary}%
                  </span>
                  <span>
                    Pronunciación: {speakingResult.dimensions.pronunciation}%
                  </span>
                  <span>Coherencia: {speakingResult.dimensions.coherence}%</span>
                  <span>
                    Adecuación:{" "}
                    {speakingResult.dimensions.contextAppropriateness}%
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  {speakingResult.feedbackEs}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Transparent disclosure of browser technical limitations */}
        <details className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--ink-secondary)]">
          <summary className="cursor-pointer font-semibold flex items-center gap-1.5 text-[var(--ink-primary)]">
            <Info className="h-3.5 w-3.5 text-[var(--accent-learn-ink)]" />
            Capacidades técnicas y limitaciones documentadas (navegador)
          </summary>
          <ul className="mt-2 list-disc pl-4 space-y-1">
            {ORAL_ENGINE_TECHNICAL_LIMITATIONS.map((lim) => (
              <li key={lim}>{lim}</li>
            ))}
          </ul>
        </details>
      </CardContent>
    </Card>
  );
}
