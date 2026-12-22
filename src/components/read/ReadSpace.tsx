import { useMemo, useState } from "react";
import {
  AlertCircle,
  Baby,
  BookMarked,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Lightbulb,
  NotebookPen,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import {
  CRIANZA_GUIDE,
  HABITO_SOSTENIBLE_GUIDE,
  HISTORIA_COLOMBIA_MUNDO_GUIDE,
  IDEAS_RESCATADAS_GUIDE,
} from "@/content/reading-guides";
import { LEARNING_TRACKS } from "@/tracks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { buildHabitExportPayload, parseLegacyHabitJson } from "@/lib/habit-import";
import {
  BOOK_STATUSES,
  type BookItem,
  type CornellDraftLink,
  type HabitImportResult,
  type LegacyHabitBackup,
  type ReadSection,
  type ReadingRouteItem,
  type ReadingSession,
  type WorkItem,
} from "@/lib/types";
import {
  createClientId,
  getTodayIsoDate,
  getWeekDates,
  normalizeText,
  truncateChars,
} from "@/lib/utils";

interface ReadSpaceProps {
  section: ReadSection;
  books: BookItem[];
  works: WorkItem[];
  routes: ReadingRouteItem[];
  sessions: ReadingSession[];
  focusedBookId: string | null;
  onClearFocusedBook: () => void;
  onUpdateBookStatus: (bookId: string, status: string) => Promise<boolean>;
  onToggleCrianzaTag: (bookId: string) => Promise<void>;
  onAddManualBook: (book: BookItem) => Promise<void>;
  onLogSession: (input: {
    bookExternalId: string;
    bookTitle: string;
    date: string;
    minutes: number;
    note: string;
  }) => Promise<void>;
  onDeleteSession: (sessionId: string) => Promise<void>;
  onImportLegacyHabit: (
    backup: LegacyHabitBackup
  ) => Promise<HabitImportResult["summary"]>;
  onCreateCornell: (link: CornellDraftLink) => void;
  bookTrackLinks?: Record<string, string>;
  onLinkBookToTrack?: (bookId: string, trackId: string) => void;
  onSendTakeawaysToSrs?: (
    book: BookItem,
    trackId: string,
    takeaways: string[]
  ) => void;
}

const PAGE_SIZE = 24;

function statusBadgeVariant(status: string): "read" | "done" | "amber" | "default" {
  if (status === "Leyendo") return "read";
  if (status === "Leído") return "done";
  if (status === "Por conseguir" || status === "Por identificar") return "amber";
  return "default";
}

export function ReadSpace({
  section,
  books,
  works,
  routes,
  sessions,
  focusedBookId,
  onClearFocusedBook,
  onUpdateBookStatus,
  onToggleCrianzaTag,
  onAddManualBook,
  onLogSession,
  onDeleteSession,
  onImportLegacyHabit,
  onCreateCornell,
  bookTrackLinks,
  onLinkBookToTrack,
  onSendTakeawaysToSrs,
}: ReadSpaceProps) {
  // Habit logger state
  const [sessionBookId, setSessionBookId] = useState<string>("");
  const [sessionMinutes, setSessionMinutes] = useState<number>(15);
  const [sessionDate, setSessionDate] = useState<string>(getTodayIsoDate());
  const [sessionNote, setSessionNote] = useState<string>("");

  // Import/Export modal
  const [importOpen, setImportOpen] = useState(false);
  const [importJsonText, setImportJsonText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [importSummary, setImportSummary] = useState<
    HabitImportResult["summary"] | null
  >(null);

  // Catalog filters & view mode
  const [catalogMode, setCatalogMode] = useState<"entries" | "works">("entries");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [formatFilter, setFormatFilter] = useState("ALL");
  const [areaFilter, setAreaFilter] = useState("ALL");
  const [bucketFilter, setBucketFilter] = useState("ALL");
  const [crianzaOnly, setCrianzaOnly] = useState(false);
  const [page, setPage] = useState(1);

  // Book detail modal & Add physical book modal
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [selectedRouteGroup, setSelectedRouteGroup] = useState<string>("ALL");
  const [takeawayDrafts, setTakeawayDrafts] = useState<[string, string, string]>([
    "",
    "",
    "",
  ]);
  const [addBookOpen, setAddBookOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newArea, setNewArea] = useState("Disfrute");
  const [newFormat, setNewFormat] = useState("Físico");
  const [newStatus, setNewStatus] = useState("Pendiente");
  const [newNote, setNewNote] = useState("");
  const [newIsCrianza, setNewIsCrianza] = useState(false);

  const effectiveSelectedBookId = focusedBookId ?? selectedBookId;
  const selectedBook = useMemo(
    () => books.find((b) => b.id === effectiveSelectedBookId) ?? null,
    [books, effectiveSelectedBookId]
  );

  const activeBooks = useMemo(
    () => books.filter((b) => b.status === "Leyendo"),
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

  const suggestedEntries = useMemo(() => {
    const byId = new Map(books.map((b) => [b.id, b]));
    return routes
      .filter((r) => r.code === "A1" || r.code === "A2" || r.code === "Q1")
      .map((r) => ({ route: r, book: byId.get(r.bookExternalId) }))
      .filter((x): x is { route: ReadingRouteItem; book: BookItem } =>
        Boolean(x.book)
      );
  }, [books, routes]);

  const crianzaBooks = useMemo(
    () => books.filter((b) => b.tags.includes("crianza")),
    [books]
  );

  const weekDays = useMemo(() => getWeekDates(), []);
  const weekIsoSet = useMemo(
    () => new Set(weekDays.map((d) => d.iso)),
    [weekDays]
  );

  const weeklyMinutes = useMemo(
    () =>
      sessions
        .filter((s) => weekIsoSet.has(s.date))
        .reduce((acc, s) => acc + s.minutes, 0),
    [sessions, weekIsoSet]
  );

  const minutesByDay = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of sessions) {
      map.set(s.date, (map.get(s.date) ?? 0) + s.minutes);
    }
    return map;
  }, [sessions]);

  const areas = useMemo(
    () =>
      Array.from(new Set(books.map((b) => b.area))).sort((a, b) =>
        a.localeCompare(b, "es")
      ),
    [books]
  );
  const formats = useMemo(
    () => Array.from(new Set(books.map((b) => b.format))).sort(),
    [books]
  );
  const buckets = useMemo(
    () =>
      Array.from(new Set(works.map((w) => w.bucket))).sort((a, b) =>
        a.localeCompare(b, "es")
      ),
    [works]
  );

  const routeGroups = useMemo(() => {
    const groups = new Map<string, ReadingRouteItem[]>();
    for (const r of routes) {
      const key = r.area || "General";
      const list = groups.get(key) ?? [];
      list.push(r);
      groups.set(key, list);
    }
    return Array.from(groups.entries()).map(([name, items]) => {
      const readCount = items.filter((item) => {
        const b = books.find((bk) => bk.id === item.bookExternalId);
        return b?.status === "Leído";
      }).length;
      return { name, items, readCount };
    });
  }, [books, routes]);

  const visibleRoutes = useMemo(() => {
    if (selectedRouteGroup === "ALL") return routes;
    return routes.filter((r) => (r.area || "General") === selectedRouteGroup);
  }, [routes, selectedRouteGroup]);

  const filteredBooks = useMemo(() => {
    const q = normalizeText(search);
    return books.filter((book) => {
      if (crianzaOnly && !book.tags.includes("crianza")) return false;
      if (statusFilter !== "ALL" && book.status !== statusFilter) return false;
      if (formatFilter !== "ALL" && book.format !== formatFilter) return false;
      if (areaFilter !== "ALL" && book.area !== areaFilter) return false;
      if (!q) return true;
      return (
        normalizeText(book.title).includes(q) ||
        normalizeText(book.author).includes(q) ||
        normalizeText(book.area).includes(q) ||
        normalizeText(book.category).includes(q) ||
        normalizeText(book.tags.join(" ")).includes(q)
      );
    });
  }, [books, search, statusFilter, formatFilter, areaFilter, crianzaOnly]);

  const filteredWorks = useMemo(() => {
    const q = normalizeText(search);
    return works.filter((work) => {
      if (crianzaOnly && !work.tags.includes("crianza")) return false;
      if (statusFilter !== "ALL" && work.status !== statusFilter) return false;
      if (bucketFilter !== "ALL" && work.bucket !== bucketFilter) return false;
      if (areaFilter !== "ALL" && work.area !== areaFilter) return false;
      if (!q) return true;
      return (
        normalizeText(work.title).includes(q) ||
        normalizeText(work.author).includes(q) ||
        normalizeText(work.area).includes(q) ||
        normalizeText(work.bucket).includes(q)
      );
    });
  }, [works, search, statusFilter, bucketFilter, areaFilter, crianzaOnly]);

  const totalItems =
    catalogMode === "entries" ? filteredBooks.length : filteredWorks.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pagedBooks = useMemo(
    () => filteredBooks.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredBooks, safePage]
  );
  const pagedWorks = useMemo(
    () => filteredWorks.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredWorks, safePage]
  );

  function closeDetailModal() {
    setSelectedBookId(null);
    onClearFocusedBook();
  }

  async function handleQuickSessionSubmit(e: React.FormEvent) {
    e.preventDefault();
    const targetBook =
      books.find((b) => b.id === sessionBookId) ??
      activeBooks[0] ??
      suggestedEntries[0]?.book;
    if (!targetBook) return;
    await onLogSession({
      bookExternalId: targetBook.id,
      bookTitle: targetBook.title,
      date: sessionDate || getTodayIsoDate(),
      minutes: Math.max(5, Math.min(240, Number(sessionMinutes) || 15)),
      note: sessionNote.trim(),
    });
    setSessionNote("");
  }

  function handleExportHabitJson() {
    const payload = buildHabitExportPayload(books, sessions);
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mi-habito-de-lectura.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setImportJsonText(text);
    setImportError(null);
  }

  async function handleRunImport() {
    setImportError(null);
    setImportSummary(null);
    try {
      const parsed = parseLegacyHabitJson(importJsonText);
      const summary = await onImportLegacyHabit(parsed);
      setImportSummary(summary);
    } catch (err) {
      setImportError(
        err instanceof Error ? err.message : "No se pudo leer el JSON."
      );
    }
  }

  async function handleCreateManualBook(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const tags: string[] = [];
    if (newIsCrianza || newArea.toLowerCase().includes("crianza")) {
      tags.push("crianza");
    }
    if (newArea.toLowerCase().includes("historia")) tags.push("historia");
    if (newArea.toLowerCase().includes("colombia")) {
      tags.push("historia-colombia");
    }

    const book: BookItem = {
      id: createClientId("manual"),
      title: newTitle.trim(),
      author: newAuthor.trim() || "Autor no especificado",
      area: newArea,
      format: newFormat,
      category:
        newFormat === "Físico"
          ? "Libro físico en casa"
          : newStatus === "Por conseguir"
            ? "Por conseguir"
            : "Alta manual",
      reason: "Añadido manualmente desde Entre páginas.",
      action: "Lectura a ritmo de 15 minutos.",
      status: newStatus,
      source: "manual",
      priority: "",
      filename: "",
      note: newNote.trim(),
      tags,
      isPhysical: newFormat === "Físico",
      updatedAt: new Date().toISOString(),
    };
    await onAddManualBook(book);
    setNewTitle("");
    setNewAuthor("");
    setNewNote("");
    setNewIsCrianza(false);
    setAddBookOpen(false);
  }

  const weeklyProgressPct = Math.min(
    100,
    Math.round(
      (weeklyMinutes / HABITO_SOSTENIBLE_GUIDE.weeklySuggestedMinutes) * 100
    )
  );

  const selectClass =
    "min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-base text-[var(--ink-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-read)]";

  // --- SHARED MODALS ---
  const modals = (
    <>
      {/* Book Detail Modal (Level 3 max) */}
      <Dialog
        open={Boolean(selectedBook)}
        onOpenChange={(open) => {
          if (!open) closeDetailModal();
        }}
      >
        <DialogContent>
          {selectedBook && (
            <div className="space-y-4">
              <DialogHeader>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  <Badge variant={statusBadgeVariant(selectedBook.status)}>
                    {selectedBook.status}
                  </Badge>
                  <Badge variant="default">{selectedBook.format}</Badge>
                  {selectedBook.tags.includes("crianza") && (
                    <Badge variant="done">crianza · Núcleo Familiar</Badge>
                  )}
                </div>
                <DialogTitle className="font-editorial text-2xl leading-snug">
                  {selectedBook.title}
                </DialogTitle>
                <DialogDescription>
                  {selectedBook.author} · {selectedBook.area}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2.5 text-sm text-[var(--ink-primary)] prose-reading">
                {selectedBook.reason && (
                  <div className="rounded-xl bg-[var(--bg-muted)] border border-[var(--border-subtle)] p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      Criterio personal
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">
                      {selectedBook.reason}
                    </p>
                  </div>
                )}
                {selectedBook.action && (
                  <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                      Siguiente paso
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">
                      {selectedBook.action}
                    </p>
                  </div>
                )}
                {selectedBook.note && (
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {selectedBook.note}
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-3 border-t border-[var(--border-subtle)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  Estado (máx. 2 en «Leyendo»)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {BOOK_STATUSES.map((st) => (
                    <Button
                      key={st}
                      size="sm"
                      variant={selectedBook.status === st ? "read" : "outline"}
                      onClick={() => onUpdateBookStatus(selectedBook.id, st)}
                    >
                      {st}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Vínculo a Track + 3 Aprendizajes -> SRS (1 clic) */}
              {(onLinkBookToTrack || onSendTakeawaysToSrs) && (
                <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]">
                    Conectar lectura con Track & Tarjetas SRS (1 clic)
                  </p>
                  {onLinkBookToTrack && (
                    <select
                      aria-label="Vincular libro a track"
                      value={bookTrackLinks?.[selectedBook.id] ?? ""}
                      onChange={(e) =>
                        onLinkBookToTrack(selectedBook.id, e.target.value)
                      }
                      className="w-full min-h-[40px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--ink-primary)]"
                    >
                      <option value="">Sin track vinculado (Lectura general)</option>
                      {LEARNING_TRACKS.map((track) => (
                        <option key={track.id} value={track.id}>
                          {track.title}
                        </option>
                      ))}
                    </select>
                  )}
                  {onSendTakeawaysToSrs && (
                    <div className="space-y-1.5">
                      <p className="text-[11px] text-[var(--ink-secondary)]">
                        Registra hasta 3 aprendizajes del capítulo para convertirlos en tarjetas SRS Caja 1:
                      </p>
                      {[0, 1, 2].map((idx) => (
                        <Input
                          key={idx}
                          value={takeawayDrafts[idx]}
                          onChange={(e) => {
                            const next: [string, string, string] = [
                              ...takeawayDrafts,
                            ] as [string, string, string];
                            next[idx] = e.target.value;
                            setTakeawayDrafts(next);
                          }}
                          placeholder={`Aprendizaje #${idx + 1} (ej. concepto clave o cita)`}
                        />
                      ))}
                      <Button
                        size="sm"
                        variant="learn"
                        disabled={takeawayDrafts.every((t) => !t.trim())}
                        onClick={() => {
                          const clean = takeawayDrafts
                            .map((t) => t.trim())
                            .filter(Boolean);
                          if (clean.length === 0) return;
                          onSendTakeawaysToSrs(
                            selectedBook,
                            bookTrackLinks?.[selectedBook.id] || "reading-general",
                            clean
                          );
                          setTakeawayDrafts(["", "", ""]);
                        }}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Convertir a tarjetas SRS (Caja 1)
                      </Button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <Button
                  size="sm"
                  variant={
                    selectedBook.tags.includes("crianza") ? "secondary" : "outline"
                  }
                  onClick={() => onToggleCrianzaTag(selectedBook.id)}
                >
                  <Baby className="h-4 w-4" />
                  {selectedBook.tags.includes("crianza")
                    ? "Etiqueta crianza activa"
                    : "Etiquetar crianza"}
                </Button>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="read"
                    onClick={async () => {
                      await onLogSession({
                        bookExternalId: selectedBook.id,
                        bookTitle: selectedBook.title,
                        date: getTodayIsoDate(),
                        minutes: 15,
                        note: "Sesión de 15 min",
                      });
                    }}
                  >
                    <Clock className="h-4 w-4" />
                    +15 min
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      onCreateCornell({
                        linkType: "book",
                        linkId: selectedBook.id,
                        linkLabel: `${selectedBook.title} (${selectedBook.author})`,
                      });
                      closeDetailModal();
                    }}
                  >
                    <NotebookPen className="h-4 w-4" />
                    Nota Cornell
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Import mi-habito-de-lectura.json Dialog */}
      <Dialog open={importOpen} onOpenChange={setImportOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-[var(--accent-read-ink)]" />
              Importar respaldo JSON
            </DialogTitle>
            <DialogDescription>
              Fusiona sin duplicados sesiones, estados y libros físicos desde{" "}
              <span className="font-mono-code text-xs">
                mi-habito-de-lectura.json
              </span>
              .
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            <label className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-muted)] px-4 py-3 text-sm text-[var(--ink-primary)] hover:opacity-90 cursor-pointer">
              <Upload className="h-4 w-4" />
              Seleccionar archivo JSON
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>

            <Textarea
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder='Pega aquí tu JSON ({"sessions": [...], "states": {...}, "addedBooks": [...]})'
              className="min-h-[140px] font-mono-code text-base"
            />

            {importError && (
              <div className="flex items-start gap-2 rounded-xl border border-[var(--accent-danger-border)] bg-[var(--accent-danger-soft)] p-3 text-xs text-[var(--accent-danger-ink)]">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{importError}</span>
              </div>
            )}

            {importSummary && (
              <div className="rounded-xl border border-[var(--accent-done-border)] bg-[var(--accent-done-soft)] p-3.5 text-xs text-[var(--accent-done-ink)] space-y-1">
                <p className="font-semibold">
                  Importación completada sin duplicados:
                </p>
                <p>• Estados actualizados: {importSummary.statesUpdated}</p>
                <p>• Libros manuales añadidos: {importSummary.booksAdded}</p>
                <p>• Sesiones importadas: {importSummary.sessionsAdded}</p>
                <p>
                  • Sesiones duplicadas omitidas:{" "}
                  {importSummary.sessionsSkippedAsDuplicate}
                </p>
                {importSummary.demotedActiveTitles.length > 0 && (
                  <p className="text-[var(--accent-queue-ink)] pt-1">
                    Regla máx. 2 activas: pausados{" "}
                    {importSummary.demotedActiveTitles.join(", ")}.
                  </p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setImportOpen(false)}>
                Cerrar
              </Button>
              <Button
                variant="read"
                onClick={handleRunImport}
                disabled={!importJsonText.trim()}
              >
                Importar respaldo
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Manual / Physical Book Dialog */}
      <Dialog open={addBookOpen} onOpenChange={setAddBookOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-editorial text-xl">
              Añadir libro físico o por conseguir
            </DialogTitle>
            <DialogDescription>
              Registra solo metadatos (nunca subas archivos de ebooks).
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateManualBook} className="space-y-3">
            <Input
              required
              placeholder="Título del libro"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <Input
              placeholder="Autor"
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                aria-label="Área"
                className={selectClass}
              >
                <option value="Disfrute">Disfrute</option>
                <option value="Historia de Colombia">
                  Historia de Colombia
                </option>
                <option value="Historia mundial">Historia mundial</option>
                <option value="Crianza">Crianza</option>
                <option value="Aprendizaje práctico">
                  Aprendizaje práctico
                </option>
                <option value="Tecnología">Tecnología</option>
                <option value="Literatura">Literatura</option>
              </select>
              <select
                value={newFormat}
                onChange={(e) => setNewFormat(e.target.value)}
                aria-label="Formato"
                className={selectClass}
              >
                <option value="Físico">Físico</option>
                <option value="Kindle / EPUB">Kindle / EPUB</option>
                <option value="Por conseguir">Por conseguir</option>
                <option value="Audiolibro">Audiolibro</option>
              </select>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                aria-label="Estado"
                className={selectClass}
              >
                {BOOK_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2.5 text-sm text-[var(--ink-primary)] min-h-[44px] cursor-pointer">
              <input
                type="checkbox"
                checked={newIsCrianza}
                onChange={(e) => setNewIsCrianza(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent-read)]"
              />
              Etiquetar como crianza (compartido con Núcleo Familiar)
            </label>
            <Textarea
              placeholder="Nota breve (edición o punto donde lo dejaste)"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setAddBookOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="read">
                Guardar libro
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );

  // --- SECTION: HÁBITO DE LECTURA ---
  if (section === "today") {
    return (
      <div className="space-y-6">
        {modals}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-read-ink)]">
              Entre páginas
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
              Hábito de lectura
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setImportOpen(true)}
            >
              <Upload className="h-4 w-4" />
              Importar JSON
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportHabitJson}
            >
              <Download className="h-4 w-4" />
              Exportar
            </Button>
            <Button
              variant="read"
              size="sm"
              onClick={() => setAddBookOpen(true)}
            >
              <Plus className="h-4 w-4" />
              Libro físico
            </Button>
          </div>
        </div>

        {/* 2 Active Slots (Minimalist: title <= 45 chars + progress + 1 CTA +15 min) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HABITO_SOSTENIBLE_GUIDE.slots.map((slotMeta, idx) => {
            const assignedBook = activeBooks[idx];
            const suggestion = suggestedEntries[idx];
            const stat = assignedBook
              ? bookStats.get(assignedBook.id) ?? { minutes: 0, count: 0 }
              : { minutes: 0, count: 0 };
            const pct = Math.min(100, Math.round((stat.minutes / 180) * 100));

            return (
              <Card key={slotMeta.slot}>
                <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
                  {assignedBook ? (
                    <>
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="read">{slotMeta.name}</Badge>
                          <span className="text-xs text-[var(--ink-secondary)]">
                            {assignedBook.format}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedBookId(assignedBook.id)}
                          title={assignedBook.title}
                          className="min-h-[44px] flex items-center text-left w-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-read)] rounded-md"
                        >
                          <h3 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] leading-snug group-hover:text-[var(--accent-read-ink)] transition">
                            {truncateChars(assignedBook.title, 45)}
                          </h3>
                        </button>

                        <div className="space-y-1.5">
                          <p className="text-xs text-[var(--ink-secondary)]">
                            {stat.minutes} min · {stat.count}{" "}
                            {stat.count === 1 ? "sesión" : "sesiones"}
                          </p>
                          <div
                            className="h-1.5 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden"
                            aria-hidden="true"
                          >
                            <div
                              className="h-full rounded-full bg-[var(--accent-read)] transition-all"
                              style={{
                                width: `${Math.max(pct, stat.minutes > 0 ? 8 : 0)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="read"
                          className="flex-1"
                          onClick={() =>
                            onLogSession({
                              bookExternalId: assignedBook.id,
                              bookTitle: assignedBook.title,
                              date: getTodayIsoDate(),
                              minutes: 15,
                              note: "Sesión de 15 min",
                            })
                          }
                        >
                          <Clock className="h-4 w-4" />
                          +15 min
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Crear nota Cornell de ${assignedBook.title}`}
                          onClick={() =>
                            onCreateCornell({
                              linkType: "book",
                              linkId: assignedBook.id,
                              linkLabel: `${assignedBook.title} (${assignedBook.author})`,
                            })
                          }
                        >
                          <NotebookPen className="h-4 w-4" />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-1.5">
                        <Badge variant="default">
                          {slotMeta.name} · Disponible
                        </Badge>
                        <h3 className="font-editorial text-lg font-medium text-[var(--ink-primary)]">
                          {suggestion
                            ? truncateChars(suggestion.book.title, 45)
                            : "Espacio libre"}
                        </h3>
                      </div>

                      {suggestion && (
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="read"
                            className="flex-1"
                            onClick={() =>
                              onUpdateBookStatus(suggestion.book.id, "Leyendo")
                            }
                          >
                            Activar lectura
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() =>
                              setSelectedBookId(suggestion.book.id)
                            }
                          >
                            Ver ficha
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Weekly Cadence + Session Logger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-7">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[var(--accent-read-ink)]" />
                  Ritmo de esta semana
                </CardTitle>
                <Badge variant="read">
                  {weeklyMinutes} /{" "}
                  {HABITO_SOSTENIBLE_GUIDE.weeklySuggestedMinutes} min
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-muted)]">
                <div
                  className="h-full rounded-full bg-[var(--accent-read)] transition-all"
                  style={{ width: `${weeklyProgressPct}%` }}
                />
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {weekDays.map((day) => {
                  const mins = minutesByDay.get(day.iso) ?? 0;
                  return (
                    <div
                      key={day.iso}
                      className={`rounded-xl border p-2 text-center ${
                        mins > 0
                          ? "border-[var(--accent-done-border)] bg-[var(--accent-done-soft)] text-[var(--accent-done-ink)]"
                          : day.isToday
                            ? "border-[var(--accent-read-border)] bg-[var(--accent-read-soft)] text-[var(--accent-read-ink)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-muted)]/60 text-[var(--ink-secondary)]"
                      }`}
                    >
                      <p className="text-xs font-semibold">{day.shortLabel}</p>
                      <p className="text-[11px] mt-1 font-medium">
                        {mins > 0 ? `${mins}m` : "·"}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Recent Sessions */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                  Sesiones recientes ({sessions.length})
                </p>
                {sessions.length === 0 ? (
                  <p className="text-sm text-[var(--ink-secondary)] rounded-xl border border-dashed border-[var(--border-subtle)] p-4 text-center">
                    Pulsa «+15 min» en una lectura activa o importa tu respaldo
                    JSON.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {sessions.slice(0, 12).map((s) => (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[var(--ink-primary)] truncate">
                            {s.bookTitle}
                          </p>
                          <p className="text-xs text-[var(--ink-secondary)] truncate">
                            {s.date} · {s.minutes} min
                            {s.note ? ` · ${s.note}` : ""}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteSession(s.id)}
                          aria-label="Eliminar sesión"
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--ink-secondary)] hover:bg-[var(--accent-danger-soft)] hover:text-[var(--accent-danger-ink)] cursor-pointer transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5 h-fit">
            <CardHeader>
              <CardTitle>Registrar sesión manual</CardTitle>
              <CardDescription>
                Deja una nota corta para retomar sin fricción.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleQuickSessionSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="session-book"
                  >
                    Libro
                  </label>
                  <select
                    id="session-book"
                    value={
                      sessionBookId ||
                      activeBooks[0]?.id ||
                      suggestedEntries[0]?.book.id ||
                      ""
                    }
                    onChange={(e) => setSessionBookId(e.target.value)}
                    className={selectClass}
                  >
                    {activeBooks.length > 0 && (
                      <optgroup label="Leyendo ahora">
                        {activeBooks.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.title}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    <optgroup label="Propuestos y crianza">
                      {[...suggestedEntries.map((s) => s.book), ...crianzaBooks]
                        .filter(
                          (b, idx, arr) =>
                            arr.findIndex((x) => x.id === b.id) === idx
                        )
                        .map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.title}
                          </option>
                        ))}
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      className="text-xs font-medium text-[var(--ink-secondary)]"
                      htmlFor="session-mins"
                    >
                      Minutos
                    </label>
                    <Input
                      id="session-mins"
                      type="number"
                      min={5}
                      max={240}
                      value={sessionMinutes}
                      onChange={(e) =>
                        setSessionMinutes(Number(e.target.value))
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      className="text-xs font-medium text-[var(--ink-secondary)]"
                      htmlFor="session-date"
                    >
                      Fecha
                    </label>
                    <Input
                      id="session-date"
                      type="date"
                      value={sessionDate}
                      onChange={(e) => setSessionDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="session-note"
                  >
                    Frase para retomar (opcional)
                  </label>
                  <Input
                    id="session-note"
                    value={sessionNote}
                    onChange={(e) => setSessionNote(e.target.value)}
                    placeholder="Ej: Terminé cap. 2; seguir desde el ejemplo."
                  />
                </div>

                <Button type="submit" variant="read" className="w-full">
                  <Clock className="h-4 w-4" />
                  Guardar sesión
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // --- SECTION: MASTER CATALOG (1,010 ENTRIES / 422 WORKS) ---
  if (section === "catalog") {
    return (
      <div className="space-y-5">
        {modals}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-read-ink)]">
              Entre páginas · Catálogo privado
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
              Biblioteca Maestra
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] mt-1">
              {books.length} entradas · {works.length} obras únicas ·{" "}
              {crianzaBooks.length} en Crianza (Núcleo Familiar)
            </p>
          </div>
          <Button variant="read" onClick={() => setAddBookOpen(true)}>
            <Plus className="h-4 w-4" />
            Añadir libro
          </Button>
        </div>

        {/* Mode Toggle + Filters (all >= 44px) */}
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-[var(--bg-muted)] p-1 gap-1 border border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => {
                    setCatalogMode("entries");
                    setPage(1);
                  }}
                  className={`min-h-[44px] rounded-lg px-3.5 text-sm font-medium cursor-pointer transition ${
                    catalogMode === "entries"
                      ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                      : "text-[var(--ink-secondary)]"
                  }`}
                >
                  Entradas ({books.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCatalogMode("works");
                    setPage(1);
                  }}
                  className={`min-h-[44px] rounded-lg px-3.5 text-sm font-medium cursor-pointer transition ${
                    catalogMode === "works"
                      ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                      : "text-[var(--ink-secondary)]"
                  }`}
                >
                  Obras ({works.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCrianzaOnly((v) => !v);
                  setPage(1);
                }}
                aria-pressed={crianzaOnly}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-sm font-medium cursor-pointer transition ${
                  crianzaOnly
                    ? "bg-[var(--accent-done)] text-white border-[var(--accent-done)]"
                    : "bg-[var(--accent-done-soft)] text-[var(--accent-done-ink)] border-[var(--accent-done-border)]"
                }`}
              >
                <Baby className="h-4 w-4" />
                Crianza ({crianzaBooks.length})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar título, autor…"
                aria-label="Buscar en Biblioteca Maestra"
              />
              <select
                value={areaFilter}
                onChange={(e) => {
                  setAreaFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filtrar por área"
                className={selectClass}
              >
                <option value="ALL">Todas las áreas</option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filtrar por estado"
                className={selectClass}
              >
                <option value="ALL">Todos los estados</option>
                {BOOK_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              {catalogMode === "entries" ? (
                <select
                  value={formatFilter}
                  onChange={(e) => {
                    setFormatFilter(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filtrar por formato"
                  className={selectClass}
                >
                  <option value="ALL">Todos los formatos</option>
                  {formats.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  value={bucketFilter}
                  onChange={(e) => {
                    setBucketFilter(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Filtrar por bandeja"
                  className={selectClass}
                >
                  <option value="ALL">Todas las bandejas</option>
                  {buckets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)]">
          <span>
            {totalItems} resultados · Página {safePage} de {totalPages}
          </span>
          {(search ||
            statusFilter !== "ALL" ||
            areaFilter !== "ALL" ||
            formatFilter !== "ALL" ||
            bucketFilter !== "ALL" ||
            crianzaOnly) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setStatusFilter("ALL");
                setFormatFilter("ALL");
                setAreaFilter("ALL");
                setBucketFilter("ALL");
                setCrianzaOnly(false);
                setPage(1);
              }}
              className="min-h-[44px] inline-flex items-center px-2 text-[var(--accent-read-ink)] hover:underline font-medium cursor-pointer"
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Strict Editorial Cards: Title (<= 2 lines) + Author (1 line) + max 2 badges, NO synopsis in grid */}
        {catalogMode === "entries" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {pagedBooks.map((book) => {
              const isCrianza = book.tags.includes("crianza");
              return (
                <button
                  key={book.id}
                  type="button"
                  data-testid="catalog-card"
                  onClick={() => setSelectedBookId(book.id)}
                  className="text-left rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-[var(--accent-read)]/60 transition cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)] leading-snug line-clamp-2">
                      {book.title}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] mt-1 truncate">
                      {book.author}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge variant={statusBadgeVariant(book.status)}>
                      {book.status}
                    </Badge>
                    {isCrianza ? (
                      <Badge variant="done">crianza</Badge>
                    ) : (
                      <Badge variant="default">{book.format}</Badge>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {pagedWorks.map((work) => {
              const isCrianza = work.tags.includes("crianza");
              return (
                <Card
                  key={work.id}
                  data-testid="work-card"
                  className="p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)] leading-snug line-clamp-2">
                      {work.title}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] mt-1 truncate">
                      {work.author}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Badge variant="read">{work.bucket}</Badge>
                      {isCrianza ? (
                        <Badge variant="done">crianza</Badge>
                      ) : (
                        <Badge variant="default">
                          {work.fileCount}{" "}
                          {work.fileCount === 1 ? "archivo" : "archivos"}
                        </Badge>
                      )}
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label={`Crear nota Cornell de ${work.title}`}
                      onClick={() =>
                        onCreateCornell({
                          linkType: "work",
                          linkId: work.id,
                          linkLabel: work.title,
                        })
                      }
                    >
                      <NotebookPen className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Anterior
            </Button>
            <span className="text-sm font-medium text-[var(--ink-secondary)] px-3">
              {safePage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Siguiente
            </Button>
          </div>
        )}
      </div>
    );
  }

  // --- SECTION: ROUTES, HISTORY, CRIANZA & RESCUED IDEAS ---
  return (
    <div className="space-y-6">
      {modals}

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-read-ink)]">
          Entre páginas · Curaduría
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
          Rutas e Ideas
        </h2>
      </div>

      <Tabs defaultValue="routes14">
        <TabsList>
          <TabsTrigger value="routes14">
            <Compass className="h-4 w-4" />
            Rutas ({routes.length} libros · {routeGroups.length} colecciones)
          </TabsTrigger>
          <TabsTrigger value="history">
            <BookMarked className="h-4 w-4" />
            Historia
          </TabsTrigger>
          <TabsTrigger value="crianza">
            <Baby className="h-4 w-4" />
            Crianza
          </TabsTrigger>
          <TabsTrigger value="ideas">
            <Lightbulb className="h-4 w-4" />
            Ideas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="routes14" className="space-y-4">
          {/* Selector de colección + progreso por ruta */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedRouteGroup("ALL")}
              className={`min-h-[38px] rounded-full border px-3.5 text-xs font-semibold transition cursor-pointer ${
                selectedRouteGroup === "ALL"
                  ? "bg-[var(--accent-read)] text-white border-[var(--accent-read)]"
                  : "bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
              }`}
            >
              Todas ({routes.length})
            </button>
            {routeGroups.map((group) => {
              const active = selectedRouteGroup === group.name;
              return (
                <button
                  key={group.name}
                  type="button"
                  onClick={() => setSelectedRouteGroup(group.name)}
                  className={`min-h-[38px] rounded-full border px-3.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[var(--accent-read)] text-white border-[var(--accent-read)]"
                      : "bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {group.name} ({group.readCount}/{group.items.length})
                </button>
              );
            })}
          </div>

          {selectedRouteGroup !== "ALL" && (() => {
            const activeGroup = routeGroups.find((g) => g.name === selectedRouteGroup);
            if (!activeGroup) return null;
            const pct = Math.round(
              (activeGroup.readCount / Math.max(1, activeGroup.items.length)) * 100
            );
            return (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--ink-primary)]">
                    Ruta: {activeGroup.name}
                  </span>
                  <span className="text-[var(--ink-secondary)]">
                    {activeGroup.readCount}/{activeGroup.items.length} leídos ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-[var(--bg-muted)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent-read)] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })()}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleRoutes.map((route) => {
            const linkedBook = books.find((b) => b.id === route.bookExternalId);
            return (
              <Card key={route.code} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="read">
                      {route.code} · {route.area}
                    </Badge>
                    {linkedBook && (
                      <Badge variant={statusBadgeVariant(linkedBook.status)}>
                        {linkedBook.status}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="font-editorial text-xl mt-2 leading-snug">
                    {route.title}
                  </CardTitle>
                  <CardDescription>{route.moment}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {route.reason}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {linkedBook && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedBookId(linkedBook.id)}
                      >
                        <BookOpen className="h-4 w-4" />
                        Abrir ficha
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        onCreateCornell({
                          linkType: "book",
                          linkId: route.bookExternalId,
                          linkLabel: `${route.code} · ${route.title}`,
                        })
                      }
                    >
                      <NotebookPen className="h-4 w-4" />
                      Cornell
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-5">
          {HISTORIA_COLOMBIA_MUNDO_GUIDE.map((sec) => (
            <Card key={sec.id}>
              <CardHeader>
                <CardTitle className="font-editorial text-xl">
                  {sec.title}
                </CardTitle>
                <CardDescription className="prose-reading text-sm">
                  {sec.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {sec.items.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        <Badge
                          variant={
                            item.stage === "entrada"
                              ? "read"
                              : item.stage === "agil"
                                ? "amber"
                                : "default"
                          }
                        >
                          {item.stage}
                        </Badge>
                        <Badge variant="default">{item.format}</Badge>
                      </div>
                      <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)] mt-2 leading-snug">
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                        {item.author}
                      </p>
                      <p className="text-sm text-[var(--ink-secondary)] mt-2 leading-relaxed">
                        {item.note}
                      </p>
                    </div>
                    {item.bookExternalId && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-fit"
                        onClick={() => setSelectedBookId(item.bookExternalId!)}
                      >
                        Abrir ficha
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="crianza" className="space-y-5">
          <Card>
            <CardHeader>
              <Badge variant="done" className="w-fit">
                Compartido con Núcleo Familiar
              </Badge>
              <CardTitle className="font-editorial text-2xl mt-2">
                {CRIANZA_GUIDE.title}
              </CardTitle>
              <CardDescription className="prose-reading text-base">
                {CRIANZA_GUIDE.subtitle}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Crianza Books */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {crianzaBooks.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedBookId(book.id)}
                    className="rounded-xl border border-[var(--accent-done-border)] bg-[var(--accent-done-soft)]/60 p-4 text-left hover:border-[var(--accent-done)] transition cursor-pointer"
                  >
                    <Badge variant={statusBadgeVariant(book.status)}>
                      {book.status}
                    </Badge>
                    <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)] mt-2 line-clamp-2">
                      {book.title}
                    </p>
                    <p className="text-xs text-[var(--ink-secondary)] mt-1 truncate">
                      {book.author}
                    </p>
                  </button>
                ))}
              </div>

              {/* 6 Blocks in reading measure */}
              <div className="prose-reading space-y-4">
                {CRIANZA_GUIDE.blocks.map((block) => (
                  <article
                    key={block.blockNumber}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-1.5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-done-ink)]">
                      Bloque {block.blockNumber} · {block.title}
                    </p>
                    <p className="text-[17px] leading-[1.65] text-[var(--ink-primary)]">
                      <strong>Lectura:</strong> {block.reading}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      <strong>En casa:</strong> {block.practice}
                    </p>
                  </article>
                ))}

                <p className="text-xs text-[var(--ink-secondary)] rounded-xl bg-[var(--bg-muted)] border border-[var(--border-subtle)] p-3.5 leading-relaxed">
                  {CRIANZA_GUIDE.disclaimer}
                </p>
              </div>

              {/* Daily Tools + External Pediatric References */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    Tres recursos cotidianos
                  </p>
                  {CRIANZA_GUIDE.dailyTools.map((tool) => (
                    <p
                      key={tool.label}
                      className="text-sm text-[var(--ink-primary)] leading-relaxed"
                    >
                      <strong>{tool.label}:</strong> {tool.tip}
                    </p>
                  ))}
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
                    Guías pediátricas (CDC / AAP / NHS)
                  </p>
                  <div className="space-y-1.5">
                    {CRIANZA_GUIDE.externalReferences.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--accent-read-ink)] hover:bg-[var(--accent-read-soft)] transition"
                      >
                        <span>{ref.label}</span>
                        <ExternalLink className="h-4 w-4 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ideas" className="space-y-4">
          <Card>
            <CardHeader>
              <Badge variant="amber" className="w-fit">
                Actualizado {IDEAS_RESCATADAS_GUIDE.updatedAt}
              </Badge>
              <CardTitle className="font-editorial text-2xl mt-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[var(--accent-queue-ink)]" />
                Ideas rescatadas de descartes
              </CardTitle>
              <CardDescription className="prose-reading text-base">
                {IDEAS_RESCATADAS_GUIDE.summary}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="prose-reading space-y-6">
                {IDEAS_RESCATADAS_GUIDE.sections.map((sec) => (
                  <section key={sec.id} className="space-y-3">
                    <div>
                      <h4 className="font-editorial text-xl font-semibold text-[var(--ink-primary)]">
                        {sec.title}
                      </h4>
                      <p className="text-sm text-[var(--ink-secondary)] mt-0.5">
                        {sec.context}
                      </p>
                    </div>
                    <div className="space-y-2.5">
                      {sec.tips.map((tip) => (
                        <div
                          key={tip.title}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                        >
                          <p className="font-semibold text-base text-[var(--ink-primary)]">
                            {tip.title}
                          </p>
                          <p className="text-[17px] leading-[1.65] text-[var(--ink-secondary)] mt-1">
                            {tip.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                ))}

                <details className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] p-4">
                  <summary className="min-h-[44px] flex items-center text-sm font-semibold text-[var(--ink-primary)] cursor-pointer">
                    Qué se excluyó en la depuración
                  </summary>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-secondary)] list-disc pl-5">
                    {IDEAS_RESCATADAS_GUIDE.excludedSummary.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
