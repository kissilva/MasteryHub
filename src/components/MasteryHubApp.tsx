"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  Compass,
  Download,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Search,
  Wrench,
} from "lucide-react";
import type {
  HubArea,
  LearningTrack,
  TrackProgress,
  UserProgressStore,
} from "@/types/learning";
import type { GlobalSearchItem } from "@/lib/search";
import { Sidebar, TrackIcon } from "./Sidebar";
import { RoadmapTab } from "./RoadmapTab";
import { ActiveSessionTab } from "./ActiveSessionTab";
import { SrsReviewTab } from "./SrsReviewTab";
import { GapLogTab } from "./GapLogTab";
import { DiagnosticModal } from "./DiagnosticModal";
import { ExportModal } from "./ExportModal";
import { RoutinePanel } from "./RoutinePanel";
import { CreateTrackModal } from "./CreateTrackModal";
import {
  ProgramsWorkspace,
  type ProgramsSubTab,
} from "./ProgramsWorkspace";
import { PlaybooksWorkspace } from "./PlaybooksWorkspace";
import {
  LanguagesWorkspace,
  type LanguagesSubTab,
} from "./LanguagesWorkspace";
import { LeadershipWorkspace } from "./LeadershipWorkspace";
import {
  CornellNotesWorkspace,
  type CornellDraftRequest,
} from "./CornellNotesWorkspace";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { ACCENT_STYLES } from "./theme";

type WorkspaceTab = "roadmap" | "session" | "srs" | "gaps" | "cornell";

interface MasteryHubAppProps {
  tracks: LearningTrack[];
  initialStore: UserProgressStore;
}

const AREA_HEADERS: Record<
  Exclude<HubArea, "tracks">,
  { title: string; subtitle: string; icon: React.ReactNode }
> = {
  programs: {
    title: "Programas Técnicos y Carrera",
    subtitle:
      "Programa Corporativo de Automatización (M1–M8), Plan de Formación y Catálogo de Cursos",
    icon: <GraduationCap className="h-5 w-5 text-sky-400" />,
  },
  playbooks: {
    title: "Base de Conocimiento y Playbooks",
    subtitle:
      "Errores conocidos (Appium, MobSF), prompts de Copilot y patrones de arquitectura QA",
    icon: <Wrench className="h-5 w-5 text-emerald-400" />,
  },
  languages: {
    title: "Idiomas, Podcasts y Autodiálogo",
    subtitle:
      "Plan Multilingüe (EN/DE/IT/PT), habit tracker, recursos de audio y regulación emocional",
    icon: <Globe className="h-5 w-5 text-amber-400" />,
  },
  leadership: {
    title: "Competencias Blandas y Liderazgo",
    subtitle:
      "5 competencias integradas con libros, películas, charlas TED, microacciones y reflexión",
    icon: <Compass className="h-5 w-5 text-violet-400" />,
  },
  cornell: {
    title: "Sistema de Notas Cornell",
    subtitle:
      "Editor estructurado Recall · Notes · Summary enlazable a cualquier curso, ruta o tema",
    icon: <BookMarked className="h-5 w-5 text-amber-400" />,
  },
};

