import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Laptop,
  Lightbulb,
  Play,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Volume2,
} from "lucide-react";
import { PlaybookMarkdown } from "@/components/learn/PlaybookMarkdown";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import type {
  AcademyStage,
  DeviceTarget,
  EnergyLevel,
  GuidedLesson,
  MultimediaCategory,
} from "@/types/learning";

interface GuidedLessonViewProps {
  lesson: GuidedLesson;
  resourceTasks: Record<string, boolean>;
  quizPassed: boolean;
  onToggleResourceTask: (resourceId: string) => void;
  onMarkQuizPassed: (lessonId: string) => void;
}

const STAGE_LABEL: Record<AcademyStage, string> = {
  dummy: "Dummy",
  base: "Base",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
  experto: "Experto",
};

const ENERGY_LABEL: Record<EnergyLevel, string> = {
  low: "Energía baja",
  medium: "Energía media",
  high: "Energía alta",
};

const DEVICE_LABEL: Record<DeviceTarget, string> = {
  iphone: "iPhone",
  mac: "Mac",
  any: "iPhone / Mac",
};

const MULTIMEDIA_LABEL: Record<MultimediaCategory, string> = {
  reading: "Lectura",
  video: "Video",
  webinar: "Webinar",
  course: "Curso",
  podcast: "Podcast",
  music: "Música",
  movie_series: "Cine / Serie",
  tool_app: "App / Tool",
};

