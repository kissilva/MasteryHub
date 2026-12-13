"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookMarked,
  Check,
  Copy,
  ExternalLink,
  Plus,
  Search,
  Terminal,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import { BUILTIN_PLAYBOOKS } from "@/content";
import type {
  PlaybookCategory,
  PlaybookEntry,
  UserProgressStore,
} from "@/types/learning";
import { MarkdownView } from "./MarkdownView";
import type { CornellDraftRequest } from "./CornellNotesWorkspace";

interface PlaybooksWorkspaceProps {
  store: UserProgressStore;
  initialPlaybookId?: string | null;
  onHubAction: (payload: Record<string, unknown>) => Promise<void>;
  onCreateCornellNote: (draft: CornellDraftRequest) => void;
}

const CATEGORY_LABELS: Record<PlaybookCategory, string> = {
  troubleshooting: "Troubleshooting",
  tooling: "Tooling & Setup",
  copilot: "Copilot & Prompts",
  architecture: "Arquitectura QA",
  strategy: "Estrategia & ROI",
};

export function PlaybooksWorkspace({
  store,
  initialPlaybookId,
  onHubAction,
  onCreateCornellNote,
}: PlaybooksWorkspaceProps) {
  const allPlaybooks = useMemo<PlaybookEntry[]>(
    () => [...(store.hub?.customPlaybooks ?? []), ...BUILTIN_PLAYBOOKS],
    [store.hub?.customPlaybooks]
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<PlaybookCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(
    initialPlaybookId || allPlaybooks[0]?.id || ""
  );
  const [copiedCmdKey, setCopiedCmdKey] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create form state
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newCategory, setNewCategory] =
    useState<PlaybookCategory>("troubleshooting");
  const [newTags, setNewTags] = useState("");
  const [newMarkdown, setNewMarkdown] = useState("");
  const [newCommandLabel, setNewCommandLabel] = useState("");
  const [newCommandText, setNewCommandText] = useState("");

  useEffect(() => {
    if (initialPlaybookId) {
      setSelectedId(initialPlaybookId);
    }
  }, [initialPlaybookId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allPlaybooks.filter((pb) => {
      if (category !== "all" && pb.category !== category) return false;
      if (!q) return true;
      const cmds = (pb.commands ?? [])
        .map((c) => `${c.label} ${c.command}`)
        .join(" ");
      return `${pb.title} ${pb.subtitle} ${pb.tags.join(" ")} ${pb.contentMarkdown} ${cmds}`
        .toLowerCase()
        .includes(q);
    });
  }, [allPlaybooks, category, search]);

  const activePlaybook =
    allPlaybooks.find((p) => p.id === selectedId) ?? filtered[0] ?? null;

  function handleCopyCommand(key: string, command: string) {
    navigator.clipboard?.writeText(command);
    setCopiedCmdKey(key);
    setTimeout(() => setCopiedCmdKey(null), 1600);
  }

  async function handleCreatePlaybook() {
    if (!newTitle.trim()) return;
    await onHubAction({
      action: "upsertCustomPlaybook",
      playbook: {
        title: newTitle.trim(),
        subtitle: newSubtitle.trim() || "Runbook técnico",
        category: newCategory,
        tags: newTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        contentMarkdown: newMarkdown,
        commands: newCommandText.trim()
          ? [
              {
                label: newCommandLabel.trim() || "Comando principal",
                command: newCommandText.trim(),
              },
            ]
          : [],
      },
    });
    setNewTitle("");
    setNewSubtitle("");
    setNewTags("");
    setNewMarkdown("");
    setNewCommandLabel("");
    setNewCommandText("");
    setShowCreateModal(false);
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-emerald-400" />
            <h2 className="text-base font-semibold text-white">
              Base de Conocimiento Técnico y Playbooks
            </h2>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            Errores conocidos (Appium, MobSF), guías reutilizables, prompts de Copilot para Teams y patrones de arquitectura QA sanitizados.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          <Plus className="h-3.5 w-3.5" />
          Nuevo Playbook
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar error, comando o concepto (ej. WRITE_SECURITY_SETTINGS, relaxed-caps, pip, Copilot)..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-2 pr-3 pl-9 text-xs text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              "all",
              "troubleshooting",
              "tooling",
              "copilot",
              "architecture",
              "strategy",
            ] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                category === cat
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {cat === "all" ? "Todos" : CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {filtered.map((pb) => {
            const isSelected = activePlaybook?.id === pb.id;
            return (
              <button
                key={pb.id}
                type="button"
                onClick={() => setSelectedId(pb.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition ${
                  isSelected
                    ? "border-emerald-500/40 bg-zinc-900/90"
                    : "border-zinc-800/80 bg-[#0d0d10] hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 text-[10px] text-zinc-400">
                    {CATEGORY_LABELS[pb.category]}
                  </span>
                  {pb.isCustom && (
                    <span className="text-[10px] text-emerald-400">Propio</span>
                  )}
                </div>
                <h3 className="mt-1.5 text-xs font-semibold text-white">
                  {pb.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-zinc-400">
                  {pb.subtitle}
                </p>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-zinc-800 p-6 text-center text-xs text-zinc-500">
              No se encontraron playbooks para tu búsqueda.
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          {activePlaybook ? (
            <div className="space-y-5 rounded-2xl border border-zinc-800/80 bg-[#0d0d10] p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-800/80 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                      {CATEGORY_LABELS[activePlaybook.category]}
                    </span>
                    {activePlaybook.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {activePlaybook.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {activePlaybook.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onCreateCornellNote({
                        title: `Playbook: ${activePlaybook.title}`,
                        linkType: "playbook",
                        linkId: activePlaybook.id,
                        linkLabel: activePlaybook.title,
                        tags: activePlaybook.tags.slice(0, 3),
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-500/40 hover:text-amber-300"
                  >
                    <BookMarked className="h-3.5 w-3.5" />
                    Nota Cornell
                  </button>
                  {activePlaybook.isCustom && (
                    <button
                      type="button"
                      onClick={() =>
                        onHubAction({
                          action: "deleteCustomPlaybook",
                          playbookId: activePlaybook.id,
                        })
                      }
                      className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:border-rose-500/40 hover:text-rose-400"
                      title="Eliminar playbook propio"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <MarkdownView content={activePlaybook.contentMarkdown} />

              {/* Copyable Commands / Prompts */}
              {activePlaybook.commands && activePlaybook.commands.length > 0 && (
                <div className="space-y-2.5 border-t border-zinc-800/80 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                    {activePlaybook.category === "copilot"
                      ? "Prompts listos para copiar"
                      : "Comandos rápidos"}
                  </div>
                  <div className="space-y-2">
                    {activePlaybook.commands.map((cmd, idx) => {
                      const key = `${activePlaybook.id}-${idx}`;
                      const isCopied = copiedCmdKey === key;
                      return (
                        <div
                          key={key}
                          className="rounded-xl border border-zinc-800 bg-zinc-950 p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-zinc-400">
                              {cmd.label}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleCopyCommand(key, cmd.command)
                              }
                              className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 text-[10px] text-zinc-300 hover:border-zinc-600 hover:text-white"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" />
                                  Copiado
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  Copiar
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="mt-1.5 overflow-x-auto font-mono text-xs whitespace-pre-wrap text-emerald-300">
                            {cmd.command}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* External Reference Links */}
              {activePlaybook.links && activePlaybook.links.length > 0 && (
                <div className="border-t border-zinc-800/80 pt-4">
                  <div className="mb-2 text-[11px] font-semibold text-zinc-400 uppercase">
                    Referencias
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activePlaybook.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-sky-400 hover:border-zinc-600 hover:text-sky-300"
                      >
                        {link.title}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-800 p-10 text-center text-xs text-zinc-500">
              Selecciona un playbook para ver sus detalles.
            </div>
          )}
        </div>
      </div>

      {/* Create Custom Playbook Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10] shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
              <h3 className="text-sm font-semibold text-white">
                Agregar Playbook / Error Conocido
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-5 text-xs">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Título (ej. Playwright — Error de certificados corporativos)"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white focus:border-zinc-600 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  placeholder="Subtítulo breve"
                  className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white focus:border-zinc-600 focus:outline-none"
                />
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as PlaybookCategory)
                  }
                  className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-zinc-200 focus:border-zinc-600 focus:outline-none"
                >
                  {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="Etiquetas separadas por coma (ej. playwright, ci, ssl)"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white focus:border-zinc-600 focus:outline-none"
              />
              <textarea
                rows={6}
                value={newMarkdown}
                onChange={(e) => setNewMarkdown(e.target.value)}
                placeholder="### Causa raíz&#10;- ...&#10;&#10;### Solución paso a paso&#10;1. ..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs text-white focus:border-zinc-600 focus:outline-none"
              />
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  value={newCommandLabel}
                  onChange={(e) => setNewCommandLabel(e.target.value)}
                  placeholder="Etiqueta del comando"
                  className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-white focus:border-zinc-600 focus:outline-none"
                />
                <input
                  type="text"
                  value={newCommandText}
                  onChange={(e) => setNewCommandText(e.target.value)}
                  placeholder="Comando o prompt opcional"
                  className="rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-white focus:border-zinc-600 focus:outline-none sm:col-span-2"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-zinc-800 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl border border-zinc-800 px-4 py-2 text-xs text-zinc-300 hover:bg-zinc-900"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={!newTitle.trim()}
                onClick={handleCreatePlaybook}
                className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-40"
              >
                Guardar Playbook
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
