"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  BookOpen,
  Compass,
  ExternalLink,
  Film,
  Plus,
  Sparkles,
  Target,
  Trash2,
  Video,
} from "lucide-react";
import {
  LEADERSHIP_COMPETENCIES,
  LEADERSHIP_INTEGRATION_HABITS,
  LEADERSHIP_PURPOSE,
} from "@/content";
import type { UserProgressStore } from "@/types/learning";
import { ACCENT_STYLES } from "./theme";
import type { CornellDraftRequest } from "./CornellNotesWorkspace";

interface LeadershipWorkspaceProps {
  store: UserProgressStore;
  initialCompetencyId?: string | null;
  onHubAction: (payload: Record<string, unknown>) => Promise<void>;
  onCreateCornellNote: (draft: CornellDraftRequest) => void;
}

export function LeadershipWorkspace({
  store,
  initialCompetencyId,
  onHubAction,
  onCreateCornellNote,
}: LeadershipWorkspaceProps) {
  const hub = store.hub;
  const [activeId, setActiveId] = useState<string>(
    initialCompetencyId || hub.leadershipMonthlyThemeId || "comp-eq"
  );
  const [appliedText, setAppliedText] = useState("");
  const [strengthenText, setStrengthenText] = useState("");

  useEffect(() => {
    if (initialCompetencyId) {
      setActiveId(initialCompetencyId);
    }
  }, [initialCompetencyId]);

  const activeComp =
    LEADERSHIP_COMPETENCIES.find((c) => c.id === activeId) ??
    LEADERSHIP_COMPETENCIES[0];
  const accent = ACCENT_STYLES[activeComp.accent];

  const { totalItems, completedItems } = useMemo(() => {
    let total = 0;
    let done = 0;
    for (const c of LEADERSHIP_COMPETENCIES) {
      const ids = [
        ...c.books,
        ...c.movies,
        ...c.tedTalks,
        ...c.microActions,
      ].map((x) => x.id);
      total += ids.length;
      done += ids.filter((id) => hub.leadershipCheckedItems[id]).length;
    }
    return { totalItems: total, completedItems: done };
  }, [hub.leadershipCheckedItems]);

  async function handleSaveReflection() {
    if (!appliedText.trim() && !strengthenText.trim()) return;
    await onHubAction({
      action: "addLeadershipReflection",
      competencyId: activeComp.id,
      applied: appliedText.trim(),
      toStrengthen: strengthenText.trim(),
    });
    setAppliedText("");
    setStrengthenText("");
  }

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Compass className="h-4 w-4 text-violet-400" />
              <h2 className="text-base font-semibold text-white">
                Competencias Blandas y Liderazgo
              </h2>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] text-violet-300">
                {completedItems}/{totalItems} completados
              </span>
            </div>
            <p className="mt-1 max-w-3xl text-xs text-zinc-400">
              {LEADERSHIP_PURPOSE}
            </p>
          </div>

          <label className="flex shrink-0 flex-col gap-1 text-[11px] text-zinc-400">
            <span>Tema del mes activo</span>
            <select
              value={hub.leadershipMonthlyThemeId}
              onChange={(e) =>
                onHubAction({
                  action: "setLeadershipMonthlyTheme",
                  competencyId: e.target.value,
                })
              }
              className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-zinc-600 focus:outline-none"
            >
              {LEADERSHIP_COMPETENCIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.number}. {c.title}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* 5 Competency Selector Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {LEADERSHIP_COMPETENCIES.map((comp) => {
          const allIds = [
            ...comp.books,
            ...comp.movies,
            ...comp.tedTalks,
            ...comp.microActions,
          ].map((x) => x.id);
          const done = allIds.filter(
            (id) => hub.leadershipCheckedItems[id]
          ).length;
          const isSelected = comp.id === activeComp.id;
          const isMonthly = hub.leadershipMonthlyThemeId === comp.id;
          const pal = ACCENT_STYLES[comp.accent];
          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => setActiveId(comp.id)}
              className={`rounded-xl border p-3.5 text-left transition ${
                isSelected
                  ? `${pal.borderSoft} ${pal.bgSoft} text-white`
                  : "border-zinc-800/80 bg-[#0d0d10] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold">
                  0{comp.number}
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  {done}/{allIds.length}
                </span>
              </div>
              <div className="mt-1.5 text-xs font-semibold text-white">
                {comp.title}
              </div>
              {isMonthly && (
                <span className="mt-2 inline-block rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[9px] text-amber-300">
                  Foco del mes
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Competency Detail */}
      <div className="space-y-5 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800/80 pb-4">
          <div>
            <span
              className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] ${accent.badge}`}
            >
              Sección {activeComp.number} de 5
            </span>
            <h3 className="mt-2 text-lg font-semibold text-white">
              {activeComp.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-300">
              <strong className="text-zinc-100">Objetivo:</strong>{" "}
              {activeComp.objective}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onCreateCornellNote({
                title: `Liderazgo · ${activeComp.title}`,
                linkType: "leadership",
                linkId: activeComp.id,
                linkLabel: activeComp.title,
                tags: ["liderazgo", "competencias"],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-300"
          >
            <BookMarked className="h-3.5 w-3.5" />
            Crear Nota Cornell
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Books */}
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <BookOpen className={`h-3.5 w-3.5 ${accent.text}`} />
              Libros recomendados
            </div>
            <div className="mt-3 space-y-2">
              {activeComp.books.map((book) => {
                const checked = Boolean(hub.leadershipCheckedItems[book.id]);
                return (
                  <label
                    key={book.id}
                    className="flex cursor-pointer items-start gap-2.5 text-xs text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onHubAction({
                          action: "toggleLeadershipItem",
                          itemId: book.id,
                        })
                      }
                      className="mt-0.5 accent-violet-400"
                    />
                    <span className={checked ? "text-zinc-500 line-through" : ""}>
                      <em className="text-zinc-100">{book.label}</em>
                      {book.authorOrDetail && (
                        <span className="text-zinc-500">
                          {" "}
                          — {book.authorOrDetail}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* TED & Videos */}
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Video className={`h-3.5 w-3.5 ${accent.text}`} />
              Charlas TED y Videos
            </div>
            <div className="mt-3 space-y-2">
              {activeComp.tedTalks.map((talk) => {
                const checked = Boolean(hub.leadershipCheckedItems[talk.id]);
                return (
                  <div
                    key={talk.id}
                    className="flex items-start justify-between gap-2 text-xs"
                  >
                    <label className="flex cursor-pointer items-start gap-2.5 text-zinc-300">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          onHubAction({
                            action: "toggleLeadershipItem",
                            itemId: talk.id,
                          })
                        }
                        className="mt-0.5 accent-violet-400"
                      />
                      <span
                        className={checked ? "text-zinc-500 line-through" : ""}
                      >
                        {talk.label}
                      </span>
                    </label>
                    {talk.url && (
                      <a
                        href={talk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] text-sky-400 hover:border-zinc-600"
                      >
                        Ver
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Movies */}
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Film className={`h-3.5 w-3.5 ${accent.text}`} />
              Películas para análisis
            </div>
            <div className="mt-3 space-y-2">
              {activeComp.movies.map((movie) => {
                const checked = Boolean(hub.leadershipCheckedItems[movie.id]);
                return (
                  <label
                    key={movie.id}
                    className="flex cursor-pointer items-center gap-2.5 text-xs text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onHubAction({
                          action: "toggleLeadershipItem",
                          itemId: movie.id,
                        })
                      }
                      className="accent-violet-400"
                    />
                    <span className={checked ? "text-zinc-500 line-through" : ""}>
                      {movie.label}
                      {movie.authorOrDetail && (
                        <span className="text-zinc-500">
                          {" "}
                          — {movie.authorOrDetail}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Micro-actions */}
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <Target className={`h-3.5 w-3.5 ${accent.text}`} />
              Microacciones prácticas
            </div>
            <div className="mt-3 space-y-2">
              {activeComp.microActions.map((act) => {
                const checked = Boolean(hub.leadershipCheckedItems[act.id]);
                return (
                  <label
                    key={act.id}
                    className="flex cursor-pointer items-start gap-2.5 text-xs text-zinc-300"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        onHubAction({
                          action: "toggleLeadershipItem",
                          itemId: act.id,
                        })
                      }
                      className="mt-0.5 accent-emerald-400"
                    />
                    <span className={checked ? "text-zinc-500 line-through" : ""}>
                      {act.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Integration & Sunday Reflection */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5 lg:col-span-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Sparkles className="h-4 w-4 text-amber-400" />
            Integración en tu Sistema de Vida
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-zinc-400">
            {LEADERSHIP_INTEGRATION_HABITS.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5 lg:col-span-7">
          <h3 className="text-sm font-semibold text-white">
            Reflexión Dominical ({activeComp.title})
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <textarea
              rows={3}
              value={appliedText}
              onChange={(e) => setAppliedText(e.target.value)}
              placeholder="¿Qué competencia apliqué esta semana?"
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
            />
            <textarea
              rows={3}
              value={strengthenText}
              onChange={(e) => setStrengthenText(e.target.value)}
              placeholder="¿Cuál quiero fortalecer la próxima semana?"
              className="rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-xs text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
            />
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              disabled={!appliedText.trim() && !strengthenText.trim()}
              onClick={handleSaveReflection}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
              Registrar reflexión
            </button>
          </div>

          {hub.leadershipReflections.length > 0 && (
            <div className="mt-4 max-h-48 space-y-2 overflow-y-auto border-t border-zinc-800 pt-3 pr-1">
              {hub.leadershipReflections.map((ref) => {
                const compName =
                  LEADERSHIP_COMPETENCIES.find((c) => c.id === ref.competencyId)
                    ?.title ?? "General";
                return (
                  <div
                    key={ref.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800/70 bg-zinc-950/70 p-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-zinc-500">
                          {ref.date}
                        </span>
                        <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-violet-300">
                          {compName}
                        </span>
                      </div>
                      {ref.applied && (
                        <p className="text-zinc-300">
                          <strong className="text-zinc-100">Apliqué:</strong>{" "}
                          {ref.applied}
                        </p>
                      )}
                      {ref.toStrengthen && (
                        <p className="text-zinc-400">
                          <strong className="text-zinc-200">Fortalecer:</strong>{" "}
                          {ref.toStrengthen}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onHubAction({
                          action: "deleteLeadershipReflection",
                          reflectionId: ref.id,
                        })
                      }
                      className="text-zinc-600 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
