import { useCallback, useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { AppShell } from "@/components/AppShell";
import { AuthDialog } from "@/components/AuthDialog";
import { CommandSearchDialog } from "@/components/CommandSearchDialog";
import { CornellWorkspace } from "@/components/cornell/CornellWorkspace";
import { LearnSpace } from "@/components/learn/LearnSpace";
import { ReadSpace } from "@/components/read/ReadSpace";
import { TodayHome } from "@/components/today/TodayHome";
import { DeviceProvider } from "@/hooks/useDeviceContext";
import type { GlobalSearchHit } from "@/lib/global-search";
import { mergeLegacyHabitBackup } from "@/lib/habit-import";
import {
  canActivateAnotherBook,
  deleteCornellNoteFromSupabase,
  deleteSessionFromSupabase,
  enqueueMapSrsCard,
  insertSessionToSupabase,
  loadLocalWorkspaceState,
  loadSupabaseWorkspaceState,
  saveLearningStateToSupabase,
  saveLocalWorkspaceState,
  syncCatalogSeedToSupabase,
  upsertBookToSupabase,
  upsertCornellNoteToSupabase,
  upsertPlaybookToSupabase,
} from "@/lib/mastery-repo";
import { getMasterySupabase } from "@/lib/supabase";
import type {
  AppSpace,
  BookItem,
  CornellDraftLink,
  HabitImportResult,
  LearnSection,
  LearningStateData,
  LegacyHabitBackup,
  MasteryWorkspaceState,
  ReadSection,
  ReadingSession,
  ReadingTheme,
  SyncMode,
} from "@/lib/types";
import { createClientId, getTodayIsoDate } from "@/lib/utils";
import type { CornellNote, PlaybookEntry } from "@/types/learning";

const THEME_STORAGE_KEY = "mastery_hub_theme_v1";
const THEME_META_COLOR: Record<ReadingTheme, string> = {
  light: "#FBFBF9",
  sepia: "#F4ECD8",
  dark: "#121214",
};

function readInitialTheme(): ReadingTheme {
  if (typeof window === "undefined") return "light";
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === "light" || raw === "sepia" || raw === "dark") return raw;
  } catch {
    // ignore storage errors
  }
  return "light";
}

