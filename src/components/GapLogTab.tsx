"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Filter,
  Mic,
  Search,
} from "lucide-react";
import type { LearningTrack, TrackProgress } from "@/types/learning";
import { ACCENT_STYLES } from "./theme";

interface GapLogTabProps {
  track: LearningTrack;
  progress: TrackProgress;
  onToggleResolved: (gapId: string) => Promise<void>;
}

export function GapLogTab({
  track,
  progress,
  onToggleResolved,
}: GapLogTabProps) {
  const accent = ACCENT_STYLES[track.accentColor];
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "resolved"
  >("all");

  const attempts = progress.attemptHistory ?? [];
  const totalAttempts = attempts.length;
  const passedAttempts = attempts.filter((a) => a.passed).length;
  const passRate =
    totalAttempts > 0 ? Math.round((passedAttempts / totalAttempts) * 100) : 0;
  const avgScore =
    totalAttempts > 0
      ? Math.round(
          attempts.reduce((acc, a) => acc + a.score, 0) / totalAttempts
        )
      : 0;
  const audioAttempts = attempts.filter((a) => a.usedAudio).length;

  const conceptCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of progress.gapLog) {
      const key = entry.concept.trim().toLowerCase();
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [progress.gapLog]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return progress.gapLog.filter((entry) => {
      if (statusFilter === "active" && entry.resolved) return false;
      if (statusFilter === "resolved" && !entry.resolved) return false;
      if (!q) return true;
      return (
        entry.concept.toLowerCase().includes(q) ||
        entry.explanation.toLowerCase().includes(q) ||
        entry.correction.toLowerCase().includes(q) ||
        entry.moduleTitle.toLowerCase().includes(q)
      );
    });
  }, [progress.gapLog, query, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Attempt Analytics Strip */}
      <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
        <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold text-zinc-200">
          <BarChart3 className={`h-4 w-4 ${accent.text}`} />
          Analítica e Historial de Intentos
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
            <div className="text-[11px] text-zinc-500">Intentos totales</div>
            <div className="mt-1 font-mono text-xl font-semibold text-white">
              {totalAttempts}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
            <div className="text-[11px] text-zinc-500">Score promedio</div>
            <div className="mt-1 font-mono text-xl font-semibold text-white">
              {avgScore}
              <span className="text-xs text-zinc-500">/100</span>
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
            <div className="text-[11px] text-zinc-500">Tasa de 100%</div>
            <div className="mt-1 font-mono text-xl font-semibold text-emerald-300">
              {passRate}%
            </div>
          </div>
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
            <div className="text-[11px] text-zinc-500">Prácticas por voz</div>
            <div className="mt-1 font-mono text-xl font-semibold text-zinc-200">
              {audioAttempts}
            </div>
          </div>
        </div>

        {attempts.length > 0 && (
          <div className="mt-4 divide-y divide-zinc-800/70 rounded-xl border border-zinc-800/70 bg-zinc-950/60 px-3.5">
            {attempts.slice(0, 8).map((att) => (
              <div
                key={att.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate font-medium text-zinc-200">
                    {att.moduleTitle}
                  </span>
                  <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    {att.mode}
                  </span>
                  {att.isRemediation && (
                    <span className="rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[10px] text-amber-300">
                      remediación
                    </span>
                  )}
                  {att.usedAudio && (
                    <span className="inline-flex items-center gap-0.5 rounded border border-rose-500/30 bg-rose-500/10 px-1.5 py-0.5 text-[10px] text-rose-300">
                      <Mic className="h-2.5 w-2.5" /> voz
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-zinc-500">
                    {new Date(att.createdAt).toLocaleDateString("es-ES")}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      att.passed
                        ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    {att.score}/100
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar por concepto, módulo o corrección..."
            className={`w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2 pr-3 pl-9 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none ${accent.ring}`}
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Filter className="mr-1 h-3.5 w-3.5 text-zinc-500" />
          {(["all", "active", "resolved"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                statusFilter === status
                  ? "bg-zinc-100 text-zinc-950"
                  : "border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {status === "all"
                ? `Todas (${progress.gapLog.length})`
                : status === "active"
                ? "Activas"
                : "Resueltas"}
            </button>
          ))}
        </div>
      </div>

      {/* Gap Entries */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-10 text-center">
          <AlertCircle className="mx-auto mb-3 h-6 w-6 text-zinc-600" />
          <h3 className="text-sm font-semibold text-zinc-200">
            Sin brechas que coincidan con el filtro
          </h3>
          <p className="mt-1 text-xs text-zinc-500">
            El historial se alimenta automáticamente cada vez que Gemini audita
            una respuesta o evaluación de nivel.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry) => {
            const count =
              conceptCounts.get(entry.concept.trim().toLowerCase()) ?? 1;

            return (
              <article
                key={entry.id}
                className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-white">
                        {entry.concept}
                      </h3>
                      {count > 1 && (
                        <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] text-rose-300">
                          Recurrente ×{count}
                        </span>
                      )}
                      <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-400">
                        {entry.moduleTitle}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-zinc-500">
                      {new Date(entry.createdAt).toLocaleString("es-ES")}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleResolved(entry.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                      entry.resolved
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {entry.resolved ? "Resuelta" : "Marcar resuelta"}
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {entry.explanation}
                </p>

                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3">
                    <div className="mb-1 font-mono text-[10px] text-zinc-500 uppercase">
                      Corrección Exacta
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-200">
                      {entry.correction}
                    </p>
                  </div>

                  {entry.polishedResponse && (
                    <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3">
                      <div className="mb-1 font-mono text-[10px] text-zinc-500 uppercase">
                        Nota / Versión Pulida
                      </div>
                      <p className="whitespace-pre-wrap text-xs leading-relaxed text-zinc-300">
                        {entry.polishedResponse}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
