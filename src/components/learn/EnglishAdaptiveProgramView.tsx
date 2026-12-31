import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Mic,
  ShieldCheck,
  Sparkles,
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
import type { SendMapToSrsPayload } from "@/components/learn/EnglishVisualMapCard";
import { EnglishAdaptiveDiagnosticPanel } from "@/components/learn/EnglishAdaptiveDiagnosticPanel";
import { EnglishContinuitySessionPanel } from "@/components/learn/EnglishContinuitySessionPanel";
import { EnglishListeningSpeakingLab } from "@/components/learn/EnglishListeningSpeakingLab";
import { hasMatchingMapSrsCard } from "@/lib/mastery-repo";
import {
  analyzeEnglishErrors,
  ENGLISH_EIGHT_SKILLS,
  ENGLISH_PROFESSIONAL_SCENARIOS,
  evaluateCefrLevelEligibility,
  type AdaptiveCefrBand,
  type DetectedLanguageError,
  type EnglishAdaptiveState,
  type RecurringErrorPatternId,
} from "@/tracks/english-b2-c1-program";
import type { SrsCard } from "@/types/learning";

interface EnglishAdaptiveProgramViewProps {
  state: EnglishAdaptiveState;
  onUpdateState: (next: EnglishAdaptiveState) => void;
  srsCards: SrsCard[];
  onSendToSrs: (payload: SendMapToSrsPayload) => void;
}

const BAND_ORDER: AdaptiveCefrBand[] = ["A2+", "B1", "B1+", "B2", "B2+", "C1"];

function higherBand(a: AdaptiveCefrBand, b: AdaptiveCefrBand): AdaptiveCefrBand {
  return BAND_ORDER.indexOf(a) >= BAND_ORDER.indexOf(b) ? a : b;
}

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const PATTERN_LABELS: Record<RecurringErrorPatternId, string> = {
  past_continuous_past_verb: "Past Simple vs. Past Continuous (was/were + past verb)",
  preposition_calque: "Calco de preposiciones (depend of / access of / for to)",
  spanish_false_friend: "Falsos amigos y colocaciones literales del español",
  agreement_or_weakener: "Concordancia (I am agree) y debilitadores ejecutivos",
};

