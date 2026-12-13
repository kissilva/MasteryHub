"use client";

import { useState, useEffect, useRef } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  EyeOff,
  ExternalLink,
  Layers,
  Loader2,
  Mic,
  RefreshCw,
  Send,
  Sparkles,
  Square,
  Target,
  Timer,
  Trash2,
  Volume2,
} from "lucide-react";
import { findModuleInTrack, getAllTrackModules } from "@/tracks";
import type {
  EvaluationResult,
  LearningMode,
  LearningTrack,
  TrackProgress,
  UserProgressStore,
} from "@/types/learning";
import { MarkdownView } from "./MarkdownView";
import { ACCENT_STYLES } from "./theme";

interface ActiveSessionTabProps {
  track: LearningTrack;
  progress: TrackProgress;
  preferredMode?: LearningMode;
  onProgressUpdated: (store: UserProgressStore) => void;
  onSelectModule: (moduleId: string) => void;
}

const LEARNING_MODES: Array<{
  id: LearningMode;
  label: string;
  hint: string;
}> = [
  {
    id: "standard",
    label: "Escenario Real",
    hint: "Teoría visible + evaluación estricta al 100%",
  },
  {
    id: "feynman",
    label: "Feynman",
    hint: "Explica simple desde primeros principios, sin jerga vacía",
  },
  {
    id: "active-recall",
    label: "Active Recall",
    hint: "Oculta la teoría mientras respondes a libro cerrado",
  },
  {
    id: "timed",
    label: "Drill 3 min",
    hint: "Simulación con cronómetro de 3 minutos bajo presión",
  },
];

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result ?? "");
      const base64 = result.includes(",") ? result.split(",")[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export function ActiveSessionTab({
  track,
  progress,
  preferredMode = "standard",
  onProgressUpdated,
  onSelectModule,
}: ActiveSessionTabProps) {
  const accent = ACCENT_STYLES[track.accentColor];
  const allModules = getAllTrackModules(track);
  const currentModuleId =
    progress.activeModuleId ?? allModules[0]?.module.id ?? "";
  const moduleEntry =
    findModuleInTrack(track, currentModuleId) ?? allModules[0];

  const [learningMode, setLearningMode] = useState<LearningMode>(preferredMode);
  const [answer, setAnswer] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastEvaluation, setLastEvaluation] = useState<EvaluationResult | null>(
    null
  );

  // Timed Drill state (180 seconds)
  const [drillSecondsLeft, setDrillSecondsLeft] = useState(180);
  const [drillRunning, setDrillRunning] = useState(false);

  // Audio recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Reset local editor, audio & feedback when switching module or track
  useEffect(() => {
    setAnswer("");
    setError(null);
    setLastEvaluation(null);
    setDrillRunning(false);
    setDrillSecondsLeft(180);
    clearAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track.id, currentModuleId]);

  useEffect(() => {
    if (!drillRunning) return;
    if (drillSecondsLeft <= 0) {
      setDrillRunning(false);
      return;
    }
    const timer = setInterval(() => {
      setDrillSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [drillRunning, drillSecondsLeft]);

  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setRecordingSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  function clearAudio() {
    if (audioPreviewUrl) {
      URL.revokeObjectURL(audioPreviewUrl);
    }
    setAudioBlob(null);
    setAudioPreviewUrl(null);
    setRecordingSeconds(0);
  }

  async function startRecording() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";

      const recorder = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const cleanMime = mimeType.split(";")[0];
        const blob = new Blob(audioChunksRef.current, { type: cleanMime });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        setAudioPreviewUrl(url);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      setRecordingSeconds(0);
      recorder.start();
      setIsRecording(true);
    } catch {
      setError(
        "No se pudo acceder al micrófono. Verifica los permisos del navegador."
      );
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }

  if (!moduleEntry) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 text-center text-sm text-zinc-400">
        No hay módulos configurados en esta ruta.
      </div>
    );
  }

  const mod = moduleEntry.module;
  const generated = progress.generatedModules[mod.id];
  const effectiveObjectives = generated?.objectives ?? mod.objectives;
  const effectiveTheory = generated?.theoryMarkdown ?? mod.theoryMarkdown;
  const effectiveExamples = generated?.examples ?? mod.examples;
  const effectiveAssessmentPrompt =
    generated?.assessmentPrompt ?? mod.assessmentPrompt;

  const isMastered = progress.masteredModuleIds.includes(mod.id);
  const hasContent = Boolean(
    effectiveTheory.trim() && effectiveAssessmentPrompt.trim()
  );

  const activeRemediation =
    progress.activeRemediation?.moduleId === mod.id
      ? progress.activeRemediation
      : null;

  const nextModuleEntry = allModules[moduleEntry.flatIndex + 1];
  const canGoNext =
    Boolean(nextModuleEntry) &&
    progress.unlockedModuleIds.includes(nextModuleEntry.module.id);

  const hideTheory = learningMode === "active-recall" && !lastEvaluation;

  async function handleGenerateModule() {
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-module", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trackId: track.id,
          moduleId: mod.id,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || "No se pudo generar el contenido del módulo."
        );
      }
      onProgressUpdated(data.progress);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al generar el módulo."
      );
    } finally {
      setGenerating(false);
    }
  }

  async function handleEvaluate() {
    if (!answer.trim() && !audioBlob) return;
    setEvaluating(true);
    setDrillRunning(false);
    setError(null);
    try {
      let audioPayload: { base64Data: string; mimeType: string } | null = null;
      if (audioBlob) {
        const base64Data = await blobToBase64(audioBlob);
        audioPayload = {
          base64Data,
          mimeType: audioBlob.type || "audio/webm",
        };
      }

      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "module",
          trackId: track.id,
          moduleId: mod.id,
          userAnswer: answer.trim(),
          isRemediation: Boolean(activeRemediation),
          learningMode,
          audio: audioPayload,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al evaluar tu respuesta.");
      }
      setLastEvaluation(data.evaluation);
      onProgressUpdated(data.progress);
      clearAudio();
      if (!data.evaluation.passed) {
        setAnswer("");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al conectar con Gemini."
      );
    } finally {
      setEvaluating(false);
    }
  }

  const drillFormatted = `${String(Math.floor(drillSecondsLeft / 60)).padStart(
    2,
    "0"
  )}:${String(drillSecondsLeft % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-5">
      {/* Learning Mode Selector */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-3.5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500">
            <Brain className="h-3.5 w-3.5" />
            Modo:
          </span>
          {LEARNING_MODES.map((m) => {
            const active = learningMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                title={m.hint}
                onClick={() => {
                  setLearningMode(m.id);
                  if (m.id === "timed") {
                    setDrillSecondsLeft(180);
                    setDrillRunning(false);
                  }
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-zinc-100 text-zinc-950"
                    : "border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="text-[11px] text-zinc-500">
          {LEARNING_MODES.find((m) => m.id === learningMode)?.hint}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left Column: Theory, Objectives, Official Resources */}
        <div className="space-y-5 xl:col-span-7">
          {/* Module Header Card */}
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0d0d10] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                  >
                    {moduleEntry.levelCode}
                  </span>
                  {mod.cognitiveLevel && (
                    <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                      {mod.cognitiveLevel}
                    </span>
                  )}
                  {isMastered && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      Dominado 100%
                    </span>
                  )}
                </div>
                <h2 className="text-base font-semibold tracking-tight text-white">
                  {mod.title}
                </h2>
                {mod.subtitle && (
                  <p className="text-xs text-zinc-400">{mod.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                disabled={generating}
                onClick={handleGenerateModule}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700/80 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800 disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Generando...
                  </>
                ) : (
                  <>
                    <Sparkles className={`h-3.5 w-3.5 ${accent.text}`} />
                    {hasContent
                      ? "Regenerar contenido"
                      : "Generar contenido del módulo"}
                  </>
                )}
              </button>
            </div>

            {/* Objectives */}
            {effectiveObjectives.length > 0 && (
              <div className="mt-4 border-t border-zinc-800/70 pt-4">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  <Target className="h-3.5 w-3.5" />
                  Objetivos de Dominio
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {effectiveObjectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Official Resources */}
            {mod.officialResources.length > 0 && (
              <div className="mt-4 border-t border-zinc-800/70 pt-4">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  Recursos Oficiales
                </div>
                <div className="flex flex-wrap gap-2">
                  {mod.officialResources.map((res, idx) => (
                    <a
                      key={idx}
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                    >
                      {res.title}
                      <ExternalLink className="h-3 w-3 text-zinc-500" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Theory & Examples */}
          {hasContent ? (
            hideTheory ? (
              <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 p-8 text-center">
                <EyeOff className="mx-auto mb-3 h-6 w-6 text-zinc-500" />
                <h3 className="text-sm font-semibold text-white">
                  Modo Active Recall activo (Libro Cerrado)
                </h3>
                <p className="mx-auto mt-1.5 max-w-md text-xs text-zinc-400">
                  La teoría y los ejemplos están ocultos para evaluar tu
                  retención real. Se revelarán automáticamente al enviar tu
                  respuesta o si cambias a modo Escenario Real.
                </p>
              </div>
            ) : (
              <>
                <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                      Teoría Concisa
                    </span>
                    {generated && (
                      <span className="font-mono text-[10px] text-zinc-500">
                        Generado con Gemini · guardado localmente
                      </span>
                    )}
                  </div>
                  <MarkdownView content={effectiveTheory} />
                </div>

                {effectiveExamples.length > 0 && (
                  <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
                    <div className="mb-3 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                      Ejemplos de Referencia
                    </div>
                    <div className="space-y-3">
                      {effectiveExamples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4"
                        >
                          <div className="mb-1.5 font-mono text-[11px] font-medium text-zinc-400">
                            {ex.label}
                          </div>
                          {ex.input && (
                            <div className="mb-2 text-xs text-zinc-400">
                              <span className="text-zinc-500">Escenario: </span>
                              {ex.input}
                            </div>
                          )}
                          <div className="whitespace-pre-wrap rounded-lg border border-zinc-800/70 bg-zinc-900/60 p-3 text-xs leading-relaxed text-zinc-100">
                            {ex.output}
                          </div>
                          {ex.note && (
                            <p className="mt-2 text-[11px] text-zinc-400">
                              Nota: {ex.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/20 p-8 text-center">
              <Sparkles className={`mx-auto mb-3 h-6 w-6 ${accent.text}`} />
              <h3 className="text-sm font-semibold text-white">
                Módulo del Roadmap listo para redactar bajo demanda
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
                Pulsa{" "}
                <span className="text-zinc-200">
                  “Generar contenido del módulo”
                </span>{" "}
                para que Gemini redacte la teoría, ejemplos y reto práctico
                alineados a la rúbrica de esta ruta y los guarde localmente.
              </p>
              <button
                type="button"
                disabled={generating}
                onClick={handleGenerateModule}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Generando con Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Generar contenido del módulo
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Assessment, Audio Input & Structured Gemini Feedback */}
        <div className="space-y-5 xl:col-span-5">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#0d0d10] p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                {activeRemediation
                  ? `Remediación Focalizada (Intento #${activeRemediation.attempts + 1})`
                  : "Evaluación de Dominio Estricto (100%)"}
              </span>

              {learningMode === "timed" && (
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                      drillSecondsLeft <= 30
                        ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                        : "border-zinc-700 bg-zinc-900 text-zinc-200"
                    }`}
                  >
                    <Timer className="h-3 w-3" />
                    {drillFormatted}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrillRunning((r) => !r)}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-200 hover:bg-zinc-800"
                  >
                    {drillRunning ? "Pausar" : "Iniciar"}
                  </button>
                </div>
              )}

              {activeRemediation && learningMode !== "timed" && (
                <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] text-rose-300">
                  Score previo: {activeRemediation.previousScore}/100
                </span>
              )}
            </div>

            {activeRemediation ? (
              <div className="mb-4 rounded-xl border border-rose-500/25 bg-rose-500/5 p-3.5">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Siguiente módulo bloqueado hasta cerrar brechas al 100%
                </div>
                <p className="text-xs leading-relaxed text-zinc-200">
                  {activeRemediation.exercise}
                </p>
              </div>
            ) : (
              <div className="mb-4 rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5">
                <p className="text-xs leading-relaxed text-zinc-200">
                  {effectiveAssessmentPrompt ||
                    "Genera el contenido del módulo para obtener el reto práctico."}
                </p>
              </div>
            )}

            {/* Audio / Speaking Recorder */}
            <div className="mb-3 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-zinc-300">
                  <Volume2 className="h-3.5 w-3.5 text-zinc-500" />
                  <span>Respuesta por voz (Gemini multimodal)</span>
                </div>

                {!isRecording ? (
                  <button
                    type="button"
                    disabled={!hasContent || evaluating}
                    onClick={startRecording}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:border-zinc-500 disabled:opacity-40"
                  >
                    <Mic className="h-3 w-3 text-rose-400" />
                    Grabar voz
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-200"
                  >
                    <Square className="h-3 w-3 fill-current" />
                    Detener ({recordingSeconds}s)
                  </button>
                )}
              </div>

              {audioPreviewUrl && (
                <div className="mt-2.5 flex items-center gap-2">
                  <audio
                    controls
                    src={audioPreviewUrl}
                    className="h-8 w-full"
                  />
                  <button
                    type="button"
                    onClick={clearAudio}
                    title="Eliminar audio"
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:border-rose-500/40 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            <textarea
              rows={6}
              disabled={!hasContent || evaluating}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={
                audioBlob
                  ? "Audio listo para evaluar. Opcionalmente agrega notas escritas aquí..."
                  : activeRemediation
                  ? "Responde únicamente al ejercicio de remediación cerrando las brechas detectadas..."
                  : "Escribe tu respuesta completa y justificada aquí (o graba tu voz arriba)..."
              }
              className={`w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:outline-none disabled:opacity-50 ${accent.ring}`}
            />

            {error && (
              <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                {error}
              </div>
            )}

            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[11px] text-zinc-500">
                Solo <span className="font-mono text-zinc-300">100/100</span>{" "}
                desbloquea el siguiente módulo
              </span>
              <button
                type="button"
                disabled={
                  !hasContent || (!answer.trim() && !audioBlob) || evaluating
                }
                onClick={handleEvaluate}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-40"
              >
                {evaluating ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Auditando...
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Evaluar con Gemini
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Structured Gemini Feedback */}
          {lastEvaluation && (
            <div className="space-y-4 rounded-2xl border border-zinc-800/90 bg-[#0d0d10] p-5">
              {/* Score Header */}
              <div className="flex items-center justify-between border-b border-zinc-800/70 pb-3.5">
                <div>
                  <div className="text-xs font-semibold text-white">
                    {lastEvaluation.passed
                      ? "Dominio 100% Verificado"
                      : "Brechas Detectadas — Reintento Requerido"}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {lastEvaluation.passed
                      ? "Cero brechas críticas. Módulo dominado."
                      : `${lastEvaluation.gaps.length} tarjeta(s) SRS guardadas automáticamente.`}
                  </div>
                </div>
                <div
                  className={`rounded-xl border px-3 py-1.5 font-mono text-base font-bold ${
                    lastEvaluation.passed
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                      : "border-rose-500/40 bg-rose-500/15 text-rose-300"
                  }`}
                >
                  {lastEvaluation.score}/100
                </div>
              </div>

              {/* Transcript if audio was evaluated */}
              {lastEvaluation.transcript && (
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/90 p-3.5">
                  <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 uppercase">
                    <Mic className="h-3 w-3 text-rose-400" />
                    Transcripción de tu audio
                  </div>
                  <p className="text-xs italic leading-relaxed text-zinc-200">
                    “{lastEvaluation.transcript}”
                  </p>
                </div>
              )}

              {/* Next module unlocked banner */}
              {lastEvaluation.passed && canGoNext && nextModuleEntry && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5">
                  <div className="text-xs text-emerald-200">
                    Siguiente módulo desbloqueado:{" "}
                    <span className="font-semibold text-white">
                      {nextModuleEntry.module.title}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectModule(nextModuleEntry.module.id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-300"
                  >
                    Continuar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Strengths */}
              {lastEvaluation.strengths.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300 uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Fortalezas
                  </div>
                  <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-300">
                    {lastEvaluation.strengths.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Gaps */}
              {lastEvaluation.gaps.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-300 uppercase">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Brechas Detectadas ({lastEvaluation.gaps.length})
                  </div>
                  {lastEvaluation.gaps.map((gap, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white">
                          {gap.concept}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">
                          <Layers className="h-2.5 w-2.5" />+ SRS Caja 1
                        </span>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-zinc-400">
                        {gap.explanation}
                      </p>
                      <div className="mt-2 rounded-lg border border-zinc-800 bg-zinc-900/70 p-2.5 text-zinc-200">
                        <span className="font-medium text-zinc-400">
                          Corrección:{" "}
                        </span>
                        {gap.correction}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Polished Response */}
              {lastEvaluation.polishedResponse && (
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-zinc-400 uppercase">
                    Versión Pulida (Nivel Senior)
                  </div>
                  <div className="whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-xs leading-relaxed text-zinc-100">
                    {lastEvaluation.polishedResponse}
                  </div>
                </div>
              )}

              {/* Nuance Notes */}
              {lastEvaluation.nuanceNotes && (
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-zinc-400 uppercase">
                    Notas de Tono & Matices
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {lastEvaluation.nuanceNotes}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
