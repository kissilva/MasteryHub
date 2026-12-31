import { useMemo, useState } from "react";
import { CheckCircle2, Clock, PauseCircle, RotateCcw } from "lucide-react";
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
  buildEnglishContinuitySession,
  completeEnglishContinuitySession,
  pauseEnglishSessionWithoutPenalty,
  type EnglishSessionDuration,
} from "@/lib/english-continuity-planner";
import type { EnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import type { SrsCard, TrackProgress } from "@/types/learning";

interface EnglishContinuitySessionPanelProps {
  state: EnglishAdaptiveState;
  onUpdateState: (next: EnglishAdaptiveState) => void;
  srsCards: readonly SrsCard[];
  masteredModuleIds?: readonly string[];
}

export function EnglishContinuitySessionPanel({
  state,
  onUpdateState,
  srsCards,
  masteredModuleIds = [],
}: EnglishContinuitySessionPanelProps) {
  const [duration, setDuration] = useState<EnglishSessionDuration>(
    state.incompleteSession?.durationMinutes ?? 20
  );
  const [completedBlockIds, setCompletedBlockIds] = useState<string[]>(
    state.incompleteSession?.completedBlockIds ?? []
  );

  const syntheticProgress: TrackProgress = useMemo(
    () => ({
      trackId: "english-progressive",
      estimatedLevel: null,
      diagnosticCompleted: state.initialDiagnosticDone,
      diagnosticSummary: null,
      diagnosticScore: null,
      diagnosticLevelBreakdown: [],
      masteredModuleIds: [...masteredModuleIds],
      unlockedModuleIds: [...masteredModuleIds, "eng-b1-0"],
      activeModuleId: state.incompleteSession?.moduleId ?? "eng-b1-0",
      activeRemediation: null,
      srsCards: [...srsCards],
      gapLog: [],
      attemptHistory: [],
      generatedModules: {},
      lastActivityAt: null,
    }),
    [state.initialDiagnosticDone, state.incompleteSession, masteredModuleIds, srsCards]
  );

  const plan = useMemo(
    () =>
      buildEnglishContinuitySession({
        durationMinutes: duration,
        progress: syntheticProgress,
        adaptiveState: state,
        srsCards,
      }),
    [duration, syntheticProgress, state, srsCards]
  );

  const toggleBlock = (blockId: string) => {
    setCompletedBlockIds((prev) =>
      prev.includes(blockId)
        ? prev.filter((id) => id !== blockId)
        : [...prev, blockId]
    );
  };

  const handlePauseWithoutPenalty = () => {
    const usedPromptIds = plan.blocks
      .map((b) => b.exercisePromptId)
      .filter((id): id is string => Boolean(id));
    onUpdateState(
      pauseEnglishSessionWithoutPenalty(state, {
        sessionId:
          state.incompleteSession?.sessionId ??
          `eng-sess-${Date.now().toString(36)}`,
        durationMinutes: duration,
        moduleId: plan.pendingModuleId,
        completedBlockIds,
        usedPromptIds,
        pausedAt: new Date().toISOString(),
      })
    );
  };

  const handleFinishSession = () => {
    setCompletedBlockIds([]);
    onUpdateState(completeEnglishContinuitySession(state));
  };

  return (
    <Card className="border-emerald-500/30">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-4 w-4 text-emerald-600" />
            Sesión de Continuidad A2–C1 (10 / 20 / 30 min)
          </CardTitle>
          <div className="flex items-center gap-1.5">
            {([10, 20, 30] as EnglishSessionDuration[]).map((mins) => (
              <Button
                key={mins}
                type="button"
                size="sm"
                variant={duration === mins ? "default" : "outline"}
                onClick={() => setDuration(mins)}
              >
                {mins} min
              </Button>
            ))}
          </div>
        </div>
        <CardDescription>
          Tema único pendiente: <strong>{plan.pendingModuleId}</strong> —{" "}
          {plan.pendingModuleTitle}. {plan.encouragementNote}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1.5 text-xs">
          <Badge variant="learn">
            Recuperación activa: {plan.activeRecallRatio}% ({plan.activeRecallMinutes}/
            {plan.durationMinutes} min)
          </Badge>
          <Badge variant="default">SRS vencidas: {plan.dueSrsCount}</Badge>
          {plan.resumedFromIncomplete && (
            <Badge variant="done">
              <RotateCcw className="h-3 w-3 mr-1" />
              Sesión recuperada sin penalización
            </Badge>
          )}
        </div>

        {plan.recurringErrorReminders.length > 0 && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-2.5 text-xs text-[var(--ink-primary)]">
            <strong>Recordatorio de errores recurrentes:</strong>{" "}
            {plan.recurringErrorReminders.join(" · ")}
          </div>
        )}

        <div className="space-y-2">
          {plan.blocks.map((block) => {
            const done = completedBlockIds.includes(block.id);
            return (
              <button
                key={block.id}
                type="button"
                onClick={() => toggleBlock(block.id)}
                className={`w-full text-left rounded-xl border p-3 transition cursor-pointer flex items-start justify-between gap-2 ${
                  done
                    ? "border-emerald-500/40 bg-emerald-500/5"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                }`}
              >
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        done ? "text-emerald-600" : "text-[var(--ink-secondary)]"
                      }`}
                    />
                    {block.title}
                  </p>
                  <p className="text-[11px] text-[var(--ink-secondary)]">
                    {block.microObjective}
                  </p>
                </div>
                <Badge variant={block.isActiveRecall ? "learn" : "default"}>
                  {block.minutes} min
                </Badge>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-end gap-2 pt-1">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={handlePauseWithoutPenalty}
          >
            <PauseCircle className="h-3.5 w-3.5 mr-1" />
            Pausar sin penalización
          </Button>
          <Button type="button" size="sm" onClick={handleFinishSession}>
            Completar sesión
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