export default function App() {
  const [workspace, setWorkspace] = useState<MasteryWorkspaceState | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [syncMode, setSyncMode] = useState<SyncMode>("local");
  const [activeSpace, setActiveSpace] = useState<AppSpace>("today");
  const [learnSection, setLearnSection] = useState<LearnSection>("tracks");
  const [readSection, setReadSection] = useState<ReadSection>("today");
  const [theme, setTheme] = useState<ReadingTheme>(() => readInitialTheme());

  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const [focusedBookId, setFocusedBookId] = useState<string | null>(null);
  const [focusedLearnTargetId, setFocusedLearnTargetId] = useState<string | null>(
    null
  );
  const [selectedCornellId, setSelectedCornellId] = useState<string | null>(null);
  const [cornellDraftLink, setCornellDraftLink] =
    useState<CornellDraftLink | null>(null);

  const [toast, setToast] = useState<{
    text: string;
    tone: "ok" | "warn";
  } | null>(null);

  const toastTimer = useRef<number | null>(null);

  // Sync theme attribute + PWA meta theme-color
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", THEME_META_COLOR[theme]);
    }
  }, [theme]);

  const notify = useCallback((text: string, tone: "ok" | "warn" = "ok") => {
    setToast({ text, tone });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3600);
  }, []);

  const hydrateWorkspace = useCallback(async () => {
    const supabase = getMasterySupabase();
    if (supabase) {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          setUser(session.user);
          setSyncMode("supabase");
          const remote = await loadSupabaseWorkspaceState();
          setWorkspace(remote);
          saveLocalWorkspaceState(remote);
          return;
        }
      } catch {
        // Fallback to local state seamlessly
      }
    }
    setUser(null);
    setSyncMode("local");
    const local = await loadLocalWorkspaceState();
    setWorkspace(local);
  }, []);

  useEffect(() => {
    void hydrateWorkspace();
    const supabase = getMasterySupabase();
    if (!supabase) return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setSyncMode(session?.user ? "supabase" : "local");
    });
    return () => subscription.unsubscribe();
  }, [hydrateWorkspace]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const updateWorkspace = useCallback(
    (updater: (prev: MasteryWorkspaceState) => MasteryWorkspaceState) => {
      setWorkspace((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        saveLocalWorkspaceState(next);
        return next;
      });
    },
    []
  );

  const handleUpdateLearning = useCallback(
    (updater: (prev: LearningStateData) => LearningStateData) => {
      let nextLearning: LearningStateData | null = null;
      updateWorkspace((prev) => {
        nextLearning = updater(prev.learning);
        return { ...prev, learning: nextLearning };
      });
      if (nextLearning && user) {
        void saveLearningStateToSupabase(user, nextLearning).catch(() =>
          notify("Guardado localmente (pendiente sincronizar).", "warn")
        );
      }
    },
    [notify, updateWorkspace, user]
  );

  const handleAddPlaybook = useCallback(
    async (playbook: PlaybookEntry) => {
      updateWorkspace((prev) => ({
        ...prev,
        playbooks: [playbook, ...prev.playbooks],
      }));
      try {
        await upsertPlaybookToSupabase(user, playbook);
        notify("Playbook guardado.");
      } catch {
        notify("Playbook guardado localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user]
  );

  const handleUpdateBookStatus = useCallback(
    async (bookId: string, nextStatus: string): Promise<boolean> => {
      if (!workspace) return false;
      const target = workspace.books.find((b) => b.id === bookId);
      if (!target) return false;

      if (nextStatus === "Leyendo") {
        const guard = canActivateAnotherBook(workspace.books, bookId);
        if (!guard.allowed) {
          notify(
            `Máximo 2 lecturas activas (${guard.activeBooks.map((b) => b.title).join(" y ")}). Pausa o termina una primero.`,
            "warn"
          );
          return false;
        }
      }

      const updated: BookItem = {
        ...target,
        status: nextStatus,
        updatedAt: new Date().toISOString(),
      };
      updateWorkspace((prev) => ({
        ...prev,
        books: prev.books.map((b) => (b.id === bookId ? updated : b)),
      }));

      try {
        await upsertBookToSupabase(user, updated);
        notify(`«${updated.title}» → ${nextStatus}`);
      } catch {
        notify("Estado guardado localmente.", "warn");
      }
      return true;
    },
    [notify, updateWorkspace, user, workspace]
  );

  const handleToggleCrianzaTag = useCallback(
    async (bookId: string) => {
      if (!workspace) return;
      const target = workspace.books.find((b) => b.id === bookId);
      if (!target) return;
      const hasTag = target.tags.includes("crianza");
      const nextTags = hasTag
        ? target.tags.filter((t) => t !== "crianza")
        : [...target.tags, "crianza"];
      const updated: BookItem = {
        ...target,
        tags: nextTags,
        updatedAt: new Date().toISOString(),
      };
      updateWorkspace((prev) => ({
        ...prev,
        books: prev.books.map((b) => (b.id === bookId ? updated : b)),
      }));
      try {
        await upsertBookToSupabase(user, updated);
        notify(
          hasTag
            ? "Etiqueta crianza removida."
            : "Etiquetado como crianza (visible en Núcleo Familiar)."
        );
      } catch {
        notify("Etiqueta actualizada localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user, workspace]
  );

  const handleAddManualBook = useCallback(
    async (book: BookItem) => {
      if (!workspace) return;
      let normalized = book;
      if (book.status === "Leyendo") {
        const guard = canActivateAnotherBook(workspace.books, book.id);
        if (!guard.allowed) {
          normalized = { ...book, status: "Pendiente" };
          notify(
            "Ya tienes 2 lecturas activas: el libro se guardó como Pendiente.",
            "warn"
          );
        }
      }
      updateWorkspace((prev) => ({
        ...prev,
        books: [normalized, ...prev.books],
      }));
      try {
        await upsertBookToSupabase(user, normalized);
        notify(`«${normalized.title}» añadido a tu biblioteca.`);
      } catch {
        notify("Libro guardado localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user, workspace]
  );

  const handleLogSession = useCallback(
    async (input: {
      bookExternalId: string;
      bookTitle: string;
      date: string;
      minutes: number;
      note: string;
    }) => {
      const localId = createClientId("session");
      const optimistic: ReadingSession = {
        id: localId,
        bookExternalId: input.bookExternalId,
        bookTitle: input.bookTitle,
        date: input.date,
        minutes: input.minutes,
        note: input.note,
        createdAt: new Date().toISOString(),
      };

      updateWorkspace((prev) => ({
        ...prev,
        sessions: [optimistic, ...prev.sessions].sort((a, b) =>
          b.date.localeCompare(a.date)
        ),
      }));

      try {
        const remoteId = await insertSessionToSupabase(user, optimistic);
        if (remoteId && remoteId !== localId) {
          updateWorkspace((prev) => ({
            ...prev,
            sessions: prev.sessions.map((s) =>
              s.id === localId ? { ...s, id: remoteId } : s
            ),
          }));
        }
        notify(`+${input.minutes} min registrados en «${input.bookTitle}».`);
      } catch {
        notify("Sesión guardada localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user]
  );

  const handleDeleteSession = useCallback(
    async (sessionId: string) => {
      updateWorkspace((prev) => ({
        ...prev,
        sessions: prev.sessions.filter((s) => s.id !== sessionId),
      }));
      try {
        await deleteSessionFromSupabase(user, sessionId);
        notify("Sesión eliminada.");
      } catch {
        notify("Sesión eliminada localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user]
  );

  const handleImportLegacyHabit = useCallback(
    async (
      backup: LegacyHabitBackup
    ): Promise<HabitImportResult["summary"]> => {
      if (!workspace) {
        return {
          statesUpdated: 0,
          booksAdded: 0,
          sessionsAdded: 0,
          sessionsSkippedAsDuplicate: 0,
          demotedActiveTitles: [],
        };
      }

      const prevBookById = new Map(workspace.books.map((b) => [b.id, b]));
      const prevSessionIds = new Set(workspace.sessions.map((s) => s.id));
      const merged = mergeLegacyHabitBackup(
        workspace.books,
        workspace.sessions,
        backup
      );

      updateWorkspace((prev) => ({
        ...prev,
        books: merged.nextBooks,
        sessions: merged.nextSessions,
      }));

      if (user) {
        try {
          const changedBooks = merged.nextBooks.filter((book) => {
            const old = prevBookById.get(book.id);
            return !old || old.status !== book.status;
          });
          for (const book of changedBooks) {
            await upsertBookToSupabase(user, book);
          }
          const newSessions = merged.nextSessions.filter(
            (s) => !prevSessionIds.has(s.id)
          );
          for (const session of newSessions) {
            await insertSessionToSupabase(user, session);
          }
        } catch {
          notify(
            "Respaldo fusionado localmente (pendiente sincronizar).",
            "warn"
          );
        }
      }

      notify(
        `Respaldo importado: ${merged.summary.sessionsAdded} sesiones y ${merged.summary.statesUpdated} estados.`
      );
      return merged.summary;
    },
    [notify, updateWorkspace, user, workspace]
  );

  const handleSaveCornell = useCallback(
    async (note: CornellNote) => {
      updateWorkspace((prev) => {
        const exists = prev.cornellNotes.some((n) => n.id === note.id);
        return {
          ...prev,
          cornellNotes: exists
            ? prev.cornellNotes.map((n) => (n.id === note.id ? note : n))
            : [note, ...prev.cornellNotes],
        };
      });
      try {
        await upsertCornellNoteToSupabase(user, note);
        notify("Nota Cornell guardada.");
      } catch {
        notify("Nota Cornell guardada localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user]
  );

  const handleDeleteCornell = useCallback(
    async (noteId: string) => {
      updateWorkspace((prev) => ({
        ...prev,
        cornellNotes: prev.cornellNotes.filter((n) => n.id !== noteId),
      }));
      try {
        await deleteCornellNoteFromSupabase(user, noteId);
        notify("Nota Cornell eliminada.");
      } catch {
        notify("Nota eliminada localmente.", "warn");
      }
    },
    [notify, updateWorkspace, user]
  );

  const handleCreateCornellFromItem = useCallback(
    (link?: CornellDraftLink) => {
      setCornellDraftLink(link ?? null);
      setSelectedCornellId(null);
      setActiveSpace("cornell");
    },
    []
  );

  const handleSelectSearchHit = useCallback((hit: GlobalSearchHit) => {
    setActiveSpace(hit.space);
    if (hit.space === "learn" && hit.section) {
      setLearnSection(hit.section as LearnSection);
      setFocusedLearnTargetId(hit.targetId ?? null);
    } else if (hit.space === "read" && hit.section) {
      setReadSection(hit.section as ReadSection);
      if (
        hit.targetId &&
        (hit.id.startsWith("book:") || hit.id.startsWith("route:"))
      ) {
        setFocusedBookId(hit.targetId);
      }
    } else if (hit.space === "cornell" && hit.targetId) {
      setSelectedCornellId(hit.targetId);
    }
  }, []);

  const handleNavigate = useCallback(
    (space: AppSpace, sub?: LearnSection | ReadSection) => {
      setActiveSpace(space);
      if (space === "learn" && sub) {
        setLearnSection(sub as LearnSection);
      } else if (space === "read" && sub) {
        setReadSection(sub as ReadSection);
      }
    },
    []
  );

  if (!workspace) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[var(--bg-canvas)] p-6">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-5 text-center shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
            Mastery Hub
          </p>
          <p className="font-editorial text-lg text-[var(--ink-primary)] mt-1">
            Cargando tu espacio de estudio y lectura…
          </p>
        </div>
      </div>
    );
  }

  const activeBooksCount = workspace.books.filter(
    (b) => b.status === "Leyendo"
  ).length;

  return (
    <DeviceProvider>
      <AppShell
        activeSpace={activeSpace}
        onChangeSpace={setActiveSpace}
        learnSection={learnSection}
        onChangeLearnSection={setLearnSection}
        readSection={readSection}
        onChangeReadSection={setReadSection}
        theme={theme}
        onChangeTheme={setTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        user={user}
        syncMode={syncMode}
        activeBooksCount={activeBooksCount}
        cornellCount={workspace.cornellNotes.length}
      >
        {activeSpace === "today" && (
          <TodayHome
            books={workspace.books}
            routes={workspace.routes}
            sessions={workspace.sessions}
            learning={workspace.learning}
            cornellNotes={workspace.cornellNotes}
            onLogQuick15={(book) =>
              handleLogSession({
                bookExternalId: book.id,
                bookTitle: book.title,
                date: getTodayIsoDate(),
                minutes: 15,
                note: "Sesión rápida desde Hoy",
              })
            }
            onActivateBook={(bookId) =>
              handleUpdateBookStatus(bookId, "Leyendo")
            }
            onOpenBookInRead={(bookId) => {
              setActiveSpace("read");
              setReadSection("catalog");
              setFocusedBookId(bookId);
            }}
            onToggleProgramSession={(sessionId) => {
              handleUpdateLearning((prev) => {
                const exists = prev.programCompletedSessions.includes(sessionId);
                return {
                  ...prev,
                  programCompletedSessions: exists
                    ? prev.programCompletedSessions.filter(
                        (id) => id !== sessionId
                      )
                    : [...prev.programCompletedSessions, sessionId],
                };
              });
            }}
            onToggleLanguageWeekly={(key) => {
              handleUpdateLearning((prev) => ({
                ...prev,
                languageHabits: {
                  ...prev.languageHabits,
                  [key]: !prev.languageHabits[key],
                },
              }));
            }}
            onCompleteTenMinuteSession={(entry) => {
              handleUpdateLearning((prev) => ({
                ...prev,
                tenMinuteSessions: [
                  {
                    id: createClientId("tenmin"),
                    date: getTodayIsoDate(),
                    kind: entry.kind,
                    title: entry.title,
                    minutes: 10,
                  },
                  ...(prev.tenMinuteSessions ?? []),
                ],
              }));
              notify("Sesión Modo 10 min registrada · Racha activa.");
            }}
            onNavigate={handleNavigate}
            onOpenTrack={(trackId) => {
              setFocusedLearnTargetId(trackId);
              setActiveSpace("learn");
              setLearnSection("tracks");
            }}
            onCreateCornell={handleCreateCornellFromItem}
            onOpenCornellNote={(noteId) => {
              setSelectedCornellId(noteId);
              setActiveSpace("cornell");
            }}
            onOpenSearch={() => setSearchOpen(true)}
          />
        )}

        {activeSpace === "learn" && (
          <LearnSpace
            section={learnSection}
            learning={workspace.learning}
            playbooks={workspace.playbooks}
            onUpdateLearning={handleUpdateLearning}
            onAddPlaybook={handleAddPlaybook}
            onCreateCornell={handleCreateCornellFromItem}
            focusedTargetId={focusedLearnTargetId}
          />
        )}

        {activeSpace === "read" && (
          <ReadSpace
            section={readSection}
            books={workspace.books}
            works={workspace.works}
            routes={workspace.routes}
            sessions={workspace.sessions}
            focusedBookId={focusedBookId}
            onClearFocusedBook={() => setFocusedBookId(null)}
            onUpdateBookStatus={handleUpdateBookStatus}
            onToggleCrianzaTag={handleToggleCrianzaTag}
            onAddManualBook={handleAddManualBook}
            onLogSession={handleLogSession}
            onDeleteSession={handleDeleteSession}
            onImportLegacyHabit={handleImportLegacyHabit}
            onCreateCornell={handleCreateCornellFromItem}
            bookTrackLinks={workspace.learning.bookTrackLinks}
            onLinkBookToTrack={(bookId, trackId) => {
              handleUpdateLearning((prev) => ({
                ...prev,
                bookTrackLinks: {
                  ...(prev.bookTrackLinks ?? {}),
                  [bookId]: trackId,
                },
              }));
              notify("Libro vinculado al track.");
            }}
            onSendTakeawaysToSrs={(book, trackId, takeaways) => {
              let addedCount = 0;
              handleUpdateLearning((prev) => {
                let cards = prev.trackSrsCards ?? [];
                takeaways.forEach((idea, idx) => {
                  const res = enqueueMapSrsCard(cards, {
                    trackId,
                    mapId: `book-${book.id}-${idx + 1}`,
                    mapTitle: `Lectura · ${book.title}`,
                    front: `[${book.title}] ¿Qué aprendiste sobre: ${idea.slice(0, 80)}?`,
                    back: idea,
                  });
                  if (res.added) addedCount += 1;
                  cards = res.cards;
                });
                return { ...prev, trackSrsCards: cards };
              });
              notify(
                addedCount > 0
                  ? `${addedCount} ${addedCount === 1 ? "tarjeta enviada" : "tarjetas enviadas"} a SRS (Caja 1).`
                  : "Esos aprendizajes ya estaban en tu mazo SRS."
              );
            }}
          />
        )}

        {activeSpace === "cornell" && (
          <CornellWorkspace
            notes={workspace.cornellNotes}
            books={workspace.books}
            selectedNoteId={selectedCornellId}
            draftLink={cornellDraftLink}
            onClearDraftLink={() => setCornellDraftLink(null)}
            onSaveNote={handleSaveCornell}
            onDeleteNote={handleDeleteCornell}
          />
        )}
      </AppShell>

      <CommandSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        workspace={workspace}
        onSelectHit={handleSelectSearchHit}
        onNewCornellNote={() => handleCreateCornellFromItem()}
      />

      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        user={user}
        onAuthChanged={hydrateWorkspace}
        onSyncCatalog={async () => {
          if (!workspace || !user) return;
          const summary = await syncCatalogSeedToSupabase(user, workspace);
          notify(
            `Sincronizado: ${summary.booksSynced} libros y ${summary.routesSynced} rutas en Supabase.`
          );
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto z-50 max-w-md rounded-2xl border px-4 py-3 text-sm font-medium shadow-lg ${
            toast.tone === "warn"
              ? "border-[var(--accent-queue-border)] bg-[var(--accent-queue-soft)] text-[var(--accent-queue-ink)]"
              : "border-[var(--border-subtle)] bg-[var(--ink-primary)] text-[var(--bg-surface)]"
          }`}
        >
          {toast.text}
        </div>
      )}
    </DeviceProvider>
  );
}
