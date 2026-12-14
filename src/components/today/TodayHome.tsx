import { useMemo } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Globe2,
  GraduationCap,
  NotebookPen,
  Plus,
  Search,
} from "lucide-react";
import {
  AUTOMATION_PROGRAM,
  MULTILINGUAL_WEEKLY_SCHEDULE,
} from "@/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type {
  AppSpace,
  BookItem,
  CornellDraftLink,
  LearnSection,
  LearningStateData,
  ReadSection,
  ReadingRouteItem,
  ReadingSession,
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
  onNavigate: (
    space: AppSpace,
    sub?: LearnSection | ReadSection
  ) => void;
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
  onNavigate,
  onCreateCornell,
  onOpenCornellNote,
  onOpenSearch,
}: TodayHomeProps) {
  const todayIso = getTodayIsoDate();
  const weekDates = useMemo(() => getWeekDates(), []);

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
      </header>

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
            onClick={() => onNavigate("learn", "programs")}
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
