import { useMemo, useState } from "react";
import { z } from "zod";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Copy,
  ExternalLink,
  Globe2,
  GraduationCap,
  Heart,
  HeartHandshake,
  Layers,
  Lock,
  NotebookPen,
  Plus,
  Terminal,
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
  LANGUAGE_GUIDES,
  LEADERSHIP_COMPETENCIES,
  LEADERSHIP_INTEGRATION_HABITS,
  LEADERSHIP_PURPOSE,
  MULTILINGUAL_MILESTONES,
  MULTILINGUAL_TIPS,
  MULTILINGUAL_WEEKLY_SCHEDULE,
  PODCAST_LIBRARY,
  SELF_TALK_PHASES,
} from "@/content";
import { LEARNING_TRACKS, getAllTrackModules } from "@/tracks";
import { englishImmersionMaps } from "@/tracks/english-immersion-maps";
import { getVisualMapsForTrack } from "@/tracks/track-immersion-maps";
import {
  isActiveTrack,
  MAX_ACTIVE_TRACKS,
  WEEKLY_ACTIONABLE_BUDGET,
} from "@/tracks/weekly-plans";
import {
  enqueueMapSrsCard,
  hasMatchingMapSrsCard,
  reviewSrsCard,
} from "@/lib/mastery-repo";
import { getMasterySupabase } from "@/lib/supabase";
import {
  buildRemediationArtifacts,
  getTrackEvaluationPolicy,
  TrackEvaluationResponseSchema,
  type TrackEvaluationResponse,
} from "@/lib/track-evaluation";
import {
  computeTrackProgression,
  createEmptyTrackCompetencyState,
  measureCompetencyRetention,
  recordCompetencyAttempt,
} from "@/lib/competency-engine";
import { CompetencyDiagnosticCard } from "@/components/learn/CompetencyDiagnosticCard";
import { Competency3dDashboard } from "@/components/learn/Competency3dDashboard";
import {
  EnglishVisualMapCard,
  type SendMapToSrsPayload,
} from "@/components/learn/EnglishVisualMapCard";
import { TrackVisualMapCard } from "@/components/learn/TrackVisualMapCard";
import { EnglishCefrCurriculumView } from "@/components/learn/EnglishCefrCurriculumView";
import { EnglishAdaptiveProgramView } from "@/components/learn/EnglishAdaptiveProgramView";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import { GuidedLessonView } from "@/components/learn/GuidedLessonView";
import { DeepLessonContentView } from "@/components/learn/DeepLessonContentView";
import { PhilosophyPanel } from "@/components/learn/PhilosophyPanel";
import { QaInterviewPlaybookView } from "@/components/learn/QaInterviewPlaybookView";
import { SrsReviewPanel } from "@/components/learn/SrsReviewPanel";
import { PlaybookMarkdown } from "@/components/learn/PlaybookMarkdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type {
  CornellDraftLink,
  LearnSection,
  LearningStateData,
} from "@/lib/types";
import { createClientId, getTodayIsoDate, truncateWords } from "@/lib/utils";
import type {
  ItemStatus,
  PlaybookCategory,
  PlaybookEntry,
} from "@/types/learning";

interface LearnSpaceProps {
  section: LearnSection;
  learning: LearningStateData;
  playbooks: PlaybookEntry[];
  onUpdateLearning: (
    updater: (prev: LearningStateData) => LearningStateData
  ) => void;
  onAddPlaybook: (playbook: PlaybookEntry) => Promise<void>;
  onCreateCornell: (link: CornellDraftLink) => void;
  focusedTargetId?: string | null;
}

const STATUS_CYCLE: ItemStatus[] = ["todo", "in_progress", "done"];
const STATUS_LABELS: Record<ItemStatus, string> = {
  todo: "Pendiente",
  in_progress: "En progreso",
  done: "Completado",
};

function nextStatus(current: ItemStatus | undefined): ItemStatus {
  const idx = STATUS_CYCLE.indexOf(current ?? "todo");
  return STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
}