export function GuidedLessonView({
  lesson,
  resourceTasks,
  quizPassed,
  onToggleResourceTask,
  onMarkQuizPassed,
}: GuidedLessonViewProps) {
  const { device } = useDeviceContext();
  const [speechRate, setSpeechRate] = useState<0.8 | 1.0>(1.0);
  const [speechAccent, setSpeechAccent] = useState<"en-US" | "en-GB">("en-US");
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [quizChecked, setQuizChecked] = useState(false);

  const completedResources = lesson.resources.filter((r) =>
    Boolean(resourceTasks[r.id])
  ).length;

  const speakText = (
    text: string,
    defaultAccent?: "en-US" | "en-GB" | "es-ES" | "de-DE" | "it-IT"
  ) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const isEnglish =
      !defaultAccent || defaultAccent === "en-US" || defaultAccent === "en-GB";
    utterance.lang = isEnglish ? speechAccent : defaultAccent;
    utterance.rate = speechRate;
    window.speechSynthesis.speak(utterance);
  };

  const handleCheckQuiz = () => {
    setQuizChecked(true);
    const allCorrect =
      lesson.diagnosticQuiz.length > 0 &&
      lesson.diagnosticQuiz.every(
        (q) => selectedAnswers[q.id] === q.correctIndex
      );
    if (allCorrect) {
      onMarkQuizPassed(lesson.id);
    }
  };

  return (
    <div className="space-y-5">
      {/* Metadata Header Strip */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="learn">Etapa: {STAGE_LABEL[lesson.stage]}</Badge>
        <Badge variant="default">{DEVICE_LABEL[lesson.deviceTarget]}</Badge>
        <Badge variant="default">{lesson.estimatedMinutes} min</Badge>
        <Badge variant="default">{ENERGY_LABEL[lesson.energyLevel]}</Badge>
        <Badge variant={completedResources === lesson.resources.length ? "done" : "amber"}>
          Recursos activos: {completedResources}/{lesson.resources.length}
        </Badge>
      </div>

      {/* 1. Deep Dive Progresivo */}
      <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            1 · Explicación Profunda Progresiva (Dummy → Experto)
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
            <Lightbulb className="h-3.5 w-3.5" />
            Nivel Dummy · Analogía ELI5
          </p>
          <p className="text-sm text-amber-950 leading-relaxed">
            {lesson.deepDive.eli5Analogy}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
            Desarrollo Técnico / Conceptual
          </p>
          <PlaybookMarkdown content={lesson.deepDive.coreExplanation} />
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-900">
            Modelo Mental / Regla de Oro
          </p>
          <p className="font-mono text-xs sm:text-sm font-semibold text-indigo-950 leading-relaxed">
            {lesson.deepDive.mentalModel}
          </p>
        </div>

        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-900 flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5" />
            Trampas Frecuentes y Cómo Evitarlas
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-rose-950">
            {lesson.deepDive.commonMistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-[var(--ink-secondary)] flex items-center gap-1.5 pt-1">
          <BookOpen className="h-3.5 w-3.5 shrink-0" />
          <span>
            <strong>Fuente ancla oficial:</strong> {lesson.deepDive.source}
          </span>
        </p>
      </section>

      {/* 2. Ecosistema Multimedia Curado (Cero consumo pasivo) */}
      <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
            2 · Ecosistema Multimedia Curado (con Micro-Tarea Obligatoria)
          </p>
          <span className="text-xs text-[var(--ink-secondary)]">
            Dispositivo actual:{" "}
            <strong>{device === "iphone" ? "iPhone" : "Mac"}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lesson.resources.map((res) => {
            const checked = Boolean(resourceTasks[res.id]);
            const isForCurrent =
              res.deviceTarget === "any" || res.deviceTarget === device;
            return (
              <div
                key={res.id}
                className={`rounded-xl border p-3.5 space-y-2 transition ${
                  checked
                    ? "border-[var(--accent-done-border)] bg-[var(--accent-done-soft)]/30"
                    : isForCurrent
                      ? "border-[var(--accent-learn-border)] bg-[var(--bg-canvas)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-muted)]/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <Badge variant="learn">{MULTIMEDIA_LABEL[res.category]}</Badge>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={isForCurrent ? "done" : "default"}>
                      {DEVICE_LABEL[res.deviceTarget]}
                    </Badge>
                    <span className="text-[11px] text-[var(--ink-secondary)]">
                      {res.estimatedMinutes} min
                    </span>
                  </div>
                </div>

                <div>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--ink-primary)] hover:underline"
                  >
                    {res.title}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {res.creator} · {res.whyItFits}
                  </p>
                </div>

                <label className="flex items-start gap-2.5 pt-1 text-xs text-[var(--ink-primary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleResourceTask(res.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-learn)]"
                  />
                  <span className={checked ? "line-through opacity-75" : ""}>
                    <strong>Micro-tarea:</strong> {res.activeTask}
                  </span>
                </label>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Práctica Guiada (iPhone vs Mac) */}
      <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
            3 · Práctica Guiada por Dispositivo
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="sm"
              variant={speechAccent === "en-US" ? "learn" : "outline"}
              onClick={() => setSpeechAccent("en-US")}
            >
              US
            </Button>
            <Button
              size="sm"
              variant={speechAccent === "en-GB" ? "learn" : "outline"}
              onClick={() => setSpeechAccent("en-GB")}
            >
              UK
            </Button>
            <Button
              size="sm"
              variant={speechRate === 0.8 ? "learn" : "outline"}
              onClick={() => setSpeechRate(0.8)}
            >
              0.8x
            </Button>
            <Button
              size="sm"
              variant={speechRate === 1.0 ? "learn" : "outline"}
              onClick={() => setSpeechRate(1.0)}
            >
              1.0x
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {/* iPhone Drills */}
          <div
            className={`rounded-xl border p-4 space-y-3 ${
              device === "iphone"
                ? "border-[var(--accent-learn)] bg-[var(--accent-learn-soft)]/25"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)] flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                En iPhone · Drills & Audio
              </p>
              {device === "iphone" && <Badge variant="learn">Ahora</Badge>}
            </div>

            {lesson.practice.iphone.map((drill) => (
              <div
                key={drill.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[var(--ink-primary)]">
                    {drill.title}
                  </p>
                  <Badge variant="default">{drill.estimatedMinutes} min</Badge>
                </div>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  {drill.prompt}
                </p>
                {drill.speechText && (
                  <div className="rounded-lg bg-[var(--bg-muted)] p-2.5 flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[var(--ink-primary)]">
                      “{drill.speechText}”
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        speakText(drill.speechText ?? "", drill.speechAccent)
                      }
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Escuchar
                    </Button>
                  </div>
                )}
                <details>
                  <summary className="text-[11px] font-semibold text-[var(--accent-learn-ink)] cursor-pointer">
                    Ver puntos clave esperados
                  </summary>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1 text-xs text-[var(--ink-secondary)]">
                    {drill.expectedKeyPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </details>
              </div>
            ))}
          </div>

          {/* Mac Actionable Lab */}
          <div
            className={`rounded-xl border p-4 space-y-2.5 ${
              device === "mac"
                ? "border-emerald-400 bg-emerald-50/60"
                : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                <Laptop className="h-4 w-4" />
                En Mac · Lab Práctico ({lesson.practice.mac.durationMinutes} min)
              </p>
              {device === "mac" && <Badge variant="done">Ahora</Badge>}
            </div>
            <p className="text-sm font-bold text-[var(--ink-primary)]">
              {lesson.practice.mac.title}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {lesson.practice.mac.stack.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--ink-primary)]">
              {lesson.practice.mac.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-xs text-[var(--ink-secondary)] pt-1">
              <strong>Entregable:</strong> {lesson.practice.mac.deliverable}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Quiz Diagnóstico Rápido (Pre-Gate) */}
      {lesson.diagnosticQuiz.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
              <Play className="h-3.5 w-3.5" />
              4 · Quiz Diagnóstico de Verificación
            </p>
            {quizPassed && (
              <Badge variant="done">
                <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                Quiz superado
              </Badge>
            )}
          </div>

          <div className="space-y-3">
            {lesson.diagnosticQuiz.map((q, qIdx) => {
              const picked = selectedAnswers[q.id];
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2"
                >
                  <p className="text-xs sm:text-sm font-semibold text-[var(--ink-primary)]">
                    {qIdx + 1}. {q.prompt}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const active = picked === optIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [q.id]: optIdx,
                            }))
                          }
                          className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition cursor-pointer ${
                            active
                              ? "border-[var(--accent-learn)] bg-[var(--accent-learn-soft)] font-semibold text-[var(--ink-primary)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizChecked && (
                    <p
                      className={`text-xs rounded-lg p-2 ${
                        isCorrect
                          ? "bg-emerald-50 text-emerald-900"
                          : "bg-rose-50 text-rose-900"
                      }`}
                    >
                      {isCorrect ? "Correcto: " : "Revisa esto: "}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <Button size="sm" variant="learn" onClick={handleCheckQuiz}>
            Verificar quiz diagnóstico
          </Button>
        </section>
      )}
    </div>
  );
}
