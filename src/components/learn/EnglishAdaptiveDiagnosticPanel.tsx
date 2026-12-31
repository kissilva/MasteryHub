import { useMemo, useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  History,
  Info,
  Mic,
  Volume2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  applyDiagnosticSessionToAdaptiveState,
  DIAGNOSTIC_CORE_SKILLS,
  DIAGNOSTIC_OFFICIAL_DISCLAIMER,
  DIAGNOSTIC_SKILL_LABELS,
  evaluateDiagnosticAnswer,
  finalizeDiagnosticSession,
  getNextAdaptiveItem,
  type AdaptiveDiagnosticItem,
  type AdaptiveDiagnosticSession,
  type DiagnosticSkillKey,
  type EvaluatedDiagnosticAnswer,
} from "@/lib/english-adaptive-diagnostic";
import type { EnglishAdaptiveState } from "@/tracks/english-b2-c1-program";

interface EnglishAdaptiveDiagnosticPanelProps {
  state: EnglishAdaptiveState;
  onUpdateState: (next: EnglishAdaptiveState) => void;
}

export function EnglishAdaptiveDiagnosticPanel({
  state,
  onUpdateState,
}: EnglishAdaptiveDiagnosticPanelProps) {
  const [selectedSkills, setSelectedSkills] = useState<DiagnosticSkillKey[]>([
    ...DIAGNOSTIC_CORE_SKILLS,
  ]);
  const [activeQueue, setActiveQueue] = useState<DiagnosticSkillKey[] | null>(
    null
  );
  const [queueIndex, setQueueIndex] = useState(0);
  const [answers, setAnswers] = useState<EvaluatedDiagnosticAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [openDraft, setOpenDraft] = useState("");
  const [spokenAloud, setSpokenAloud] = useState(true);
  const [lastSubmittedItem, setLastSubmittedItem] = useState<{
    item: AdaptiveDiagnosticItem;
    evaluation: EvaluatedDiagnosticAnswer;
  } | null>(null);
  const [latestSession, setLatestSession] =
    useState<AdaptiveDiagnosticSession | null>(
      state.diagnosticHistory?.[0] ?? null
    );

  const currentSkill = activeQueue ? activeQueue[queueIndex] ?? null : null;

  const currentItem = useMemo(() => {
    if (!currentSkill) return null;
    const answersForSkill = answers.filter((a) => a.skill === currentSkill);
    return getNextAdaptiveItem(currentSkill, answersForSkill);
  }, [currentSkill, answers]);

  const speakAudio = (text: string, accent: "en-US" | "en-GB" = "en-US") => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const toggleSkillSelection = (skill: DiagnosticSkillKey) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.length > 1
          ? prev.filter((s) => s !== skill)
          : prev
        : [...prev, skill]
    );
  };

  const startDiagnostic = (skills: DiagnosticSkillKey[]) => {
    if (skills.length === 0) return;
    setActiveQueue([...skills]);
    setQueueIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setOpenDraft("");
    setSpokenAloud(true);
    setLastSubmittedItem(null);
  };

  const handleSubmitCurrentItem = () => {
    if (!currentItem || !activeQueue || !currentSkill) return;

    const evaluated = evaluateDiagnosticAnswer(currentItem, {
      itemId: currentItem.id,
      selectedOptionIndex: selectedOption ?? undefined,
      openResponseText: openDraft,
      spokenAloud,
    });

    const nextAnswers = [...answers, evaluated];
    setAnswers(nextAnswers);
    setLastSubmittedItem({ item: currentItem, evaluation: evaluated });
    setSelectedOption(null);
    setOpenDraft("");

    // Check if the current skill has another adaptive step
    const answersForSkill = nextAnswers.filter((a) => a.skill === currentSkill);
    const nextItem = getNextAdaptiveItem(currentSkill, answersForSkill);
    if (!nextItem) {
      if (queueIndex + 1 < activeQueue.length) {
        setQueueIndex((idx) => idx + 1);
      } else {
        const session = finalizeDiagnosticSession(nextAnswers);
        setLatestSession(session);
        onUpdateState(applyDiagnosticSessionToAdaptiveState(state, session));
        setActiveQueue(null);
      }
    }
  };

  const canSubmit =
    currentItem !== null &&
    (currentItem.kind === "open_production"
      ? openDraft.trim().length >= 10
      : selectedOption !== null);

  const history = state.diagnosticHistory ?? [];

  return (
    <Card className="border-[var(--accent-learn)]/35">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-[var(--accent-learn-ink)]" />
            Diagnóstico Adaptativo Multidimensional (A2–C1)
          </CardTitle>
          <Badge variant="learn">
            {history.length > 0
              ? `${history.length} diagnóstico(s) guardado(s)`
              : "Sin asumir nivel A2"}
          </Badge>
        </div>
        <CardDescription>
          Evalúa independientemente Grammar, Vocabulary, Reading, Listening (sin
          transcripción inicial), Writing y Speaking en contextos de QA Mobile y
          vida cotidiana.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Non-certification disclaimer */}
        <div className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-[11px] text-[var(--ink-secondary)]">
          <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[var(--accent-learn-ink)]" />
          <span>{DIAGNOSTIC_OFFICIAL_DISCLAIMER}</span>
        </div>

        {/* Mode launcher when idle */}
        {!activeQueue && (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {DIAGNOSTIC_CORE_SKILLS.map((skill) => {
                const active = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkillSelection(skill)}
                    className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                        : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-subtle)]"
                    }`}
                  >
                    {DIAGNOSTIC_SKILL_LABELS[skill]}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                onClick={() => startDiagnostic([...DIAGNOSTIC_CORE_SKILLS])}
              >
                Iniciar diagnóstico completo (6 habilidades)
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => startDiagnostic(selectedSkills)}
              >
                Diagnóstico parcial ({selectedSkills.length} seleccionada
                {selectedSkills.length > 1 ? "s" : ""})
              </Button>
            </div>
          </div>
        )}

        {/* Active adaptive item runner */}
        {activeQueue && currentItem && currentSkill && (
          <div className="rounded-xl border border-[var(--accent-learn)]/40 bg-[var(--bg-canvas)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="learn">
                  {DIAGNOSTIC_SKILL_LABELS[currentSkill]} ({queueIndex + 1}/
                  {activeQueue.length})
                </Badge>
                <Badge variant="default">Dificultad: {currentItem.level}</Badge>
                <Badge variant="default">{currentItem.contextLabel}</Badge>
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setActiveQueue(null)}
              >
                Pausar
              </Button>
            </div>

            {currentItem.kind === "listening_audio" && currentItem.stimulusText && (
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[var(--ink-secondary)]">
                  Escucha el audio primero (la transcripción se revela solo
                  después de responder).
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    speakAudio(
                      currentItem.stimulusText!,
                      currentItem.audioAccent ?? "en-US"
                    )
                  }
                >
                  <Volume2 className="h-3.5 w-3.5 mr-1.5" />
                  Reproducir audio ({currentItem.audioAccent ?? "en-US"})
                </Button>
              </div>
            )}

            {currentItem.kind !== "listening_audio" &&
              currentItem.stimulusText && (
                <blockquote className="rounded-lg border-l-2 border-[var(--accent-learn)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--ink-primary)] leading-relaxed">
                  {currentItem.stimulusText}
                </blockquote>
              )}

            <p className="text-sm font-medium text-[var(--ink-primary)]">
              {currentItem.prompt}
            </p>

            {currentItem.kind === "open_production" ? (
              <div className="space-y-2">
                <Textarea
                  value={openDraft}
                  onChange={(e) => setOpenDraft(e.target.value)}
                  rows={4}
                  placeholder="Write your response in English (or your exact spoken transcript for Speaking)..."
                />
                {currentItem.skill === "speaking" && (
                  <label className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={spokenAloud}
                      onChange={(e) => setSpokenAloud(e.target.checked)}
                    />
                    <Mic className="h-3.5 w-3.5 text-[var(--accent-learn-ink)]" />
                    Lo produje en voz alta de forma espontánea sin leer.
                  </label>
                )}
              </div>
            ) : (
              <div className="space-y-1.5">
                {currentItem.options?.map((option, idx) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left rounded-lg border p-2.5 text-xs transition cursor-pointer ${
                      selectedOption === idx
                        ? "border-[var(--accent-learn)] bg-[var(--accent-learn)]/10 text-[var(--ink-primary)] font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            <div className="flex justify-end">
              <Button
                type="button"
                size="sm"
                disabled={!canSubmit}
                onClick={handleSubmitCurrentItem}
              >
                Enviar y adaptar siguiente paso
              </Button>
            </div>
          </div>
        )}

        {/* Reveal transcript & immediate feedback for just-submitted item */}
        {lastSubmittedItem && (
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs space-y-1">
            <p className="font-semibold text-[var(--ink-primary)]">
              Último ítem ({lastSubmittedItem.item.level}):{" "}
              {lastSubmittedItem.evaluation.feedback}
            </p>
            {lastSubmittedItem.item.kind === "listening_audio" &&
              lastSubmittedItem.item.stimulusText && (
                <p className="text-[var(--ink-secondary)]">
                  <strong>Transcripción revelada:</strong>{" "}
                  {lastSubmittedItem.item.stimulusText}
                </p>
              )}
          </div>
        )}

        {/* Latest diagnostic multidimensional report */}
        {latestSession && (
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Resultado multidimensional ({latestSession.isPartial ? "Parcial" : "Completo"}) ·{" "}
                {latestSession.completedAt.slice(0, 10)}
              </p>
              {history.length > 1 && (
                <Badge variant="default">
                  <History className="h-3 w-3 mr-1" />
                  {history.length} sesiones en historial
                </Badge>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {latestSession.assessedSkills.map((skill) => {
                const report = latestSession.reports[skill];
                if (!report) return null;
                return (
                  <div
                    key={skill}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-[var(--ink-primary)]">
                        {DIAGNOSTIC_SKILL_LABELS[skill]}
                      </span>
                      <div className="flex items-center gap-1">
                        <Badge variant="learn">
                          {report.estimatedCefrLevel}
                        </Badge>
                        <Badge variant="default">
                          Confianza: {report.confidence} ({report.confidenceScore}%)
                        </Badge>
                      </div>
                    </div>
                    <p className="text-[11px] text-[var(--ink-secondary)]">
                      <strong>Ruta sugerida:</strong>{" "}
                      {report.recommendedPath.join(", ")}
                    </p>
                    {report.gaps.length > 0 && (
                      <p className="text-[11px] text-amber-700 dark:text-amber-400">
                        <strong>Brechas:</strong> {report.gaps.join(" · ")}
                      </p>
                    )}
                    {report.errors.length > 0 && (
                      <p className="text-[11px] text-rose-700 dark:text-rose-400">
                        <strong>Errores:</strong> {report.errors[0]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