export function LearnSpace({
  section,
  learning,
  playbooks,
  onUpdateLearning,
  onAddPlaybook,
  onCreateCornell,
  focusedTargetId,
}: LearnSpaceProps) {
  const [selectedProgramModId, setSelectedProgramModId] = useState(
    AUTOMATION_PROGRAM.modules[0].id
  );
  const [selectedTrackId, setSelectedTrackId] = useState(
    focusedTargetId && LEARNING_TRACKS.some((t) => t.id === focusedTargetId)
      ? focusedTargetId
      : LEARNING_TRACKS[0].id
  );
  const [selectedModuleIdByTrack, setSelectedModuleIdByTrack] = useState<
    Record<string, string>
  >({});
  const [showBacklogTracks, setShowBacklogTracks] = useState(false);
  const [englishMapLevel, setEnglishMapLevel] = useState<
    "all" | "B1" | "B2" | "C1"
  >("all");
  const [trackMapLevel, setTrackMapLevel] = useState<string>("all");
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string>(
    playbooks[0]?.id ?? ""
  );
  const [playbookModalOpen, setPlaybookModalOpen] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);
  const [selectedLangId, setSelectedLangId] = useState<"en" | "de" | "it" | "pt">(
    "en"
  );
  const [onlyFavoritePodcasts, setOnlyFavoritePodcasts] = useState(false);
  const [evaluationDrafts, setEvaluationDrafts] = useState<Record<string, string>>({});
  const [practicalEvidenceDrafts, setPracticalEvidenceDrafts] = useState<
    Record<string, string>
  >({});
  const [attemptKindByModule, setAttemptKindByModule] = useState<
    Record<string, "initial" | "delayed_reassessment" | "transfer_exercise">
  >({});
  const [evaluatingModuleId, setEvaluatingModuleId] = useState<string | null>(null);
  const [evaluationResults, setEvaluationResults] = useState<
    Record<string, TrackEvaluationResponse>
  >({});
  const [evaluationErrors, setEvaluationErrors] = useState<Record<string, string>>({});

  // Leadership reflection form
  const [reflApplied, setReflApplied] = useState("");
  const [reflStrengthen, setReflStrengthen] = useState("");

  // New playbook form
  const [pbTitle, setPbTitle] = useState("");
  const [pbSubtitle, setPbSubtitle] = useState("");
  const [pbCategory, setPbCategory] =
    useState<PlaybookCategory>("troubleshooting");
  const [pbTags, setPbTags] = useState("");
  const [pbContent, setPbContent] = useState("");
  const [pbCommandLabel, setPbCommandLabel] = useState("");
  const [pbCommandCode, setPbCommandCode] = useState("");

  const totalSessions = useMemo(
    () =>
      AUTOMATION_PROGRAM.modules.reduce(
        (acc, mod) => acc + mod.sessions.length,
        0
      ),
    []
  );

  const selectedTrack = useMemo(
    () =>
      LEARNING_TRACKS.find((t) => t.id === selectedTrackId) ??
      LEARNING_TRACKS[0],
    [selectedTrackId]
  );

  const selectedPlaybook = useMemo(
    () =>
      playbooks.find((pb) => pb.id === selectedPlaybookId) ??
      playbooks.find((pb) => pb.id === focusedTargetId) ??
      playbooks[0],
    [playbooks, selectedPlaybookId, focusedTargetId]
  );

  const selectedLangGuide = useMemo(
    () =>
      LANGUAGE_GUIDES.find((l) => l.id === selectedLangId) ?? LANGUAGE_GUIDES[0],
    [selectedLangId]
  );

  async function copyCommand(cmd: string) {
    await navigator.clipboard.writeText(cmd);
    setCopiedCommand(cmd);
    setTimeout(() => setCopiedCommand(null), 1600);
  }

  function toggleSessionDone(sessionId: string) {
    onUpdateLearning((prev) => {
      const exists = prev.programCompletedSessions.includes(sessionId);
      return {
        ...prev,
        programCompletedSessions: exists
          ? prev.programCompletedSessions.filter((id) => id !== sessionId)
          : [...prev.programCompletedSessions, sessionId],
      };
    });
  }

  function toggleProgramChecklist(itemId: string) {
    onUpdateLearning((prev) => ({
      ...prev,
      programCheckedItems: {
        ...prev.programCheckedItems,
        [itemId]: !prev.programCheckedItems[itemId],
      },
    }));
  }

  function toggleMasteredTrackModule(trackId: string, moduleId: string) {
    onUpdateLearning((prev) => {
      const current = prev.masteredTrackModules[trackId] ?? [];
      const exists = current.includes(moduleId);
      return {
        ...prev,
        masteredTrackModules: {
          ...prev.masteredTrackModules,
          [trackId]: exists
            ? current.filter((id) => id !== moduleId)
            : [...current, moduleId],
        },
      };
    });
  }

  function toggleEnglishImmersionTask(resourceId: string) {
    onUpdateLearning((prev) => ({
      ...prev,
      englishImmersionTasks: {
        ...(prev.englishImmersionTasks ?? {}),
        [resourceId]: !prev.englishImmersionTasks?.[resourceId],
      },
    }));
  }

  function toggleGuidedResourceTask(resourceId: string) {
    onUpdateLearning((prev) => ({
      ...prev,
      guidedResourceTasks: {
        ...(prev.guidedResourceTasks ?? {}),
        [resourceId]: !prev.guidedResourceTasks?.[resourceId],
      },
    }));
  }

  function markGuidedQuizPassed(lessonId: string) {
    onUpdateLearning((prev) => ({
      ...prev,
      lessonQuizPassed: {
        ...(prev.lessonQuizPassed ?? {}),
        [lessonId]: true,
      },
    }));
  }

  function toggleActiveTrackPin(trackId: string) {
    onUpdateLearning((prev) => {
      const current =
        prev.activeTrackIds && prev.activeTrackIds.length > 0
          ? prev.activeTrackIds
          : ["ai-for-qa-roadmap", "english-progressive"];
      if (current.includes(trackId)) {
        if (current.length <= 1) return prev;
        return {
          ...prev,
          activeTrackIds: current.filter((id) => id !== trackId),
        };
      }
      const next = [...current, trackId].slice(-MAX_ACTIVE_TRACKS);
      return {
        ...prev,
        activeTrackIds: next,
      };
    });
  }

  function toggleTrackImmersionTask(resourceId: string) {
    onUpdateLearning((prev) => ({
      ...prev,
      trackImmersionTasks: {
        ...(prev.trackImmersionTasks ?? {}),
        [resourceId]: !prev.trackImmersionTasks?.[resourceId],
      },
    }));
  }

  function toggleInterviewChecklistItem(itemId: string) {
    onUpdateLearning((prev) => ({
      ...prev,
      interviewChecklist: {
        ...(prev.interviewChecklist ?? {}),
        [itemId]: !prev.interviewChecklist?.[itemId],
      },
    }));
  }

  function handleSendEnglishMapToSrs(payload: SendMapToSrsPayload) {
    onUpdateLearning((prev) => {
      const result = enqueueMapSrsCard(prev.trackSrsCards, payload);
      if (!result.added) return prev;
      return {
        ...prev,
        trackSrsCards: result.cards,
      };
    });
  }

  async function handleEvaluateTrackModule(moduleId: string) {
    const responseText = evaluationDrafts[moduleId]?.trim() ?? "";
    if (responseText.length < 20) {
      setEvaluationErrors((current) => ({
        ...current,
        [moduleId]: "Escribe una respuesta de al menos 20 caracteres.",
      }));
      return;
    }

    setEvaluatingModuleId(moduleId);
    setEvaluationErrors((current) => ({ ...current, [moduleId]: "" }));
    try {
      const supabase = getMasterySupabase();
      const sessionResult = supabase
        ? await supabase.auth.getSession()
        : { data: { session: null } };
      const accessToken = sessionResult.data.session?.access_token;
      if (!accessToken) {
        throw new Error(
          "Inicia sesión en Sincronización en la nube para usar el evaluador IA."
        );
      }

      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ moduleId, response: responseText }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const errorPayload = z
          .object({ error: z.string().optional() })
          .safeParse(payload);
        throw new Error(
          errorPayload.success
            ? errorPayload.data.error ?? "No se pudo evaluar la respuesta."
            : "No se pudo evaluar la respuesta."
        );
      }

      const result = TrackEvaluationResponseSchema.parse(payload);
      const roadmapModule = getAllTrackModules(selectedTrack)
        .find((entry) => entry.module.id === moduleId)?.module;
      if (!roadmapModule) {
        throw new Error("No se encontró la rúbrica del módulo seleccionado.");
      }
      setEvaluationResults((current) => ({ ...current, [moduleId]: result }));

      const practicalNote = practicalEvidenceDrafts[moduleId]?.trim() ?? "";
      const attemptKind = attemptKindByModule[moduleId] ?? "initial";
      const trackProgression = computeTrackProgression(
        selectedTrack,
        learning.competencyStateByTrack?.[selectedTrack.id],
        learning.masteredTrackModules[selectedTrack.id] ?? []
      );
      const targetNode = trackProgression.nodes.find(
        (n) => n.objective.moduleId === moduleId
      );

      onUpdateLearning((prev) => {
        const currentTrackComp =
          prev.competencyStateByTrack?.[selectedTrack.id] ??
          createEmptyTrackCompetencyState(selectedTrack.id);

        let gatePassed = result.evaluation.passed;
        let nextTrackComp = currentTrackComp;

        if (targetNode) {
          const hasPractical =
            !targetNode.objective.masteryCriteria.requiresPracticalEvidence ||
            practicalNote.length >= 10 ||
            Boolean(targetNode.evidence?.practicalEvidenceSubmitted);

          const recorded = recordCompetencyAttempt({
            trackState: currentTrackComp,
            objective: targetNode.objective,
            kind: attemptKind,
            weightedScore: result.evaluation.score,
            criterionScores: result.criterionAssessments,
            errors: result.evaluation.gaps.map((g) => g.concept),
            remediationSummary: result.evaluation.remediationExercise,
            practicalEvidenceSubmitted: hasPractical,
            practicalEvidenceNote: practicalNote || null,
          });
          nextTrackComp = recorded.nextState;
          gatePassed = recorded.gate.passed;
        }

        const remediation = gatePassed
          ? { gapLog: [], srsCards: [] }
          : buildRemediationArtifacts(
              selectedTrack.id,
              moduleId,
              roadmapModule.title,
              result.evaluation.gaps,
              result.evaluation.polishedResponse,
              result.evaluation.nuanceNotes
            );

        const mastered = prev.masteredTrackModules[selectedTrack.id] ?? [];
        const nextMastered = gatePassed
          ? mastered.includes(moduleId)
            ? mastered
            : [...mastered, moduleId]
          : mastered.filter((id) => id !== moduleId);

        return {
          ...prev,
          masteredTrackModules: {
            ...prev.masteredTrackModules,
            [selectedTrack.id]: nextMastered,
          },
          competencyStateByTrack: {
            ...(prev.competencyStateByTrack ?? {}),
            [selectedTrack.id]: nextTrackComp,
          },
          trackGapLog: [...(prev.trackGapLog ?? []), ...remediation.gapLog],
          trackSrsCards: [...(prev.trackSrsCards ?? []), ...remediation.srsCards],
        };
      });
    } catch (error) {
      setEvaluationErrors((current) => ({
        ...current,
        [moduleId]:
          error instanceof Error
            ? error.message
            : "La respuesta del evaluador no pasó la validación.",
      }));
    } finally {
      setEvaluatingModuleId(null);
    }
  }

  async function handleCreatePlaybook(e: React.FormEvent) {
    e.preventDefault();
    if (!pbTitle.trim()) return;
    const entry: PlaybookEntry = {
      id: createClientId("pb-custom"),
      title: pbTitle.trim(),
      subtitle: pbSubtitle.trim() || "Playbook técnico personal",
      category: pbCategory,
      tags: pbTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      contentMarkdown: pbContent.trim(),
      commands:
        pbCommandCode.trim().length > 0
          ? [
              {
                label: pbCommandLabel.trim() || "Comando",
                command: pbCommandCode.trim(),
              },
            ]
          : [],
      isCustom: true,
      updatedAt: new Date().toISOString(),
    };
    await onAddPlaybook(entry);
    setSelectedPlaybookId(entry.id);
    setPbTitle("");
    setPbSubtitle("");
    setPbTags("");
    setPbContent("");
    setPbCommandLabel("");
    setPbCommandCode("");
    setPlaybookModalOpen(false);
  }

  function handleSaveLeadershipReflection(e: React.FormEvent) {
    e.preventDefault();
    if (!reflApplied.trim() && !reflStrengthen.trim()) return;
    onUpdateLearning((prev) => ({
      ...prev,
      leadershipReflections: [
        {
          id: createClientId("refl"),
          date: getTodayIsoDate(),
          competencyId: prev.leadershipMonthlyThemeId,
          applied: reflApplied.trim(),
          toStrengthen: reflStrengthen.trim(),
        },
        ...prev.leadershipReflections,
      ],
    }));
    setReflApplied("");
    setReflStrengthen("");
  }

  // --- SECTION: SRS LEITNER REVIEW ---
  if (section === "srs") {
    return (
      <SrsReviewPanel
        cards={learning.trackSrsCards ?? []}
        gaps={learning.trackGapLog ?? []}
        onReviewCard={(cardId, remembered) =>
          onUpdateLearning((prev) => ({
            ...prev,
            trackSrsCards: reviewSrsCard(prev.trackSrsCards, cardId, remembered),
          }))
        }
        onToggleGapResolved={(gapId) =>
          onUpdateLearning((prev) => ({
            ...prev,
            trackGapLog: (prev.trackGapLog ?? []).map((g) =>
              g.id === gapId ? { ...g, resolved: !g.resolved } : g
            ),
          }))
        }
      />
    );
  }

  // --- SECTION: PHILOSOPHY & SYSTEM ---
  if (section === "philosophy") {
    return <PhilosophyPanel />;
  }

  // --- SECTION: PROGRAMS & CAREER ---
  if (section === "programs") {
    const activeMod =
      AUTOMATION_PROGRAM.modules.find((m) => m.id === selectedProgramModId) ??
      AUTOMATION_PROGRAM.modules[0];
    const doneSessions = learning.programCompletedSessions.length;
    const progressPct = Math.round(
      (doneSessions / Math.max(1, totalSessions)) * 100
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
              Aprender · Rutas técnicas
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
              Programas y Carrera
            </h2>
          </div>
          <Badge variant="learn">
            {doneSessions}/{totalSessions} sesiones ({progressPct}%)
          </Badge>
        </div>

        <Tabs defaultValue="automation">
          <TabsList>
            <TabsTrigger value="automation">
              <GraduationCap className="h-4 w-4" />
              Automatización QA (M1–M8)
            </TabsTrigger>
            <TabsTrigger value="career">Plan de Carrera</TabsTrigger>
          </TabsList>

          <TabsContent value="automation" className="space-y-4">
            {/* Module Selector Pills */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {AUTOMATION_PROGRAM.modules.map((mod) => {
                const modDone = mod.sessions.filter((s) =>
                  learning.programCompletedSessions.includes(s.id)
                ).length;
                const isSelected = mod.id === activeMod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedProgramModId(mod.id)}
                    className={`shrink-0 min-h-[44px] rounded-xl border px-3.5 py-2 text-left transition cursor-pointer ${
                      isSelected
                        ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                        : "bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                    }`}
                  >
                    <div className="text-xs font-semibold">
                      {mod.code} · {modDone}/{mod.sessions.length}
                    </div>
                    <div className="text-xs opacity-85 max-w-[170px] truncate">
                      {mod.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Module Detail: 1 concise objective (<= 20 words) + focused checklists */}
            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="learn">{activeMod.code}</Badge>
                    <Badge variant="default">
                      {activeMod.certificationTier}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{activeMod.title}</CardTitle>
                  <CardDescription>
                    {truncateWords(activeMod.subtitle, 20)}
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onCreateCornell({
                      linkType: "program",
                      linkId: activeMod.id,
                      linkLabel: `${activeMod.code}: ${activeMod.title}`,
                    })
                  }
                >
                  <NotebookPen className="h-4 w-4" />
                  Nota Cornell
                </Button>
              </CardHeader>
              <CardContent className="space-y-3.5">
                {activeMod.sessions.map((ses) => {
                  const done = learning.programCompletedSessions.includes(
                    ses.id
                  );
                  const visibleChecklist = ses.prepChecklist.slice(0, 5);
                  const hasExtras =
                    ses.tools.length > 0 ||
                    Boolean(ses.practicalExercise) ||
                    ses.prepChecklist.length > 5;

                  return (
                    <div
                      key={ses.id}
                      className={`rounded-2xl border p-4 transition ${
                        done
                          ? "border-[var(--accent-done-border)] bg-[var(--accent-done-soft)]/60"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSessionDone(ses.id)}
                        className="flex w-full items-start gap-3 text-left cursor-pointer min-h-[44px]"
                      >
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 text-[var(--accent-done-ink)] shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="h-5 w-5 text-[var(--ink-secondary)] shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-base text-[var(--ink-primary)] leading-snug">
                            {ses.code} · {ses.title}
                          </p>
                          <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                            {truncateWords(ses.topics.slice(0, 2).join(" · "), 20)}
                          </p>
                        </div>
                      </button>

                      {/* Focused checklist (3-5 short items, <= 12 words, >= 44px touch targets) */}
                      {visibleChecklist.length > 0 && (
                        <div className="mt-2.5 pl-8 space-y-0.5">
                          {visibleChecklist.map((chk) => {
                            const checked = Boolean(
                              learning.programCheckedItems[chk.id]
                            );
                            return (
                              <label
                                key={chk.id}
                                title={chk.label}
                                className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] min-h-[44px] cursor-pointer"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    toggleProgramChecklist(chk.id)
                                  }
                                  className="h-5 w-5 shrink-0 rounded accent-[var(--accent-learn)]"
                                />
                                <span
                                  className={
                                    checked
                                      ? "line-through text-[var(--ink-secondary)]"
                                      : ""
                                  }
                                >
                                  {truncateWords(chk.label, 12)}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      )}

                      {/* Progressive disclosure for exercise, tools & remaining items */}
                      {hasExtras && (
                        <details className="mt-2 pl-8 group">
                          <summary className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[var(--accent-learn-ink)] cursor-pointer select-none list-none">
                            <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                            Ver ejercicio y herramientas
                          </summary>
                          <div className="mt-2 space-y-2.5 pb-1">
                            {ses.tools.length > 0 && (
                              <div className="flex flex-wrap gap-1.5">
                                {ses.tools.map((tool) => (
                                  <Badge key={tool} variant="learn">
                                    {tool}
                                  </Badge>
                                ))}
                              </div>
                            )}
                            {ses.practicalExercise && (
                              <p className="text-sm text-[var(--ink-primary)] bg-[var(--bg-surface)] rounded-xl border border-[var(--border-subtle)] p-3 leading-relaxed">
                                <strong>Ejercicio:</strong>{" "}
                                {ses.practicalExercise}
                              </p>
                            )}
                          </div>
                        </details>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Collapsible LMS & Certification Info */}
            <Card>
              <CardContent className="p-4">
                <details className="group">
                  <summary className="flex min-h-[44px] items-center justify-between text-sm font-semibold text-[var(--ink-primary)] cursor-pointer list-none">
                    <span>
                      Estructura LMS y niveles de certificación (
                      {AUTOMATION_PROGRAM.sessionFormat.durationMinutes} min)
                    </span>
                    <ChevronDown className="h-4 w-4 text-[var(--ink-secondary)] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm pt-4">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                        Certificaciones
                      </p>
                      {AUTOMATION_PROGRAM.lmsStructure.certifications.map(
                        (cert) => (
                          <div
                            key={cert.level}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                          >
                            <p className="font-medium text-[var(--ink-primary)]">
                              {cert.level}
                            </p>
                            <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                              {cert.requirement}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                        Desglose de sesión
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {AUTOMATION_PROGRAM.sessionFormat.breakdown.map((b) => (
                          <div
                            key={b.phase}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                          >
                            <p className="text-xs font-semibold text-[var(--accent-learn-ink)]">
                              {b.minutes}
                            </p>
                            <p className="text-xs text-[var(--ink-primary)] mt-0.5">
                              {b.phase}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </details>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="career" className="space-y-5">
            {/* 5 Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAREER_PILLARS.map((pillar) => (
                <Card key={pillar.id}>
                  <CardHeader>
                    <Badge variant="learn" className="w-fit">
                      Pilar {pillar.order}
                    </Badge>
                    <CardTitle className="mt-1.5">{pillar.title}</CardTitle>
                    <CardDescription>
                      {truncateWords(pillar.subtitle, 20)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-4">
                      {pillar.bullets.slice(0, 5).map((b) => (
                        <li key={b}>{truncateWords(b, 14)}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Express Week 1 */}
            <Card>
              <CardHeader>
                <CardTitle>Sprint Express · Semana 1</CardTitle>
                <CardDescription>
                  Prioridad: {CAREER_PRIORITY_ORDER.join(" → ")}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {EXPRESS_WEEK_SPRINT.map((day) => (
                  <div
                    key={day.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-1"
                  >
                    <p className="text-xs font-semibold text-[var(--accent-learn-ink)] pb-1">
                      {day.day} · {day.title}
                    </p>
                    {day.tasks.map((task) => {
                      const checked = Boolean(
                        learning.expressSprintChecked[task.id]
                      );
                      return (
                        <label
                          key={task.id}
                          title={task.label}
                          className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] cursor-pointer min-h-[44px]"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              onUpdateLearning((prev) => ({
                                ...prev,
                                expressSprintChecked: {
                                  ...prev.expressSprintChecked,
                                  [task.id]:
                                    !prev.expressSprintChecked[task.id],
                                },
                              }))
                            }
                            className="h-5 w-5 shrink-0 accent-[var(--accent-learn)]"
                          />
                          <span
                            className={
                              checked
                                ? "line-through text-[var(--ink-secondary)]"
                                : ""
                            }
                          >
                            {truncateWords(task.label, 12)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* 8 Demo Projects */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Proyectos Demo ({DEMO_PROJECTS.length})
                </CardTitle>
                <CardDescription>
                  1 tap para cambiar el estado de avance.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {DEMO_PROJECTS.map((demo) => {
                  const st = learning.demoProjectStatus[demo.id] ?? "todo";
                  return (
                    <div
                      key={demo.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-sm text-[var(--ink-primary)]">
                          {demo.title}
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)] mt-1">
                          {truncateWords(demo.description, 20)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1">
                          {demo.tags.slice(0, 2).map((t) => (
                            <Badge key={t}>{t}</Badge>
                          ))}
                        </div>
                        <Button
                          size="sm"
                          variant={st === "done" ? "learn" : "outline"}
                          onClick={() =>
                            onUpdateLearning((prev) => ({
                              ...prev,
                              demoProjectStatus: {
                                ...prev.demoProjectStatus,
                                [demo.id]: nextStatus(
                                  prev.demoProjectStatus[demo.id]
                                ),
                              },
                            }))
                          }
                        >
                          {STATUS_LABELS[st]}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Roadmap Tasks & 26 External Courses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>
                    Roadmap profesional ({CAREER_ROADMAP_TASKS.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 max-h-[460px] overflow-y-auto">
                  {CAREER_ROADMAP_TASKS.map((task) => {
                    const st = learning.careerTaskStatus[task.id] ?? "todo";
                    return (
                      <div
                        key={task.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--ink-primary)]">
                            {task.title}
                          </p>
                          <p className="text-xs text-[var(--ink-secondary)]">
                            {task.area} · {task.milestone}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant={st === "done" ? "learn" : "outline"}
                          onClick={() =>
                            onUpdateLearning((prev) => ({
                              ...prev,
                              careerTaskStatus: {
                                ...prev.careerTaskStatus,
                                [task.id]: nextStatus(
                                  prev.careerTaskStatus[task.id]
                                ),
                              },
                            }))
                          }
                        >
                          {STATUS_LABELS[st]}
                        </Button>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>
                    Cursos externos ({EXTERNAL_COURSES_CATALOG.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 max-h-[460px] overflow-y-auto">
                  {EXTERNAL_COURSES_CATALOG.map((course) => {
                    const st =
                      learning.courseStatus[course.id] ?? course.defaultStatus;
                    return (
                      <div
                        key={course.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-medium text-[var(--ink-primary)] truncate">
                              {course.title}
                            </p>
                            {course.url && (
                              <a
                                href={course.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-8 w-8 items-center justify-center text-[var(--accent-learn-ink)] hover:opacity-80 shrink-0"
                                aria-label={`Abrir ${course.title}`}
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                          <p className="text-xs text-[var(--ink-secondary)]">
                            {course.category}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant={st === "done" ? "learn" : "outline"}
                          onClick={() =>
                            onUpdateLearning((prev) => ({
                              ...prev,
                              courseStatus: {
                                ...prev.courseStatus,
                                [course.id]: nextStatus(
                                  prev.courseStatus[course.id] ??
                                    course.defaultStatus
                                ),
                              },
                            }))
                          }
                        >
                          {STATUS_LABELS[st]}
                        </Button>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  // --- SECTION: MASTERY TRACKS ---
  if (section === "tracks") {
    const masteredIds = learning.masteredTrackModules?.[selectedTrack.id] ?? [];
    const allModules = getAllTrackModules(selectedTrack);
    const isAiForQaTrack = selectedTrack.id === "ai-for-qa-roadmap";
    const isEnglishTrack = selectedTrack.id === "english-progressive";
    const trackVisualMaps = getVisualMapsForTrack(selectedTrack.id);
    const trackMapLevels = Array.from(
      new Set(trackVisualMaps.map((m) => m.level))
    );
    const activeTrackMapLevel =
      trackMapLevel === "all" || trackMapLevels.includes(trackMapLevel)
        ? trackMapLevel
        : "all";
    const visibleTrackMaps =
      activeTrackMapLevel === "all"
        ? trackVisualMaps
        : trackVisualMaps.filter((m) => m.level === activeTrackMapLevel);
    const trackImmersionTasks = learning.trackImmersionTasks ?? {};
    const totalTrackMapTasks = trackVisualMaps.reduce(
      (sum, map) => sum + map.immersionHub.length,
      0
    );
    const completedTrackMapTasks = trackVisualMaps.reduce(
      (sum, map) =>
        sum +
        map.immersionHub.filter((res) => Boolean(trackImmersionTasks[res.id]))
          .length,
      0
    );
    const immersionTasks = learning.englishImmersionTasks ?? {};
    const visibleEnglishMaps =
      englishMapLevel === "all"
        ? englishImmersionMaps
        : englishImmersionMaps.filter((m) => m.level === englishMapLevel);
    const totalEnglishTasks = englishImmersionMaps.reduce(
      (sum, map) => sum + map.immersionHub.length,
      0
    );
    const completedEnglishTasks = englishImmersionMaps.reduce(
      (sum, map) =>
        sum +
        map.immersionHub.filter((res) => Boolean(immersionTasks[res.id]))
          .length,
      0
    );

    const activeModuleId =
      selectedModuleIdByTrack[selectedTrack.id] ?? allModules[0]?.module.id;
    const activeModuleEntry =
      allModules.find((entry) => entry.module.id === activeModuleId) ??
      allModules[0];
    const activeMod = activeModuleEntry?.module;
    const activeFlatIndex = activeModuleEntry?.flatIndex ?? 0;
    const prevModEntry =
      activeFlatIndex > 0 ? allModules[activeFlatIndex - 1] : null;
    const nextModEntry =
      activeFlatIndex < allModules.length - 1
        ? allModules[activeFlatIndex + 1]
        : null;

    const selectModule = (moduleId: string) => {
      setSelectedModuleIdByTrack((prev) => ({
        ...prev,
        [selectedTrack.id]: moduleId,
      }));
    };

    const activeModDone = activeMod ? masteredIds.includes(activeMod.id) : false;
    const activeModRequiresEvaluation = activeMod
      ? isAiForQaTrack ||
        Boolean(activeMod.rubricCriteria) ||
        Boolean(activeMod.guidedLesson)
      : false;
    const trackCompState = learning.competencyStateByTrack?.[selectedTrack.id];
    const progression = computeTrackProgression(
      selectedTrack,
      trackCompState,
      masteredIds
    );
    const progressionByModId = new Map(
      progression.nodes.map((node) => [node.objective.moduleId, node])
    );
    const activeNode = activeMod ? progressionByModId.get(activeMod.id) : undefined;
    const activeRetention = activeNode
      ? measureCompetencyRetention(
          activeNode.objective,
          activeNode.evidence,
          learning.trackSrsCards ?? [],
          getTodayIsoDate()
        )
      : null;
    const activeAttempts = (trackCompState?.attempts ?? []).filter(
      (a) => a.moduleId === activeMod?.id
    );

    const trackLevelsContent = (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Índice de lecciones por nivel */}
        <aside className="lg:col-span-4 min-w-0 space-y-4">
          {selectedTrack.levels.map((level) => (
            <div key={level.id} className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="learn">{level.code}</Badge>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--ink-secondary)]">
                  {level.title}
                </h4>
              </div>
              <div className="space-y-1.5">
                {level.modules.map((mod) => {
                  const done = masteredIds.includes(mod.id);
                  const isCurrent = activeMod?.id === mod.id;
                  const node = progressionByModId.get(mod.id);
                  const isLocked = node ? !node.unlocked : false;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => selectModule(mod.id)}
                      className={`w-full text-left rounded-xl border p-3 transition cursor-pointer flex items-start gap-2.5 ${
                        isCurrent
                          ? "border-[var(--accent-learn)] bg-[var(--accent-learn-soft)]"
                          : done
                            ? "border-[var(--accent-done-border)] bg-[var(--accent-done-soft)]/40 hover:bg-[var(--accent-done-soft)]/70"
                            : isLocked
                              ? "border-dashed border-[var(--border-subtle)] bg-[var(--bg-muted)]/40 opacity-80"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-muted)]/60"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent-done-ink)] shrink-0 mt-0.5" />
                      ) : isLocked ? (
                        <Lock className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="h-4 w-4 text-[var(--ink-secondary)] shrink-0 mt-0.5" />
                      )}
                      <span className="text-xs sm:text-sm font-medium text-[var(--ink-primary)] leading-snug">
                        {mod.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Modo Lección: lectura completa abierta */}
        {activeMod && activeModuleEntry && (
          <article className="lg:col-span-8 min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-6 space-y-6">
            {/* Header de la lección */}
            <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="learn">{activeModuleEntry.levelCode}</Badge>
                  {activeMod.cognitiveLevel && (
                    <Badge variant="default">{activeMod.cognitiveLevel}</Badge>
                  )}
                  <Badge variant={activeModDone ? "done" : "default"}>
                    Lección {activeFlatIndex + 1}/{allModules.length}
                  </Badge>
                </div>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[var(--ink-primary)] leading-snug">
                  {activeMod.title}
                </h3>
                {activeMod.subtitle && (
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {activeMod.subtitle}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {!activeModRequiresEvaluation && (
                  <Button
                    size="sm"
                    variant={activeModDone ? "secondary" : "learn"}
                    disabled={Boolean(activeNode && !activeNode.unlocked && !activeModDone)}
                    onClick={() =>
                      toggleMasteredTrackModule(selectedTrack.id, activeMod.id)
                    }
                  >
                    {activeModDone ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent-done-ink)]" />
                        Dominado
                      </>
                    ) : activeNode && !activeNode.unlocked ? (
                      <>
                        <Lock className="h-4 w-4" />
                        Prerrequisito pendiente
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" />
                        Marcar dominado
                      </>
                    )}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    onCreateCornell({
                      linkType: "module",
                      linkId: `${selectedTrack.id}:${activeMod.id}`,
                      linkLabel: `${selectedTrack.title} · ${activeMod.title}`,
                    })
                  }
                >
                  <NotebookPen className="h-4 w-4" />
                  Nota Cornell
                </Button>
              </div>
            </header>

            {/* Bloqueo de prerrequisitos obligatorio (no bypass) */}
            {activeNode && !activeNode.unlocked && (
              <div
                role="alert"
                className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 space-y-2"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
                  <Lock className="h-4 w-4" />
                  Competencia bloqueada por prerrequisito obligatorio
                </p>
                <ul className="list-disc pl-5 text-xs text-amber-950 space-y-1">
                  {activeNode.blockedBy.map((b) => (
                    <li key={b.competencyId}>{b.reason}</li>
                  ))}
                </ul>
                {activeNode.blockedBy[0] && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      selectModule(activeNode.blockedBy[0].moduleId)
                    }
                  >
                    Ir al prerrequisito requerido
                  </Button>
                )}
              </div>
            )}

            {/* Estado de Retención Independiente & Historial de Intentos */}
            {activeRetention && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    Competencia & Retención ({activeNode?.objective.cognitiveLevel} · v{activeNode?.objective.contentVersion})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge
                      variant={
                        activeRetention.retentionState === "retained"
                          ? "done"
                          : activeRetention.retentionState === "decayed" ||
                              activeRetention.retentionState === "due_reassessment"
                            ? "amber"
                            : "default"
                      }
                    >
                      Retención: {activeRetention.retentionState}
                    </Badge>
                    <Badge variant="default">
                      SRS ligadas: {activeRetention.srsCardsLinked} (Cajas 4–5:{" "}
                      {activeRetention.srsStrongCardsBox45})
                    </Badge>
                  </div>
                </div>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {activeRetention.note}
                </p>
                {activeAttempts.length > 0 && (
                  <details className="pt-1">
                    <summary className="text-xs font-semibold text-[var(--accent-learn-ink)] cursor-pointer">
                      Ver historial de intentos ({activeAttempts.length})
                    </summary>
                    <ul className="mt-2 space-y-1.5">
                      {activeAttempts.slice(0, 5).map((att) => (
                        <li
                          key={att.id}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-xs flex flex-wrap items-center justify-between gap-2"
                        >
                          <span>
                            <strong>{att.weightedScore}%</strong> · {att.kind} ·{" "}
                            {att.passed ? "Aprobado" : "Reprobado"} (v{att.contentVersion})
                          </span>
                          <span className="text-[var(--ink-secondary)]">
                            {att.createdAt.slice(0, 10)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            )}

            {/* Objetivos completos */}
            {activeMod.objectives.length > 0 && (
              <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
                  Objetivos de esta lección
                </p>
                <ul className="space-y-1.5 text-sm text-[var(--ink-primary)] list-disc pl-5">
                  {activeMod.objectives.map((obj) => (
                    <li key={obj} className="leading-relaxed">
                      {obj}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Lección Guiada (Dummy → Experto) cuando está disponible */}
            {activeMod.guidedLesson ? (
              <GuidedLessonView
                lesson={activeMod.guidedLesson}
                resourceTasks={learning.guidedResourceTasks ?? {}}
                quizPassed={Boolean(
                  learning.lessonQuizPassed?.[activeMod.guidedLesson.id]
                )}
                onToggleResourceTask={toggleGuidedResourceTask}
                onMarkQuizPassed={markGuidedQuizPassed}
              />
            ) : (
              <>
                {/* Explicación completa abierta */}
                {activeMod.theoryMarkdown.trim().length > 0 && (
                  <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
                      Explicación del tema
                    </p>
                    <PlaybookMarkdown content={activeMod.theoryMarkdown} />
                  </section>
                )}

                {/* Ejemplos resueltos */}
                {activeMod.examples.length > 0 && (
                  <section className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      Ejemplos aplicados ({activeMod.examples.length})
                    </p>
                    <div className="space-y-2.5">
                      {activeMod.examples.map((ex) => (
                        <div
                          key={`${ex.label}-${ex.output}`}
                          className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-1.5 text-sm"
                        >
                          <p className="font-semibold text-sky-950">{ex.label}</p>
                          {ex.input && (
                            <p className="text-xs text-slate-700">
                              <strong>Escenario:</strong> {ex.input}
                            </p>
                          )}
                          <p className="text-slate-900 leading-relaxed">
                            {ex.output}
                          </p>
                          {ex.note && (
                            <p className="text-xs text-sky-900 italic">
                              Nota: {ex.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Lab práctico */}
                {activeMod.actionableLab && (
                  <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                        Lab práctico · {activeMod.actionableLab.durationMinutes} min
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeMod.actionableLab.stack.map((tech) => (
                          <Badge key={tech} variant="default">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <p className="text-sm font-bold text-emerald-950">
                      {activeMod.actionableLab.title}
                    </p>
                    <ol className="space-y-1.5 text-sm text-emerald-950/90 list-decimal pl-5">
                      {activeMod.actionableLab.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <p className="text-xs text-emerald-900 pt-1">
                      <strong>Entregable:</strong>{" "}
                      {activeMod.actionableLab.deliverable}
                    </p>
                  </section>
                )}

                {/* Recursos adjuntos */}
                {activeMod.officialResources.length > 0 && (
                  <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      Recursos adjuntos ({activeMod.officialResources.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeMod.officialResources.map((res) => (
                        <a
                          key={res.url}
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--accent-learn-border)] bg-[var(--accent-learn-soft)] px-3 text-xs font-medium text-[var(--accent-learn-ink)] hover:opacity-90"
                        >
                          {res.title}
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}

            {/* Contenido Educativo Profundo A–J (cuando el módulo fue expandido) */}
            {activeMod.deepContent && (
              <DeepLessonContentView
                trackId={selectedTrack.id}
                moduleId={activeMod.id}
                deep={activeMod.deepContent}
                srsCards={learning.trackSrsCards}
                onSendToSrs={handleSendEnglishMapToSrs}
              />
            )}

            {/* Evaluación con rúbrica o Active Recall */}
            {activeModRequiresEvaluation ? (
              <section className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
                    Evaluación · aprobación desde{" "}
                    {getTrackEvaluationPolicy(selectedTrack.id).passingScore}%
                    {getTrackEvaluationPolicy(selectedTrack.id)
                      .requireZeroCriticalErrors
                      ? " · cero errores críticos"
                      : ""}
                  </p>
                  <p className="mt-2 text-sm text-[var(--ink-primary)] leading-relaxed">
                    {activeMod.assessmentPrompt}
                  </p>
                </div>
                <details>
                  <summary className="min-h-[40px] cursor-pointer text-xs font-semibold text-[var(--ink-secondary)]">
                    Ver criterios y estándares de evaluación
                  </summary>
                  <ul className="mt-2 space-y-2 text-xs text-[var(--ink-secondary)]">
                    {activeMod.rubricCriteria?.map((criterion) => (
                      <li key={criterion.id}>
                        <strong className="text-[var(--ink-primary)]">
                          {criterion.weightPercent}% · {criterion.label}
                        </strong>
                        <p>{criterion.passingStandard}</p>
                      </li>
                    ))}
                  </ul>
                </details>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    aria-label="Tipo de evaluación"
                    value={attemptKindByModule[activeMod.id] ?? "initial"}
                    onChange={(e) =>
                      setAttemptKindByModule((prev) => ({
                        ...prev,
                        [activeMod.id]: e.target.value as
                          | "initial"
                          | "delayed_reassessment"
                          | "transfer_exercise",
                      }))
                    }
                    className="min-h-[40px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--ink-primary)]"
                  >
                    <option value="initial">Evaluación inicial / remediación</option>
                    <option value="delayed_reassessment">
                      Reevaluación diferida (+14 días)
                    </option>
                    <option value="transfer_exercise">
                      Ejercicio de transferencia (nuevo escenario)
                    </option>
                  </select>
                  <Input
                    value={practicalEvidenceDrafts[activeMod.id] ?? ""}
                    onChange={(e) =>
                      setPracticalEvidenceDrafts((prev) => ({
                        ...prev,
                        [activeMod.id]: e.target.value,
                      }))
                    }
                    placeholder="Evidencia práctica / entregable del lab (min 10 chars si hay lab)"
                  />
                </div>
                <Textarea
                  value={evaluationDrafts[activeMod.id] ?? ""}
                  onChange={(event) =>
                    setEvaluationDrafts((current) => ({
                      ...current,
                      [activeMod.id]: event.target.value,
                    }))
                  }
                  placeholder="Desarrolla aquí tu respuesta técnica..."
                  className="min-h-[150px]"
                />
                <Button
                  size="sm"
                  variant="learn"
                  disabled={
                    Boolean(activeNode && !activeNode.unlocked) ||
                    evaluatingModuleId === activeMod.id ||
                    (evaluationDrafts[activeMod.id]?.trim().length ?? 0) < 20
                  }
                  onClick={() => void handleEvaluateTrackModule(activeMod.id)}
                >
                  {activeNode && !activeNode.unlocked
                    ? "Bloqueado por prerrequisito"
                    : evaluatingModuleId === activeMod.id
                      ? "Evaluando con la rúbrica..."
                      : "Enviar evaluación"}
                </Button>
                {evaluationErrors[activeMod.id] && (
                  <p
                    role="alert"
                    className="text-xs text-[var(--accent-danger-ink)]"
                  >
                    {evaluationErrors[activeMod.id]}
                  </p>
                )}
                {evaluationResults[activeMod.id] && (
                  <div className="rounded-lg border border-[var(--border-subtle)] p-3 space-y-2">
                    <Badge
                      variant={
                        evaluationResults[activeMod.id].evaluation.passed
                          ? "done"
                          : "amber"
                      }
                    >
                      {evaluationResults[activeMod.id].evaluation.score}/100 ·{" "}
                      {evaluationResults[activeMod.id].evaluation.passed
                        ? "Aprobado y desbloqueado"
                        : "No aprobado"}
                    </Badge>
                    {evaluationResults[activeMod.id].criterionAssessments.map(
                      (assessment) => (
                        <p
                          key={assessment.criterionId}
                          className="text-xs text-[var(--ink-secondary)]"
                        >
                          {assessment.score}% · {assessment.evidence}
                        </p>
                      )
                    )}
                    {evaluationResults[activeMod.id].evaluation.gaps.map(
                      (gap) => (
                        <p
                          key={gap.concept}
                          className="text-xs text-[var(--ink-secondary)]"
                        >
                          <strong>{gap.concept}:</strong> {gap.correction}
                        </p>
                      )
                    )}
                    {evaluationResults[activeMod.id].evaluation
                      .remediationExercise && (
                      <p className="text-xs text-[var(--ink-primary)]">
                        <strong>Ejercicio de refuerzo:</strong>{" "}
                        {
                          evaluationResults[activeMod.id].evaluation
                            .remediationExercise
                        }
                      </p>
                    )}
                  </div>
                )}
              </section>
            ) : activeMod.assessmentPrompt.trim().length > 0 ? (
              <section className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-950">
                  Reto de Active Recall (Autoevaluación)
                </p>
                <p className="text-sm text-slate-900 leading-relaxed">
                  {activeMod.assessmentPrompt}
                </p>
              </section>
            ) : null}

            {/* Navegación secuencial */}
            <footer className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
              <Button
                size="sm"
                variant="outline"
                disabled={!prevModEntry}
                onClick={() => prevModEntry && selectModule(prevModEntry.module.id)}
              >
                ← Lección anterior
              </Button>
              <Button
                size="sm"
                variant="learn"
                disabled={!nextModEntry}
                onClick={() => nextModEntry && selectModule(nextModEntry.module.id)}
              >
                Siguiente lección →
              </Button>
            </footer>
          </article>
        )}
      </div>
    );

    const activeTrackIds =
      learning.activeTrackIds && learning.activeTrackIds.length > 0
        ? learning.activeTrackIds
        : LEARNING_TRACKS.filter((t) => isActiveTrack(t.id)).map((t) => t.id);
    const activeTracks = LEARNING_TRACKS.filter((t) =>
      activeTrackIds.includes(t.id)
    );
    const backlogTracks = LEARNING_TRACKS.filter(
      (t) => !activeTrackIds.includes(t.id)
    );
    const selectedIsActive = activeTrackIds.includes(selectedTrack.id);
    const trackProgressPct = Math.round(
      (masteredIds.length / Math.max(1, allModules.length)) * 100
    );

    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
              Aprender · Máx. {MAX_ACTIVE_TRACKS} Rutas Activas
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
              Rutas de Dominio
            </h2>
          </div>
          {backlogTracks.length > 0 && (
            <Button
              variant={showBacklogTracks ? "learn" : "outline"}
              size="sm"
              onClick={() => setShowBacklogTracks((prev) => !prev)}
            >
              Backlog / Archivados ({backlogTracks.length})
            </Button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pb-1">
          {activeTracks.map((track) => {
            const count = getAllTrackModules(track).length;
            const done = (learning.masteredTrackModules?.[track.id] ?? []).length;
            const active = track.id === selectedTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  setSelectedTrackId(track.id);
                  setTrackMapLevel("all");
                }}
                className={`shrink-0 min-h-[44px] rounded-xl border px-3.5 py-2 text-left transition cursor-pointer ${
                  active
                    ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                    : "bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                }`}
              >
                <div className="text-xs font-semibold flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  {track.title}
                </div>
                <div className="text-[11px] opacity-85">
                  Activo · {done}/{count} módulos
                </div>
              </button>
            );
          })}
        </div>

        {showBacklogTracks && (
          <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-muted)]/40 p-3.5 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              Backlog / Archivados (fuera del foco diario de 2 tracks)
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {backlogTracks.map((track) => {
                const count = getAllTrackModules(track).length;
                const done = (learning.masteredTrackModules?.[track.id] ?? []).length;
                const active = track.id === selectedTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      setSelectedTrackId(track.id);
                      setTrackMapLevel("all");
                    }}
                    className={`shrink-0 min-h-[44px] rounded-xl border px-3.5 py-2 text-left transition cursor-pointer ${
                      active
                        ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                        : "bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                    }`}
                  >
                    <div className="text-xs font-semibold flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5" />
                      {track.title}
                    </div>
                    <div className="text-[11px] opacity-85">
                      Backlog · {done}/{count} módulos
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Plan Semanal Accionable (Presupuesto Fijo) */}
        <Card>
          <CardContent className="p-4">
            <details className="group">
              <summary className="flex min-h-[40px] items-center justify-between text-xs sm:text-sm font-semibold text-[var(--ink-primary)] cursor-pointer list-none">
                <span>
                  Plan Semanal Accionable (Presupuesto fijo · sin deuda acumulada)
                </span>
                <ChevronDown className="h-4 w-4 text-[var(--ink-secondary)] transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3">
                {WEEKLY_ACTIONABLE_BUDGET.map((slot) => (
                  <div
                    key={slot.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--accent-learn-ink)]">
                        {slot.days}
                      </span>
                      <Badge variant="default">{slot.budgetMinutes} min</Badge>
                    </div>
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {slot.focus}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)] leading-snug">
                      {slot.action}
                    </p>
                  </div>
                ))}
              </div>
            </details>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              {isAiForQaTrack && (
                <Badge variant="learn" className="mb-2">
                  Track técnico prioritario
                </Badge>
              )}
              <CardTitle className="text-xl">{selectedTrack.title}</CardTitle>
              <CardDescription>
                {truncateWords(selectedTrack.subtitle, 20)}
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant={selectedIsActive ? "secondary" : "outline"}
                onClick={() => toggleActiveTrackPin(selectedTrack.id)}
              >
                {selectedIsActive
                  ? "Track Activo (Quitar)"
                  : "Activar en Foco (Máx. 2)"}
              </Button>
              <Badge variant="learn">
                {masteredIds.length}/{allModules.length} dominados ({trackProgressPct}%)
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progreso global por nivel + habilidades CEFR en Inglés */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--ink-primary)]">
                  Progreso Global · {selectedTrack.title}
                </span>
                <span className="text-[var(--ink-secondary)]">
                  {trackProgressPct}% completado
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-learn)] transition-all"
                  style={{ width: `${trackProgressPct}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {selectedTrack.levels.map((lvl) => {
                  const lvlDone = lvl.modules.filter((m) =>
                    masteredIds.includes(m.id)
                  ).length;
                  return (
                    <Badge
                      key={lvl.id}
                      variant={
                        lvlDone === lvl.modules.length && lvl.modules.length > 0
                          ? "done"
                          : "default"
                      }
                    >
                      {lvl.code}: {lvlDone}/{lvl.modules.length}
                    </Badge>
                  );
                })}
              </div>
              {isEnglishTrack && (
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[var(--border-subtle)]">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    CEFR B1 → B2 → C1:
                  </span>
                  {(
                    [
                      ["Listening", "listening"],
                      ["Reading", "reading"],
                      ["Speaking", "speaking"],
                      ["Writing", "writing"],
                      ["Grammar", "grammar"],
                    ] as const
                  ).map(([label, skill]) => {
                    const skillMods = allModules.filter((entry) =>
                      entry.module.cefrSkills?.includes(skill)
                    );
                    const skillDone = skillMods.filter((entry) =>
                      masteredIds.includes(entry.module.id)
                    ).length;
                    return (
                      <Badge key={skill} variant="learn">
                        {label}
                        {skillMods.length > 0
                          ? ` ${skillDone}/${skillMods.length}`
                          : ""}
                      </Badge>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Diagnóstico Inicial de Competencias (Línea Base) */}
            <CompetencyDiagnosticCard
              track={selectedTrack}
              diagnostic={trackCompState?.diagnostic ?? null}
              onSaveDiagnostic={(record) =>
                onUpdateLearning((prev) => {
                  const curr =
                    prev.competencyStateByTrack?.[selectedTrack.id] ??
                    createEmptyTrackCompetencyState(selectedTrack.id);
                  return {
                    ...prev,
                    competencyStateByTrack: {
                      ...(prev.competencyStateByTrack ?? {}),
                      [selectedTrack.id]: {
                        ...curr,
                        diagnostic: record,
                      },
                    },
                  };
                })
              }
            />

            {/* Dashboard de Competencias 3D (Knowledge / Skills / Professional) */}
            <Competency3dDashboard
              track={selectedTrack}
              trackState={learning.competency3dByTrack?.[selectedTrack.id]}
              legacyMasteredModuleIds={masteredIds}
              onUpdateTrackState={(next3d) =>
                onUpdateLearning((prev) => ({
                  ...prev,
                  competency3dByTrack: {
                    ...(prev.competency3dByTrack ?? {}),
                    [selectedTrack.id]: next3d,
                  },
                }))
              }
              onSelectModule={(modId) => selectModule(modId)}
            />

            {/* Diagnóstico de Nivel por Track */}
            {selectedTrack.diagnosticQuestions.length > 0 && (
              <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                <summary className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--ink-primary)] cursor-pointer list-none">
                  <span>
                    Diagnóstico de Nivel ({selectedTrack.diagnosticQuestions.length} preguntas)
                  </span>
                  <ChevronDown className="h-4 w-4 text-[var(--ink-secondary)]" />
                </summary>
                <div className="mt-3 space-y-2.5">
                  {selectedTrack.diagnosticQuestions.map((dq, idx) => (
                    <div
                      key={dq.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <Badge variant="learn">
                          {dq.levelCode} · #{idx + 1}
                        </Badge>
                        <span className="text-xs font-semibold text-[var(--ink-primary)]">
                          {dq.topic}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                        {dq.prompt}
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleSendEnglishMapToSrs({
                            trackId: selectedTrack.id,
                            mapId: dq.id,
                            mapTitle: `Diagnóstico · ${dq.topic}`,
                            front: dq.prompt,
                            back: `Revisar nivel ${dq.levelCode} (${dq.topic}) en ${selectedTrack.title}.`,
                          })
                        }
                      >
                        Enviar pregunta a SRS (Caja 1)
                      </Button>
                    </div>
                  ))}
                </div>
              </details>
            )}
            {isEnglishTrack ? (
              <Tabs defaultValue="cefr" className="space-y-5">
                <TabsList className="flex-wrap">
                  <TabsTrigger value="cefr">
                    Currículo A1–C2 (Completo)
                  </TabsTrigger>
                  <TabsTrigger value="b2c1">
                    Programa B2→C1 (8 Habilidades)
                  </TabsTrigger>
                  <TabsTrigger value="maps">
                    Mapas Visuales ({englishImmersionMaps.length})
                  </TabsTrigger>
                  <TabsTrigger value="interview">
                    Interview Playbook (C1)
                  </TabsTrigger>
                  <TabsTrigger value="modules">
                    Lecciones QA ({allModules.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="cefr">
                  <EnglishCefrCurriculumView
                    srsCards={learning.trackSrsCards}
                    onSendToSrs={handleSendEnglishMapToSrs}
                  />
                </TabsContent>

                <TabsContent value="b2c1">
                  <EnglishAdaptiveProgramView
                    state={
                      learning.englishAdaptiveState ??
                      createDefaultEnglishAdaptiveState()
                    }
                    onUpdateState={(nextAdaptive) =>
                      onUpdateLearning((prev) => ({
                        ...prev,
                        englishAdaptiveState: nextAdaptive,
                      }))
                    }
                    srsCards={learning.trackSrsCards ?? []}
                    onSendToSrs={handleSendEnglishMapToSrs}
                  />
                </TabsContent>

                <TabsContent value="maps" className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Filtrar mapas por nivel CEFR"
                    >
                      {(["all", "B1", "B2", "C1"] as const).map((lvl) => {
                        const count =
                          lvl === "all"
                            ? englishImmersionMaps.length
                            : englishImmersionMaps.filter(
                                (m) => m.level === lvl
                              ).length;
                        const active = englishMapLevel === lvl;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setEnglishMapLevel(lvl)}
                            className={`min-h-[38px] rounded-xl border px-3.5 text-xs font-semibold transition cursor-pointer ${
                              active
                                ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                                : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                            }`}
                          >
                            {lvl === "all" ? `Todos (${count})` : `${lvl} (${count})`}
                          </button>
                        );
                      })}
                    </div>
                    <Badge variant="learn">
                      {completedEnglishTasks}/{totalEnglishTasks} micro-tareas
                    </Badge>
                  </div>

                  <div className="space-y-6">
                    {visibleEnglishMaps.map((map) => (
                      <EnglishVisualMapCard
                        key={map.id}
                        map={map}
                        completedTasks={immersionTasks}
                        onToggleTask={toggleEnglishImmersionTask}
                        alreadyInSrs={hasMatchingMapSrsCard(
                          learning.trackSrsCards,
                          {
                            trackId: "english-progressive",
                            mapId: map.id,
                            front: map.miniDrill.srsPrompt,
                          }
                        )}
                        onSendToSrs={handleSendEnglishMapToSrs}
                      />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="interview">
                  <QaInterviewPlaybookView
                    srsCards={learning.trackSrsCards}
                    checklist={learning.interviewChecklist ?? {}}
                    onToggleChecklist={toggleInterviewChecklistItem}
                    onSendToSrs={handleSendEnglishMapToSrs}
                  />
                </TabsContent>

                <TabsContent value="modules">{trackLevelsContent}</TabsContent>
              </Tabs>
            ) : trackVisualMaps.length > 0 ? (
              <Tabs
                key={selectedTrack.id}
                defaultValue="modules"
                className="space-y-5"
              >
                <TabsList>
                  <TabsTrigger value="modules">
                    Módulos del track ({allModules.length})
                  </TabsTrigger>
                  <TabsTrigger value="maps">
                    Mapas Visuales e Inmersión ({trackVisualMaps.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="modules">{trackLevelsContent}</TabsContent>

                <TabsContent value="maps" className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      className="flex flex-wrap gap-2"
                      role="group"
                      aria-label="Filtrar mapas por nivel"
                    >
                      {(["all", ...trackMapLevels] as const).map((lvl) => {
                        const count =
                          lvl === "all"
                            ? trackVisualMaps.length
                            : trackVisualMaps.filter((m) => m.level === lvl)
                                .length;
                        const active = activeTrackMapLevel === lvl;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => setTrackMapLevel(lvl)}
                            className={`min-h-[38px] rounded-xl border px-3.5 text-xs font-semibold transition cursor-pointer ${
                              active
                                ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                                : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                            }`}
                          >
                            {lvl === "all"
                              ? `Todos (${count})`
                              : `${lvl} (${count})`}
                          </button>
                        );
                      })}
                    </div>
                    <Badge variant="learn">
                      {completedTrackMapTasks}/{totalTrackMapTasks} micro-tareas
                    </Badge>
                  </div>

                  <div className="space-y-6">
                    {visibleTrackMaps.map((map) => (
                      <TrackVisualMapCard
                        key={map.id}
                        map={map}
                        completedTasks={trackImmersionTasks}
                        onToggleTask={toggleTrackImmersionTask}
                        alreadyInSrs={hasMatchingMapSrsCard(
                          learning.trackSrsCards,
                          {
                            trackId: map.trackId,
                            mapId: map.id,
                            front: map.miniDrill.srsPrompt,
                          }
                        )}
                        onSendToSrs={handleSendEnglishMapToSrs}
                      />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              trackLevelsContent
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  // --- SECTION: TECHNICAL PLAYBOOKS (Rendered Markdown + JetBrains Mono CLI) ---
  if (section === "playbooks") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
              Aprender · Base de conocimiento
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
              Playbooks Técnicos
            </h2>
          </div>
          <Button variant="learn" onClick={() => setPlaybookModalOpen(true)}>
            <Plus className="h-4 w-4" />
            Nuevo playbook
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 space-y-2">
            {playbooks.map((pb) => {
              const active = pb.id === selectedPlaybook?.id;
              return (
                <button
                  key={pb.id}
                  type="button"
                  onClick={() => setSelectedPlaybookId(pb.id)}
                  className={`w-full min-h-[56px] text-left rounded-2xl border p-4 transition cursor-pointer ${
                    active
                      ? "border-[var(--accent-learn)] bg-[var(--accent-learn-soft)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-muted)]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="learn">{pb.category}</Badge>
                    {pb.isCustom && <Badge variant="amber">Propio</Badge>}
                  </div>
                  <p className="font-semibold text-sm text-[var(--ink-primary)] mt-2">
                    {pb.title}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] mt-0.5 line-clamp-1">
                    {pb.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedPlaybook && (
            <Card className="lg:col-span-8">
              <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="learn">{selectedPlaybook.category}</Badge>
                    {selectedPlaybook.tags.slice(0, 3).map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                  <CardTitle className="font-editorial text-2xl mt-2 flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-[var(--accent-learn-ink)] shrink-0" />
                    {selectedPlaybook.title}
                  </CardTitle>
                  <CardDescription>{selectedPlaybook.subtitle}</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onCreateCornell({
                      linkType: "playbook",
                      linkId: selectedPlaybook.id,
                      linkLabel: selectedPlaybook.title,
                    })
                  }
                >
                  <NotebookPen className="h-4 w-4" />
                  Nota Cornell
                </Button>
              </CardHeader>

              <CardContent className="space-y-5">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                  <PlaybookMarkdown content={selectedPlaybook.contentMarkdown} />
                </div>

                {selectedPlaybook.commands &&
                  selectedPlaybook.commands.length > 0 && (
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5" />
                        Comandos rápidos
                      </p>
                      {selectedPlaybook.commands.map((cmd) => (
                        <div
                          key={cmd.command}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--code-bg)] text-[var(--code-ink)] p-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs opacity-70">{cmd.label}</p>
                            <code className="font-mono-code text-xs sm:text-sm text-emerald-300 break-all block mt-0.5">
                              {cmd.command}
                            </code>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyCommand(cmd.command)}
                            aria-label={`Copiar ${cmd.label}`}
                            className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer transition"
                          >
                            {copiedCommand === cmd.command ? (
                              <Check className="h-4 w-4 text-emerald-300" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
              </CardContent>
            </Card>
          )}
        </div>

        <Dialog open={playbookModalOpen} onOpenChange={setPlaybookModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo playbook técnico</DialogTitle>
              <DialogDescription>
                Guarda soluciones reutilizables en Markdown (sin datos de
                clientes).
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreatePlaybook} className="space-y-3">
              <Input
                required
                placeholder="Título (ej: Gradle Wrapper + JDK 21 en CI)"
                value={pbTitle}
                onChange={(e) => setPbTitle(e.target.value)}
              />
              <Input
                placeholder="Subtítulo breve"
                value={pbSubtitle}
                onChange={(e) => setPbSubtitle(e.target.value)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={pbCategory}
                  onChange={(e) =>
                    setPbCategory(e.target.value as PlaybookCategory)
                  }
                  aria-label="Categoría"
                  className="min-h-[44px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-base text-[var(--ink-primary)]"
                >
                  <option value="troubleshooting">Troubleshooting</option>
                  <option value="tooling">Tooling / Setup</option>
                  <option value="copilot">Copilot / IA</option>
                  <option value="architecture">Arquitectura</option>
                  <option value="strategy">Estrategia</option>
                </select>
                <Input
                  placeholder="Etiquetas (coma): Appium, CI"
                  value={pbTags}
                  onChange={(e) => setPbTags(e.target.value)}
                />
              </div>
              <Textarea
                required
                placeholder="Pasos, diagnóstico y solución (soporta Markdown)..."
                value={pbContent}
                onChange={(e) => setPbContent(e.target.value)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  placeholder="Etiqueta del comando (opcional)"
                  value={pbCommandLabel}
                  onChange={(e) => setPbCommandLabel(e.target.value)}
                />
                <Input
                  placeholder="Comando CLI (opcional)"
                  className="font-mono-code"
                  value={pbCommandCode}
                  onChange={(e) => setPbCommandCode(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setPlaybookModalOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" variant="learn">
                  Guardar playbook
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // --- SECTION: LANGUAGES, PODCASTS & SELF-TALK ---
  if (section === "languages") {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
            Aprender · EN · DE · IT · PT
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
            Idiomas y Recursos
          </h2>
        </div>

        <Tabs defaultValue="plan">
          <TabsList>
            <TabsTrigger value="plan">
              <Globe2 className="h-4 w-4" />
              Plan y Guías
            </TabsTrigger>
            <TabsTrigger value="podcasts">Podcasts</TabsTrigger>
            <TabsTrigger value="selftalk">Autodiálogo</TabsTrigger>
          </TabsList>

          <TabsContent value="plan" className="space-y-5">
            <Card>
              <CardHeader>
                <CardTitle>Agenda semanal (1 tap)</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {MULTILINGUAL_WEEKLY_SCHEDULE.map((slot) => {
                  const checked = Boolean(learning.languageHabits[slot.dayKey]);
                  return (
                    <button
                      key={slot.dayKey}
                      type="button"
                      onClick={() =>
                        onUpdateLearning((prev) => ({
                          ...prev,
                          languageHabits: {
                            ...prev.languageHabits,
                            [slot.dayKey]: !prev.languageHabits[slot.dayKey],
                          },
                        }))
                      }
                      className={`rounded-2xl border p-3.5 text-left transition cursor-pointer min-h-[96px] ${
                        checked
                          ? "border-[var(--accent-done-border)] bg-[var(--accent-done-soft)]/70"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-muted)]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                          {slot.day}
                        </span>
                        <span>{slot.flag}</span>
                      </div>
                      <p className="font-semibold text-sm text-[var(--ink-primary)] mt-1">
                        {slot.language}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5 line-clamp-2">
                        {slot.focus}
                      </p>
                      <p className="text-xs text-[var(--accent-learn-ink)] mt-1.5 font-medium">
                        {slot.duration} {checked ? "· ✓" : ""}
                      </p>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            {/* 4 Language Guides */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {LANGUAGE_GUIDES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedLangId(g.id)}
                  className={`shrink-0 min-h-[44px] rounded-xl border px-4 text-sm font-medium cursor-pointer transition ${
                    selectedLangGuide.id === g.id
                      ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                      : "bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {g.flag} {g.name} ({g.levelRange})
                </button>
              ))}
            </div>

            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div>
                  <CardTitle className="text-xl">
                    {selectedLangGuide.flag} {selectedLangGuide.name} ·{" "}
                    {selectedLangGuide.levelRange}
                  </CardTitle>
                  <CardDescription>
                    {truncateWords(selectedLangGuide.goal, 20)}
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onCreateCornell({
                      linkType: "language",
                      linkId: selectedLangGuide.id,
                      linkLabel: `Idiomas · ${selectedLangGuide.name}`,
                    })
                  }
                >
                  <NotebookPen className="h-4 w-4" />
                  Nota Cornell
                </Button>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] pb-1">
                    Checklist semanal
                  </p>
                  {selectedLangGuide.weeklyChecklist.slice(0, 5).map((item) => {
                    const checked = Boolean(
                      learning.languageWeeklyChecks[item.id]
                    );
                    return (
                      <label
                        key={item.id}
                        title={item.label}
                        className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] cursor-pointer min-h-[44px]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            onUpdateLearning((prev) => ({
                              ...prev,
                              languageWeeklyChecks: {
                                ...prev.languageWeeklyChecks,
                                [item.id]: !prev.languageWeeklyChecks[item.id],
                              },
                            }))
                          }
                          className="h-5 w-5 shrink-0 accent-[var(--accent-learn)]"
                        />
                        <span
                          className={
                            checked
                              ? "line-through text-[var(--ink-secondary)]"
                              : ""
                          }
                        >
                          {truncateWords(item.label, 12)}
                        </span>
                      </label>
                    );
                  })}

                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] pt-4 pb-1">
                    Recursos oficiales
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedLangGuide.websites.map((site) => (
                      <a
                        key={site.url}
                        href={site.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--accent-learn-border)] bg-[var(--accent-learn-soft)] px-3.5 text-xs font-medium text-[var(--accent-learn-ink)] hover:opacity-90"
                      >
                        {site.title}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] pb-1">
                    Hitos multilingües
                  </p>
                  {MULTILINGUAL_MILESTONES.map((ms) => {
                    const done = Boolean(learning.languageMilestones[ms.id]);
                    return (
                      <label
                        key={ms.id}
                        title={ms.label}
                        className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] cursor-pointer min-h-[44px]"
                      >
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() =>
                            onUpdateLearning((prev) => ({
                              ...prev,
                              languageMilestones: {
                                ...prev.languageMilestones,
                                [ms.id]: !prev.languageMilestones[ms.id],
                              },
                            }))
                          }
                          className="h-5 w-5 shrink-0 accent-[var(--accent-learn)]"
                        />
                        <span
                          className={
                            done
                              ? "line-through text-[var(--ink-secondary)]"
                              : ""
                          }
                        >
                          {truncateWords(ms.label, 12)}
                        </span>
                      </label>
                    );
                  })}
                  <div className="rounded-xl bg-[var(--bg-muted)] border border-[var(--border-subtle)] p-3.5 text-xs text-[var(--ink-secondary)] space-y-1 mt-3">
                    {MULTILINGUAL_TIPS.slice(0, 3).map((tip) => (
                      <p key={tip}>• {tip}</p>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="podcasts" className="space-y-4">
            <div className="flex justify-end">
              <Button
                variant={onlyFavoritePodcasts ? "learn" : "outline"}
                size="sm"
                onClick={() => setOnlyFavoritePodcasts((v) => !v)}
              >
                <Heart className="h-4 w-4" />
                {onlyFavoritePodcasts ? "Favoritos" : "Solo favoritos"} (
                {learning.podcastFavorites.length})
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PODCAST_LIBRARY.map((cat) => {
                const items = onlyFavoritePodcasts
                  ? cat.items.filter((i) =>
                      learning.podcastFavorites.includes(i.id)
                    )
                  : cat.items;
                if (items.length === 0) return null;
                return (
                  <Card key={cat.id}>
                    <CardHeader>
                      <CardTitle>{cat.title}</CardTitle>
                      <CardDescription>{cat.subtitle}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {items.map((item) => {
                        const fav = learning.podcastFavorites.includes(item.id);
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[var(--ink-primary)] truncate">
                                {item.title}
                              </p>
                              <p className="text-xs text-[var(--ink-secondary)] truncate mt-0.5">
                                {item.note} · {item.format}
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label={`Marcar favorito ${item.title}`}
                              onClick={() =>
                                onUpdateLearning((prev) => ({
                                  ...prev,
                                  podcastFavorites: fav
                                    ? prev.podcastFavorites.filter(
                                        (id) => id !== item.id
                                      )
                                    : [...prev.podcastFavorites, item.id],
                                }))
                              }
                              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl hover:bg-[var(--bg-muted)] cursor-pointer"
                            >
                              <Heart
                                className={`h-4 w-4 ${
                                  fav
                                    ? "fill-rose-600 text-rose-600"
                                    : "text-[var(--ink-secondary)]"
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent
            value="selftalk"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {SELF_TALK_PHASES.map((phase) => (
              <Card key={phase.id}>
                <CardHeader>
                  <Badge variant="learn" className="w-fit">
                    {phase.phase}
                  </Badge>
                  <CardTitle className="mt-1.5 text-base">
                    {phase.objective}
                  </CardTitle>
                  {phase.breathingTip && (
                    <CardDescription>{phase.breathingTip}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5 text-base font-editorial text-[var(--ink-primary)]">
                    {phase.mantras.map((m) => (
                      <li
                        key={m}
                        className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3 italic leading-relaxed"
                      >
                        «{m}»
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  // --- SECTION: LEADERSHIP (5 DEDUPLICATED COMPETENCIES) ---
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
          Aprender · 5 Competencias
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
          Liderazgo y Desarrollo
        </h2>
        <p className="text-sm text-[var(--ink-secondary)] mt-1 max-w-prose">
          {truncateWords(LEADERSHIP_PURPOSE, 24)}
        </p>
      </div>

      {/* Monthly Theme + Habits */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-[var(--accent-learn-ink)]" />
            Enfoque mensual y reflexión dominical
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {LEADERSHIP_COMPETENCIES.map((comp) => {
                const active = learning.leadershipMonthlyThemeId === comp.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() =>
                      onUpdateLearning((prev) => ({
                        ...prev,
                        leadershipMonthlyThemeId: comp.id,
                      }))
                    }
                    className={`min-h-[44px] rounded-xl border px-3.5 text-sm font-medium cursor-pointer transition ${
                      active
                        ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                        : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]"
                    }`}
                  >
                    {comp.number}. {comp.title}
                  </button>
                );
              })}
            </div>
            <ul className="space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
              {LEADERSHIP_INTEGRATION_HABITS.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSaveLeadershipReflection}
            className="space-y-2.5"
          >
            <Input
              placeholder="¿Qué competencia apliqué esta semana?"
              value={reflApplied}
              onChange={(e) => setReflApplied(e.target.value)}
            />
            <Input
              placeholder="¿Cuál quiero fortalecer la próxima?"
              value={reflStrengthen}
              onChange={(e) => setReflStrengthen(e.target.value)}
            />
            <Button type="submit" variant="learn" size="sm">
              Guardar reflexión
            </Button>
            {learning.leadershipReflections.length > 0 && (
              <div className="space-y-1.5 pt-2 max-h-32 overflow-y-auto">
                {learning.leadershipReflections.slice(0, 3).map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-2.5 text-xs text-[var(--ink-primary)]"
                  >
                    <span className="font-semibold">{r.date}:</span> {r.applied}{" "}
                    {r.toStrengthen ? `· Fortalecer: ${r.toStrengthen}` : ""}
                  </div>
                ))}
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {/* 5 Competency Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LEADERSHIP_COMPETENCIES.map((comp) => (
          <Card key={comp.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-2">
              <div>
                <Badge variant="learn">Competencia {comp.number}</Badge>
                <CardTitle className="mt-1.5 text-lg">{comp.title}</CardTitle>
                <CardDescription>
                  {truncateWords(comp.objective, 20)}
                </CardDescription>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  onCreateCornell({
                    linkType: "leadership",
                    linkId: comp.id,
                    linkLabel: `Liderazgo · ${comp.title}`,
                  })
                }
              >
                <NotebookPen className="h-4 w-4" />
                Cornell
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] mb-1">
                  Microacciones
                </p>
                {comp.microActions.slice(0, 5).map((act) => {
                  const checked = Boolean(
                    learning.leadershipCheckedItems[act.id]
                  );
                  return (
                    <label
                      key={act.id}
                      title={act.label}
                      className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] cursor-pointer min-h-[44px]"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          onUpdateLearning((prev) => ({
                            ...prev,
                            leadershipCheckedItems: {
                              ...prev.leadershipCheckedItems,
                              [act.id]: !prev.leadershipCheckedItems[act.id],
                            },
                          }))
                        }
                        className="h-5 w-5 shrink-0 accent-[var(--accent-learn)]"
                      />
                      <span
                        className={
                          checked
                            ? "line-through text-[var(--ink-secondary)]"
                            : ""
                        }
                      >
                        {truncateWords(act.label, 12)}
                      </span>
                    </label>
                  );
                })}
              </div>

              <details className="pt-2 border-t border-[var(--border-subtle)] group">
                <summary className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[var(--accent-learn-ink)] cursor-pointer list-none">
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  Libros y charlas TED ({comp.books.length + comp.tedTalks.length})
                </summary>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                  <div>
                    <p className="font-semibold text-[var(--ink-primary)] mb-1">
                      Libros
                    </p>
                    <ul className="space-y-1 text-[var(--ink-secondary)]">
                      {comp.books.map((b) => (
                        <li key={b.id}>
                          • {b.label}
                          {b.authorOrDetail ? ` (${b.authorOrDetail})` : ""}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--ink-primary)] mb-1">
                      Charlas TED
                    </p>
                    <ul className="space-y-1">
                      {comp.tedTalks.map((t) => (
                        <li key={t.id}>
                          {t.url ? (
                            <a
                              href={t.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex min-h-[36px] items-center gap-1 text-[var(--accent-learn-ink)] hover:underline"
                            >
                              {t.label}
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            </a>
                          ) : (
                            t.label
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
