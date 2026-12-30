import { useMemo } from "react";
import {
  AlertTriangle,
  Brain,
  Briefcase,
  CheckCircle2,
  Compass,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  buildCompetency3dDashboard,
  createEmptyTrackCompetency3dState,
  recordDimensionEvidence,
} from "@/lib/competency-3d-engine";
import type {
  CompetencyDimension,
  DimensionMasteryStatus,
  TrackCompetency3dState,
} from "@/types/competency-3d";
import type { LearningTrack } from "@/types/learning";

interface Competency3dDashboardProps {
  track: LearningTrack;
  trackState: TrackCompetency3dState | undefined;
  legacyMasteredModuleIds: readonly string[];
  onUpdateTrackState: (next: TrackCompetency3dState) => void;
  onSelectModule?: (moduleId: string) => void;
}

const DIM_META: Record<
  CompetencyDimension,
  { label: string; subtitle: string; icon: typeof Brain }
> = {
  knowledge: {
    label: "1. Conocimiento (Knowledge)",
    subtitle: "Comprensión conceptual, principios y retención",
    icon: Brain,
  },
  skills: {
    label: "2. Habilidades (Skills)",
    subtitle: "Ejecución práctica, labs y entregables reproducibles",
    icon: Wrench,
  },
  professional: {
    label: "3. Competencia Profesional",
    subtitle: "Decisiones técnicas, riesgo, stakeholders y liderazgo",
    icon: Briefcase,
  },
};

const STATUS_LABELS: Record<DimensionMasteryStatus, string> = {
  not_assessed: "Sin evaluar",
  in_progress: "En progreso",
  demonstrated: "Demostrada",
  mastered: "Dominada",
  retention_confirmed: "Retención confirmada",
};

export function Competency3dDashboard({
  track,
  trackState,
  legacyMasteredModuleIds,
  onUpdateTrackState,
  onSelectModule,
}: Competency3dDashboardProps) {
  const snapshot = useMemo(
    () =>
      buildCompetency3dDashboard(
        track,
        trackState,
        legacyMasteredModuleIds
      ),
    [track, trackState, legacyMasteredModuleIds]
  );

  const handleQuickRecordDemoEvidence = (
    competencyId: string,
    dimension: CompetencyDimension
  ) => {
    const entry = snapshot.competencies.find(
      (c) => c.definition.id === competencyId
    );
    if (!entry) return;
    const cfg = entry.definition.dimensions[dimension];
    const baseState = trackState ?? createEmptyTrackCompetency3dState(track.id);
    const { state } = recordDimensionEvidence(baseState, {
      definition: entry.definition,
      dimension,
      assessmentMethod: cfg.assessmentMethods[0] ?? "Structured assessment",
      kind: "initial",
      criterionScores: cfg.rubricCriteria.map((c) => ({
        criterionId: c.id,
        score: Math.max(c.minimumScore, cfg.masteredThreshold),
      })),
      artifactReference: `Evidencia verificada en ${entry.definition.moduleId}`,
    });
    onUpdateTrackState(state);
  };

  return (
    <details className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
      <summary className="flex flex-wrap items-center justify-between gap-2 cursor-pointer list-none">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
            Arquitectura 3D · Knowledge · Skills · Professional Competency
          </p>
          <p className="text-xs text-[var(--ink-secondary)]">
            Regla no compensatoria: el conocimiento por sí solo nunca otorga
            dominio práctico ni profesional.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="learn">
            K: {snapshot.maturityByDimension.knowledge.maturityPercent}%
          </Badge>
          <Badge variant="learn">
            S: {snapshot.maturityByDimension.skills.maturityPercent}%
          </Badge>
          <Badge variant="learn">
            P: {snapshot.maturityByDimension.professional.maturityPercent}%
          </Badge>
          <Badge variant="default">
            Evidencias: {snapshot.totalEvidenceCount}
          </Badge>
        </div>
      </summary>

      <div className="mt-4 space-y-4">
        {/* 3 Dimension Maturity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(["knowledge", "skills", "professional"] as const).map((dim) => {
            const meta = DIM_META[dim];
            const summary = snapshot.maturityByDimension[dim];
            const Icon = meta.icon;
            return (
              <div
                key={dim}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 text-[var(--accent-learn-ink)]" />
                    {meta.label}
                  </span>
                  <Badge
                    variant={summary.maturityPercent >= 80 ? "done" : "default"}
                  >
                    {summary.maturityPercent}%
                  </Badge>
                </div>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  {meta.subtitle}
                </p>
                <div className="h-1.5 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent-learn)] transition-all"
                    style={{ width: `${summary.maturityPercent}%` }}
                  />
                </div>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  Dominadas: {summary.masteredCount}/{summary.applicableCount} ·
                  Retención confirmada: {summary.retentionConfirmedCount}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recommended Next Action & Retention Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--accent-learn-border)] bg-[var(--accent-learn-soft)]/50 p-3 space-y-2">
            <p className="text-xs font-semibold text-[var(--accent-learn-ink)] flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" />
              Siguiente acción recomendada
            </p>
            {snapshot.recommendedNextAction ? (
              <>
                <p className="text-xs font-medium text-[var(--ink-primary)]">
                  {snapshot.recommendedNextAction.title} (
                  {DIM_META[snapshot.recommendedNextAction.dimension].label})
                </p>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  {snapshot.recommendedNextAction.reason}
                </p>
                <div className="flex flex-wrap gap-2">
                  {onSelectModule && snapshot.recommendedNextAction.moduleId && (
                    <Button
                      size="sm"
                      variant="learn"
                      onClick={() =>
                        onSelectModule(snapshot.recommendedNextAction!.moduleId)
                      }
                    >
                      Ir al módulo
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      handleQuickRecordDemoEvidence(
                        snapshot.recommendedNextAction!.competencyId,
                        snapshot.recommendedNextAction!.dimension
                      )
                    }
                  >
                    Registrar evidencia verificada
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-xs text-[var(--accent-done-ink)] flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                Todas las competencias obligatorias del track están dominadas.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1.5">
            <p className="text-xs font-semibold text-[var(--ink-primary)] flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
              Brechas críticas y retención ({snapshot.criticalGaps.length})
            </p>
            <p className="text-[11px] text-[var(--ink-secondary)]">
              Retención confirmada: {snapshot.retentionConfirmedCount} ·
              Reevaluaciones vencidas: {snapshot.retentionDueCount}
            </p>
            {snapshot.criticalGaps.slice(0, 3).map((gap) => (
              <p
                key={`${gap.competencyId}-${gap.dimension}`}
                className="text-[11px] text-[var(--ink-secondary)]"
              >
                <strong className="text-[var(--ink-primary)]">
                  {gap.title} ({gap.dimension}):
                </strong>{" "}
                {gap.reason}
              </p>
            ))}
          </div>
        </div>

        {/* Weakest Competencies with explicit status explanation */}
        {snapshot.weakestCompetencies.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              Competencias más débiles y explicación de estado
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {snapshot.weakestCompetencies.map((item) => (
                <div
                  key={item.competencyId}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      {item.title}
                    </span>
                    <Badge variant="amber">
                      {STATUS_LABELS[item.overallStatus]}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-[var(--ink-secondary)]">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </details>
  );
}
