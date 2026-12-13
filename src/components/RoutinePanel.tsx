"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Compass,
  Flame,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Settings2,
  Timer,
  X,
} from "lucide-react";
import type {
  LearningTrack,
  UserProgressStore,
} from "@/types/learning";
import { ACCENT_STYLES } from "./theme";

interface RoutinePanelProps {
  tracks: LearningTrack[];
  store: UserProgressStore;
  onLogMinutes: (minutes: number) => Promise<void>;
  onUpdateGoals: (goals: {
    dailyGoalMinutes: number;
    dailySrsGoal: number;
    dailyEvaluationsGoal: number;
  }) => Promise<void>;
  onJumpToTrack: (
    trackId: string,
    action: "diagnostic" | "srs" | "session"
  ) => void;
  onClose: () => void;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function RoutinePanel({
  tracks,
  store,
  onLogMinutes,
  onUpdateGoals,
  onJumpToTrack,
  onClose,
}: RoutinePanelProps) {
  const todayKey = getTodayKey();
  const today = store.routine.activityByDate[todayKey] ?? {
    date: todayKey,
    minutes: 0,
    srsReviewed: 0,
    evaluations: 0,
  };

  const [editingGoals, setEditingGoals] = useState(false);
  const [goalMinutes, setGoalMinutes] = useState(store.routine.dailyGoalMinutes);
  const [goalSrs, setGoalSrs] = useState(store.routine.dailySrsGoal);
  const [goalEvals, setGoalEvals] = useState(store.routine.dailyEvaluationsGoal);

  // Focus timer (Pomodoro / custom)
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [savingTime, setSavingTime] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const minsPct = Math.min(
    100,
    Math.round((today.minutes / Math.max(1, store.routine.dailyGoalMinutes)) * 100)
  );
  const srsPct = Math.min(
    100,
    Math.round((today.srsReviewed / Math.max(1, store.routine.dailySrsGoal)) * 100)
  );
  const evalPct = Math.min(
    100,
    Math.round(
      (today.evaluations / Math.max(1, store.routine.dailyEvaluationsGoal)) * 100
    )
  );

  const now = Date.now();
  const formattedTimer = `${String(Math.floor(elapsedSeconds / 60)).padStart(
    2,
    "0"
  )}:${String(elapsedSeconds % 60).padStart(2, "0")}`;

  async function handleSaveSessionTime() {
    const minsToLog = Math.max(1, Math.round(elapsedSeconds / 60));
    setSavingTime(true);
    try {
      await onLogMinutes(minsToLog);
      setTimerRunning(false);
      setElapsedSeconds(0);
    } finally {
      setSavingTime(false);
    }
  }

  async function handleSaveGoals() {
    await onUpdateGoals({
      dailyGoalMinutes: goalMinutes,
      dailySrsGoal: goalSrs,
      dailyEvaluationsGoal: goalEvals,
    });
    setEditingGoals(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Rutina Diaria & Constancia
              </h2>
              <p className="text-xs text-zinc-400">
                Racha actual:{" "}
                <span className="font-mono text-zinc-200">
                  {store.routine.streakDays} día(s)
                </span>{" "}
                · Récord:{" "}
                <span className="font-mono text-zinc-200">
                  {store.routine.longestStreak} día(s)
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditingGoals((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-300 hover:border-zinc-600"
            >
              <Settings2 className="h-3.5 w-3.5" />
              Metas
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Editable Goals */}
          {editingGoals && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
              <div className="mb-3 text-xs font-semibold text-zinc-200">
                Configurar metas diarias
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="space-y-1 text-xs text-zinc-400">
                  <span>Minutos / día</span>
                  <input
                    type="number"
                    min={5}
                    max={240}
                    value={goalMinutes}
                    onChange={(e) => setGoalMinutes(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-white"
                  />
                </label>
                <label className="space-y-1 text-xs text-zinc-400">
                  <span>Tarjetas SRS / día</span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={goalSrs}
                    onChange={(e) => setGoalSrs(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-white"
                  />
                </label>
                <label className="space-y-1 text-xs text-zinc-400">
                  <span>Evaluaciones / día</span>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={goalEvals}
                    onChange={(e) => setGoalEvals(Number(e.target.value))}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-white"
                  />
                </label>
              </div>
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveGoals}
                  className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
                >
                  Guardar metas
                </button>
              </div>
            </div>
          )}

          {/* Today Progress Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>Tiempo enfocado hoy</span>
                <span className="font-mono text-zinc-200">
                  {today.minutes}/{store.routine.dailyGoalMinutes} min
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all"
                  style={{ width: `${minsPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>Repasos SRS hoy</span>
                <span className="font-mono text-zinc-200">
                  {today.srsReviewed}/{store.routine.dailySrsGoal}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all"
                  style={{ width: `${srsPct}%` }}
                />
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-4">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>Evaluaciones hoy</span>
                <span className="font-mono text-zinc-200">
                  {today.evaluations}/{store.routine.dailyEvaluationsGoal}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-sky-400 transition-all"
                  style={{ width: `${evalPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Focus Timer */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Timer className="h-5 w-5 text-zinc-400" />
              <div>
                <div className="text-xs font-semibold text-white">
                  Bloque de Enfoque Profundo
                </div>
                <div className="font-mono text-xl font-bold text-zinc-100">
                  {formattedTimer}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
              >
                {timerRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pausar
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> Iniciar
                  </>
                )}
              </button>

              {elapsedSeconds > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setElapsedSeconds(0);
                    }}
                    className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 hover:text-white"
                    title="Reiniciar"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={savingTime}
                    onClick={handleSaveSessionTime}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-50"
                  >
                    Registrar tiempo
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onLogMinutes(15)}
                className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 hover:border-zinc-600"
              >
                +15m
              </button>
            </div>
          </div>

          {/* Action Queue Across All Tracks */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
              Cola Recomendada de Hoy (Todas las Rutas)
            </div>
            {tracks.map((track) => {
              const tp = store.tracks[track.id];
              const accent = ACCENT_STYLES[track.accentColor];
              const dueCount = (tp?.srsCards ?? []).filter(
                (c) => new Date(c.nextReviewAt).getTime() <= now
              ).length;
              const needsDiagnostic = !tp?.diagnosticCompleted;

              return (
                <div
                  key={track.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                      <span className="truncate text-xs font-semibold text-zinc-100">
                        {track.title}
                      </span>
                      {tp?.estimatedLevel && (
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${accent.badge}`}
                        >
                          {tp.estimatedLevel}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      {needsDiagnostic
                        ? "Pendiente: evalúa tu nivel actual para ubicar brechas."
                        : dueCount > 0
                        ? `Tienes ${dueCount} tarjeta(s) SRS vencidas hoy.`
                        : "Sin SRS vencido · Listo para avanzar en tu módulo activo."}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {needsDiagnostic ? (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToTrack(track.id, "diagnostic");
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
                      >
                        <Compass className="h-3.5 w-3.5" />
                        Evaluar nivel
                      </button>
                    ) : dueCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToTrack(track.id, "srs");
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/25"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Repasar ({dueCount})
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onJumpToTrack(track.id, "session");
                          onClose();
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Continuar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
