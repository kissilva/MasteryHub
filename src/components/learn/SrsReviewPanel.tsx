import { useMemo, useState } from "react";
import { Brain, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTodayIsoDate } from "@/lib/utils";
import {
  LEITNER_INTERVALS_DAYS,
  type GapLogEntry,
  type SrsCard,
} from "@/types/learning";

interface SrsReviewPanelProps {
  cards: SrsCard[];
  gaps: GapLogEntry[];
  onReviewCard: (cardId: string, remembered: boolean) => void;
  onToggleGapResolved: (gapId: string) => void;
}

export function SrsReviewPanel({
  cards,
  gaps,
  onReviewCard,
  onToggleGapResolved,
}: SrsReviewPanelProps) {
  const todayIso = getTodayIsoDate();
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAllCards, setShowAllCards] = useState(false);

  const dueCards = useMemo(
    () => cards.filter((c) => c.nextReviewAt.slice(0, 10) <= todayIso),
    [cards, todayIso]
  );

  const boxCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const card of cards) {
      counts[card.box] = (counts[card.box] ?? 0) + 1;
    }
    return counts;
  }, [cards]);

  const visibleCards = showAllCards ? cards : dueCards;
  const openGaps = gaps.filter((g) => !g.resolved);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
            Sistema Leitner · Intervalos [1, 3, 7, 14, 30] días
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
            Repaso SRS & Registro de Brechas
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={dueCards.length > 0 ? "amber" : "done"}>
            {dueCards.length} pendientes hoy
          </Badge>
          <Badge variant="learn">{cards.length} tarjetas totales</Badge>
        </div>
      </div>

      {/* Distribución de Cajas Leitner */}
      <div className="grid grid-cols-5 gap-2">
        {([1, 2, 3, 4, 5] as const).map((box) => (
          <Card key={box}>
            <CardContent className="p-3 text-center">
              <p className="text-[11px] font-semibold uppercase text-[var(--ink-secondary)]">
                Caja {box}
              </p>
              <p className="text-xl font-bold text-[var(--ink-primary)] mt-0.5">
                {boxCounts[box]}
              </p>
              <p className="text-[10px] text-[var(--ink-secondary)]">
                {LEITNER_INTERVALS_DAYS[box - 1]}d
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cola de Repaso */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Brain className="h-5 w-5 text-[var(--accent-learn-ink)]" />
              {showAllCards ? "Todas las tarjetas SRS" : "Tarjetas para repasar hoy"}
            </CardTitle>
            <CardDescription>
              Intenta recordar antes de revelar. Si aciertas sube de caja; si fallas vuelve a Caja 1.
            </CardDescription>
          </div>
          {cards.length > 0 && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowAllCards((prev) => !prev)}
            >
              {showAllCards
                ? `Ver solo pendientes (${dueCards.length})`
                : `Ver todas (${cards.length})`}
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {visibleCards.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-subtle)] p-6 text-center space-y-1.5">
              <Sparkles className="h-6 w-6 mx-auto text-[var(--accent-done-ink)]" />
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                {cards.length === 0
                  ? "Aún no tienes tarjetas SRS en tu mazo."
                  : "¡Cero tarjetas pendientes por hoy!"}
              </p>
              <p className="text-xs text-[var(--ink-secondary)]">
                Envía tarjetas desde cualquier Mapa Visual, una evaluación reprobada o los aprendizajes de tus libros.
              </p>
            </div>
          ) : (
            visibleCards.map((card) => {
              const revealed = Boolean(revealedIds[card.id]);
              return (
                <div
                  key={card.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="learn">Caja {card.box}</Badge>
                      <Badge variant="default">{card.moduleTitle}</Badge>
                    </div>
                    <span className="text-[11px] text-[var(--ink-secondary)]">
                      Próx. repaso: {card.nextReviewAt.slice(0, 10)} · Repasos:{" "}
                      {card.reviewCount}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[var(--ink-primary)] leading-relaxed">
                    {card.front}
                  </p>

                  {revealed ? (
                    <div className="space-y-3">
                      <div className="rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 text-sm text-[var(--ink-primary)] whitespace-pre-line">
                        {card.back}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            onReviewCard(card.id, false);
                            setRevealedIds((prev) => ({
                              ...prev,
                              [card.id]: false,
                            }));
                          }}
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Me costó (→ Caja 1)
                        </Button>
                        <Button
                          size="sm"
                          variant="learn"
                          onClick={() => {
                            onReviewCard(card.id, true);
                            setRevealedIds((prev) => ({
                              ...prev,
                              [card.id]: false,
                            }));
                          }}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Recordé bien (→ Caja {Math.min(5, card.box + 1)})
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        setRevealedIds((prev) => ({
                          ...prev,
                          [card.id]: true,
                        }))
                      }
                    >
                      Revelar respuesta
                    </Button>
                  )}
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Registro de Brechas (GapLog) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Registro de Brechas ({openGaps.length} abiertas / {gaps.length} totales)
          </CardTitle>
          <CardDescription>
            Brechas detectadas por evaluaciones reprobadas o sesiones de Blurting.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {gaps.length === 0 ? (
            <p className="text-xs text-[var(--ink-secondary)]">
              Sin brechas registradas todavía.
            </p>
          ) : (
            gaps.map((gap) => (
              <div
                key={gap.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant={gap.resolved ? "done" : "amber"}>
                      {gap.resolved ? "Resuelta" : "Abierta"}
                    </Badge>
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      {gap.concept}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    <strong>Corrección:</strong> {gap.correction}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={gap.resolved ? "outline" : "learn"}
                  onClick={() => onToggleGapResolved(gap.id)}
                >
                  {gap.resolved ? "Reabrir" : "Marcar resuelta"}
                </Button>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
