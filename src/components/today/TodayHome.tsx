import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Globe2,
  GraduationCap,
  Laptop,
  NotebookPen,
  Plus,
  Search,
  Smartphone,
  Volume2,
  Zap,
} from "lucide-react";
import { LEARNING_TRACKS } from "@/tracks";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import { getDeviceContinuityPlan } from "@/lib/device-router";
import {
  AUTOMATION_PROGRAM,
  MULTILINGUAL_WEEKLY_SCHEDULE,
} from "@/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  calculateActiveStreakDays,
  pickTenMinuteAction,
} from "@/lib/ten-minute-mode";
import type {
  AppSpace,
  BookItem,
  CornellDraftLink,
  LearnSection,
  LearningStateData,
  ReadSection,
  ReadingRouteItem,
  ReadingSession,
  TenMinuteActionKind,
} from "@/lib/types";
import {
  getTodayIsoDate,
  getWeekDates,
  truncateChars,
  truncateWords,
} from "@/lib/utils";
import type { CornellNote } from "@/types/learning";

interface TodayHomeProps {
  books: BookItem[];
  routes: ReadingRouteItem[];
  sessions: ReadingSession[];
  learning: LearningStateData;
  cornellNotes: CornellNote[];
  onLogQuick15: (book: BookItem) => Promise<void>;
  onActivateBook: (bookId: string) => Promise<boolean>;
  onOpenBookInRead: (bookId: string) => void;
  onToggleProgramSession: (sessionId: string) => void;
  onToggleLanguageWeekly: (key: string) => void;
  onCompleteTenMinuteSession?: (entry: {
    kind: TenMinuteActionKind;
    title: string;
  }) => void;
  onNavigate: (
    space: AppSpace,
    sub?: LearnSection | ReadSection
  ) => void;
  onOpenTrack?: (trackId: string) => void;
  onCreateCornell: (link?: CornellDraftLink) => void;
  onOpenCornellNote: (noteId: string) => void;
  onOpenSearch: () => void;
}