export function MasteryHubApp({
  tracks: builtInTracks,
  initialStore,
}: MasteryHubAppProps) {
  const [store, setStore] = useState<UserProgressStore>(initialStore);
  const allTracks = useMemo(
    () => [...builtInTracks, ...(store.customTracks ?? [])],
    [builtInTracks, store.customTracks]
  );

  const [activeArea, setActiveArea] = useState<HubArea>("tracks");
  const [activeTrackId, setActiveTrackId] = useState<string>(
    allTracks[0]?.id ?? ""
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("roadmap");

  // Deep-link / navigation state for hub areas
  const [programsSubTab, setProgramsSubTab] =
    useState<ProgramsSubTab>("automation");
  const [programsModuleId, setProgramsModuleId] = useState<string | null>(null);
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string | null>(
    null
  );
  const [languagesSubTab, setLanguagesSubTab] =
    useState<LanguagesSubTab>("plan");
  const [selectedLanguageId, setSelectedLanguageId] = useState<string | null>(
    null
  );
  const [selectedCompetencyId, setSelectedCompetencyId] = useState<
    string | null
  >(null);
  const [selectedCornellNoteId, setSelectedCornellNoteId] = useState<
    string | null
  >(null);
  const [cornellDraft, setCornellDraft] = useState<CornellDraftRequest | null>(
    null
  );

  // Modals
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showRoutine, setShowRoutine] = useState(false);
  const [showCreateTrack, setShowCreateTrack] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  // Cmd+K / Ctrl+K global shortcut
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setShowSearch((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeTrack =
    allTracks.find((t) => t.id === activeTrackId) ?? allTracks[0];

  const trackProgress: TrackProgress = store.tracks[activeTrack.id] ?? {
    trackId: activeTrack.id,
    estimatedLevel: null,
    diagnosticCompleted: false,
    diagnosticSummary: null,
    diagnosticScore: null,
    diagnosticLevelBreakdown: [],
    masteredModuleIds: [],
    unlockedModuleIds: [activeTrack.levels[0]?.modules[0]?.id ?? ""],
    activeModuleId: activeTrack.levels[0]?.modules[0]?.id ?? null,
    activeRemediation: null,
    srsCards: [],
    gapLog: [],
    attemptHistory: [],
    generatedModules: {},
    lastActivityAt: null,
  };

  const accent = ACCENT_STYLES[activeTrack.accentColor];
  const dueSrsCount = trackProgress.srsCards.filter(
    (c) => new Date(c.nextReviewAt).getTime() <= Date.now()
  ).length;
  const activeGapsCount = trackProgress.gapLog.filter((g) => !g.resolved).length;
  const trackCornellCount = (store.hub?.cornellNotes ?? []).filter(
    (n) => n.linkId === activeTrack.id
  ).length;

  async function postProgressAction(payload: Record<string, unknown>) {
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const updated = (await res.json()) as UserProgressStore;
      setStore(updated);
    }
  }

  async function postHubAction(payload: Record<string, unknown>) {
    const res = await fetch("/api/hub", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      const updated = (await res.json()) as UserProgressStore;
      setStore(updated);
    }
  }

  async function handleOpenModule(moduleId: string, trackIdOverride?: string) {
    const targetTrackId = trackIdOverride ?? activeTrack.id;
    setActiveArea("tracks");
    setActiveTrackId(targetTrackId);
    setActiveTab("session");
    await postProgressAction({
      action: "setActiveModule",
      trackId: targetTrackId,
      moduleId,
    });
  }

  async function handleReviewSrs(
    cardId: string,
    outcome: "forgot" | "mastered"
  ) {
    await postProgressAction({
      action: "reviewSrs",
      trackId: activeTrack.id,
      cardId,
      outcome,
    });
  }

  async function handleToggleGapResolved(gapId: string) {
    await postProgressAction({
      action: "toggleGapResolved",
      trackId: activeTrack.id,
      gapId,
    });
  }

  async function handleLogMinutes(minutes: number) {
    await postProgressAction({
      action: "logStudyMinutes",
      minutes,
    });
  }

  async function handleUpdateGoals(goals: {
    dailyGoalMinutes: number;
    dailySrsGoal: number;
    dailyEvaluationsGoal: number;
  }) {
    await postProgressAction({
      action: "updateRoutine",
      ...goals,
    });
  }

  function handleCreateCornellFromAnywhere(draft: CornellDraftRequest) {
    setCornellDraft(draft);
    setSelectedCornellNoteId(null);
    setActiveArea("cornell");
  }

  function handleSelectSearchResult(item: GlobalSearchItem) {
    setActiveArea(item.area);
    if (item.area === "tracks" && item.target?.trackId) {
      setActiveTrackId(item.target.trackId);
      if (item.target.moduleId) {
        handleOpenModule(item.target.moduleId, item.target.trackId);
      } else {
        setActiveTab("roadmap");
      }
    } else if (item.area === "programs") {
      if (item.target?.subTab) {
        setProgramsSubTab(item.target.subTab as ProgramsSubTab);
      }
      if (item.target?.subTab === "automation" && item.target.entityId) {
        setProgramsModuleId(item.target.entityId);
      }
    } else if (item.area === "playbooks" && item.target?.entityId) {
      setSelectedPlaybookId(item.target.entityId);
    } else if (item.area === "languages") {
      if (item.target?.subTab) {
        setLanguagesSubTab(item.target.subTab as LanguagesSubTab);
      }
      if (item.target?.subTab === "guides" && item.target.entityId) {
        setSelectedLanguageId(item.target.entityId);
      }
    } else if (item.area === "leadership" && item.target?.entityId) {
      setSelectedCompetencyId(item.target.entityId);
    } else if (item.area === "cornell" && item.target?.entityId) {
      setSelectedCornellNoteId(item.target.entityId);
    }
  }

  const tabs: Array<{
    id: WorkspaceTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }> = [
    {
      id: "roadmap",
      label: "Roadmap",
      icon: <GitBranch className="h-3.5 w-3.5" />,
    },
    {
      id: "session",
      label: "Sesión Activa",
      icon: <BookOpen className="h-3.5 w-3.5" />,
    },
    {
      id: "srs",
      label: "Repaso (SRS)",
      icon: <Layers className="h-3.5 w-3.5" />,
      badge: dueSrsCount,
    },
    {
      id: "gaps",
      label: "Registro de Brechas",
      icon: <AlertTriangle className="h-3.5 w-3.5" />,
      badge: activeGapsCount,
    },
    {
      id: "cornell",
      label: "Notas Cornell",
      icon: <BookMarked className="h-3.5 w-3.5" />,
      badge: trackCornellCount,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] lg:flex-row">
      <Sidebar
        tracks={allTracks}
        activeArea={activeArea}
        activeTrackId={activeTrack.id}
        store={store}
        onSelectArea={(area) => setActiveArea(area)}
        onSelectTrack={(trackId) => {
          setActiveArea("tracks");
          setActiveTrackId(trackId);
          setActiveTab("roadmap");
        }}
        onOpenRoutine={() => setShowRoutine(true)}
        onOpenCreateTrack={() => setShowCreateTrack(true)}
        onOpenSearch={() => setShowSearch(true)}
      />

      <main className="flex min-w-0 flex-1 flex-col lg:h-screen lg:overflow-y-auto">
        {activeArea === "tracks" ? (
          <>
            {/* Track Header */}
            <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md">
              <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.bgSoft} ${accent.borderSoft} ${accent.text}`}
                  >
                    <TrackIcon name={activeTrack.icon} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-lg font-semibold tracking-tight text-white">
                        {activeTrack.title}
                      </h2>
                      {trackProgress.estimatedLevel && (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
                        >
                          {trackProgress.estimatedLevel}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-zinc-400">
                      {activeTrack.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDiagnostic(true)}
                    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                      trackProgress.diagnosticCompleted
                        ? "border border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-zinc-600"
                        : "bg-white font-semibold text-zinc-950 hover:bg-zinc-200"
                    }`}
                  >
                    <Compass className="h-3.5 w-3.5" />
                    {trackProgress.diagnosticCompleted
                      ? "Re-evaluar nivel"
                      : "Evaluar mi nivel"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowExport(true)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Exportar a Markdown / Notion
                  </button>
                </div>
              </div>

              {/* 5-Tab Bar */}
              <div className="mx-auto max-w-6xl px-6">
                <div className="flex gap-1 overflow-x-auto">
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative inline-flex shrink-0 items-center gap-2 border-b-2 px-3.5 py-3 text-xs font-medium transition ${
                          isActive
                            ? "border-white text-white"
                            : "border-transparent text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                        {tab.badge !== undefined && tab.badge > 0 && (
                          <span
                            className={`rounded-full border px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                              tab.id === "srs"
                                ? accent.badge
                                : "border-zinc-700 bg-zinc-800 text-zinc-300"
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </header>

            {/* Active Track Tab Content */}
            <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
              {activeTab === "roadmap" && (
                <RoadmapTab
                  track={activeTrack}
                  progress={trackProgress}
                  onOpenModule={handleOpenModule}
                  onOpenDiagnostic={() => setShowDiagnostic(true)}
                />
              )}

              {activeTab === "session" && (
                <ActiveSessionTab
                  track={activeTrack}
                  progress={trackProgress}
                  preferredMode={store.routine?.preferredMode}
                  onProgressUpdated={setStore}
                  onSelectModule={handleOpenModule}
                />
              )}

              {activeTab === "srs" && (
                <SrsReviewTab
                  track={activeTrack}
                  progress={trackProgress}
                  onReviewCard={handleReviewSrs}
                />
              )}

              {activeTab === "gaps" && (
                <GapLogTab
                  track={activeTrack}
                  progress={trackProgress}
                  onToggleResolved={handleToggleGapResolved}
                />
              )}

              {activeTab === "cornell" && (
                <CornellNotesWorkspace
                  store={store}
                  tracks={allTracks}
                  onHubAction={postHubAction}
                  contextFilter={{
                    linkType: "track",
                    linkId: activeTrack.id,
                    linkLabel: activeTrack.title,
                  }}
                />
              )}
            </div>
          </>
        ) : (
          <>
            {/* Hub Area Header */}
            <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md">
              <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 py-5 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
                    {AREA_HEADERS[activeArea].icon}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold tracking-tight text-white">
                      {AREA_HEADERS[activeArea].title}
                    </h2>
                    <p className="truncate text-xs text-zinc-400">
                      {AREA_HEADERS[activeArea].subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowSearch(true)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                >
                  <Search className="h-3.5 w-3.5" />
                  Buscar (⌘K)
                </button>
              </div>
            </header>

            <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-6">
              {activeArea === "programs" && (
                <ProgramsWorkspace
                  key={`${programsSubTab}-${programsModuleId ?? ""}`}
                  store={store}
                  initialSubTab={programsSubTab}
                  initialModuleId={programsModuleId}
                  onHubAction={postHubAction}
                  onCreateCornellNote={handleCreateCornellFromAnywhere}
                />
              )}

              {activeArea === "playbooks" && (
                <PlaybooksWorkspace
                  store={store}
                  initialPlaybookId={selectedPlaybookId}
                  onHubAction={postHubAction}
                  onCreateCornellNote={handleCreateCornellFromAnywhere}
                />
              )}

              {activeArea === "languages" && (
                <LanguagesWorkspace
                  key={`${languagesSubTab}-${selectedLanguageId ?? ""}`}
                  store={store}
                  initialSubTab={languagesSubTab}
                  initialLanguageId={selectedLanguageId}
                  onHubAction={postHubAction}
                  onJumpToTrack={(trackId) => {
                    setActiveArea("tracks");
                    setActiveTrackId(trackId);
                    setActiveTab("roadmap");
                  }}
                  onCreateCornellNote={handleCreateCornellFromAnywhere}
                />
              )}

              {activeArea === "leadership" && (
                <LeadershipWorkspace
                  store={store}
                  initialCompetencyId={selectedCompetencyId}
                  onHubAction={postHubAction}
                  onCreateCornellNote={handleCreateCornellFromAnywhere}
                />
              )}

              {activeArea === "cornell" && (
                <CornellNotesWorkspace
                  store={store}
                  tracks={allTracks}
                  onHubAction={postHubAction}
                  initialNoteId={selectedCornellNoteId}
                  draftRequest={cornellDraft}
                  onDraftConsumed={() => setCornellDraft(null)}
                />
              )}
            </div>
          </>
        )}
      </main>

      {/* Modals */}
      {showDiagnostic && (
        <DiagnosticModal
          track={activeTrack}
          onClose={() => setShowDiagnostic(false)}
          onCompleted={(updatedStore, startModuleId) => {
            setStore(updatedStore);
            if (startModuleId) {
              handleOpenModule(startModuleId);
            }
          }}
        />
      )}

      {showExport && (
        <ExportModal
          track={activeTrack}
          progress={trackProgress}
          onClose={() => setShowExport(false)}
        />
      )}

      {showRoutine && (
        <RoutinePanel
          tracks={allTracks}
          store={store}
          onLogMinutes={handleLogMinutes}
          onUpdateGoals={handleUpdateGoals}
          onJumpToTrack={(trackId, action) => {
            setActiveArea("tracks");
            setActiveTrackId(trackId);
            if (action === "diagnostic") {
              setActiveTab("roadmap");
              setShowDiagnostic(true);
            } else if (action === "srs") {
              setActiveTab("srs");
            } else {
              setActiveTab("session");
            }
          }}
          onClose={() => setShowRoutine(false)}
        />
      )}

      {showCreateTrack && (
        <CreateTrackModal
          onClose={() => setShowCreateTrack(false)}
          onCreated={(newTrack, updatedStore) => {
            setStore(updatedStore);
            setActiveArea("tracks");
            setActiveTrackId(newTrack.id);
            setActiveTab("roadmap");
          }}
        />
      )}

      {showSearch && (
        <GlobalSearchModal
          tracks={allTracks}
          store={store}
          onSelect={handleSelectSearchResult}
          onClose={() => setShowSearch(false)}
        />
      )}
    </div>
  );
}