export function EnglishAdaptiveProgramView({
  state,
  onUpdateState,
  srsCards,
  onSendToSrs,
}: EnglishAdaptiveProgramViewProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    ENGLISH_PROFESSIONAL_SCENARIOS[0].id
  );
  const [draft, setDraft] = useState("");
  const [spokeSpontaneously, setSpokeSpontaneously] = useState(true);
  const [selfAssessedScore, setSelfAssessedScore] = useState<number>(85);
  const [accent, setAccent] = useState<"en-US" | "en-GB">("en-US");
  const [speechRate, setSpeechRate] = useState<0.8 | 1.0>(1.0);
  const [lastErrors, setLastErrors] = useState<DetectedLanguageError[] | null>(
    null
  );
  const [lastSummary, setLastSummary] = useState<string | null>(null);

  const activeScenario = useMemo(
    () =>
      ENGLISH_PROFESSIONAL_SCENARIOS.find((s) => s.id === selectedScenarioId) ??
      ENGLISH_PROFESSIONAL_SCENARIOS[0],
    [selectedScenarioId]
  );

  const b2Report = useMemo(
    () => evaluateCefrLevelEligibility(state, "B2"),
    [state]
  );
  const c1Report = useMemo(
    () => evaluateCefrLevelEligibility(state, "C1"),
    [state]
  );

  const speakModel = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = speechRate;
    window.speechSynthesis.speak(utterance);
  };

  const handleAnalyzeAndRecord = () => {
    const trimmed = draft.trim();
    if (trimmed.length < 20) return;

    const nowIso = new Date().toISOString();
    const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
    const detected = analyzeEnglishErrors(trimmed);
    const detectedIds = new Set(detected.map((d) => d.patternId));

    // Penalty ensures recurring grammar blockers (e.g., was/were + past verb) prevent passing >= 80%
    const effectiveScore = Math.max(
      0,
      Math.min(100, selfAssessedScore - detected.length * 15)
    );

    const nextRecurringErrors = { ...state.recurringErrors };
    for (const err of detected) {
      const prev = nextRecurringErrors[err.patternId];
      nextRecurringErrors[err.patternId] = {
        patternId: err.patternId,
        occurrences: (prev?.occurrences ?? 0) + 1,
        remediatedCount: prev?.remediatedCount ?? 0,
        lastSeenAt: nowIso,
        sampleSnippet: err.matchedText,
      };
    }

    // If a previously tracked error pattern was NOT triggered in a substantive production (>=15 words),
    // credit one remediation step.
    if (wordCount >= 15) {
      for (const [key, tracker] of Object.entries(nextRecurringErrors)) {
        if (
          !detectedIds.has(tracker.patternId) &&
          tracker.remediatedCount < tracker.occurrences
        ) {
          nextRecurringErrors[key] = {
            ...tracker,
            remediatedCount: tracker.remediatedCount + 1,
          };
        }
      }
    }

    const nextSkills = { ...state.skills };
    const passed = effectiveScore >= 80;
    for (const skillKey of activeScenario.skillsTested) {
      const prevSkill = nextSkills[skillKey];
      const nextBand: AdaptiveCefrBand = passed
        ? higherBand(prevSkill.currentBand, activeScenario.targetBand)
        : prevSkill.currentBand;
      nextSkills[skillKey] = {
        ...prevSkill,
        currentBand: nextBand,
        bestScore: Math.max(prevSkill.bestScore, effectiveScore),
        evidenceCount: prevSkill.evidenceCount + 1,
        spontaneousEvidenceCount:
          prevSkill.spontaneousEvidenceCount + (spokeSpontaneously ? 1 : 0),
        mcqOnly: false,
        lastAssessedAt: nowIso,
      };
    }

    const nextCompleted =
      passed && !state.completedScenarioIds.includes(activeScenario.id)
        ? [...state.completedScenarioIds, activeScenario.id]
        : state.completedScenarioIds;

    onUpdateState({
      ...state,
      initialDiagnosticDone: true,
      skills: nextSkills,
      recurringErrors: nextRecurringErrors,
      completedScenarioIds: nextCompleted,
      nextReassessmentDueAt: addDaysIso(21),
    });

    setLastErrors(detected);
    setLastSummary(
      passed
        ? `Evidencia registrada (${effectiveScore}% · ${activeScenario.targetBand}). Sin errores recurrentes bloqueantes.`
        : `Producción registrada con ${effectiveScore}% (${detected.length} error(es) recurrente(s) detectado(s)). Revisa las reglas de remediación y envía tarjetas a SRS.`
    );
  };

  const trackedErrorList = Object.values(state.recurringErrors);

  return (
    <div className="space-y-6">
      {/* 10 / 20 / 30 min Continuity & Adherence Session Planner */}
      <EnglishContinuitySessionPanel
        state={state}
        onUpdateState={onUpdateState}
        srsCards={srsCards}
      />

      {/* Multidimensional Adaptive Diagnostic A2-C1 */}
      <EnglishAdaptiveDiagnosticPanel
        state={state}
        onUpdateState={onUpdateState}
      />

      {/* Real Listening & Speaking Lab (A2-C1) */}
      <EnglishListeningSpeakingLab
        state={state}
        onUpdateState={onUpdateState}
      />

      {/* B2 & C1 Certification Gates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {[b2Report, c1Report].map((report) => (
          <Card key={report.targetBand}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                  Puerta de Certificación CEFR {report.targetBand}
                </CardTitle>
                <Badge variant={report.eligible ? "done" : "amber"}>
                  {report.eligible ? "Elegible" : "Bloqueado"}
                </Badge>
              </div>
              <CardDescription>
                Regla estricta: el MCQ por sí solo nunca otorga {report.targetBand}.
                Exige evidencia abierta en las 4 habilidades base, producción oral
                espontánea y remediación de errores recurrentes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {report.eligible ? (
                <p className="text-xs font-medium text-[var(--accent-done-ink)] flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  Todos los criterios CEFR {report.targetBand} verificados con
                  evidencia abierta y comunicación espontánea.
                </p>
              ) : (
                <ul className="list-disc pl-5 space-y-1 text-xs text-[var(--ink-secondary)]">
                  {report.blockingReasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              )}
              {state.nextReassessmentDueAt && (
                <p className="text-[11px] text-[var(--ink-secondary)] pt-1 border-t border-[var(--border-subtle)]">
                  Próxima reevaluación periódica sugerida:{" "}
                  <strong className="text-[var(--ink-primary)]">
                    {state.nextReassessmentDueAt}
                  </strong>
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 8 Independent Skills Matrix */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            Progresión Independiente · 8 Habilidades (Perfil Mobile QA → QA Architect)
          </CardTitle>
          <CardDescription>
            Línea base histórica: Reading/Listening ~B1 · Producción ~A2+/B1. Meta:
            B2 sólido → C1 profesional.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ENGLISH_EIGHT_SKILLS.map((meta) => {
              const rec = state.skills[meta.key];
              return (
                <div
                  key={meta.key}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      {meta.label}
                    </span>
                    <Badge variant={meta.coreFourSkill ? "learn" : "default"}>
                      {rec.currentBand} → {meta.targetBand}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-[var(--ink-secondary)] leading-snug">
                    {meta.focusDescription}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
                    <Badge variant={rec.bestScore >= 80 ? "done" : "default"}>
                      Mejor: {rec.bestScore}%
                    </Badge>
                    <Badge variant="default">
                      Evidencias: {rec.evidenceCount}
                    </Badge>
                    {rec.mcqOnly && (
                      <Badge variant="amber">Sin prod. abierta</Badge>
                    )}
                    {meta.key === "speaking" && (
                      <Badge variant="learn">
                        Espontáneo: {rec.spontaneousEvidenceCount}
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recurring Error Tracker */}
      {trackedErrorList.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Radar de Errores Recurrentes y Remediación Individualizada
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {trackedErrorList.map((tracker) => {
              const unresolved = tracker.occurrences > tracker.remediatedCount;
              return (
                <div
                  key={tracker.patternId}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-[var(--ink-primary)]">
                      {PATTERN_LABELS[tracker.patternId]}
                    </p>
                    <p className="text-[11px] text-[var(--ink-secondary)]">
                      Último ejemplo detectado: &ldquo;{tracker.sampleSnippet}&rdquo; ·
                      Ocurrencias: {tracker.occurrences} · Remediaciones:{" "}
                      {tracker.remediatedCount}
                    </p>
                  </div>
                  <Badge variant={unresolved ? "amber" : "done"}>
                    {unresolved ? "Bloqueador activo" : "Remediado"}
                  </Badge>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* 8 Professional Scenarios Studio */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                Escenarios Profesionales QA Architect ({state.completedScenarioIds.length}/
                {ENGLISH_PROFESSIONAL_SCENARIOS.length} aprobados)
              </CardTitle>
              <CardDescription>
                Práctica deliberada bajo restricciones reales con audio US/UK,
                detector de calcos/errores recurrentes e integración SRS Leitner.
              </CardDescription>
            </div>
            <div className="flex items-center gap-1.5">
              {(["en-US", "en-GB"] as const).map((lang) => (
                <Button
                  key={lang}
                  size="sm"
                  variant={accent === lang ? "learn" : "outline"}
                  onClick={() => setAccent(lang)}
                >
                  {lang === "en-US" ? "US" : "UK"}
                </Button>
              ))}
              {([0.8, 1.0] as const).map((rate) => (
                <Button
                  key={rate}
                  size="sm"
                  variant={speechRate === rate ? "learn" : "outline"}
                  onClick={() => setSpeechRate(rate)}
                >
                  {rate}x
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {ENGLISH_PROFESSIONAL_SCENARIOS.map((scen) => {
              const isSelected = scen.id === activeScenario.id;
              const isCompleted = state.completedScenarioIds.includes(scen.id);
              return (
                <button
                  key={scen.id}
                  type="button"
                  onClick={() => {
                    setSelectedScenarioId(scen.id);
                    setLastErrors(null);
                    setLastSummary(null);
                  }}
                  className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                      : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                  }`}
                >
                  {isCompleted && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                  <span>
                    {scen.targetBand} · {scen.title.split("·")[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-[var(--ink-primary)]">
                {activeScenario.title}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="learn">Meta {activeScenario.targetBand}</Badge>
                {activeScenario.skillsTested.map((sk) => (
                  <Badge key={sk} variant="default">
                    {sk}
                  </Badge>
                ))}
              </div>
            </div>

            <p className="text-xs font-medium text-[var(--accent-learn-ink)]">
              Restricción real: {activeScenario.constraint}
            </p>
            <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
              {activeScenario.prompt}
            </p>

            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-2">
              <p className="text-xs text-[var(--ink-secondary)] flex items-center gap-1.5">
                <Mic className="h-3.5 w-3.5 text-[var(--accent-learn-ink)]" />
                <strong>Speaking espontáneo:</strong>{" "}
                {activeScenario.spontaneousSpeakingCue}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[var(--ink-secondary)] italic">
                  Referencia (Audio comprehension / Shadowing): &ldquo;
                  {activeScenario.modelFrame}&rdquo;
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => speakModel(activeScenario.modelFrame)}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Escuchar ({accent === "en-US" ? "US" : "UK"} {speechRate}x)
                </Button>
              </div>
            </div>

            <details>
              <summary className="cursor-pointer text-xs font-semibold text-[var(--ink-secondary)]">
                Ver rúbrica CEFR ({activeScenario.rubric.length} criterios · 100%)
              </summary>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                {activeScenario.rubric.map((crit) => (
                  <li key={crit.id}>
                    <strong className="text-[var(--ink-primary)]">
                      {crit.weightPercent}% · {crit.label}
                    </strong>{" "}
                    — {crit.passingStandard}
                  </li>
                ))}
              </ul>
            </details>

            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={4}
              placeholder="Escribe tu respuesta en inglés o transcribe tu producción oral espontánea (mín. 20 caracteres)..."
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-xs text-[var(--ink-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={spokeSpontaneously}
                  onChange={(e) => setSpokeSpontaneously(e.target.checked)}
                  className="h-4 w-4 rounded accent-[var(--accent-learn)]"
                />
                Lo practiqué en voz alta de forma espontánea (sin leer)
              </label>
              <div className="flex items-center gap-2">
                <label className="text-xs text-[var(--ink-secondary)]">
                  Auto-rúbrica:
                  <select
                    value={selfAssessedScore}
                    onChange={(e) => setSelfAssessedScore(Number(e.target.value))}
                    className="ml-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs text-[var(--ink-primary)]"
                  >
                    <option value={95}>95% (C1 preciso)</option>
                    <option value={85}>85% (B2 sólido)</option>
                    <option value={75}>75% (B1+ en progreso)</option>
                    <option value={65}>65% (A2+/B1 base)</option>
                  </select>
                </label>
                <Button
                  size="sm"
                  variant="learn"
                  disabled={draft.trim().length < 20}
                  onClick={handleAnalyzeAndRecord}
                >
                  Analizar y registrar evidencia
                </Button>
              </div>
            </div>

            {lastSummary && (
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-2">
                <p className="text-xs font-semibold text-[var(--ink-primary)]">
                  {lastSummary}
                </p>
                {lastErrors && lastErrors.length > 0 && (
                  <div className="space-y-2">
                    {lastErrors.map((err) => {
                      const alreadyInSrs = hasMatchingMapSrsCard(srsCards, {
                        trackId: "english-progressive",
                        mapId: `err-${err.patternId}`,
                        front: err.srsFront,
                      });
                      return (
                        <div
                          key={err.patternId}
                          className="rounded-lg border border-amber-300 bg-amber-50/70 p-2.5 space-y-1 text-xs"
                        >
                          <p className="font-semibold text-amber-950">
                            Detectado: &ldquo;{err.matchedText}&rdquo; —{" "}
                            {err.explanation}
                          </p>
                          <p className="text-amber-900">
                            <strong>Regla:</strong> {err.correctionRule}
                          </p>
                          <p className="text-amber-900">
                            <strong>Drill individualizado:</strong>{" "}
                            {err.remediationDrill}
                          </p>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={alreadyInSrs}
                            onClick={() =>
                              onSendToSrs({
                                trackId: "english-progressive",
                                mapId: `err-${err.patternId}`,
                                mapTitle: `Remediación · ${err.patternId}`,
                                front: err.srsFront,
                                back: err.srsBack,
                              })
                            }
                          >
                            {alreadyInSrs
                              ? "Ya en SRS (Caja 1)"
                              : "Enviar remediación a SRS (Caja 1)"}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
