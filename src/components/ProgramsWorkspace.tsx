"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BookMarked,
  Briefcase,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  GraduationCap,
  Library,
  Rocket,
  Search,
  Wrench,
} from "lucide-react";
import {
  AUTOMATION_PROGRAM,
  CAREER_PILLARS,
  CAREER_PRIORITY_ORDER,
  CAREER_ROADMAP_TASKS,
  DEMO_PROJECTS,
  EXPRESS_WEEK_SPRINT,
  EXTERNAL_COURSES_CATALOG,
} from "@/content";
import type { ItemStatus, UserProgressStore } from "@/types/learning";
import type { CornellDraftRequest } from "./CornellNotesWorkspace";

export type ProgramsSubTab = "automation" | "career" | "courses";

interface ProgramsWorkspaceProps {
  store: UserProgressStore;
  initialSubTab?: ProgramsSubTab;
  initialModuleId?: string | null;
  onHubAction: (payload: Record<string, unknown>) => Promise<void>;
  onCreateCornellNote: (draft: CornellDraftRequest) => void;
}

const STATUS_OPTIONS: Array<{ id: ItemStatus; label: string; style: string }> = [
  {
    id: "todo",
    label: "Por hacer",
    style: "border-zinc-700 bg-zinc-900 text-zinc-300",
  },
  {
    id: "in_progress",
    label: "En progreso",
    style: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  },
  {
    id: "done",
    label: "Hecho",
    style: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
];

export function ProgramsWorkspace({
  store,
  initialSubTab = "automation",
  initialModuleId,
  onHubAction,
  onCreateCornellNote,
}: ProgramsWorkspaceProps) {
  const [subTab, setSubTab] = useState<ProgramsSubTab>(initialSubTab);
  const [activeModuleId, setActiveModuleId] = useState<string>(
    initialModuleId || AUTOMATION_PROGRAM.modules[0].id
  );
  const [showLmsInfo, setShowLmsInfo] = useState(false);

  // Career filters
  const [careerAreaFilter, setCareerAreaFilter] = useState<string>("Todas");
  const [careerStatusFilter, setCareerStatusFilter] = useState<
    ItemStatus | "all"
  >("all");

  // Courses filters
  const [courseCategory, setCourseCategory] = useState<string>("Todos");
  const [courseSearch, setCourseSearch] = useState("");

  const hub = store.hub;
  const completedSessionSet = useMemo(
    () => new Set(hub.programCompletedSessions),
    [hub.programCompletedSessions]
  );

  // Program metrics
  const allSessions = useMemo(
    () => AUTOMATION_PROGRAM.modules.flatMap((m) => m.sessions),
    []
  );
  const juniorSessions = useMemo(
    () =>
      AUTOMATION_PROGRAM.modules
        .filter((m) => m.certificationTier === "Junior")
        .flatMap((m) => m.sessions),
    []
  );
  const totalCompleted = allSessions.filter((s) =>
    completedSessionSet.has(s.id)
  ).length;
  const juniorCompleted = juniorSessions.filter((s) =>
    completedSessionSet.has(s.id)
  ).length;
  const totalPct = Math.round(
    (totalCompleted / Math.max(1, allSessions.length)) * 100
  );

  const activeModule =
    AUTOMATION_PROGRAM.modules.find((m) => m.id === activeModuleId) ??
    AUTOMATION_PROGRAM.modules[0];

  // Career roadmap filtered
  const careerAreas = useMemo(
    () => ["Todas", ...Array.from(new Set(CAREER_ROADMAP_TASKS.map((t) => t.area)))],
    []
  );
  const filteredCareerTasks = useMemo(() => {
    return CAREER_ROADMAP_TASKS.filter((task) => {
      const status = hub.careerTaskStatus[task.id] ?? "todo";
      if (careerAreaFilter !== "Todas" && task.area !== careerAreaFilter)
        return false;
      if (careerStatusFilter !== "all" && status !== careerStatusFilter)
        return false;
      return true;
    });
  }, [hub.careerTaskStatus, careerAreaFilter, careerStatusFilter]);

  // Courses filtered
  const courseCategories = useMemo(
    () => [
      "Todos",
      ...Array.from(new Set(EXTERNAL_COURSES_CATALOG.map((c) => c.category))),
    ],
    []
  );
  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return EXTERNAL_COURSES_CATALOG.filter((c) => {
      if (courseCategory !== "Todos" && c.category !== courseCategory)
        return false;
      if (q && !c.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [courseCategory, courseSearch]);

  const expressAllTaskIds = useMemo(
    () => EXPRESS_WEEK_SPRINT.flatMap((d) => d.tasks.map((t) => t.id)),
    []
  );
  const expressDoneCount = expressAllTaskIds.filter(
    (id) => hub.expressSprintChecked[id]
  ).length;

  return (
    <div className="space-y-6">
      {/* Sub-tab header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab("automation")}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              subTab === "automation"
                ? "border-sky-500/40 bg-sky-500/10 text-sky-300"
                : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Programa Automatización (M1–M8)
          </button>
          <button
            type="button"
            onClick={() => setSubTab("career")}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              subTab === "career"
                ? "border-violet-500/40 bg-violet-500/10 text-violet-300"
                : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Plan de Formación Profesional
          </button>
          <button
            type="button"
            onClick={() => setSubTab("courses")}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
              subTab === "courses"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Library className="h-3.5 w-3.5" />
            Catálogo de Cursos ({EXTERNAL_COURSES_CATALOG.length})
          </button>
        </div>
      </div>

      {/* SUBTAB 1: AUTOMATION PROGRAM M1-M8 */}
      {subTab === "automation" && (
        <div className="space-y-5">
          {/* Overview Card */}
          <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-white">
                    {AUTOMATION_PROGRAM.title}
                  </h2>
                  <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
                    {totalCompleted}/{allSessions.length} sesiones ({totalPct}%)
                  </span>
                </div>
                <p className="text-xs text-zinc-400">
                  {AUTOMATION_PROGRAM.modality}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {AUTOMATION_PROGRAM.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 uppercase">
                    <Award className="h-3 w-3 text-emerald-400" />
                    Certificación Junior (M1–M4)
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-zinc-100">
                    {juniorCompleted}/{juniorSessions.length} sesiones
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLmsInfo((v) => !v)}
                  className="rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-600"
                >
                  {showLmsInfo
                    ? "Ocultar Guía LMS y 60 min"
                    : "Ver Guía LMS y Formato 60 min"}
                </button>
              </div>
            </div>

            {showLmsInfo && (
              <div className="mt-4 grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-4 md:grid-cols-3">
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Clock className="h-3.5 w-3.5 text-sky-400" />
                    Estructura de sesión (60 min)
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-zinc-400">
                    {AUTOMATION_PROGRAM.sessionFormat.breakdown.map((b) => (
                      <li key={b.phase} className="flex justify-between">
                        <span>{b.phase}</span>
                        <span className="font-mono text-zinc-200">
                          {b.minutes}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Wrench className="h-3.5 w-3.5 text-amber-400" />
                    Herramientas de apoyo
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-zinc-400">
                    {AUTOMATION_PROGRAM.sharedTools.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Award className="h-3.5 w-3.5 text-emerald-400" />
                    LMS (Moodle) y Certificación
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-zinc-400">
                    {AUTOMATION_PROGRAM.lmsStructure.sessionIncludes.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  <div className="mt-2.5 space-y-1 border-t border-zinc-800 pt-2 text-[11px] text-zinc-300">
                    {AUTOMATION_PROGRAM.lmsStructure.certifications.map((c) => (
                      <div key={c.level}>
                        <strong>{c.level}:</strong> {c.requirement}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Module Selector Pills */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {AUTOMATION_PROGRAM.modules.map((mod) => {
              const modDone = mod.sessions.filter((s) =>
                completedSessionSet.has(s.id)
              ).length;
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    isSelected
                      ? "border-sky-500/50 bg-sky-500/10 text-white"
                      : "border-zinc-800/80 bg-[#0d0d10] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold">
                      M{mod.number}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {modDone}/{mod.sessions.length}
                    </span>
                  </div>
                  <div className="mt-1 line-clamp-1 text-[11px] font-medium">
                    {mod.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Module Sessions */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                    {activeModule.code}
                  </span>
                  <h3 className="text-sm font-semibold text-white">
                    {activeModule.title}
                  </h3>
                  <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-400">
                    Nivel {activeModule.certificationTier}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  {activeModule.subtitle}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {activeModule.sessions.map((sess) => {
                const isDone = completedSessionSet.has(sess.id);
                return (
                  <div
                    key={sess.id}
                    className={`rounded-2xl border p-4 transition ${
                      isDone
                        ? "border-emerald-500/30 bg-emerald-500/[0.03]"
                        : "border-zinc-800/80 bg-[#0d0d10]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onHubAction({
                            action: "toggleProgramSession",
                            sessionId: sess.id,
                          })
                        }
                        className="flex items-start gap-2.5 text-left"
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600 hover:text-zinc-300" />
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] text-sky-400">
                              Sesión {sess.code}
                            </span>
                            {sess.audience && (
                              <span className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                                {sess.audience}
                              </span>
                            )}
                          </div>
                          <h4
                            className={`mt-0.5 text-sm font-semibold ${
                              isDone
                                ? "text-emerald-200 line-through decoration-emerald-500/50"
                                : "text-white"
                            }`}
                          >
                            {sess.title}
                          </h4>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onCreateCornellNote({
                            title: `Sesión ${sess.code} — ${sess.title}`,
                            linkType: "program",
                            linkId: "corporate-qa-automation",
                            linkLabel: `${activeModule.code} · ${sess.code}`,
                            tags: ["automatización", activeModule.code.toLowerCase()],
                          })
                        }
                        title="Crear nota Cornell vinculada a esta sesión"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1 text-[10px] font-medium text-zinc-300 hover:border-amber-500/40 hover:text-amber-300"
                      >
                        <BookMarked className="h-3 w-3" />
                        Cornell
                      </button>
                    </div>

                    {/* Topics & Tools */}
                    <div className="mt-3 space-y-2.5 text-xs">
                      <div>
                        <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                          Temas clave
                        </span>
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-300">
                          {sess.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </div>

                      {sess.practicalExercise && (
                        <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-2.5 text-[11px] text-zinc-300">
                          <span className="font-semibold text-zinc-100">
                            Ejercicio práctico:{" "}
                          </span>
                          {sess.practicalExercise}
                        </div>
                      )}

                      {sess.deliverables && sess.deliverables.length > 0 && (
                        <div className="text-[11px] text-zinc-400">
                          <span className="font-semibold text-zinc-200">
                            Entregables:{" "}
                          </span>
                          {sess.deliverables.join(" · ")}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1">
                        {sess.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 text-[10px] text-zinc-400"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      {/* Prep Checklist */}
                      {sess.prepChecklist.length > 0 && (
                        <div className="border-t border-zinc-800/70 pt-2.5">
                          <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                            Debo tener preparado
                          </span>
                          <div className="mt-1.5 space-y-1">
                            {sess.prepChecklist.map((item) => {
                              const checked = Boolean(
                                hub.programCheckedItems[item.id]
                              );
                              return (
                                <label
                                  key={item.id}
                                  className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300 hover:text-white"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() =>
                                      onHubAction({
                                        action: "toggleProgramCheck",
                                        itemId: item.id,
                                      })
                                    }
                                    className="accent-sky-400"
                                  />
                                  <span
                                    className={
                                      checked
                                        ? "text-zinc-500 line-through"
                                        : ""
                                    }
                                  >
                                    {item.label}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Moodle Materials */}
                      {sess.moodleMaterials &&
                        sess.moodleMaterials.length > 0 && (
                          <div className="border-t border-zinc-800/70 pt-2.5">
                            <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                              Materiales LMS / Moodle
                            </span>
                            <div className="mt-1.5 space-y-1">
                              {sess.moodleMaterials.map((item) => {
                                const checked = Boolean(
                                  hub.programCheckedItems[item.id]
                                );
                                return (
                                  <label
                                    key={item.id}
                                    className="flex cursor-pointer items-center gap-2 text-xs text-zinc-400 hover:text-zinc-200"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() =>
                                        onHubAction({
                                          action: "toggleProgramCheck",
                                          itemId: item.id,
                                        })
                                      }
                                      className="accent-emerald-400"
                                    />
                                    <span
                                      className={
                                        checked
                                          ? "text-zinc-600 line-through"
                                          : ""
                                      }
                                    >
                                      {item.label}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: CAREER PLAN */}
      {subTab === "career" && (
        <div className="space-y-6">
          {/* 5 Pillars + Priority Order */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5 lg:col-span-2">
              <h3 className="text-sm font-semibold text-white">
                Los 5 Pilares de Formación Profesional
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CAREER_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-violet-500/15 font-mono text-[10px] font-semibold text-violet-300">
                        {pillar.order}
                      </span>
                      <h4 className="text-xs font-semibold text-white">
                        {pillar.title}
                      </h4>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] leading-relaxed text-zinc-400">
                      {pillar.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
              <div className="flex items-center gap-2">
                <Rocket className="h-4 w-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white">
                  Orden de Priorización
                </h3>
              </div>
              <ol className="mt-3 list-decimal space-y-2.5 pl-4 text-xs leading-relaxed text-zinc-300">
                {CAREER_PRIORITY_ORDER.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <div className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">
                    Plan Express Semana 1
                  </span>
                  <span className="font-mono text-[11px] text-violet-300">
                    {expressDoneCount}/{expressAllTaskIds.length}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-violet-400 transition-all"
                    style={{
                      width: `${Math.round(
                        (expressDoneCount / Math.max(1, expressAllTaskIds.length)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
                <div className="mt-3 max-h-60 space-y-2.5 overflow-y-auto pr-1">
                  {EXPRESS_WEEK_SPRINT.map((d) => (
                    <div key={d.id} className="space-y-1">
                      <div className="text-[11px] font-semibold text-zinc-200">
                        {d.day} · {d.title}
                      </div>
                      {d.tasks.map((t) => {
                        const checked = Boolean(hub.expressSprintChecked[t.id]);
                        return (
                          <label
                            key={t.id}
                            className="flex cursor-pointer items-start gap-2 text-[11px] text-zinc-400 hover:text-zinc-200"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                onHubAction({
                                  action: "toggleExpressSprintCheck",
                                  itemId: t.id,
                                })
                              }
                              className="mt-0.5 accent-violet-400"
                            />
                            <span className={checked ? "line-through text-zinc-600" : ""}>
                              {t.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 8 Demo Projects */}
          <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
            <h3 className="text-sm font-semibold text-white">
              Proyectos Demo de Portafolio (QA + AI)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {DEMO_PROJECTS.map((proj) => {
                const status = hub.demoProjectStatus[proj.id] ?? "todo";
                return (
                  <div
                    key={proj.id}
                    className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5"
                  >
                    <div>
                      <h4 className="text-xs font-semibold text-white">
                        {proj.title}
                      </h4>
                      <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                        {proj.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <select
                      value={status}
                      onChange={(e) =>
                        onHubAction({
                          action: "setDemoProjectStatus",
                          projectId: proj.id,
                          status: e.target.value as ItemStatus,
                        })
                      }
                      className="mt-3 w-full rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1 text-[11px] text-zinc-200 focus:border-zinc-600 focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 22-item Career Roadmap Table */}
          <div className="rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Roadmap de Formación ({CAREER_ROADMAP_TASKS.length} hitos)
                </h3>
                <p className="text-xs text-zinc-400">
                  Filtra por área o estado y actualiza tu avance real.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={careerAreaFilter}
                  onChange={(e) => setCareerAreaFilter(e.target.value)}
                  className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none"
                >
                  {careerAreas.map((area) => (
                    <option key={area} value={area}>
                      Área: {area}
                    </option>
                  ))}
                </select>
                <select
                  value={careerStatusFilter}
                  onChange={(e) =>
                    setCareerStatusFilter(
                      e.target.value as ItemStatus | "all"
                    )
                  }
                  className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none"
                >
                  <option value="all">Estado: Todos</option>
                  {STATUS_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 text-[10px] tracking-wider text-zinc-500 uppercase">
                    <th className="py-2 pr-3">Tarea / Hito</th>
                    <th className="px-3 py-2">Área</th>
                    <th className="px-3 py-2">Prioridad</th>
                    <th className="px-3 py-2">Hito</th>
                    <th className="py-2 pl-3 text-right">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {filteredCareerTasks.map((task) => {
                    const status = hub.careerTaskStatus[task.id] ?? "todo";
                    const stObj =
                      STATUS_OPTIONS.find((s) => s.id === status) ??
                      STATUS_OPTIONS[0];
                    return (
                      <tr key={task.id} className="hover:bg-zinc-900/40">
                        <td className="py-2.5 pr-3 font-medium text-zinc-200">
                          {task.title}
                        </td>
                        <td className="px-3 py-2.5 text-zinc-400">
                          {task.area}
                        </td>
                        <td className="px-3 py-2.5">
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[10px] ${
                              task.priority === "Alta+"
                                ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                                : task.priority === "Alta"
                                ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                                : "border-zinc-700 bg-zinc-900 text-zinc-400"
                            }`}
                          >
                            {task.priority === "Alta+" ? "Crítica" : task.priority}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 font-mono text-[11px] text-zinc-400">
                          {task.milestone}
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          <select
                            value={status}
                            onChange={(e) =>
                              onHubAction({
                                action: "setCareerTaskStatus",
                                taskId: task.id,
                                status: e.target.value as ItemStatus,
                              })
                            }
                            className={`rounded-lg border px-2 py-1 text-[11px] focus:outline-none ${stObj.style}`}
                          >
                            {STATUS_OPTIONS.map((o) => (
                              <option
                                key={o.id}
                                value={o.id}
                                className="bg-zinc-950 text-zinc-100"
                              >
                                {o.label}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: EXTERNAL COURSES CATALOG */}
      {subTab === "courses" && (
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Buscar curso (Serenity, Playwright, MobSF, Kobiton, Prompt Engineering...)"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2 pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {courseCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCourseCategory(cat)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                    courseCategory === cat
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredCourses.map((course) => {
              const status = hub.courseStatus[course.id] ?? course.defaultStatus;
              const stObj =
                STATUS_OPTIONS.find((s) => s.id === status) ?? STATUS_OPTIONS[0];
              return (
                <div
                  key={course.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-[#0d0d10] p-4"
                >
                  <div className="min-w-0">
                    <span className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 text-[10px] text-zinc-400">
                      {course.category}
                    </span>
                    <h4 className="mt-1.5 text-xs font-semibold text-white">
                      {course.title}
                    </h4>
                    {course.url && (
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300"
                      >
                        Abrir recurso
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <select
                    value={status}
                    onChange={(e) =>
                      onHubAction({
                        action: "setCourseStatus",
                        courseId: course.id,
                        status: e.target.value as ItemStatus,
                      })
                    }
                    className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] focus:outline-none ${stObj.style}`}
                  >
                    {STATUS_OPTIONS.map((o) => (
                      <option
                        key={o.id}
                        value={o.id}
                        className="bg-zinc-950 text-zinc-100"
                      >
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
