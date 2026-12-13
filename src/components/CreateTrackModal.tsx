"use client";

import { useState } from "react";
import { Loader2, Sparkles, X, Layers } from "lucide-react";
import type {
  LearningTrack,
  TrackAccentColor,
  TrackIconName,
  UserProgressStore,
} from "@/types/learning";

interface CreateTrackModalProps {
  onClose: () => void;
  onCreated: (track: LearningTrack, store: UserProgressStore) => void;
}

const ACCENTS: Array<{ id: TrackAccentColor; label: string; dot: string }> = [
  { id: "violet", label: "Violeta", dot: "bg-violet-400" },
  { id: "emerald", label: "Esmeralda", dot: "bg-emerald-400" },
  { id: "amber", label: "Ámbar", dot: "bg-amber-400" },
  { id: "sky", label: "Azul", dot: "bg-sky-400" },
  { id: "rose", label: "Rosa", dot: "bg-rose-400" },
];

const ICONS: Array<{ id: TrackIconName; label: string }> = [
  { id: "sparkles", label: "Sparkles" },
  { id: "layers", label: "Capas" },
  { id: "cpu", label: "Arquitectura" },
  { id: "shield-check", label: "Certificación" },
  { id: "languages", label: "Idiomas" },
];

export function CreateTrackModal({
  onClose,
  onCreated,
}: CreateTrackModalProps) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [goalDescription, setGoalDescription] = useState("");
  const [accentColor, setAccentColor] = useState<TrackAccentColor>("violet");
  const [icon, setIcon] = useState<TrackIconName>("sparkles");
  const [generateWithAi, setGenerateWithAi] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    if (!title.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tracks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          subtitle: subtitle.trim(),
          goalDescription: goalDescription.trim(),
          accentColor,
          icon,
          generateWithAi,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "No se pudo crear la ruta.");
      }
      onCreated(data.track, data.progress);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error inesperado.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10] shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Crear Nueva Ruta de Aprendizaje
            </h2>
            <p className="text-xs text-zinc-400">
              Se aislará automáticamente con su propio diagnóstico, roadmap, SRS
              y registro de brechas.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">
              Nombre de la ruta *
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Automatización Móvil con Appium & Maestro"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">Subtítulo</span>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Ej. N1 → N3 · Arquitectura E2E, CI/CD y Estabilidad"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">
              Objetivo, enfoque o temario deseado
            </span>
            <textarea
              rows={3}
              value={goalDescription}
              onChange={(e) => setGoalDescription(e.target.value)}
              placeholder="Describe qué quieres dominar, tu nivel actual o escenarios reales que debe evaluar la rúbrica..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-zinc-300">
                Color de acento
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAccentColor(a.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                      accentColor === a.id
                        ? "border-zinc-500 bg-zinc-800 text-white"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${a.dot}`} />
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-zinc-300">Ícono</span>
              <div className="flex flex-wrap gap-1.5">
                {ICONS.map((ic) => (
                  <button
                    key={ic.id}
                    type="button"
                    onClick={() => setIcon(ic.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                      icon === ic.id
                        ? "border-zinc-500 bg-zinc-800 text-white"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {ic.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5">
            <input
              type="checkbox"
              checked={generateWithAi}
              onChange={(e) => setGenerateWithAi(e.target.checked)}
              className="mt-0.5 accent-white"
            />
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                Diseñar roadmap, diagnóstico y rúbrica con Gemini
              </div>
              <p className="mt-0.5 text-[11px] text-zinc-400">
                Crea automáticamente 4 retos de diagnóstico, 3 niveles, módulos
                y el primer módulo completo listo para empezar.
              </p>
            </div>
          </label>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-900"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={!title.trim() || loading}
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-40"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {generateWithAi ? "Diseñando con Gemini..." : "Creando..."}
              </>
            ) : (
              <>
                <Layers className="h-3.5 w-3.5" />
                Crear Ruta
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
