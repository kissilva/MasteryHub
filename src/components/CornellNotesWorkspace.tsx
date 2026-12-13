"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  Check,
  Copy,
  Eye,
  FileText,
  Link2,
  Pencil,
  Plus,
  Save,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import type {
  CornellLinkType,
  CornellNote,
  LearningTrack,
  UserProgressStore,
} from "@/types/learning";
import { MarkdownView } from "./MarkdownView";

export interface CornellDraftRequest {
  title: string;
  linkType: CornellLinkType;
  linkId?: string;
  linkLabel?: string;
  tags?: string[];
}

interface CornellNotesWorkspaceProps {
  store: UserProgressStore;
  tracks: LearningTrack[];
  onHubAction: (payload: Record<string, unknown>) => Promise<void>;
  contextFilter?: {
    linkType: CornellLinkType;
    linkId: string;
    linkLabel: string;
  };
  initialNoteId?: string | null;
  draftRequest?: CornellDraftRequest | null;
  onDraftConsumed?: () => void;
}

const LINK_TYPE_LABELS: Record<CornellLinkType, string> = {
  general: "General",
  track: "Ruta Mastery",
  module: "Módulo",
  program: "Programa Auto",
  playbook: "Playbook",
  language: "Idiomas",
  leadership: "Liderazgo",
};

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function noteToMarkdown(note: CornellNote): string {
  return [
    `# ${note.title}`,
    `- **Fecha:** ${note.date}`,
    note.linkLabel ? `- **Vínculo:** ${note.linkLabel}` : null,
    note.tags.length > 0 ? `- **Etiquetas:** ${note.tags.join(", ")}` : null,
    "",
    "## Recall (Palabras clave y preguntas)",
    note.recall || "_Sin preguntas de recuperación aún._",
    "",
    "## Notes (Apuntes principales)",
    note.notes || "_Sin apuntes aún._",
    "",
    "## Summary (Resumen)",
    `> ${note.summary || "Sin resumen aún."}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export function CornellNotesWorkspace({
  store,
  tracks,
  onHubAction,
  contextFilter,
  initialNoteId,
  draftRequest,
  onDraftConsumed,
}: CornellNotesWorkspaceProps) {
  const allNotes = useMemo(
    () => store.hub?.cornellNotes ?? [],
    [store.hub?.cornellNotes]
  );

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<CornellLinkType | "all">(
    contextFilter ? contextFilter.linkType : "all"
  );
  const [onlyThisContext, setOnlyThisContext] = useState(Boolean(contextFilter));

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allNotes.filter((note) => {
      if (contextFilter && onlyThisContext) {
        if (note.linkId !== contextFilter.linkId) return false;
      } else if (filterType !== "all" && note.linkType !== filterType) {
        return false;
      }
      if (!q) return true;
      const hay = `${note.title} ${note.tags.join(" ")} ${note.recall} ${note.notes} ${note.summary} ${note.linkLabel ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allNotes, contextFilter, onlyThisContext, filterType, search]);

  const [selectedId, setSelectedId] = useState<string | "new">(
    initialNoteId || filteredNotes[0]?.id || "new"
  );

  // Editor form state
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(todayKey());
  const [tagsText, setTagsText] = useState("");
  const [recall, setRecall] = useState("");
  const [notesBody, setNotesBody] = useState("");
  const [summary, setSummary] = useState("");
  const [linkType, setLinkType] = useState<CornellLinkType>(
    contextFilter?.linkType ?? "general"
  );
  const [linkId, setLinkId] = useState<string>(contextFilter?.linkId ?? "");
  const [linkLabel, setLinkLabel] = useState<string>(
    contextFilter?.linkLabel ?? ""
  );

  const [previewNotes, setPreviewNotes] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  // Sync editor when selecting an existing note
  const loadNoteIntoEditor = (note: CornellNote) => {
    setSelectedId(note.id);
    setTitle(note.title);
    setDate(note.date);
    setTagsText(note.tags.join(", "));
    setRecall(note.recall);
    setNotesBody(note.notes);
    setSummary(note.summary);
    setLinkType(note.linkType);
    setLinkId(note.linkId ?? "");
    setLinkLabel(note.linkLabel ?? "");
    setPreviewNotes(false);
  };

  const startNewNote = (draft?: CornellDraftRequest) => {
    setSelectedId("new");
    setTitle(draft?.title ?? "");
    setDate(todayKey());
    setTagsText(draft?.tags?.join(", ") ?? "");
    setRecall("");
    setNotesBody("");
    setSummary("");
    setLinkType(draft?.linkType ?? contextFilter?.linkType ?? "general");
    setLinkId(draft?.linkId ?? contextFilter?.linkId ?? "");
    setLinkLabel(draft?.linkLabel ?? contextFilter?.linkLabel ?? "");
    setPreviewNotes(false);
  };

  // Handle initialNoteId from global search
  useEffect(() => {
    if (initialNoteId) {
      const target = allNotes.find((n) => n.id === initialNoteId);
      if (target) {
        loadNoteIntoEditor(target);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNoteId]);

  // Handle incoming draft request from other areas
  useEffect(() => {
    if (draftRequest) {
      startNewNote(draftRequest);
      onDraftConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftRequest]);

  // Initial mount load
  useEffect(() => {
    if (draftRequest || initialNoteId) return;
    if (filteredNotes.length > 0) {
      loadNoteIntoEditor(filteredNotes[0]);
    } else {
      startNewNote();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contextFilter?.linkId]);

  async function handleSave() {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const tags = tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const isNew = selectedId === "new";
      const generatedId = isNew
        ? `cornell-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
        : selectedId;

      await onHubAction({
        action: "upsertCornellNote",
        note: {
          id: generatedId,
          title: title.trim(),
          date: date || todayKey(),
          tags,
          recall,
          notes: notesBody,
          summary,
          linkType,
          linkId: linkId || undefined,
          linkLabel: linkLabel || undefined,
        },
      });
      setSelectedId(generatedId);
      setSavedFeedback(true);
      setTimeout(() => setSavedFeedback(false), 1800);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (selectedId === "new") {
      startNewNote();
      return;
    }
    const idToDelete = selectedId;
    await onHubAction({
      action: "deleteCornellNote",
      noteId: idToDelete,
    });
    const remaining = allNotes.filter((n) => n.id !== idToDelete);
    if (remaining[0]) {
      loadNoteIntoEditor(remaining[0]);
    } else {
      startNewNote();
    }
  }

  function handleCopyMarkdown() {
    const md = noteToMarkdown({
      id: selectedId,
      title: title || "Sin título",
      date,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      recall,
      notes: notesBody,
      summary,
      linkType,
      linkId,
      linkLabel,
      createdAt: "",
      updatedAt: "",
    });
    navigator.clipboard?.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 1800);
  }

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      {!contextFilter && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-amber-400" />
              <h2 className="text-base font-semibold tracking-tight text-white">
                Sistema de Notas Cornell
              </h2>
              <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                {allNotes.length} {allNotes.length === 1 ? "nota" : "notas"}
              </span>
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Estructura de Walter Pauk: columna izquierda <strong className="text-zinc-200">Recall</strong> (preguntas/claves), derecha <strong className="text-zinc-200">Notes</strong> (apuntes) y bloque inferior <strong className="text-zinc-200">Summary</strong>, enlazable a cualquier ruta o tema.
            </p>
          </div>
          <button
            type="button"
            onClick={() => startNewNote()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            <Plus className="h-3.5 w-3.5" />
            Nueva Nota Cornell
          </button>
        </div>
      )}

      {/* Contextual bar when inside a Track */}
      {contextFilter && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-zinc-300">
            <Link2 className="h-3.5 w-3.5 text-amber-400" />
            <span>
              Notas Cornell para{" "}
              <strong className="text-white">{contextFilter.linkLabel}</strong>
            </span>
            <button
              type="button"
              onClick={() => setOnlyThisContext((v) => !v)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-400 hover:text-zinc-200"
            >
              {onlyThisContext ? "Ver todas las notas" : "Solo esta ruta"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => startNewNote()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            <Plus className="h-3.5 w-3.5" />
            Nueva Nota aquí
          </button>
        </div>
      )}

      {/* Main Master-Detail Grid */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Left List */}
        <div className="space-y-3 xl:col-span-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar en título, recall, notas o resumen..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2 pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none"
            />
          </div>

          {!contextFilter && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "all",
                  "track",
                  "program",
                  "playbook",
                  "language",
                  "leadership",
                  "general",
                ] as const
              ).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilterType(type)}
                  className={`rounded-lg border px-2 py-1 text-[11px] transition ${
                    filterType === type
                      ? "border-zinc-600 bg-zinc-800 text-white"
                      : "border-zinc-800/80 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {type === "all" ? "Todas" : LINK_TYPE_LABELS[type]}
                </button>
              ))}
            </div>
          )}

          <div className="max-h-[640px] space-y-2 overflow-y-auto pr-1">
            {filteredNotes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/40 p-6 text-center">
                <FileText className="mx-auto h-6 w-6 text-zinc-600" />
                <p className="mt-2 text-xs text-zinc-400">
                  No hay notas en esta vista todavía.
                </p>
                <button
                  type="button"
                  onClick={() => startNewNote()}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Crear primera nota
                </button>
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isSelected = selectedId === note.id;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => loadNoteIntoEditor(note)}
                    className={`w-full rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-amber-500/40 bg-zinc-900/90"
                        : "border-zinc-800/80 bg-[#0d0d10] hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-1 text-xs font-semibold text-white">
                        {note.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] text-zinc-500">
                        {note.date}
                      </span>
                    </div>
                    {note.linkLabel && (
                      <div className="mt-1 inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 text-[10px] text-zinc-400">
                        <Link2 className="h-2.5 w-2.5 text-amber-400" />
                        <span className="truncate max-w-[200px]">
                          {note.linkLabel}
                        </span>
                      </div>
                    )}
                    {note.summary && (
                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">
                        {note.summary}
                      </p>
                    )}
                    {note.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {note.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded bg-zinc-800/80 px-1.5 py-0.5 text-[10px] text-zinc-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Authentic Cornell Sheet */}
        <div className="rounded-2xl border border-zinc-800/90 bg-[#0d0d10] p-5 xl:col-span-8">
          {/* Metadata Row */}
          <div className="space-y-3 border-b border-zinc-800/80 pb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Tema o título de la sesión (ej. Screenplay Pattern — Waits explícitos)"
                className="min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm font-semibold text-white placeholder:font-normal placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
              />
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  title="Copiar en formato Markdown"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                >
                  {copiedMd ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      MD
                    </>
                  )}
                </button>
                {selectedId !== "new" && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    title="Eliminar nota"
                    className="inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:border-rose-500/40 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  disabled={!title.trim() || saving}
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-40"
                >
                  {savedFeedback ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Guardado
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      {saving ? "Guardando..." : "Guardar"}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <label className="space-y-1">
                <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                  Fecha
                </span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 font-mono text-xs text-zinc-200 focus:border-zinc-600 focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                  Área / Vínculo
                </span>
                <select
                  value={`${linkType}::${linkId}`}
                  onChange={(e) => {
                    const [nextType, nextId] = e.target.value.split("::");
                    const castType = nextType as CornellLinkType;
                    setLinkType(castType);
                    setLinkId(nextId || "");
                    if (castType === "track" && nextId) {
                      const tr = tracks.find((t) => t.id === nextId);
                      setLinkLabel(tr?.title ?? "");
                    } else if (castType === "general") {
                      setLinkLabel("Referencia general");
                    } else {
                      setLinkLabel(LINK_TYPE_LABELS[castType]);
                    }
                  }}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-200 focus:border-zinc-600 focus:outline-none"
                >
                  <option value="general::">General</option>
                  <option value="program::corporate-qa-automation">
                    Programa de Automatización
                  </option>
                  <option value="playbook::playbooks">Playbooks Técnicos</option>
                  <option value="language::languages">Idiomas y Recursos</option>
                  <option value="leadership::leadership">
                    Liderazgo y Competencias
                  </option>
                  {tracks.map((tr) => (
                    <option key={tr.id} value={`track::${tr.id}`}>
                      Ruta: {tr.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-[10px] font-medium tracking-wider text-zinc-500 uppercase">
                  Etiquetas (coma)
                </span>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="screenplay, waits, java"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Authentic 2-Column Cornell Split */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left 30-33%: Recall */}
            <div className="flex flex-col rounded-xl border border-amber-500/20 bg-amber-500/[0.03] p-3.5 lg:col-span-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-amber-300 uppercase">
                  Recall
                </span>
                <span className="text-[10px] text-zinc-500">
                  Claves & Preguntas
                </span>
              </div>
              <textarea
                rows={13}
                value={recall}
                onChange={(e) => setRecall(e.target.value)}
                placeholder={`PALABRA CLAVE\n\n¿Qué pregunta responde esta sección?\n\n¿Cuál es el anti-patrón principal?`}
                className="w-full flex-1 resize-y rounded-lg border border-zinc-800/80 bg-zinc-950/80 p-3 text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/40 focus:outline-none"
              />
            </div>

            {/* Right 67-70%: Notes */}
            <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3.5 lg:col-span-8">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-zinc-200 uppercase">
                  Notes
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewNotes((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-zinc-300 hover:text-white"
                >
                  {previewNotes ? (
                    <>
                      <Pencil className="h-3 w-3" />
                      Editar
                    </>
                  ) : (
                    <>
                      <Eye className="h-3 w-3" />
                      Vista previa
                    </>
                  )}
                </button>
              </div>
              {previewNotes ? (
                <div className="min-h-[268px] flex-1 overflow-y-auto rounded-lg border border-zinc-800/70 bg-zinc-950 p-3.5">
                  {notesBody.trim() ? (
                    <MarkdownView content={notesBody} />
                  ) : (
                    <p className="text-xs text-zinc-500">
                      Sin contenido en Notes todavía.
                    </p>
                  )}
                </div>
              ) : (
                <textarea
                  rows={13}
                  value={notesBody}
                  onChange={(e) => setNotesBody(e.target.value)}
                  placeholder={`- Concepto principal...\n- Ejemplo concreto o código \`AppiumBy\`...\n- Trade-offs y decisiones clave...`}
                  className="w-full flex-1 resize-y rounded-lg border border-zinc-800/80 bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100 placeholder:font-sans placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
                />
              )}
            </div>
          </div>

          {/* Bottom Summary Callout */}
          <div className="mt-4 rounded-xl border border-rose-500/25 bg-rose-500/[0.04] p-3.5">
            <div className="mb-2 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-rose-400" />
              <span className="text-xs font-semibold tracking-wide text-rose-300 uppercase">
                Summary
              </span>
              <span className="text-[11px] text-zinc-500">
                — Síntesis en tus propias palabras de lo que debes retener
              </span>
            </div>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="En 2–3 frases: ¿qué aprendiste y qué regla práctica te llevas de esta sesión?"
              className="w-full resize-y rounded-lg border border-zinc-800/80 bg-zinc-950/90 p-3 text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-rose-500/40 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
