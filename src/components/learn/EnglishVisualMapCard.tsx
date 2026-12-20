import { useState } from "react";
import {
  MEDIA_CATEGORY_META,
  type EnglishVisualMap,
  type MediaCategory,
} from "@/tracks/english-immersion-maps";

export interface SendMapToSrsPayload {
  trackId: string;
  mapId: string;
  mapTitle: string;
  front: string;
  back: string;
}

interface EnglishVisualMapCardProps {
  map: EnglishVisualMap;
  completedTasks: Record<string, boolean>;
  onToggleTask: (resourceId: string) => void;
  alreadyInSrs?: boolean;
  onSendToSrs?: (payload: SendMapToSrsPayload) => void;
}

export function EnglishVisualMapCard({
  map,
  completedTasks,
  onToggleTask,
  alreadyInSrs = false,
  onSendToSrs,
}: EnglishVisualMapCardProps) {
  const [accent, setAccent] = useState<"en-US" | "en-GB">("en-US");
  const [rate, setRate] = useState<number>(1);
  const [selectedCategory, setSelectedCategory] = useState<
    MediaCategory | "all"
  >("all");
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sentLocal, setSentLocal] = useState(false);

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  const filteredMedia =
    selectedCategory === "all"
      ? map.immersionHub
      : map.immersionHub.filter((item) => item.category === selectedCategory);

  const completedCount = map.immersionHub.filter((item) =>
    Boolean(completedTasks[item.id])
  ).length;
  const isCorrect = selectedOption === map.miniDrill.correctIndex;
  const isSavedInSrs = alreadyInSrs || sentLocal;

  return (
    <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs print:border-0 print:p-0 print:shadow-none">
      {/* Encabezado y controles */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <span className="inline-block rounded-full bg-[var(--ink-primary)] px-3 py-1 text-xs font-semibold text-[var(--bg-surface)]">
            CEFR {map.level}
          </span>
          <h3 className="mt-2 text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
            {map.topic}
          </h3>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Fuente: {map.source}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={() =>
              setAccent((prev) => (prev === "en-US" ? "en-GB" : "en-US"))
            }
            className="min-h-[36px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer transition"
          >
            Acento: {accent === "en-US" ? "US" : "UK"}
          </button>
          <button
            type="button"
            onClick={() => setRate((prev) => (prev === 1 ? 0.8 : 1))}
            className="min-h-[36px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer transition"
          >
            Velocidad: {rate}x
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[36px] rounded-lg bg-[var(--ink-primary)] px-3 py-1.5 text-xs font-medium text-[var(--bg-surface)] hover:opacity-90 cursor-pointer transition"
          >
            Imprimir ficha
          </button>
        </div>
      </header>

      {/* Nodo central del Mapa Mental */}
      <div className="my-5 rounded-xl border-2 border-indigo-200 bg-indigo-50/70 p-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
          Fórmula / Patrón Central
        </p>
        <p className="mt-1 font-mono text-sm font-bold text-indigo-950">
          {map.coreFormula}
        </p>
      </div>

      {/* 3 Ramas Visuales del Mapa Mental */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Rama 1: Cuándo usarlo */}
        <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 print:break-inside-avoid">
          <h4 className="text-sm font-bold text-emerald-900">
            1. Cuándo usarlo
          </h4>
          <ul className="mt-2 space-y-2 text-sm text-emerald-950">
            {map.whenToUse.map((item) => (
              <li key={item} className="leading-snug">
                • {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Rama 2: Ejemplos con Audio + Pronunciación */}
        <section className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 print:break-inside-avoid">
          <h4 className="text-sm font-bold text-sky-900">
            2. Ejemplos &amp; Pronunciación
          </h4>
          <div className="mt-2 space-y-3">
            {map.realExamples.map((ex) => (
              <div
                key={ex.phrase}
                className="rounded-lg bg-white/90 p-2.5 text-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-slate-900">{ex.phrase}</p>
                  <button
                    type="button"
                    onClick={() => speak(ex.phrase)}
                    aria-label="Escuchar pronunciación"
                    className="shrink-0 rounded-md bg-sky-600 px-2 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer print:hidden"
                  >
                    Escuchar
                  </button>
                </div>
                <p className="mt-1 font-mono text-xs text-sky-800">
                  {ex.ipaHint}
                </p>
                <p className="mt-1 text-xs text-slate-600">{ex.focusTip}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rama 3: Errores típicos de hispanohablantes */}
        <section className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 print:break-inside-avoid">
          <h4 className="text-sm font-bold text-rose-900">
            3. Trampas comunes
          </h4>
          <div className="mt-2 space-y-3 text-sm">
            {map.spanishSpeakerTraps.map((trap) => (
              <div key={trap.wrong} className="rounded-lg bg-white/90 p-2.5">
                <p className="text-xs text-rose-700 line-through">
                  {trap.wrong}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-emerald-700">
                  {trap.right}
                </p>
                <p className="mt-1 text-xs text-slate-600">{trap.why}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Hub de Inmersión (8 categorías activas) */}
      <section className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 print:break-inside-avoid">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-[var(--ink-primary)]">
              Hub de Inmersión Activa ({completedCount}/
              {map.immersionHub.length})
            </h4>
            <p className="text-xs text-[var(--ink-secondary)]">
              No consumas en pasivo: marca cada recurso solo al completar su
              micro-tarea.
            </p>
          </div>
        </div>

        {/* Filtros por categoría */}
        <div className="mt-3 flex flex-wrap gap-1.5 print:hidden">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer transition ${
              selectedCategory === "all"
                ? "bg-[var(--ink-primary)] text-[var(--bg-surface)]"
                : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            }`}
          >
            Todos ({map.immersionHub.length})
          </button>
          {(Object.keys(MEDIA_CATEGORY_META) as MediaCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer transition ${
                selectedCategory === cat
                  ? "bg-[var(--ink-primary)] text-[var(--bg-surface)]"
                  : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {MEDIA_CATEGORY_META[cat].label}
            </button>
          ))}
        </div>

        {/* Lista de recursos con micro-tarea */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {filteredMedia.map((resource) => {
            const meta = MEDIA_CATEGORY_META[resource.category];
            const isDone = Boolean(completedTasks[resource.id]);
            return (
              <div
                key={resource.id}
                className={`rounded-xl border p-3 transition ${
                  isDone
                    ? "border-[var(--accent-done-border)] bg-[var(--accent-done-soft)]/50"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                    <h5 className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                      {resource.title}
                    </h5>
                    <p className="text-xs text-[var(--ink-secondary)]">
                      {resource.creatorOrSource}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => onToggleTask(resource.id)}
                    aria-label={`Marcar ${resource.title} completado`}
                    className="mt-1 h-4 w-4 accent-emerald-600 cursor-pointer print:hidden"
                  />
                </div>
                <p className="mt-2 text-xs text-[var(--ink-secondary)]">
                  {resource.whyItWorks}
                </p>
                <p className="mt-2 rounded-lg bg-[var(--bg-muted)] p-2 text-xs font-medium text-[var(--ink-primary)]">
                  Misión: {resource.activeTask}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mini-Reto de 30 segundos + Conexión SRS */}
      <section className="mt-6 rounded-xl border border-amber-200 bg-amber-50/50 p-4 print:hidden">
        <h4 className="text-sm font-bold text-amber-950">
          Mini-Reto (Active Recall)
        </h4>
        <p className="mt-1 text-sm text-slate-800">{map.miniDrill.prompt}</p>

        <div className="mt-3 space-y-2">
          {map.miniDrill.options.map((opt, idx) => {
            const picked = selectedOption === idx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(idx)}
                className={`block w-full rounded-lg border px-3 py-2 text-left text-sm transition cursor-pointer ${
                  picked
                    ? idx === map.miniDrill.correctIndex
                      ? "border-emerald-500 bg-emerald-100 font-semibold text-emerald-950"
                      : "border-rose-500 bg-rose-100 text-rose-950"
                    : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-3 text-xs">
            <p
              className={
                isCorrect
                  ? "font-medium text-emerald-800"
                  : "font-medium text-rose-800"
              }
            >
              {isCorrect ? "Correcto. " : "Revisa la regla: "}
              {map.miniDrill.explanation}
            </p>
            {onSendToSrs && (
              <button
                type="button"
                disabled={isSavedInSrs}
                onClick={() => {
                  onSendToSrs({
                    trackId: "english-progressive",
                    mapId: map.id,
                    mapTitle: map.topic,
                    front: map.miniDrill.srsPrompt,
                    back: map.miniDrill.srsAnswer,
                  });
                  setSentLocal(true);
                }}
                className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-400 cursor-pointer disabled:cursor-default transition"
              >
                {isSavedInSrs
                  ? "Guardado en SRS (Caja 1)"
                  : "Enviar a SRS (Caja 1)"}
              </button>
            )}
          </div>
        )}
      </section>
    </article>
  );
}