export function TodayHome({
  books,
  routes,
  sessions,
  learning,
  cornellNotes,
  onLogQuick15,
  onActivateBook,
  onOpenBookInRead,
  onToggleProgramSession,
  onToggleLanguageWeekly,
  onCompleteTenMinuteSession,
  onNavigate,
  onOpenTrack,
  onCreateCornell,
  onOpenCornellNote,
  onOpenSearch,
}: TodayHomeProps) {
  const todayIso = getTodayIsoDate();
  const { device } = useDeviceContext();
  const weekDates = useMemo(() => getWeekDates(), []);
  const continuityPlan = useMemo(
    () =>
      getDeviceContinuityPlan({
        learning,
        tracks: LEARNING_TRACKS,
        device,
        todayIso,
      }),
    [device, learning, todayIso]
  );
  const [tenMinOpen, setTenMinOpen] = useState(false);
  const [revealedSrsIds, setRevealedSrsIds] = useState<Record<string, boolean>>(
    {}
  );
  const [tenMinDrillOption, setTenMinDrillOption] = useState<number | null>(
    null
  );

  const tenMinuteAction = useMemo(
    () =>
      pickTenMinuteAction({
        learning,
        books,
        todayIso,
      }),
    [books, learning, todayIso]
  );

  const tenMinuteStreak = useMemo(
    () => calculateActiveStreakDays(learning.tenMinuteSessions, todayIso),
    [learning.tenMinuteSessions, todayIso]
  );

  const speakEnglish = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const activeBooks = useMemo(
    () => books.filter((b) => b.status === "Leyendo").slice(0, 2),
    [books]
  );

  const bookStats = useMemo(() => {
    const map = new Map<string, { minutes: number; count: number }>();
    for (const s of sessions) {
      const prev = map.get(s.bookExternalId) ?? { minutes: 0, count: 0 };
      map.set(s.bookExternalId, {
        minutes: prev.minutes + s.minutes,
        count: prev.count + 1,
      });
    }
    return map;
  }, [sessions]);

  const weekMinutesByDay = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of sessions) {
      map.set(s.date, (map.get(s.date) ?? 0) + s.minutes);
    }
    return map;
  }, [sessions]);

  const weekSummary = useMemo(() => {
    let minutes = 0;
    let days = 0;
    for (const d of weekDates) {
      const m = weekMinutesByDay.get(d.iso) ?? 0;
      if (m > 0) {
        minutes += m;
        days += 1;
      }
    }
    return { minutes, days };
  }, [weekDates, weekMinutesByDay]);

  const suggestedRouteBook = useMemo(() => {
    const activeIds = new Set(activeBooks.map((b) => b.id));
    for (const route of routes) {
      if (!activeIds.has(route.bookExternalId)) {
        const match = books.find(
          (b) =>
            b.id === route.bookExternalId &&
            b.status !== "Leído" &&
            b.status !== "Descartado"
        );
        if (match) return { book: match, route };
      }
    }
    return null;
  }, [activeBooks, books, routes]);

  // Next QA Automation session for 1-tap progress
  const nextStudyItem = useMemo(() => {
    const completed = new Set(learning.programCompletedSessions);
    let totalSessions = 0;
    for (const mod of AUTOMATION_PROGRAM.modules) {
      totalSessions += mod.sessions.length;
    }
    for (const mod of AUTOMATION_PROGRAM.modules) {
      for (const session of mod.sessions) {
        if (!completed.has(session.id)) {
          return {
            moduleCode: mod.code,
            moduleTitle: mod.title,
            session,
            completedCount: completed.size,
            totalSessions,
          };
        }
      }
    }
    const firstMod = AUTOMATION_PROGRAM.modules[0];
    return {
      moduleCode: firstMod.code,
      moduleTitle: firstMod.title,
      session: firstMod.sessions[0],
      completedCount: completed.size,
      totalSessions,
    };
  }, [learning.programCompletedSessions]);

  // Today's multilingual slot (synced with Aprender -> Idiomas)
  const todayLanguageSlot = useMemo(() => {
    const jsDay = new Date().getDay(); // 0=Sun..6=Sat
    const idx = jsDay === 0 ? 6 : jsDay - 1;
    const slot =
      MULTILINGUAL_WEEKLY_SCHEDULE[idx] ?? MULTILINGUAL_WEEKLY_SCHEDULE[0];
    return {
      slot,
      key: slot.dayKey,
      done: Boolean(learning.languageHabits[slot.dayKey]),
    };
  }, [learning.languageHabits]);

  const latestNote = cornellNotes[0] ?? null;
  const sessionDone = learning.programCompletedSessions.includes(
    nextStudyItem.session.id
  );

  return (
    <div className="space-y-8">
      {/* Minimalist Editorial Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-[var(--ink-secondary)]">
            {todayIso}
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)] mt-0.5">
            Hoy
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="learn"
            onClick={() => {
              setRevealedSrsIds({});
              setTenMinDrillOption(null);
              setTenMinOpen(true);
            }}
          >
            <Zap className="h-4 w-4" />
            Modo 10 min
            {tenMinuteStreak > 0 && (
              <span className="ml-1 rounded-full bg-white/20 px-2 py-0.5 text-[11px]">
                {tenMinuteStreak}d
              </span>
            )}
          </Button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--ink-secondary)]/50 transition cursor-pointer sm:min-w-[260px]"
          >
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4 shrink-0" />
              <span>Buscar libro, curso o nota…</span>
            </span>
            <kbd className="hidden sm:inline-block rounded-md bg-[var(--bg-muted)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)] border border-[var(--border-subtle)]">
              ⌘K
            </kbd>
          </button>
        </div>
      </header>

      {/* Continuidad Multi-Dispositivo (iPhone vs Mac) */}
      <section
        aria-label="Continuidad multi-dispositivo"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4"
      >
        <Card className="lg:col-span-7 border-[var(--accent-learn-border)] bg-[var(--bg-surface)]">
          <CardContent className="p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)] flex items-center gap-1.5">
                {device === "iphone" ? (
                  <Smartphone className="h-4 w-4" />
                ) : (
                  <Laptop className="h-4 w-4" />
                )}
                Continúa ahora en este dispositivo (
                {device === "iphone" ? "iPhone" : "Mac"})
              </p>
              {continuityPlan.continueNow && (
                <Badge variant="learn">
                  {continuityPlan.continueNow.estimatedMinutes} min
                </Badge>
              )}
            </div>

            {continuityPlan.continueNow ? (
              <>
                <div>
                  <p className="text-xs font-medium text-[var(--ink-secondary)]">
                    {continuityPlan.continueNow.trackTitle} ·{" "}
                    {continuityPlan.continueNow.moduleTitle}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] mt-1 leading-snug">
                    {continuityPlan.continueNow.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)] mt-1 leading-relaxed">
                    {continuityPlan.continueNow.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="learn"
                    onClick={() => {
                      if (continuityPlan.continueNow?.kind === "srs") {
                        onNavigate("learn", "srs");
                      } else if (continuityPlan.continueNow && onOpenTrack) {
                        onOpenTrack(continuityPlan.continueNow.trackId);
                      } else {
                        onNavigate("learn", "tracks");
                      }
                    }}
                  >
                    Empezar paso ahora
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-[var(--ink-secondary)]">
                Todos tus pasos activos están al día. Abre Academia para elegir el siguiente módulo.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 bg-[var(--bg-surface)]">
          <CardContent className="p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-1.5">
              {continuityPlan.otherDevice === "mac" ? (
                <Laptop className="h-4 w-4" />
              ) : (
                <Smartphone className="h-4 w-4" />
              )}
              Guardado para cuando estés en{" "}
              {continuityPlan.otherDevice === "mac" ? "Mac" : "iPhone"}
            </p>
            {continuityPlan.savedForOtherDevice.length > 0 ? (
              <ul className="space-y-2">
                {continuityPlan.savedForOtherDevice.map((step) => (
                  <li
                    key={step.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[var(--ink-primary)] truncate">
                        {step.title}
                      </p>
                      <p className="text-[11px] text-[var(--ink-secondary)] truncate">
                        {step.trackTitle} · {step.estimatedMinutes} min
                      </p>
                    </div>
                    <Badge variant="default" className="shrink-0">
                      {step.deviceTarget === "mac" ? "Mac" : "iPhone"}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                No tienes pasos pendientes bloqueados para{" "}
                {continuityPlan.otherDevice === "mac" ? "Mac" : "iPhone"} en tus módulos activos.
              </p>
            )}
          </CardContent>
        </Card>
      </section>

      <Dialog open={tenMinOpen} onOpenChange={setTenMinOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-[var(--accent-learn-ink)]" />
              Modo 10 min · Energía Baja
            </DialogTitle>
            <DialogDescription>
              1 sola micro-acción de alto retorno elegida automáticamente para
              mantener tu racha sin parálisis de elección ni deuda acumulada.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="learn">10 min</Badge>
                {tenMinuteStreak > 0 && (
                  <Badge variant="done">Racha: {tenMinuteStreak} días</Badge>
                )}
              </div>
              <h4 className="mt-2 font-semibold text-base text-[var(--ink-primary)]">
                {tenMinuteAction.title}
              </h4>
              <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                {tenMinuteAction.subtitle}
              </p>
            </div>

            {tenMinuteAction.kind === "srs" && (
              <div className="space-y-2.5">
                {tenMinuteAction.cards.map((card) => {
                  const revealed = Boolean(revealedSrsIds[card.id]);
                  return (
                    <div
                      key={card.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="learn">Caja {card.box}</Badge>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedSrsIds((prev) => ({
                              ...prev,
                              [card.id]: !prev[card.id],
                            }))
                          }
                          className="text-xs font-semibold text-[var(--accent-learn-ink)] hover:underline cursor-pointer"
                        >
                          {revealed ? "Ocultar respuesta" : "Ver respuesta"}
                        </button>
                      </div>
                      <p className="text-sm font-medium text-[var(--ink-primary)]">
                        {card.front}
                      </p>
                      {revealed && (
                        <p className="rounded-lg bg-[var(--bg-muted)] p-2.5 text-xs text-[var(--ink-primary)] whitespace-pre-line">
                          {card.back}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {tenMinuteAction.kind === "english-drill" && (
              <div className="space-y-3">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-center">
                  <p className="text-[11px] font-semibold uppercase text-indigo-700">
                    Fórmula ({tenMinuteAction.map.level})
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-indigo-950">
                    {tenMinuteAction.map.coreFormula}
                  </p>
                </div>

                <div className="space-y-2">
                  {tenMinuteAction.map.realExamples.map((ex) => (
                    <div
                      key={ex.phrase}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 flex items-start justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--ink-primary)]">
                          {ex.phrase}
                        </p>
                        <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                          {ex.focusTip}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(ex.phrase)}
                        className="shrink-0 inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Audio
                      </button>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-2">
                  <p className="text-xs font-bold text-amber-950">
                    Mini-Reto: {tenMinuteAction.map.miniDrill.prompt}
                  </p>
                  {tenMinuteAction.map.miniDrill.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTenMinDrillOption(idx)}
                      className={`block w-full rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${
                        tenMinDrillOption === idx
                          ? idx === tenMinuteAction.map.miniDrill.correctIndex
                            ? "border-emerald-500 bg-emerald-100 font-semibold text-emerald-950"
                            : "border-rose-500 bg-rose-100 text-rose-950"
                          : "border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                  {tenMinDrillOption !== null && (
                    <p className="text-xs font-medium text-slate-800 pt-1">
                      {tenMinuteAction.map.miniDrill.explanation}
                    </p>
                  )}
                </div>
              </div>
            )}

            {tenMinuteAction.kind === "interview-question" && (
              <div className="space-y-3">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-[var(--ink-primary)]">
                    &ldquo;{tenMinuteAction.question.question}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(tenMinuteAction.question.question)
                    }
                    className="shrink-0 inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Audio
                  </button>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
                  <p className="text-xs font-semibold uppercase text-emerald-900 mb-1.5">
                    3 Puntos Clave (responde en voz alta en 90s)
                  </p>
                  <ul className="space-y-1.5 text-xs text-emerald-950">
                    {tenMinuteAction.question.keyBullets.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tenMinuteAction.kind === "reading" && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2">
                <p className="text-sm text-[var(--ink-primary)]">
                  {tenMinuteAction.book
                    ? `Lee 10 minutos de «${tenMinuteAction.book.title}» (${tenMinuteAction.book.format}).`
                    : "Abre cualquier lectura pendiente de Entre páginas y lee 10 minutos sin presión."}
                </p>
                {tenMinuteAction.book && (
                  <Button
                    variant="read"
                    size="sm"
                    onClick={() => {
                      if (tenMinuteAction.book) {
                        void onLogQuick15(tenMinuteAction.book);
                      }
                      setTenMinOpen(false);
                    }}
                  >
                    <Clock className="h-4 w-4" />
                    Registrar +15 min en lectura
                  </Button>
                )}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <Button variant="outline" onClick={() => setTenMinOpen(false)}>
                Cerrar
              </Button>
              <Button
                variant="learn"
                onClick={() => {
                  onCompleteTenMinuteSession?.({
                    kind: tenMinuteAction.kind,
                    title: tenMinuteAction.title,
                  });
                  setTenMinOpen(false);
                }}
              >
                <CheckCircle2 className="h-4 w-4" />
                Completar sesión (10 min)
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Section 1: Active Reading (Max 2 slots, 1-tap +15 min, zero guilt) */}
      <section aria-labelledby="today-reading-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-[var(--accent-read-ink)]" />
            <h3
              id="today-reading-heading"
              className="text-sm font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
            >
              Lecturas activas ({activeBooks.length}/2)
            </h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("read", "catalog")}
            className="text-[var(--accent-read-ink)]"
          >
            Catálogo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeBooks.map((book) => {
            const stat = bookStats.get(book.id) ?? { minutes: 0, count: 0 };
            const pct = Math.min(100, Math.round((stat.minutes / 180) * 100));
            return (
              <Card key={book.id} className="overflow-hidden">
                <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenBookInRead(book.id)}
                      title={book.title}
                      className="min-h-[44px] flex items-center text-left cursor-pointer group w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-read)] rounded-md"
                    >
                      <h4 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] leading-snug group-hover:text-[var(--accent-read-ink)] transition">
                        {truncateChars(book.title, 45)}
                      </h4>
                    </button>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
                        <span>
                          {stat.minutes} min · {stat.count}{" "}
                          {stat.count === 1 ? "sesión" : "sesiones"}
                        </span>
                        <span>{book.format}</span>
                      </div>
                      <div
                        className="h-1.5 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full rounded-full bg-[var(--accent-read)] transition-all"
                          style={{ width: `${Math.max(pct, stat.minutes > 0 ? 8 : 0)}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <Button
                      variant="read"
                      className="flex-1"
                      onClick={() => void onLogQuick15(book)}
                    >
                      <Clock className="h-4 w-4" />
                      +15 min
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Crear nota Cornell de ${book.title}`}
                      onClick={() =>
                        onCreateCornell({
                          linkType: "book",
                          linkId: book.id,
                          linkLabel: book.title,
                        })
                      }
                    >
                      <NotebookPen className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {activeBooks.length < 2 && (
            <Card className="border-dashed bg-[var(--bg-muted)]/40">
              <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--ink-secondary)]">
                    Espacio disponible ({activeBooks.length}/2)
                  </p>
                  <p className="font-editorial text-lg font-medium text-[var(--ink-primary)]">
                    {suggestedRouteBook
                      ? truncateChars(suggestedRouteBook.book.title, 45)
                      : "Elige una lectura del catálogo"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestedRouteBook && (
                    <Button
                      variant="read"
                      onClick={() =>
                        void onActivateBook(suggestedRouteBook.book.id)
                      }
                    >
                      Activar lectura
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => onNavigate("read", "catalog")}
                  >
                    Explorar catálogo
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Calm Weekly Cadence (Zero guilt copy) */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center gap-2">
            {weekDates.map((d) => {
              const mins = weekMinutesByDay.get(d.iso) ?? 0;
              const active = mins > 0;
              return (
                <div
                  key={d.iso}
                  title={`${d.iso}: ${mins} min`}
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold border transition ${
                    active
                      ? "bg-[var(--accent-read)] text-white border-[var(--accent-read)]"
                      : d.isToday
                        ? "bg-[var(--accent-read-soft)] text-[var(--accent-read-ink)] border-[var(--accent-read-border)]"
                        : "bg-[var(--bg-muted)] text-[var(--ink-secondary)] border-transparent"
                  }`}
                >
                  {d.shortLabel}
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[var(--ink-secondary)]">
            Esta semana:{" "}
            <strong className="text-[var(--ink-primary)]">
              {weekSummary.minutes} min
            </strong>{" "}
            en {weekSummary.days} {weekSummary.days === 1 ? "día" : "días"}
          </p>
        </div>
      </section>

      {/* Section 2: Study & Languages (1-tap progress) */}
      <section aria-labelledby="today-learn-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-[var(--accent-learn-ink)]" />
            <h3
              id="today-learn-heading"
              className="text-sm font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
            >
              Aprender hoy
            </h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("learn", "tracks")}
            className="text-[var(--accent-learn-ink)]"
          >
            Ver rutas
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Next QA Automation Session */}
          <Card>
            <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="learn">
                    {nextStudyItem.moduleCode} · {nextStudyItem.session.code}
                  </Badge>
                  <span className="text-xs text-[var(--ink-secondary)]">
                    {nextStudyItem.completedCount}/{nextStudyItem.totalSessions}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-[var(--ink-primary)] leading-snug">
                  {nextStudyItem.session.title}
                </h4>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {truncateWords(
                    nextStudyItem.session.topics.slice(0, 2).join(" · "),
                    16
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={sessionDone ? "secondary" : "learn"}
                  className="flex-1"
                  onClick={() =>
                    onToggleProgramSession(nextStudyItem.session.id)
                  }
                >
                  {sessionDone ? (
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-done-ink)]" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                  {sessionDone ? "Sesión completada" : "Marcar completada"}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Crear nota Cornell de ${nextStudyItem.session.title}`}
                  onClick={() =>
                    onCreateCornell({
                      linkType: "program",
                      linkId: nextStudyItem.session.id,
                      linkLabel: `${nextStudyItem.session.code} ${nextStudyItem.session.title}`,
                    })
                  }
                >
                  <NotebookPen className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Today's Language Slot */}
          <Card>
            <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="learn">
                    <Globe2 className="h-3.5 w-3.5" />
                    Idiomas · {todayLanguageSlot.slot.day}
                  </Badge>
                  <button
                    type="button"
                    onClick={() => onNavigate("learn", "languages")}
                    className="text-xs font-medium text-[var(--accent-learn-ink)] hover:underline cursor-pointer min-h-[44px] inline-flex items-center px-1"
                  >
                    Plan semanal
                  </button>
                </div>
                <h4 className="text-base font-semibold text-[var(--ink-primary)] leading-snug">
                  {todayLanguageSlot.slot.language}
                </h4>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {truncateWords(todayLanguageSlot.slot.focus, 16)}
                </p>
              </div>

              <Button
                variant={todayLanguageSlot.done ? "secondary" : "outline"}
                className="w-full"
                onClick={() => onToggleLanguageWeekly(todayLanguageSlot.key)}
              >
                {todayLanguageSlot.done ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-done-ink)]" />
                ) : (
                  <Circle className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                )}
                {todayLanguageSlot.done
                  ? "Práctica de hoy completada"
                  : "Marcar práctica de hoy"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Section 3: Cornell Notes (2 steps max) */}
      <section aria-labelledby="today-notes-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-4 w-4 text-[var(--ink-secondary)]" />
            <h3
              id="today-notes-heading"
              className="text-sm font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
            >
              Notas Cornell ({cornellNotes.length})
            </h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onCreateCornell()}
          >
            <Plus className="h-4 w-4" />
            Nueva nota
          </Button>
        </div>

        {latestNote ? (
          <Card>
            <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)] truncate">
                  {latestNote.title}
                </p>
                <p className="text-sm text-[var(--ink-secondary)] truncate mt-0.5">
                  {latestNote.summary ||
                    latestNote.linkLabel ||
                    "Continúa sintetizando tus ideas."}
                </p>
              </div>
              <Button
                variant="secondary"
                className="shrink-0"
                onClick={() => onOpenCornellNote(latestNote.id)}
              >
                Abrir nota
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-dashed">
            <CardContent className="p-5 flex items-center justify-between gap-3">
              <p className="text-sm text-[var(--ink-secondary)]">
                Captura ideas clave de tus libros o módulos en formato Cornell.
              </p>
              <Button variant="learn" onClick={() => onCreateCornell()}>
                Crear primera nota
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
