"use client";

import {
  CheckCircle2,
  CircleDot,
  Compass,
  Lock,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { LearningTrack, TrackProgress } from "@/types/learning";
import { ACCENT_STYLES } from "./theme";

interface RoadmapTabProps {
  track: LearningTrack;
  progress: TrackProgress;
  onOpenModule: (moduleId: string) => void;
  onOpenDiagnostic: () => void;
}

export function RoadmapTab({
  track,
  progress,
  onOpenModule,
  onOpenDiagnostic,
}: RoadmapTabProps) {
  const accent = ACCENT_STYLES[track.accentColor];
  const masteredSet = new Set(progress.masteredModuleIds);
  const unlockedSet = new Set(progress.unlockedModuleIds);
  const breakdown = progress.diagnosticLevelBreakdown ?? [];

  return (
    <div className="space-y-6">
      {/* Level Assessment Callout */}
      <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Compass className={`h-4 w-4 ${accent.text}`} />
              <h2 className="text-sm font-semibold text-white">
                {progress.diagnosticCompleted
                  ? `Nivel actual evaluado: ${progress.estimatedLevel}`
                  : "Evaluación de Nivel Actual (Sin asumir nivel cero)"}
              </h2>
              {progress.diagnosticScore !== null && (
                <span className="rounded-full border border-zinc-700 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                  Score global: {progress.diagnosticScore}/100
                </span>
              )}
            </div>
            <p className="max-w-2xl text-xs leading-relaxed text-zinc-400">
              {progress.diagnosticSummary ||
                `Responde ${track.diagnosticQuestions.length} retos reales para medir tu nivel actual en cada bloque, detectar brechas exactas, desbloquear tu punto de partida ideal y sembrar tarjetas SRS.`}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {progress.diagnosticCompleted
              ? "Re-evaluar nivel"
              : "Evaluar mi nivel"}
          </button>
        </div>

        {/* Persisted Per-Level Readiness Breakdown */}
        {breakdown.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-zinc-800/70 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            {breakdown.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-zinc-100">
                    {item.levelCode}
                  </span>
                  <span
                    className={`rounded-full border px-1.5 py-0.5 font-mono text-[10px] ${
                      item.status === "mastered"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : item.status === "gaps"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                        : "border-zinc-800 bg-zinc-900 text-zinc-500"
                    }`}
                  >
                    {item.score}%
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] text-zinc-400">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Levels Tree */}
      <div className="space-y-6">
        {track.levels.map((level, levelIdx) => {
          const levelMastered = level.modules.filter((m) =>
            masteredSet.has(m.id)
          ).length;

          return (
            <section
              key={level.id}
              className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/70 pb-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                    >
                      {level.code}
                    </span>
                    <h3 className="text-sm font-semibold text-white">
                      {level.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {level.description}
                  </p>
                </div>
                <div className="font-mono text-xs text-zinc-400">
                  {levelMastered}/{level.modules.length} dominados
                </div>
              </div>

              <div className="relative space-y-2.5 pl-4 before:absolute before:top-3 before:bottom-3 before:left-1.5 before:w-px before:bg-zinc-800">
                {level.modules.map((mod) => {
                  const isMastered = masteredSet.has(mod.id);
                  const isUnlocked = unlockedSet.has(mod.id) || isMastered;
                  const isCurrent = progress.activeModuleId === mod.id;
                  const hasGenerated = Boolean(
                    progress.generatedModules[mod.id]
                  );
                  const needsGeneration = mod.isDraft && !hasGenerated;
                  const hasPendingRemediation =
                    progress.activeRemediation?.moduleId === mod.id;

                  return (
                    <div
                      key={mod.id}
                      className={`relative rounded-xl border p-4 transition ${
                        isCurrent && isUnlocked
                          ? `border-zinc-700 bg-zinc-900/90`
                          : isUnlocked
                          ? "border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700/80 hover:bg-zinc-900/70"
                          : "border-zinc-900 bg-zinc-950/60 opacity-60"
                      }`}
                    >
                      {/* Connector node dot */}
                      <span
                        className={`absolute top-5 -left-[14px] h-2.5 w-2.5 rounded-full border-2 border-[#0d0d10] ${
                          isMastered
                            ? accent.dot
                            : isUnlocked
                            ? "bg-zinc-300"
                            : "bg-zinc-700"
                        }`}
                      />

                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {isMastered ? (
                              <CheckCircle2
                                className={`h-4 w-4 shrink-0 ${accent.text}`}
                              />
                            ) : isUnlocked ? (
                              <CircleDot className="h-4 w-4 shrink-0 text-zinc-200" />
                            ) : (
                              <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                            )}

                            <span className="text-sm font-medium text-zinc-100">
                              {mod.title}
                            </span>

                            {mod.cognitiveLevel && (
                              <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                {mod.cognitiveLevel}
                              </span>
                            )}

                            {needsGeneration && (
                              <span className="rounded border border-zinc-800 bg-zinc-900/80 px-1.5 py-0.5 text-[10px] text-zinc-400">
                                Generable con Gemini
                              </span>
                            )}

                            {hasPendingRemediation && (
                              <span className="rounded border border-rose-500/30 bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-medium text-rose-300">
                                Remediación pendiente
                              </span>
                            )}
                          </div>

                          {mod.subtitle && (
                            <p className="text-xs text-zinc-400">
                              {mod.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          {isMastered ? (
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${accent.badge}`}
                            >
                              Dominado 100%
                            </span>
                          ) : isUnlocked ? (
                            <span className="rounded-full border border-zinc-700 bg-zinc-800/80 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200">
                              En curso
                            </span>
                          ) : (
                            <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] text-zinc-500">
                              Bloqueado
                            </span>
                          )}

                          {isUnlocked && (
                            <button
                              type="button"
                              onClick={() => onOpenModule(mod.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-zinc-700/80 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800"
                            >
                              Abrir
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {levelIdx < track.levels.length - 1 && (
                <div className="mt-3 text-[11px] text-zinc-600">
                  Dominio estricto al 100% desbloquea secuencialmente los
                  siguientes módulos.
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
