import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Copy,
  GraduationCap,
  NotebookPen,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { BookItem, CornellDraftLink } from "@/lib/types";
import { cn, countWords, createClientId, getTodayIsoDate } from "@/lib/utils";
import type { CornellLinkType, CornellNote } from "@/types/learning";

interface CornellWorkspaceProps {
  notes: CornellNote[];
  books: BookItem[];
  selectedNoteId: string | null;
  draftLink: CornellDraftLink | null;
  onClearDraftLink: () => void;
  onSaveNote: (note: CornellNote) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<void>;
}

const SUMMARY_MAX_CHARS = 300;
const RECALL_MAX_WORDS_PER_LINE = 12;

const LINK_TYPE_LABELS: Record<CornellLinkType, string> = {
  general: "General",
  track: "Ruta de Dominio",
  module: "Módulo de estudio",
  program: "Programa QA / Carrera",
  playbook: "Playbook técnico",
  language: "Idiomas",
  leadership: "Liderazgo",
  book: "Libro (Entre páginas)",
  work: "Obra / Serie",
};

type MobileCornellTab = "recall" | "notes" | "summary";

export function CornellWorkspace({
  notes,
  books,
  selectedNoteId,
  draftLink,
  onClearDraftLink,
  onSaveNote,
  onDeleteNote,
}: CornellWorkspaceProps) {
  const [filterScope, setFilterScope] = useState<"all" | "learn" | "read">("all");
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState<string | null>(
    selectedNoteId ?? notes[0]?.id ?? null
  );
  const [mobileTab, setMobileTab] = useState<MobileCornellTab>("notes");
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  // Editor form state
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getTodayIsoDate());
  const [tagsInput, setTagsInput] = useState("");
  const [linkType, setLinkType] = useState<CornellLinkType>("general");
  const [linkId, setLinkId] = useState("");
  const [linkLabel, setLinkLabel] = useState("");
  const [recall, setRecall] = useState("");
  const [notesBody, setNotesBody] = useState("");
  const [summary, setSummary] = useState("");

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeId) ?? null,
    [notes, activeId]
  );

  useEffect(() => {
    if (selectedNoteId) {
      setActiveId(selectedNoteId);
    }
  }, [selectedNoteId]);

  useEffect(() => {
    if (draftLink) {
      setActiveId(null);
      setTitle(`Notas Cornell — ${draftLink.linkLabel}`);
      setDate(getTodayIsoDate());
      setTagsInput(
        draftLink.linkType === "book" || draftLink.linkType === "work"
          ? "Lectura, Entre páginas"
          : "Aprendizaje, Mastery Hub"
      );
      setLinkType(draftLink.linkType);
      setLinkId(draftLink.linkId);
      setLinkLabel(draftLink.linkLabel);
      setRecall("¿Cuál es la idea central?\n¿Qué aplicaré en la práctica?");
      setNotesBody("- ");
      setSummary("");
      setMobileTab("notes");
      onClearDraftLink();
    }
  }, [draftLink, onClearDraftLink]);

  useEffect(() => {
    if (!activeNote) return;
    setTitle(activeNote.title);
    setDate(activeNote.date);
    setTagsInput(activeNote.tags.join(", "));
    setLinkType(activeNote.linkType);
    setLinkId(activeNote.linkId ?? "");
    setLinkLabel(activeNote.linkLabel ?? "");
    setRecall(activeNote.recall);
    setNotesBody(activeNote.notes);
    setSummary(activeNote.summary.slice(0, SUMMARY_MAX_CHARS));
  }, [activeNote]);

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return notes.filter((note) => {
      const isRead = note.linkType === "book" || note.linkType === "work";
      if (filterScope === "read" && !isRead) return false;
      if (filterScope === "learn" && isRead) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.recall.toLowerCase().includes(q) ||
        note.notes.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        (note.linkLabel ?? "").toLowerCase().includes(q)
      );
    });
  }, [notes, filterScope, search]);

  const quickLinkBooks = useMemo(
    () =>
      books
        .filter(
          (b) =>
            b.status === "Leyendo" ||
            b.status === "Pausado" ||
            b.tags.includes("crianza")
        )
        .slice(0, 8),
    [books]
  );

  const longRecallLines = useMemo(() => {
    return recall
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && countWords(l) > RECALL_MAX_WORDS_PER_LINE)
      .length;
  }, [recall]);

  function startNewNote() {
    setActiveId(null);
    setTitle("");
    setDate(getTodayIsoDate());
    setTagsInput("");
    setLinkType("general");
    setLinkId("");
    setLinkLabel("");
    setRecall("");
    setNotesBody("");
    setSummary("");
    setMobileTab("notes");
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const now = new Date().toISOString();
      const note: CornellNote = {
        id: activeId ?? createClientId("cornell"),
        title: title.trim(),
        date: date || getTodayIsoDate(),
        tags: tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        recall,
        notes: notesBody,
        summary: summary.slice(0, SUMMARY_MAX_CHARS),
        linkType,
        linkId: linkId.trim() || undefined,
        linkLabel: linkLabel.trim() || undefined,
        createdAt: activeNote?.createdAt ?? now,
        updatedAt: now,
      };
      await onSaveNote(note);
      setActiveId(note.id);
    } finally {
      setSaving(false);
    }
  }

  async function handleCopyMarkdown() {
    const md = `# ${title || "Nota Cornell"}\n\n- **Fecha:** ${date}\n- **Vínculo:** ${LINK_TYPE_LABELS[linkType]}${linkLabel ? ` — ${linkLabel}` : ""}\n- **Etiquetas:** ${tagsInput || "—"}\n\n## Recall\n${recall}\n\n## Notes\n${notesBody}\n\n## Summary\n${summary}\n`;
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
            Sistema Cornell · Walter Pauk
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
            Notas Cornell
          </h2>
        </div>
        <Button onClick={startNewNote}>
          <Plus className="h-4 w-4" />
          Nueva nota
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Sidebar List */}
        <Card className="lg:col-span-4 h-fit">
          <CardHeader className="pb-3">
            <CardTitle>Tus notas ({filteredNotes.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrar notas…"
              aria-label="Filtrar notas Cornell"
            />
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "all", label: "Todas" },
                  { id: "learn", label: "Aprender" },
                  { id: "read", label: "Leer" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterScope(tab.id)}
                  className={cn(
                    "min-h-[44px] rounded-xl text-xs font-medium border cursor-pointer transition",
                    filterScope === tab.id
                      ? tab.id === "learn"
                        ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                        : tab.id === "read"
                          ? "bg-[var(--accent-read)] text-white border-[var(--accent-read)]"
                          : "bg-[var(--ink-primary)] text-[var(--bg-surface)] border-[var(--ink-primary)]"
                      : "bg-[var(--bg-canvas)] text-[var(--ink-secondary)] border-[var(--border-subtle)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[50dvh] overflow-y-auto pr-0.5">
              {filteredNotes.length === 0 ? (
                <p className="text-xs text-[var(--ink-secondary)] py-6 text-center">
                  Sin notas en este filtro.
                </p>
              ) : (
                filteredNotes.map((note) => {
                  const selected = note.id === activeId;
                  const isBook =
                    note.linkType === "book" || note.linkType === "work";
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setActiveId(note.id)}
                      className={cn(
                        "w-full min-h-[56px] text-left rounded-xl border p-3.5 transition cursor-pointer",
                        selected
                          ? "border-[var(--ink-primary)] bg-[var(--bg-muted)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-muted)]/60"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-editorial font-semibold text-base text-[var(--ink-primary)] line-clamp-2 leading-snug">
                          {note.title}
                        </span>
                        {isBook ? (
                          <BookOpen className="h-4 w-4 text-[var(--accent-read-ink)] shrink-0 mt-0.5" />
                        ) : (
                          <GraduationCap className="h-4 w-4 text-[var(--accent-learn-ink)] shrink-0 mt-0.5" />
                        )}
                      </div>
                      <p className="text-xs text-[var(--ink-secondary)] mt-1 truncate">
                        {note.date} ·{" "}
                        {note.linkLabel || LINK_TYPE_LABELS[note.linkType]}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right Editorial Cornell Sheet (30% / 70% desktop, Tabs on iPhone) */}
        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-editorial text-xl">
                <NotebookPen className="h-5 w-5 text-[var(--ink-secondary)]" />
                {activeId ? "Hoja Cornell" : "Nueva hoja Cornell"}
              </CardTitle>
              <CardDescription>
                Recall (≤ 12 palabras/ítem) · Notes · Summary (≤ 300 chars).
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleCopyMarkdown}>
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copiado" : "Markdown"}
              </Button>
              {activeId && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={async () => {
                    await onDeleteNote(activeId);
                    startNewNote();
                  }}
                  aria-label="Eliminar nota"
                >
                  <Trash2 className="h-4 w-4 text-[var(--accent-danger-ink)]" />
                </Button>
              )}
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              {/* Metadata Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="cornell-title"
                  >
                    Título
                  </label>
                  <Input
                    id="cornell-title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej: Cap. 2 Disciplina sin lágrimas"
                    className="font-editorial text-lg font-medium"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="cornell-date"
                  >
                    Fecha
                  </label>
                  <Input
                    id="cornell-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="cornell-link-type"
                  >
                    Enlazar a
                  </label>
                  <select
                    id="cornell-link-type"
                    value={linkType}
                    onChange={(e) =>
                      setLinkType(e.target.value as CornellLinkType)
                    }
                    className="min-h-[44px] w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-base text-[var(--ink-primary)]"
                  >
                    {Object.entries(LINK_TYPE_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="cornell-link-label"
                  >
                    Libro o módulo
                  </label>
                  <Input
                    id="cornell-link-label"
                    value={linkLabel}
                    onChange={(e) => setLinkLabel(e.target.value)}
                    placeholder="Ej: M4 Appium / Bushnell"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    className="text-xs font-medium text-[var(--ink-secondary)]"
                    htmlFor="cornell-tags"
                  >
                    Etiquetas
                  </label>
                  <Input
                    id="cornell-tags"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="crianza, QA, historia"
                  />
                </div>
              </div>

              {linkType === "book" && quickLinkBooks.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-[var(--ink-secondary)]">
                    Vincular libro:
                  </span>
                  {quickLinkBooks.slice(0, 5).map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => {
                        setLinkId(book.id);
                        setLinkLabel(book.title);
                      }}
                      className="min-h-[44px] inline-flex items-center rounded-full border border-[var(--accent-read-border)] bg-[var(--accent-read-soft)] px-3.5 text-xs font-medium text-[var(--accent-read-ink)] hover:opacity-90 cursor-pointer"
                    >
                      {book.title}
                    </button>
                  ))}
                </div>
              )}

              {/* Mobile Tabs (Recall | Notes | Summary) — hidden on md+ where 30/70 split renders */}
              <div
                role="tablist"
                aria-label="Secciones de la nota Cornell"
                className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--bg-muted)] p-1 border border-[var(--border-subtle)] md:hidden"
              >
                {(
                  [
                    { id: "recall", label: "Recall" },
                    { id: "notes", label: "Notes" },
                    { id: "summary", label: "Summary" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={mobileTab === t.id}
                    onClick={() => setMobileTab(t.id)}
                    className={cn(
                      "min-h-[44px] rounded-lg text-sm font-medium transition cursor-pointer",
                      mobileTab === t.id
                        ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                        : "text-[var(--ink-secondary)]"
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Editorial Cornell Sheet: 30% / 70% Split on Desktop, Tabbed on iPhone */}
              <div
                data-testid="cornell-sheet"
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 sm:p-4 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-[3fr_7fr] gap-4">
                  {/* Recall (30% on desktop) */}
                  <div
                    className={cn(
                      "space-y-1.5",
                      mobileTab !== "recall" && "hidden md:block"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-learn-ink)]"
                        htmlFor="cornell-recall"
                      >
                        Recall
                      </label>
                      <span
                        className={cn(
                          "text-[11px]",
                          longRecallLines > 0
                            ? "text-[var(--accent-queue-ink)] font-medium"
                            : "text-[var(--ink-secondary)]"
                        )}
                      >
                        {longRecallLines > 0
                          ? `${longRecallLines} línea(s) > 12 pal.`
                          : "≤ 12 pal./ítem"}
                      </span>
                    </div>
                    <Textarea
                      id="cornell-recall"
                      value={recall}
                      onChange={(e) => setRecall(e.target.value)}
                      placeholder="Preguntas clave o palabras gatillo…"
                      className="min-h-[260px] text-base leading-relaxed"
                    />
                  </div>

                  {/* Notes (70% on desktop, 55-72ch reading measure) */}
                  <div
                    className={cn(
                      "space-y-1.5",
                      mobileTab !== "notes" && "hidden md:block"
                    )}
                  >
                    <label
                      className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-read-ink)] block"
                      htmlFor="cornell-notes"
                    >
                      Notes · Apuntes
                    </label>
                    <Textarea
                      id="cornell-notes"
                      value={notesBody}
                      onChange={(e) => setNotesBody(e.target.value)}
                      placeholder="Ideas principales, citas, ejemplos y comandos…"
                      className="min-h-[260px] max-w-[68ch] text-[17px] leading-[1.65]"
                    />
                  </div>
                </div>

                {/* Summary (Bottom strip on desktop, dedicated tab on mobile, <= 300 chars) */}
                <div
                  className={cn(
                    "space-y-1.5 pt-3 border-t border-[var(--border-subtle)]",
                    mobileTab !== "summary" && "hidden md:block"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
                      htmlFor="cornell-summary"
                    >
                      Summary · Síntesis propia
                    </label>
                    <span
                      data-testid="summary-char-count"
                      className={cn(
                        "text-xs tabular-nums",
                        summary.length >= SUMMARY_MAX_CHARS
                          ? "text-[var(--accent-queue-ink)] font-semibold"
                          : "text-[var(--ink-secondary)]"
                      )}
                    >
                      {summary.length}/{SUMMARY_MAX_CHARS}
                    </span>
                  </div>
                  <Textarea
                    id="cornell-summary"
                    maxLength={SUMMARY_MAX_CHARS}
                    value={summary}
                    onChange={(e) =>
                      setSummary(e.target.value.slice(0, SUMMARY_MAX_CHARS))
                    }
                    placeholder="Sintetiza en 2–3 frases qué te llevas y qué aplicarás."
                    className="min-h-[100px] max-w-[68ch] text-[17px] leading-[1.65]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button type="submit" disabled={saving}>
                  <Save className="h-4 w-4" />
                  {saving ? "Guardando…" : "Guardar nota"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
