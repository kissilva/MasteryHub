"use client";

import {
  BookMarked,
  Brain,
  Compass,
  Cpu,
  Flame,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { AUTOMATION_PROGRAM, BUILTIN_PLAYBOOKS } from "@/content";
import { getAllTrackModules } from "@/tracks";
import type {
  HubArea,
  LearningTrack,
  TrackIconName,
  UserProgressStore,
} from "@/types/learning";
import { ACCENT_STYLES } from "./theme";

export function TrackIcon({
  name,
  className = "h-4 w-4",
}: {
  name: TrackIconName;
  className?: string;
}) {
  switch (name) {
    case "languages":
      return <Languages className={className} />;
    case "shield-check":
      return <ShieldCheck className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "layers":
      return <Layers className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")}`;
}

interface SidebarProps {
  tracks: LearningTrack[];
  activeArea: HubArea;
  activeTrackId: string;
  store: UserProgressStore;
  onSelectArea: (area: HubArea) => void;
  onSelectTrack: (trackId: string) => void;
  onOpenRoutine: () => void;
  onOpenCreateTrack: () => void;
  onOpenSearch: () => void;
}

export function Sidebar({
  tracks,
  activeArea,
  activeTrackId,
  store,
  onSelectArea,
  onSelectTrack,
  onOpenRoutine,
  onOpenCreateTrack,
  onOpenSearch,
}: SidebarProps) {
  const now = Date.now();
  const today = store.routine?.activityByDate?.[getTodayKey()] ?? {
    minutes: 0,
    srsReviewed: 0,
    evaluations: 0,
  };
  const dailyGoalMins = store.routine?.dailyGoalMinutes ?? 25;
  const minsPct = Math.min(
    100,
    Math.round((today.minutes / Math.max(1, dailyGoalMins)) * 100)
  );

  const totalProgramSessions = AUTOMATION_PROGRAM.modules.reduce(
    (sum, m) => sum + m.sessions.length,
    0
  );
  const doneProgramSessions = store.hub?.programCompletedSessions?.length ?? 0;
  const playbooksCount =
    BUILTIN_PLAYBOOKS.length + (store.hub?.customPlaybooks?.length ?? 0);
  const cornellCount = store.hub?.cornellNotes?.length ?? 0;

  const hubNavItems: Array<{
    id: HubArea;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }> = [
    {
      id: "tracks",
      label: "Rutas Mastery",
      icon: <Layers className="h-3.5 w-3.5" />,
      badge: String(tracks.length),
    },
    {
      id: "programs",
      label: "Programas y Carrera",
      icon: <GraduationCap className="h-3.5 w-3.5" />,
      badge: `${doneProgramSessions}/${totalProgramSessions}`,
    },
    {
      id: "playbooks",
      label: "Playbooks Técnicos",
      icon: <Wrench className="h-3.5 w-3.5" />,
      badge: String(playbooksCount),
    },
    {
      id: "languages",
      label: "Idiomas y Recursos",
      icon: <Globe className="h-3.5 w-3.5" />,
    },
    {
      id: "leadership",
      label: "Liderazgo y Blandas",
      icon: <Compass className="h-3.5 w-3.5" />,
    },
    {
      id: "cornell",
      label: "Notas Cornell",
      icon: <BookMarked className="h-3.5 w-3.5" />,
      badge: String(cornellCount),
    },
  ];

  return (
    <aside className="flex w-full flex-col border-b border-zinc-800/80 bg-[#0b0b0e] lg:h-screen lg:w-72 lg:shrink-0 lg:border-r lg:border-b-0">
      {/* Brand */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-900 text-white">
            <Brain className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-tight text-white">
              Mastery Hub
            </h1>
            <p className="text-[11px] text-zinc-500">Zero-Gap Learning OS</p>
          </div>
        </div>
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
          100%
        </span>
      </div>

      {/* Global Search Trigger + Daily Routine */}
      <div className="space-y-2.5 border-b border-zinc-800/80 p-3">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-200"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-zinc-500" />
            Buscar en todo el hub...
          </span>
          <kbd className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={onOpenRoutine}
          className="w-full rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-2.5 text-left transition hover:border-zinc-700 hover:bg-zinc-900"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-100">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              Rutina de Hoy
            </div>
            <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
              {store.routine?.streakDays ?? 0}d racha
            </span>
          </div>

          <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-400">
            <span>
              {today.minutes}/{dailyGoalMins} min · {today.srsReviewed} SRS
            </span>
            <span className="font-mono text-zinc-300">{minsPct}%</span>
          </div>
          <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-amber-400 transition-all"
              style={{ width: `${minsPct}%` }}
            />
          </div>
        </button>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* 6 Hub Areas */}
        <div className="mb-1.5 px-2 text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
          Áreas del Hub
        </div>
        <nav className="space-y-1">
          {hubNavItems.map((item) => {
            const isActive = activeArea === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectArea(item.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? "border-zinc-700/90 bg-zinc-900 text-white"
                    : "border-transparent text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <span className={isActive ? "text-white" : "text-zinc-500"}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-full border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Track Switcher */}
        <div className="mt-5 mb-2 flex items-center justify-between border-t border-zinc-800/80 px-2 pt-4">
          <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
            Rutas Aisladas ({tracks.length})
          </span>
          <button
            type="button"
            onClick={onOpenCreateTrack}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            <Plus className="h-3 w-3" />
            Nueva
          </button>
        </div>

        <nav className="space-y-1.5">
          {tracks.map((track) => {
            const isActive =
              activeArea === "tracks" && track.id === activeTrackId;
            const accent = ACCENT_STYLES[track.accentColor];
            const progress = store.tracks[track.id];
            const totalModules = getAllTrackModules(track).length;
            const masteredCount = progress?.masteredModuleIds.length ?? 0;
            const pct =
              totalModules > 0
                ? Math.round((masteredCount / totalModules) * 100)
                : 0;
            const dueSrsCount = (progress?.srsCards ?? []).filter(
              (c) => new Date(c.nextReviewAt).getTime() <= now
            ).length;

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(track.id)}
                className={`group w-full rounded-xl border p-2.5 text-left transition-all ${
                  isActive
                    ? "border-zinc-700/90 bg-zinc-900/90 shadow-sm"
                    : "border-transparent bg-transparent hover:border-zinc-800/80 hover:bg-zinc-900/40"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        isActive
                          ? `${accent.bgSoft} ${accent.borderSoft} ${accent.text}`
                          : "border-zinc-800 bg-zinc-900 text-zinc-400 group-hover:text-zinc-200"
                      }`}
                    >
                      <TrackIcon name={track.icon} className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-medium text-zinc-100">
                        {track.title}
                      </div>
                      <div className="truncate text-[11px] text-zinc-500">
                        {progress?.estimatedLevel
                          ? `Nivel: ${progress.estimatedLevel}`
                          : "Nivel sin evaluar"}
                      </div>
                    </div>
                  </div>

                  {dueSrsCount > 0 && (
                    <span
                      title={`${dueSrsCount} tarjetas SRS pendientes hoy`}
                      className={`shrink-0 rounded-full border px-1.5 py-0.5 font-mono text-[10px] font-medium ${accent.badge}`}
                    >
                      {dueSrsCount} SRS
                    </span>
                  )}
                </div>

                {/* Progress bar */}
                <div className="mt-2.5">
                  <div className="mb-1 flex items-center justify-between text-[10px] text-zinc-500">
                    <span>
                      {masteredCount}/{totalModules} dominados
                    </span>
                    <span className="font-mono text-zinc-400">{pct}%</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800/90">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${accent.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer note */}
      <div className="border-t border-zinc-800/80 px-5 py-3 text-[11px] text-zinc-500">
        <div className="flex items-center justify-between">
          <span>Persistencia local</span>
          <span className="font-mono text-[10px] text-zinc-400">
            /data/user-progress.json
          </span>
        </div>
      </div>
    </aside>
  );
}
