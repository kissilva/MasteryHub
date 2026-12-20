import { useState } from "react";
import { ChevronDown, Eye, EyeOff, Volume2 } from "lucide-react";
import {
  QA_INTERVIEW_PLAYBOOK,
  type QaInterviewPlaybook,
} from "@/tracks/qa-interview-playbook";
import type { SendMapToSrsPayload } from "@/components/learn/EnglishVisualMapCard";
import { hasMatchingMapSrsCard } from "@/lib/mastery-repo";
import type { SrsCard } from "@/types/learning";
import { Badge } from "@/components/ui/badge";

interface QaInterviewPlaybookViewProps {
  playbook?: QaInterviewPlaybook;
  srsCards: readonly SrsCard[] | undefined;
  checklist: Record<string, boolean>;
  onToggleChecklist: (itemId: string) => void;
  onSendToSrs: (payload: SendMapToSrsPayload) => void;
}

export function QaInterviewPlaybookView({
  playbook = QA_INTERVIEW_PLAYBOOK,
  srsCards,
  checklist,
  onToggleChecklist,
  onSendToSrs,
}: QaInterviewPlaybookViewProps) {
  const [accent, setAccent] = useState<"en-US" | "en-GB">("en-US");
  const [rate, setRate] = useState<number>(1);
  const [practiceMode, setPracticeMode] = useState<boolean>(true);
  const [revealedScripts, setRevealedScripts] = useState<
    Record<string, boolean>
  >({});

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const completedChecklistCount = playbook.preCallChecklist.filter((item) =>
    Boolean(checklist[item.id])
  ).length;

  return (
    <div className="space-y-6">
      {/* Header & global audio / practice controls */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <Badge variant="learn">CEFR {playbook.level}</Badge>
            <h3 className="mt-2 text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
              {playbook.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
              {playbook.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setAccent((prev) => (prev === "en-US" ? "en-GB" : "en-US"))
              }
              className="min-h-[38px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer transition"
            >
              Acento: {accent === "en-US" ? "US" : "UK"}
            </button>
            <button
              type="button"
              onClick={() => setRate((prev) => (prev === 1 ? 0.8 : 1))}
              className="min-h-[38px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer transition"
            >
              Velocidad: {rate}x
            </button>
            <button
              type="button"
              aria-pressed={practiceMode}
              onClick={() => {
                setPracticeMode((prev) => !prev);
                setRevealedScripts({});
              }}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer transition ${
                practiceMode
                  ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                  : "bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:bg-[var(--bg-muted)]"
              }`}
            >
              {practiceMode ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Modo práctica: solo 3 bullets
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Mostrando guiones completos
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 1. Key Pronunciation & Rescue Phrases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
              1. Pronunciación clave
            </p>
            <h4 className="text-base font-bold text-[var(--ink-primary)] mt-0.5">
              Palabras de alto impacto ({playbook.pronunciation.length})
            </h4>
          </div>
          <div className="space-y-2.5">
            {playbook.pronunciation.map((item) => {
              const srsFront = `Pronuncia correctamente: ${item.word}`;
              const srsBack = [
                item.phoneticGuide,
                item.ipaHint,
                item.commonTrap,
              ]
                .filter(Boolean)
                .join(" · ");
              const inSrs = hasMatchingMapSrsCard(srsCards, {
                trackId: playbook.trackId,
                mapId: item.id,
                front: srsFront,
              });
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-sm text-[var(--ink-primary)]">
                        {item.word}
                      </span>
                      <span className="ml-2 font-mono text-xs text-[var(--accent-learn-ink)]">
                        {item.phoneticGuide}
                      </span>
                      {item.ipaHint && (
                        <span className="ml-1.5 font-mono text-xs text-[var(--ink-secondary)]">
                          {item.ipaHint}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speak(item.word)}
                        aria-label={`Escuchar ${item.word}`}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Escuchar
                      </button>
                      <button
                        type="button"
                        disabled={inSrs}
                        onClick={() =>
                          onSendToSrs({
                            trackId: playbook.trackId,
                            mapId: item.id,
                            mapTitle: `Pronunciation · ${item.word}`,
                            front: srsFront,
                            back: srsBack,
                          })
                        }
                        className="min-h-[32px] rounded-md bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-400 cursor-pointer disabled:cursor-default"
                      >
                        {inSrs ? "En SRS (Caja 1)" : "Enviar a SRS"}
                      </button>
                    </div>
                  </div>
                  {item.commonTrap && (
                    <p className="text-xs font-medium text-rose-700">
                      Trampa: {item.commonTrap}
                    </p>
                  )}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <p className="text-xs text-[var(--ink-secondary)] italic">
                      &ldquo;{item.practiceSentence}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => speak(item.practiceSentence)}
                      className="shrink-0 text-xs font-medium text-[var(--accent-learn-ink)] hover:underline cursor-pointer"
                    >
                      Frase
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
              Fluidez bajo presión
            </p>
            <h4 className="text-base font-bold text-[var(--ink-primary)] mt-0.5">
              4 Frases de rescate
            </h4>
          </div>
          <div className="space-y-2.5">
            {playbook.rescuePhrases.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    &ldquo;{item.phrase}&rdquo;
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)] mt-1">
                    {item.whenToUse}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speak(item.phrase)}
                  aria-label={`Escuchar frase ${item.phrase}`}
                  className="shrink-0 inline-flex min-h-[32px] items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Escuchar
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* 2. 11 Senior QA Questions (Q1-Q11) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
              2. Interview Scripts (Q1–Q11)
            </p>
            <h4 className="text-base font-bold text-[var(--ink-primary)] mt-0.5">
              11 Preguntas Senior QA · Responde con 3 bullets, no de memoria
            </h4>
          </div>
          <Badge variant="learn">{playbook.questions.length} preguntas</Badge>
        </div>

        <div className="space-y-3.5">
          {playbook.questions.map((q) => {
            const srsFront = `${q.code} (${q.title}): ${q.question}`;
            const srsBack = q.keyBullets.map((b) => `• ${b}`).join("\n");
            const inSrs = hasMatchingMapSrsCard(srsCards, {
              trackId: playbook.trackId,
              mapId: q.id,
              front: srsFront,
            });
            const showFullScript = !practiceMode || Boolean(revealedScripts[q.id]);

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="learn">{q.code}</Badge>
                      <h5 className="font-bold text-sm sm:text-base text-[var(--ink-primary)]">
                        {q.title}
                      </h5>
                    </div>
                    <p className="text-sm font-medium text-[var(--ink-primary)]">
                      &ldquo;{q.question}&rdquo;
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speak(q.question)}
                      className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Pregunta
                    </button>
                    <button
                      type="button"
                      disabled={inSrs}
                      onClick={() =>
                        onSendToSrs({
                          trackId: playbook.trackId,
                          mapId: q.id,
                          mapTitle: `${q.code} · ${q.title}`,
                          front: srsFront,
                          back: srsBack,
                        })
                      }
                      className="min-h-[34px] rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-400 cursor-pointer disabled:cursor-default"
                    >
                      {inSrs ? "Guardado en SRS (Caja 1)" : "Enviar a SRS (Caja 1)"}
                    </button>
                  </div>
                </div>

                {/* 3 Key Bullets (always visible for practice) */}
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-900 mb-1.5">
                    3 Puntos Clave (Active Recall)
                  </p>
                  <ul className="space-y-1.5 text-sm text-emerald-950">
                    {q.keyBullets.map((bullet) => (
                      <li key={bullet} className="leading-snug">
                        • {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                {q.coachTip && (
                  <p className="text-xs text-amber-900 bg-amber-50/70 border border-amber-200 rounded-lg px-3 py-2">
                    Tip: {q.coachTip}
                  </p>
                )}

                {/* Collapsible Full Script */}
                <div className="pt-1">
                  {practiceMode && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedScripts((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[var(--accent-learn-ink)] hover:underline cursor-pointer"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          showFullScript ? "rotate-180" : ""
                        }`}
                      />
                      {showFullScript
                        ? "Ocultar guion completo"
                        : "Ver guion completo"}
                    </button>
                  )}

                  {showFullScript && (
                    <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                          Full Script
                        </span>
                        <button
                          type="button"
                          onClick={() => speak(q.fullScript)}
                          className="inline-flex min-h-[30px] items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          Escuchar script
                        </button>
                      </div>
                      <p className="text-sm text-[var(--ink-primary)] whitespace-pre-line leading-relaxed">
                        {q.fullScript}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Reverse Interview & Pre-Call Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
              3. Reverse Interview
            </p>
            <h4 className="text-base font-bold text-[var(--ink-primary)] mt-0.5">
              2 Preguntas estratégicas para [Interviewer]
            </h4>
          </div>
          <div className="space-y-3">
            {playbook.reverseInterview.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[var(--accent-learn-ink)]">
                    {rev.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => speak(rev.question)}
                    className="inline-flex min-h-[30px] items-center gap-1 rounded-md bg-sky-600 px-2 py-0.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    <Volume2 className="h-3 w-3" />
                    Escuchar
                  </button>
                </div>
                <p className="text-sm font-medium text-[var(--ink-primary)]">
                  &ldquo;{rev.question}&rdquo;
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {rev.whyItWorks}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
                4. Pre-Call Checklist
              </p>
              <h4 className="text-base font-bold text-[var(--ink-primary)] mt-0.5">
                Preparación del día anterior
              </h4>
            </div>
            <Badge variant="learn">
              {completedChecklistCount}/{playbook.preCallChecklist.length}
            </Badge>
          </div>
          <div className="space-y-1">
            {playbook.preCallChecklist.map((item) => {
              const checked = Boolean(checklist[item.id]);
              return (
                <label
                  key={item.id}
                  className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] min-h-[40px] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChecklist(item.id)}
                    className="h-4 w-4 shrink-0 rounded accent-[var(--accent-learn)]"
                  />
                  <span
                    className={
                      checked
                        ? "line-through text-[var(--ink-secondary)]"
                        : ""
                    }
                  >
                    {item.label}
                  </span>
                </label>
              );
            })}
          </div>
          <div className="rounded-xl bg-[var(--bg-muted)] border border-[var(--border-subtle)] p-3 text-xs text-[var(--ink-secondary)] space-y-1">
            <p className="font-semibold text-[var(--ink-primary)]">
              When to Schedule
            </p>
            {playbook.schedulingTips.map((tip) => (
              <p key={tip}>• {tip}</p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
