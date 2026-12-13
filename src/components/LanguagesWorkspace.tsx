"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookMarked,
  Calendar,
  Check,
  ExternalLink,
  Globe,
  Headphones,
  Heart,
  Save,
  Star,
  Wind,
} from "lucide-react";
import {
  LANGUAGE_GUIDES,
  MULTILINGUAL_MILESTONES,
  MULTILINGUAL_TIPS,
  MULTILINGUAL_WEEKLY_SCHEDULE,
  PODCAST_LIBRARY,
  SELF_TALK_PHASES,
} from "@/content";
import type { UserProgressStore } from "@/types/learning";
import type { CornellDraftRequest } from "./CornellNotesWorkspace";

export type LanguagesSubTab = "plan" | "guides" | "podcasts" | "selftalk";

interface LanguagesWorkspaceProps {
  store: UserProgressStore;
  initialSubTab?: LanguagesSubTab;
  initialLanguageId?: string | null;
  onHubAction: (payload: Record<string, unknown>) => Promise<void>;
  onJumpToTrack: (trackId: string) => void;
  onCreateCornellNote: (draft: CornellDraftRequest) => void;
}

const WEEKS = [1, 2, 3, 4] as const;

export function LanguagesWorkspace({
  store,
  initialSubTab = "plan",
  initialLanguageId,
  onHubAction,
  onJumpToTrack,
  onCreateCornellNote,
}: LanguagesWorkspaceProps) {
  const [subTab, setSubTab] = useState<LanguagesSubTab>(initialSubTab);
  const [activeLangId, setActiveLangId] = useState<"en" | "de" | "it" | "pt">(
    (initialLanguageId as "en" | "de" | "it" | "pt") || "en"
  );
  const [onlyFavoritePodcasts, setOnlyFavoritePodcasts] = useState(false);

  const hub = store.hub;
  const [reflection, setReflection] = useState(hub.languageMonthlyReflection);
  const [savedReflection, setSavedReflection] = useState(false);

  useEffect(() => {
    setReflection(hub.languageMonthlyReflection);
  }, [hub.languageMonthlyReflection]);

  useEffect(() => {
    if (
      initialLanguageId &&
      ["en", "de", "it", "pt"].includes(initialLanguageId)
    ) {
      setActiveLangId(initialLanguageId as "en" | "de" | "it" | "pt");
    }
  }, [initialLanguageId]);

  const activeGuide =
    LANGUAGE_GUIDES.find((g) => g.id === activeLangId) ?? LANGUAGE_GUIDES[0];

  const totalHabitSlots = WEEKS.length * MULTILINGUAL_WEEKLY_SCHEDULE.length;
  const completedHabitSlots = WEEKS.reduce(
    (acc, wk) =>
      acc +
      MULTILINGUAL_WEEKLY_SCHEDULE.filter(
        (slot) => hub.languageHabits[`w${wk}-${slot.dayKey}`]
      ).length,
    0
  );

  async function handleSaveReflection() {
    await onHubAction({
      action: "updateLanguageMonthlyReflection",
      reflection,
    });
    setSavedReflection(true);
    setTimeout(() => setSavedReflection(false), 1600);
  }

  return (
    <div className="space-y-6">
      {/* Sub-tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-zinc-800/80 pb-3">
        <button
          type="button"
          onClick={() => setSubTab("plan")}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
            subTab === "plan"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          Plan Multilingüe y Hábitos
        </button>
        <button
          type="button"
          onClick={() => setSubTab("guides")}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
            subTab === "guides"
              ? "border-sky-500/40 bg-sky-500/10 text-sky-300"
              : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Globe className="h-3.5 w-3.5" />
          Guías por Idioma (4)
        </button>
        <button
          type="button"
          onClick={() => setSubTab("podcasts")}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
            subTab === "podcasts"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
              : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Headphones className="h-3.5 w-3.5" />
          Podcasts y Audio
        </button>
        <button
          type="button"
          onClick={() => setSubTab("selftalk")}
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
            subTab === "selftalk"
              ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
              : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Heart className="h-3.5 w-3.5" />
          Autodiálogo y Regulación
        </button>
      </div>

      {/* SUBTAB 1: MULTILINGUAL PLAN & HABIT TRACKER */}
      {subTab === "plan" && (
        <div className="space-y-6">
          {/* Weekly Schedule + Quick Jump */}
          <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-semibold text-white">
                  Horario Semanal Multilingüe (EN · DE · IT · PT)
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Inglés (A2→C1), Alemán (A1→B1), Italiano (A0→B1) y Portugués (A0→B1).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onJumpToTrack("english-progressive")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 hover:border-emerald-500/40"
                >
                  🇬🇧 Track Inglés Mastery
                  <ArrowRight className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToTrack("german-progressive")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200 hover:border-amber-500/40"
                >
                  🇩🇪 Track Alemán Mastery
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
              {MULTILINGUAL_WEEKLY_SCHEDULE.map((slot) => (
                <div
                  key={slot.dayKey}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3"
                >
                  <div className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                    {slot.day}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white">
                    {slot.flag} {slot.language}
                  </div>
                  <div className="mt-1 text-[11px] text-zinc-400">
                    {slot.focus}
                  </div>
                  <div className="mt-2 font-mono text-[10px] text-zinc-500">
                    {slot.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Week Interactive Habit Tracker */}
          <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Habit Tracker Mensual (4 Semanas)
                </h3>
                <p className="text-xs text-zinc-400">
                  Marca cada día cumplido para visualizar tu consistencia.
                </p>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                {completedHabitSlots}/{totalHabitSlots} sesiones
              </span>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-center text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 text-[10px] text-zinc-500 uppercase">
                    <th className="py-2 pr-3 text-left">Semana</th>
                    {MULTILINGUAL_WEEKLY_SCHEDULE.map((slot) => (
                      <th key={slot.dayKey} className="px-2 py-2">
                        <div>{slot.day.slice(0, 3)}</div>
                        <div className="text-[10px] font-normal text-zinc-600">
                          {slot.flag}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {WEEKS.map((wk) => (
                    <tr key={wk}>
                      <td className="py-2.5 pr-3 text-left font-medium text-zinc-200">
                        Semana {wk}
                      </td>
                      {MULTILINGUAL_WEEKLY_SCHEDULE.map((slot) => {
                        const key = `w${wk}-${slot.dayKey}`;
                        const checked = Boolean(hub.languageHabits[key]);
                        return (
                          <td key={key} className="px-2 py-2">
                            <button
                              type="button"
                              onClick={() =>
                                onHubAction({
                                  action: "toggleLanguageHabit",
                                  habitKey: key,
                                })
                              }
                              className={`mx-auto flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                                checked
                                  ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                                  : "border-zinc-800 bg-zinc-950 text-zinc-600 hover:border-zinc-600"
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5" />}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Milestones, Tips & Monthly Reflection */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Metas de Seguimiento General
                </h3>
                <div className="mt-3 space-y-2">
                  {MULTILINGUAL_MILESTONES.map((ms) => {
                    const checked = Boolean(hub.languageMilestones[ms.id]);
                    return (
                      <label
                        key={ms.id}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3 py-2.5 text-xs text-zinc-200 hover:border-zinc-700"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            onHubAction({
                              action: "toggleLanguageMilestone",
                              milestoneId: ms.id,
                            })
                          }
                          className="accent-emerald-400"
                        />
                        <span
                          className={
                            checked ? "text-zinc-500 line-through" : ""
                          }
                        >
                          {ms.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-zinc-800/80 pt-4">
                <h4 className="text-xs font-semibold text-zinc-300">
                  Recomendaciones generales de inmersión
                </h4>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-zinc-400">
                  {MULTILINGUAL_TIPS.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">
                  Dashboard Mensual de Idiomas
                </h3>
                <button
                  type="button"
                  onClick={handleSaveReflection}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
                >
                  {savedReflection ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Guardado
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      Guardar
                    </>
                  )}
                </button>
              </div>
              <div className="mt-3 space-y-3 text-xs">
                <label className="block space-y-1">
                  <span className="text-[11px] text-zinc-400">Meta del mes</span>
                  <input
                    type="text"
                    value={reflection.goal}
                    onChange={(e) =>
                      setReflection({ ...reflection, goal: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white focus:border-zinc-600 focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] text-zinc-400">Logros</span>
                  <input
                    type="text"
                    value={reflection.achieved}
                    onChange={(e) =>
                      setReflection({ ...reflection, achieved: e.target.value })
                    }
                    placeholder="Ej. 5 textos escritos, 3 podcasts completados..."
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] text-zinc-400">Dificultades</span>
                  <input
                    type="text"
                    value={reflection.difficulties}
                    onChange={(e) =>
                      setReflection({
                        ...reflection,
                        difficulties: e.target.value,
                      })
                    }
                    placeholder="Ej. phrasal verbs, comprensión de acentos rápidos..."
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] text-zinc-400">Próximo foco</span>
                  <input
                    type="text"
                    value={reflection.nextFocus}
                    onChange={(e) =>
                      setReflection({ ...reflection, nextFocus: e.target.value })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white focus:border-zinc-600 focus:outline-none"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: LANGUAGE GUIDES */}
      {subTab === "guides" && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {LANGUAGE_GUIDES.map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => setActiveLangId(lang.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-medium transition ${
                  activeGuide.id === lang.id
                    ? "border-sky-500/50 bg-sky-500/10 text-white"
                    : "border-zinc-800 bg-[#0d0d10] text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
                <span className="font-mono text-[10px] text-zinc-400">
                  {lang.levelRange}
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-white">
                  {activeGuide.flag} Plan de Estudio: {activeGuide.name} (
                  {activeGuide.levelRange})
                </h3>
                <p className="mt-1 max-w-3xl text-xs text-zinc-400">
                  {activeGuide.goal}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeGuide.linkedTrackId && (
                  <button
                    type="button"
                    onClick={() => onJumpToTrack(activeGuide.linkedTrackId!)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
                  >
                    Abrir Ruta Mastery
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onCreateCornellNote({
                      title: `${activeGuide.name} — Vocabulario y Notas`,
                      linkType: "language",
                      linkId: activeGuide.id,
                      linkLabel: `Idiomas · ${activeGuide.name}`,
                      tags: ["idiomas", activeGuide.name.toLowerCase()],
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-200 hover:border-amber-500/40 hover:text-amber-300"
                >
                  <BookMarked className="h-3.5 w-3.5" />
                  Nota Cornell
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Weekly structure */}
              <div className="space-y-4 lg:col-span-7">
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                  <h4 className="text-xs font-semibold text-white">
                    Estructura semanal sugerida
                  </h4>
                  <div className="mt-3 divide-y divide-zinc-800/60 text-xs">
                    {activeGuide.weeklyStructure.map((row) => (
                      <div
                        key={row.day}
                        className="grid grid-cols-12 gap-2 py-2"
                      >
                        <span className="col-span-3 font-medium text-zinc-200">
                          {row.day}
                        </span>
                        <span className="col-span-4 text-zinc-300">
                          {row.activity}
                        </span>
                        <span className="col-span-5 text-zinc-400">
                          {row.resources}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {activeGuide.monthlyProgression && (
                  <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                    <h4 className="text-xs font-semibold text-white">
                      Progresión por mes
                    </h4>
                    <div className="mt-2.5 space-y-2 text-xs">
                      {activeGuide.monthlyProgression.map((p) => (
                        <div
                          key={p.months}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800/60 bg-zinc-900/40 px-3 py-2"
                        >
                          <span className="font-mono text-[11px] text-sky-300">
                            {p.months} · {p.target}
                          </span>
                          <span className="text-zinc-400">{p.outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Resources, Apps, Checklist */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                  <h4 className="text-xs font-semibold text-white">
                    Accesos rápidos y Gym / Trayecto
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-zinc-300">
                    {activeGuide.quickAccess.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-center justify-between gap-2"
                      >
                        <span>{item.title}</span>
                        <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400">
                          {item.purpose}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-3 list-disc space-y-1 border-t border-zinc-800 pt-2.5 pl-4 text-[11px] text-zinc-400">
                    {activeGuide.commuteGym.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                  <h4 className="text-xs font-semibold text-white">
                    Apps y sitios recomendados
                  </h4>
                  <div className="mt-2 space-y-1.5 text-xs">
                    {activeGuide.apps.map((app) => (
                      <div key={app.name} className="text-zinc-300">
                        <strong className="text-zinc-100">{app.name}:</strong>{" "}
                        {app.usage}
                        {app.frequency && (
                          <span className="text-zinc-500">
                            {" "}
                            ({app.frequency})
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeGuide.websites.map((site) => (
                      <a
                        key={site.url}
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] text-sky-400 hover:border-zinc-600"
                      >
                        {site.title}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-4">
                  <h4 className="text-xs font-semibold text-white">
                    Checklist semanal ({activeGuide.name})
                  </h4>
                  <div className="mt-2.5 space-y-1.5">
                    {activeGuide.weeklyChecklist.map((item) => {
                      const checked = Boolean(
                        hub.languageWeeklyChecks[item.id]
                      );
                      return (
                        <label
                          key={item.id}
                          className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              onHubAction({
                                action: "toggleLanguageWeeklyCheck",
                                checkId: item.id,
                              })
                            }
                            className="accent-sky-400"
                          />
                          <span
                            className={
                              checked ? "text-zinc-500 line-through" : ""
                            }
                          >
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: PODCASTS */}
      {subTab === "podcasts" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-zinc-800/80 bg-[#0d0d10] px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Biblioteca de Podcasts, Playlists y Audiolibros
              </h3>
              <p className="text-xs text-zinc-400">
                Curados según intención del momento (aprender, desconectar, regular ansiedad o motivarte).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOnlyFavoritePodcasts((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition ${
                onlyFavoritePodcasts
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                  : "border-zinc-800 bg-zinc-900 text-zinc-300"
              }`}
            >
              <Star className="h-3.5 w-3.5" />
              {onlyFavoritePodcasts ? "Mostrando favoritos" : "Solo favoritos"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PODCAST_LIBRARY.map((cat) => {
              const visibleItems = onlyFavoritePodcasts
                ? cat.items.filter((i) => hub.podcastFavorites.includes(i.id))
                : cat.items;
              if (onlyFavoritePodcasts && visibleItems.length === 0) return null;
              return (
                <div
                  key={cat.id}
                  className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5"
                >
                  <h4 className="text-sm font-semibold text-white">
                    {cat.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-500">{cat.subtitle}</p>
                  <div className="mt-3 space-y-2.5">
                    {visibleItems.map((pod) => {
                      const isFav = hub.podcastFavorites.includes(pod.id);
                      return (
                        <div
                          key={pod.id}
                          className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-zinc-100">
                                {pod.title}
                              </span>
                              <span className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400">
                                {pod.format}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] text-zinc-400">
                              {pod.note}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onHubAction({
                                action: "togglePodcastFavorite",
                                podcastId: pod.id,
                              })
                            }
                            title="Marcar como favorito"
                            className={`rounded-lg p-1.5 transition ${
                              isFav
                                ? "text-amber-400"
                                : "text-zinc-600 hover:text-zinc-300"
                            }`}
                          >
                            <Star
                              className="h-4 w-4"
                              fill={isFav ? "currentColor" : "none"}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 4: SELF-TALK */}
      {subTab === "selftalk" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-rose-500/25 bg-rose-500/[0.04] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Wind className="h-4 w-4 text-rose-400" />
              Autodiálogo Consciente y Regulación Emocional
            </div>
            <p className="mt-1 text-xs text-zinc-300">
              Anclas breves para reducir anticipación negativa, evitar pensamientos intrusivos y cerrar el ciclo de estrés al terminar la jornada.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {SELF_TALK_PHASES.map((phase) => (
              <div
                key={phase.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5"
              >
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {phase.phase}
                  </h3>
                  <p className="mt-1 text-xs text-rose-300/90">
                    Objetivo: {phase.objective}
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {phase.mantras.map((m) => (
                      <div
                        key={m}
                        className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200 italic"
                      >
                        {m}
                      </div>
                    ))}
                  </div>
                </div>

                {phase.breathingTip && (
                  <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-[11px] leading-relaxed text-amber-200">
                    {phase.breathingTip}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
