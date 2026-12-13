"use client";

import { useState } from "react";
import { Loader2, Sparkles, X, CheckCircle2, AlertTriangle } from "lucide-react";
import type {
  DiagnosticResult,
  LearningTrack,
  UserProgressStore,
} from "@/types/learning";
import { ACCENT_STYLES } from "./theme";

interface DiagnosticModalProps {
  track: LearningTrack;
  onClose: () => void;
  onCompleted: (store: UserProgressStore, startModuleId: string) => void;
}

export function DiagnosticModal({
  track,
  onClose,
  onCompleted,
}: DiagnosticModalProps) {
  const accent = ACCENT_STYLES[track.accentColor];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [savedStore, setSavedStore] = useState<UserProgressStore | null>(null);

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        mode: "diagnostic" as const,
        trackId: track.id,
        answers: track.diagnosticQuestions.map((q) => ({
          questionId: q.id,
          answer: answers[q.id] ?? "",
        })),
      };

      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Error al evaluar el diagnóstico.");
      }

      setResult(data.diagnostic);
      setSavedStore(data.progress);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error inesperado en diagnóstico."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Evaluación de Nivel Actual — {track.title}
            </h2>
            <p className="text-xs text-zinc-400">
              Ubica tu nivel real, evalúa cada bloque del roadmap y detecta
              brechas exactas sin empezar desde cero.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!result ? (
            <div className="space-y-5">
              {track.diagnosticQuestions.map((q, index) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-200">
                      {index + 1}. {q.topic}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] ${accent.badge}`}
                    >
                      {q.levelCode}
                    </span>
                  </div>
                  {q.context && (
                    <div className="mb-1.5 font-mono text-[11px] text-zinc-500">
                      Contexto: {q.context}
                    </div>
                  )}
                  <p className="mb-3 text-xs leading-relaxed text-zinc-300">
                    {q.prompt}
                  </p>
                  <textarea
                    rows={3}
                    value={answers[q.id] ?? ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Escribe tu respuesta (si no dominas un reto, déjalo en blanco o explica hasta dónde llegas)..."
                    className={`w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none ${accent.ring}`}
                  />
                </div>
              ))}

              {error && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                  {error}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-zinc-400">
                    Nivel actual estimado por Gemini
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2.5 py-0.5 font-mono text-xs text-zinc-200">
                      {result.overallScore}/100
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 font-mono text-xs font-semibold ${accent.badge}`}
                    >
                      {result.estimatedLevelCode}
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                  {result.summary}
                </p>
              </div>

              {/* Per-level breakdown */}
              {result.levelBreakdown.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                    Desglose por Nivel
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {result.levelBreakdown.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-zinc-800 bg-zinc-950 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-white">
                            {item.levelCode}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                              item.status === "mastered"
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                : item.status === "gaps"
                                ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                                : "border-zinc-700 bg-zinc-900 text-zinc-400"
                            }`}
                          >
                            {item.score}% ·{" "}
                            {item.status === "mastered"
                              ? "Dominado"
                              : item.status === "gaps"
                              ? "Con brechas"
                              : "Por iniciar"}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                          {item.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.strengths.length > 0 && (
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-4">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Fortalezas detectadas
                  </div>
                  <ul className="list-disc space-y-1 pl-5 text-xs text-zinc-300">
                    {result.strengths.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.gaps.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Brechas iniciales añadidas a tu SRS ({result.gaps.length})
                  </div>
                  {result.gaps.map((g, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-3.5 text-xs"
                    >
                      <div className="font-semibold text-white">
                        {g.concept}
                      </div>
                      <p className="mt-1 text-zinc-400">{g.explanation}</p>
                      <p className="mt-1.5 text-zinc-200">
                        <span className="text-zinc-500">Corrección: </span>
                        {g.correction}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800 px-6 py-4">
          {!result ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-900"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Evaluando nivel con Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Evaluar mi nivel actual
                  </>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (savedStore) {
                  onCompleted(savedStore, result.recommendedStartModuleId);
                }
                onClose();
              }}
              className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
            >
              Ir a mi módulo recomendado
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
