"use client";

import { useState } from "react";
import { CheckCircle2, Eye, RotateCcw, Sparkles, Clock } from "lucide-react";
import {
  LEITNER_INTERVALS_DAYS,
  type LearningTrack,
  type SrsCard,
  type TrackProgress,
} from "@/types/learning";
import { ACCENT_STYLES } from "./theme";

interface SrsReviewTabProps {
  track: LearningTrack;
  progress: TrackProgress;
  onReviewCard: (cardId: string, outcome: "forgot" | "mastered") => Promise<void>;
}

export function SrsReviewTab({
  track,
  progress,
  onReviewCard,
}: SrsReviewTabProps) {
  const accent = ACCENT_STYLES[track.accentColor];
  const [revealed, setRevealed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const now = Date.now();
  const dueCards: SrsCard[] = progress.srsCards
    .filter((c) => new Date(c.nextReviewAt).getTime() <= now)
    .sort(
      (a, b) =>
        new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime()
    );

  const currentCard = dueCards[0] ?? null;

  const boxCounts = [1, 2, 3, 4, 5].map(
    (box) => progress.srsCards.filter((c) => c.box === box).length
  );

  async function handleRate(outcome: "forgot" | "mastered") {
    if (!currentCard || submitting) return;
    setSubmitting(true);
    try {
      await onReviewCard(currentCard.id, outcome);
      setRevealed(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Leitner Box Overview */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {LEITNER_INTERVALS_DAYS.map((days, index) => {
          const boxNumber = index + 1;
          return (
            <div
              key={boxNumber}
              className="rounded-xl border border-zinc-800/80 bg-[#0d0d10] p-3.5"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>Caja {boxNumber}</span>
                <span className="font-mono text-zinc-400">{days}d</span>
              </div>
              <div className="mt-1.5 font-mono text-xl font-semibold text-white">
                {boxCounts[index]}
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Flashcard Deck */}
      {currentCard ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-800 bg-[#0d0d10] p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/70 pb-3">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${accent.badge}`}
              >
                Caja {currentCard.box} ·{" "}
                {LEITNER_INTERVALS_DAYS[currentCard.box - 1]}d
              </span>
              <span className="text-xs font-medium text-zinc-300">
                {currentCard.concept}
              </span>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              {dueCards.length} pendiente(s) hoy
            </span>
          </div>

          <div className="min-h-[140px] rounded-xl border border-zinc-800/80 bg-zinc-950 p-5">
            <div className="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
              Reto / Pregunta (Origen: {currentCard.moduleTitle})
            </div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-100">
              {currentCard.front}
            </p>
          </div>

          {revealed ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-zinc-700/80 bg-zinc-900/70 p-5">
                <div className="mb-2 font-mono text-[10px] tracking-wider text-emerald-400 uppercase">
                  Respuesta Correcta
                </div>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-white">
                  {currentCard.back}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleRate("forgot")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/20 disabled:opacity-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Olvidado (Reinicia a 1 día)
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleRate("mastered")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Dominado (→{" "}
                  {
                    LEITNER_INTERVALS_DAYS[
                      Math.min(4, currentCard.box)
                    ]
                  }{" "}
                  días)
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Eye className="h-3.5 w-3.5" />
                Mostrar respuesta
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-10 text-center">
          <Sparkles className={`mx-auto mb-3 h-6 w-6 ${accent.text}`} />
          <h3 className="text-sm font-semibold text-white">
            {progress.srsCards.length === 0
              ? "Todavía no tienes tarjetas SRS en esta ruta"
              : "¡Al día! No tienes repasos pendientes hoy"}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-xs text-zinc-400">
            {progress.srsCards.length === 0
              ? "Cada brecha que Gemini detecte en tus evaluaciones o diagnóstico se convertirá automáticamente en una flashcard Leitner."
              : `Tienes ${progress.srsCards.length} tarjeta(s) programadas en tus cajas de Leitner. Vuelve cuando venza la próxima fecha.`}
          </p>
        </div>
      )}

      {/* Upcoming schedule table */}
      {progress.srsCards.length > 0 && (
        <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-zinc-300">
            <Clock className="h-3.5 w-3.5 text-zinc-500" />
            Todas las tarjetas de esta ruta ({progress.srsCards.length})
          </div>
          <div className="divide-y divide-zinc-800/70">
            {progress.srsCards.map((card) => {
              const isDue = new Date(card.nextReviewAt).getTime() <= now;
              return (
                <div
                  key={card.id}
                  className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-medium text-zinc-200">
                      {card.concept}
                    </div>
                    <div className="truncate text-[11px] text-zinc-500">
                      {card.front}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      Caja {card.box}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        isDue
                          ? "bg-amber-500/15 text-amber-300"
                          : "bg-zinc-900 text-zinc-500"
                      }`}
                    >
                      {isDue
                        ? "Pendiente hoy"
                        : new Date(card.nextReviewAt).toLocaleDateString(
                            "es-ES"
                          )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
