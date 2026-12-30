import { useState } from "react";
import { CheckCircle2, ClipboardCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildInitialDiagnosticRecord } from "@/lib/competency-engine";
import type {
  CompetencyDiagnosticRecord,
  LearningTrack,
} from "@/types/learning";

interface CompetencyDiagnosticCardProps {
  track: LearningTrack;
  diagnostic: CompetencyDiagnosticRecord | null;
  onSaveDiagnostic: (record: CompetencyDiagnosticRecord) => void;
}

export function CompetencyDiagnosticCard({
  track,
  diagnostic,
  onSaveDiagnostic,
}: CompetencyDiagnosticCardProps) {
  const [knownText, setKnownText] = useState(
    diagnostic?.knownConcepts.join(", ") ?? ""
  );
  const [gapsText, setGapsText] = useState(
    diagnostic?.knowledgeGaps.join(", ") ?? ""
  );
  const [weaknessesText, setWeaknessesText] = useState(
    diagnostic?.practicalWeaknesses.join(", ") ?? ""
  );
  const [confidence, setConfidence] = useState<1 | 2 | 3 | 4 | 5>(
    diagnostic?.confidenceLevel ?? 3
  );
  const [prevAttempts, setPrevAttempts] = useState<number>(
    diagnostic?.previousAttemptCount ?? 0
  );

  const handleSave = () => {
    const record = buildInitialDiagnosticRecord({
      track,
      knownConcepts: knownText.split(","),
      knowledgeGaps: gapsText.split(","),
      practicalWeaknesses: weaknessesText.split(","),
      confidenceLevel: confidence,
      previousAttemptCount: prevAttempts,
    });
    onSaveDiagnostic(record);
  };

  return (
    <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
      <summary className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[var(--ink-primary)] cursor-pointer list-none">
        <span className="flex items-center gap-2">
          <ClipboardCheck className="h-4 w-4 text-[var(--accent-learn-ink)]" />
          Diagnóstico Inicial de Competencias ({track.title})
        </span>
        {diagnostic ? (
          <Badge variant="done">
            <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
            Completado · Confianza {diagnostic.confidenceLevel}/5
          </Badge>
        ) : (
          <Badge variant="amber">Pendiente</Badge>
        )}
      </summary>

      <div className="mt-3 space-y-3">
        <p className="text-xs text-[var(--ink-secondary)]">
          Registra tu línea base antes de avanzar: conceptos dominados, brechas teóricas, debilidades prácticas, nivel de confianza (1–5) e intentos previos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-[var(--ink-secondary)]">
              Conceptos conocidos (separados por coma)
            </label>
            <Input
              value={knownText}
              onChange={(e) => setKnownText(e.target.value)}
              placeholder="ej. BVA, JSON Schema, Fixtures"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-[var(--ink-secondary)]">
              Brechas de conocimiento
            </label>
            <Input
              value={gapsText}
              onChange={(e) => setGapsText(e.target.value)}
              placeholder="ej. pass^k, data drift, 3-value BVA"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-[var(--ink-secondary)]">
              Debilidades prácticas
            </label>
            <Input
              value={weaknessesText}
              onChange={(e) => setWeaknessesText(e.target.value)}
              placeholder="ej. calibrar LLM-as-a-judge en CI"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-[var(--ink-secondary)]">
                Confianza (1–5)
              </label>
              <select
                value={confidence}
                onChange={(e) =>
                  setConfidence(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
                }
                className="w-full min-h-[40px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs text-[var(--ink-primary)]"
              >
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl} / 5
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-[var(--ink-secondary)]">
                Intentos previos
              </label>
              <Input
                type="number"
                min={0}
                value={prevAttempts}
                onChange={(e) => setPrevAttempts(Number(e.target.value) || 0)}
              />
            </div>
          </div>
        </div>

        <Button size="sm" variant="learn" onClick={handleSave}>
          Guardar diagnóstico inicial
        </Button>
      </div>
    </details>
  );
}
