import { useState } from "react";
import { ExternalLink, Music, Volume2 } from "lucide-react";
import {
  ENGLISH_CEFR_CURRICULUM,
  type FullCefrLevel,
} from "@/tracks/english-cefr-curriculum";
import type { SendMapToSrsPayload } from "@/components/learn/EnglishVisualMapCard";
import { hasMatchingMapSrsCard } from "@/lib/mastery-repo";
import type { SrsCard } from "@/types/learning";
import { Badge } from "@/components/ui/badge";

interface EnglishCefrCurriculumViewProps {
  srsCards: readonly SrsCard[] | undefined;
  onSendToSrs: (payload: SendMapToSrsPayload) => void;
}

export function EnglishCefrCurriculumView({
  srsCards,
  onSendToSrs,
}: EnglishCefrCurriculumViewProps) {
  const [selectedLevel, setSelectedLevel] = useState<FullCefrLevel>("B2");
  const [accent, setAccent] = useState<"en-US" | "en-GB">("en-US");
  const [rate, setRate] = useState<number>(1);

  const activeLevel =
    ENGLISH_CEFR_CURRICULUM.niveles.find((n) => n.nivel === selectedLevel) ??
    ENGLISH_CEFR_CURRICULUM.niveles[0];

  const speak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6">
      {/* Guías metodológicas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {ENGLISH_CEFR_CURRICULUM.guiasMetodologicas.map((guide) => (
          <div
            key={guide.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-1"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
              {guide.titulo}
            </p>
            <p className="text-sm font-bold text-[var(--ink-primary)]">
              {guide.regla}
            </p>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {guide.detalle}
            </p>
          </div>
        ))}
      </div>

      {/* Aviso de separación: biblioteca de consulta vs. progreso/dominio */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--ink-secondary)] flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>Biblioteca CEFR de referencia:</strong> la ruta principal de
          dominio es <strong>A2 → B1 → B2 → C1</strong> (A1 y C2 son recursos
          complementarios). Seleccionar un nivel aquí es solo consulta y{" "}
          <strong>no marca progreso ni dominio</strong>.
        </span>
        <Badge
          variant={
            activeLevel.nivel === "A1" || activeLevel.nivel === "C2"
              ? "default"
              : "learn"
          }
        >
          {activeLevel.nivel === "A1" || activeLevel.nivel === "C2"
            ? "Recurso complementario (solo lectura)"
            : "Ruta principal A2–C1"}
        </Badge>
      </div>

      {/* Selector de nivel A1-C2 + controles de audio */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Seleccionar nivel CEFR A1 a C2"
        >
          {ENGLISH_CEFR_CURRICULUM.niveles.map((lvl) => {
            const active = lvl.nivel === activeLevel.nivel;
            return (
              <button
                key={lvl.nivel}
                type="button"
                onClick={() => setSelectedLevel(lvl.nivel)}
                className={`min-h-[40px] rounded-xl border px-3.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                    : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-learn)]/60"
                }`}
              >
                {lvl.nivel} · {lvl.temasDetallados.length} temas
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setAccent((prev) => (prev === "en-US" ? "en-GB" : "en-US"))
            }
            className="min-h-[36px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
          >
            Acento: {accent === "en-US" ? "US" : "UK"}
          </button>
          <button
            type="button"
            onClick={() => setRate((prev) => (prev === 1 ? 0.8 : 1))}
            className="min-h-[36px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
          >
            Velocidad: {rate}x
          </button>
        </div>
      </div>

      {/* Encabezado del nivel */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge variant="learn">
            MCER {activeLevel.nivel} · {activeLevel.horasEstimadas} horas
          </Badge>
          <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[var(--ink-primary)]">
            {activeLevel.nivel} — {activeLevel.nombre}
          </h3>
        </div>
        <Badge variant="default">
          {activeLevel.temasDetallados.length} temas detallados ·{" "}
          {activeLevel.recursos.length} recursos
        </Badge>
      </div>

      {/* Temas detallados abiertos y listos para estudiar */}
      <div className="space-y-4">
        {activeLevel.temasDetallados.map((topic, idx) => {
          const srsFront = `[${activeLevel.nivel}] ${topic.tema}: ${topic.estructura}`;
          const srsBack = `${topic.ejemplo}\n\nRegla: ${topic.explicacion}`;
          const inSrs = hasMatchingMapSrsCard(srsCards, {
            trackId: "english-progressive",
            mapId: topic.id,
            front: srsFront,
          });
          return (
            <article
              key={topic.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-[var(--accent-learn-ink)]">
                    Tema {idx + 1} · {activeLevel.nivel}
                  </span>
                  <h4 className="text-base font-bold text-[var(--ink-primary)]">
                    {topic.tema}
                  </h4>
                </div>
                <button
                  type="button"
                  disabled={inSrs}
                  onClick={() =>
                    onSendToSrs({
                      trackId: "english-progressive",
                      mapId: topic.id,
                      mapTitle: `${activeLevel.nivel} · ${topic.tema}`,
                      front: srsFront,
                      back: srsBack,
                    })
                  }
                  className="min-h-[34px] rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-400 cursor-pointer disabled:cursor-default"
                >
                  {inSrs ? "Guardado en SRS (Caja 1)" : "Enviar a SRS (Caja 1)"}
                </button>
              </div>

              <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
                {topic.explicacion}
              </p>

              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                  Estructura / Fórmula
                </p>
                <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-indigo-950">
                  {topic.estructura}
                </p>
              </div>

              <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-900">
                    Ejemplo en contexto
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    {topic.ejemplo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speak(topic.ejemplo)}
                  className="shrink-0 inline-flex min-h-[34px] items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Escuchar
                </button>
              </div>

              <div className="rounded-xl border border-pink-200 bg-pink-50/50 p-3 flex items-start gap-2.5">
                <Music className="h-4 w-4 text-pink-700 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-bold text-pink-950">
                    Canción relacionada: {topic.cancionRelacionada.titulo} —{" "}
                    {topic.cancionRelacionada.artista}
                  </p>
                  <p className="text-pink-900 mt-0.5">
                    {topic.cancionRelacionada.porQueSirve}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Recursos externos verificados */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
        <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
          Recursos externos verificados ({activeLevel.nivel})
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {activeLevel.recursos.map((rec) => (
            <a
              key={rec.url}
              href={rec.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between gap-2 hover:border-[var(--accent-learn)] transition"
            >
              <div>
                <p className="text-sm font-semibold text-[var(--accent-learn-ink)]">
                  {rec.nombre}
                </p>
                <p className="text-xs text-[var(--ink-secondary)]">
                  {rec.tipo}
                </p>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--accent-learn-ink)] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Rúbrica de evaluación por habilidad */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-3">
        <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
          Rúbrica de evaluación CEFR ({activeLevel.nivel})
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {(
            [
              ["Listening", activeLevel.criteriosEvaluacion.listening],
              ["Reading", activeLevel.criteriosEvaluacion.reading],
              ["Speaking", activeLevel.criteriosEvaluacion.speaking],
              ["Writing", activeLevel.criteriosEvaluacion.writing],
            ] as const
          ).map(([skill, criteria]) => (
            <div
              key={skill}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-1"
            >
              <p className="font-bold text-[var(--ink-primary)]">{skill}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                {criteria}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
