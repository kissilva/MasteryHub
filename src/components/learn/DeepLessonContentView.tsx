import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaybookMarkdown } from "@/components/learn/PlaybookMarkdown";
import type { SendMapToSrsPayload } from "@/components/learn/EnglishVisualMapCard";
import { hasMatchingMapSrsCard } from "@/lib/mastery-repo";
import type { DeepEducationalContent, SrsCard } from "@/types/learning";

interface DeepLessonContentViewProps {
  trackId: string;
  moduleId: string;
  deep: DeepEducationalContent;
  srsCards?: SrsCard[];
  onSendToSrs?: (payload: SendMapToSrsPayload) => void;
}

const AUTHORITY_LABEL: Record<
  DeepEducationalContent["structuredResources"][number]["authorityLevel"],
  string
> = {
  official_syllabus: "Syllabus Oficial",
  official_standard: "Estándar Oficial",
  supplementary_third_party: "Complementario (Terceros)",
};

export function DeepLessonContentView({
  trackId,
  moduleId,
  deep,
  srsCards = [],
  onSendToSrs,
}: DeepLessonContentViewProps) {
  return (
    <div className="space-y-5">
      {/* Header & Syllabus Traceability */}
      <section className="rounded-xl border border-[var(--accent-learn-border)] bg-[var(--accent-learn-soft)]/40 p-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="learn">Contenido Profundo A–J</Badge>
          <Badge variant="default">LO: {deep.learningObjectiveId}</Badge>
          <Badge variant="default">Nivel: {deep.cognitiveLevel}</Badge>
          <Badge variant={deep.isOfficialSyllabusRequirement ? "done" : "amber"}>
            {deep.isOfficialSyllabusRequirement
              ? "Requisito Oficial Syllabus"
              : "Práctica Complementaria"}
          </Badge>
        </div>
        <p className="text-xs text-[var(--ink-secondary)]">
          <strong>Fuente normativa:</strong> {deep.officialSyllabusSource}
        </p>
      </section>

      {/* A. Learning Context & B. Foundations */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
          <BookOpen className="h-4 w-4" />
          A–B. Contexto, Definición Formal y Fundamentos
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1">
            <p className="font-semibold text-[var(--ink-primary)]">
              ¿Por qué importa y qué problema resuelve?
            </p>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              {deep.learningContext.whyItMatters}{" "}
              {deep.learningContext.problemItSolves}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1">
            <p className="font-semibold text-[var(--ink-primary)]">
              Analogía / Modelo Mental
            </p>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              {deep.foundations.analogyOrMentalModel}
            </p>
          </div>
        </div>
        <div className="space-y-1.5 text-xs text-[var(--ink-primary)] leading-relaxed">
          <p>
            <strong>Definición formal:</strong> {deep.foundations.formalDefinition}
          </p>
          <p>
            <strong>Explicación desde cero:</strong>{" "}
            {deep.foundations.pedagogicalExplanation}
          </p>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[var(--ink-primary)]">
            Terminología Oficial (EN / ES)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {deep.foundations.bilingualTerminology.map((term) => (
              <div
                key={term.en}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 text-xs"
              >
                <p className="font-semibold text-[var(--ink-primary)]">
                  {term.en}{" "}
                  <span className="font-normal text-[var(--ink-secondary)]">
                    · {term.es}
                  </span>
                </p>
                <p className="text-[var(--ink-secondary)] mt-0.5">
                  {term.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C. Detailed Instruction & F. Comparison */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
          <Layers className="h-4 w-4" />
          C & F. Desarrollo Paso a Paso y Tabla Comparativa
        </h4>
        <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[var(--ink-primary)] leading-relaxed">
          {deep.detailedInstruction.stepByStep.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
          <strong>Mecanismos internos:</strong>{" "}
          {deep.detailedInstruction.internalMechanisms}
        </p>
        {deep.comparisonOrVisualMarkdown && (
          <div className="pt-1 overflow-x-auto">
            <PlaybookMarkdown content={deep.comparisonOrVisualMarkdown} />
          </div>
        )}
      </section>

      {/* D. Worked Examples (Basic -> Intermediate -> Advanced) */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
          <Sparkles className="h-4 w-4" />
          D. Ejemplos Resueltos Progresivos ({deep.workedExamples.length})
        </h4>
        <div className="space-y-2.5">
          {deep.workedExamples.map((ex, idx) => (
            <div
              key={`${ex.level}-${idx}`}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5 text-xs"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="learn">{ex.level.toUpperCase()}</Badge>
                <Badge variant="default">{ex.domain}</Badge>
              </div>
              <p className="text-[var(--ink-primary)]">
                <strong>Escenario:</strong> {ex.scenario}
              </p>
              <p className="text-[var(--ink-secondary)]">
                <strong>Razonamiento:</strong> {ex.reasoning}
              </p>
              <p className="text-[var(--accent-done-ink)] font-medium">
                <strong>Solución:</strong> {ex.solution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* E. Misconceptions & Exam Traps */}
      <section className="rounded-xl border border-amber-300/70 bg-amber-50/40 p-4 space-y-2.5">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-950 flex items-center gap-1.5">
          <AlertTriangle className="h-4 w-4" />
          E. Errores Conceptuales Frecuentes y Trampas de Examen
        </h4>
        {deep.misconceptions.map((item) => (
          <div
            key={item.mistake}
            className="rounded-lg border border-amber-200 bg-[var(--bg-canvas)] p-3 space-y-1 text-xs"
          >
            <p className="font-semibold text-[var(--ink-primary)]">
              {item.mistake}
            </p>
            <p className="text-[var(--ink-secondary)]">
              <strong>Por qué ocurre:</strong> {item.whyItHappens}
            </p>
            <p className="text-rose-700">
              <strong>Incorrecto:</strong> {item.incorrectExample}
            </p>
            <p className="text-emerald-700">
              <strong>Corregido:</strong> {item.correctedExample}
            </p>
            {item.examTrapNote && (
              <p className="text-amber-900 font-medium">
                <strong>Trampa de examen:</strong> {item.examTrapNote}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* G. Practical Application (Guided Lab) */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2.5 text-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
          <FlaskConical className="h-4 w-4" />
          G. Laboratorio Guiado: {deep.practicalApplication.title}
        </h4>
        <p className="text-[var(--ink-secondary)]">
          <strong>Setup:</strong> {deep.practicalApplication.environmentSetup}
        </p>
        <pre className="rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3 overflow-x-auto text-[11px]">
          {deep.practicalApplication.commandsOrCode}
        </pre>
        <p className="text-[var(--ink-primary)]">
          <strong>Salida esperada:</strong>{" "}
          {deep.practicalApplication.expectedOutputs}
        </p>
        <div>
          <p className="font-semibold text-[var(--ink-primary)]">Verificación:</p>
          <ul className="list-disc pl-5 text-[var(--ink-secondary)] space-y-0.5">
            {deep.practicalApplication.verificationSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-[var(--ink-primary)]">
            Troubleshooting:
          </p>
          <ul className="list-disc pl-5 text-[var(--ink-secondary)] space-y-0.5">
            {deep.practicalApplication.troubleshooting.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* H. Progressive Exercises (Solutions Hidden by Default) */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4" />
          H–I. Ejercicios Progresivos (Soluciones Ocultas · Práctica vs. Simulacro)
        </h4>
        <div className="space-y-2.5">
          {deep.progressiveExercises.map((ex, idx) => (
            <div
              key={`${ex.tier}-${idx}`}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1.5"
            >
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="learn">{ex.tier.toUpperCase()}</Badge>
                <Badge variant="default">{ex.assessmentRole}</Badge>
              </div>
              <p className="text-[var(--ink-primary)] font-medium">{ex.prompt}</p>
              <p className="text-[var(--ink-secondary)]">
                <strong>Pista:</strong> {ex.hint}
              </p>
              <details>
                <summary className="cursor-pointer font-semibold text-[var(--accent-learn-ink)]">
                  Revelar solución y retroalimentación (después de intentarlo)
                </summary>
                <div className="mt-1.5 space-y-1 pt-1.5 border-t border-[var(--border-subtle)]">
                  <p className="text-[var(--accent-done-ink)]">
                    <strong>Solución:</strong> {ex.hiddenSolution}
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Feedback específico:</strong> {ex.specificFeedback}
                  </p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* J. Consolidation + Structured Resources */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4" />
          J. Consolidación, Active Recall, SRS y Recursos Verificados
        </h4>
        <ul className="list-disc pl-5 text-[var(--ink-primary)] space-y-1">
          {deep.consolidation.essentialSummary.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {onSendToSrs && deep.consolidation.srsCandidates.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <p className="font-semibold text-[var(--ink-primary)]">
              Candidatos SRS (Leitner Caja 1):
            </p>
            <div className="flex flex-wrap gap-2">
              {deep.consolidation.srsCandidates.map((cand, idx) => {
                const exists = hasMatchingMapSrsCard(srsCards, {
                  trackId,
                  mapId: `${moduleId}-srs-${idx}`,
                  front: cand.front,
                });
                return (
                  <Button
                    key={cand.front}
                    size="sm"
                    variant="outline"
                    disabled={exists}
                    onClick={() =>
                      onSendToSrs({
                        trackId,
                        mapId: `${moduleId}-srs-${idx}`,
                        mapTitle: deep.learningObjectiveId,
                        front: cand.front,
                        back: cand.back,
                      })
                    }
                  >
                    {exists ? "Ya en SRS" : `Enviar tarjeta #${idx + 1} a SRS`}
                  </Button>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
          <p className="font-semibold text-[var(--ink-primary)]">
            Registro de Recursos (Oficial vs. Terceros):
          </p>
          <div className="space-y-1.5">
            {deep.structuredResources.map((res) => (
              <div
                key={res.url + res.source}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge
                      variant={
                        res.authorityLevel === "official_syllabus"
                          ? "done"
                          : "default"
                      }
                    >
                      {AUTHORITY_LABEL[res.authorityLevel]}
                    </Badge>
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {res.source} (v{res.version})
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--ink-secondary)]">
                    {res.author} · {res.language} · {res.estimatedMinutes} min ·
                    Validado {res.validatedAt} — {res.recommendationReason}
                  </p>
                </div>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent-learn-ink)] font-medium hover:underline"
                >
                  Abrir <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
