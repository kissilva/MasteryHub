import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CornerDownLeft,
  GraduationCap,
  NotebookPen,
  Plus,
  Search,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { searchMasteryHub, type GlobalSearchHit } from "@/lib/global-search";
import type { MasteryWorkspaceState } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CommandSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workspace: MasteryWorkspaceState;
  onSelectHit: (hit: GlobalSearchHit) => void;
  onNewCornellNote?: () => void;
}

export function CommandSearchDialog({
  open,
  onOpenChange,
  workspace,
  onSelectHit,
  onNewCornellNote,
}: CommandSearchDialogProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const hits = useMemo(
    () =>
      searchMasteryHub(query, {
        books: workspace.books,
        works: workspace.works,
        routes: workspace.routes,
        playbooks: workspace.playbooks,
        cornellNotes: workspace.cornellNotes,
      }),
    [query, workspace]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (hits.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % hits.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + hits.length) % hits.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = hits[activeIndex];
      if (target) {
        onSelectHit(target);
        onOpenChange(false);
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-4 sm:p-5">
        <DialogHeader className="mb-3">
          <DialogTitle className="flex items-center gap-2 text-base">
            <Search className="h-4 w-4 text-[var(--accent-learn-ink)]" />
            Buscador global
          </DialogTitle>
          <DialogDescription>
            Libros, rutas, módulos QA, playbooks, idiomas y Notas Cornell.
          </DialogDescription>
        </DialogHeader>

        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ej: Appium, crianza, Bushnell, Screenplay, alemán…"
          aria-label="Buscar en todo Mastery Hub"
        />

        <div
          role="listbox"
          aria-label="Resultados de búsqueda"
          className="mt-3 max-h-[52dvh] overflow-y-auto divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        >
          {hits.length === 0 ? (
            <div className="p-6 text-center text-sm text-[var(--ink-secondary)]">
              No se encontraron coincidencias para «{query}».
            </div>
          ) : (
            hits.map((hit, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={hit.id}
                  ref={(node) => {
                    itemRefs.current[idx] = node;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    onSelectHit(hit);
                    onOpenChange(false);
                  }}
                  className={cn(
                    "flex w-full min-h-[52px] items-start gap-3 px-3.5 py-3 text-left transition cursor-pointer",
                    isActive
                      ? "bg-[var(--bg-muted)]"
                      : "hover:bg-[var(--bg-muted)]/60"
                  )}
                >
                  <div className="mt-0.5 shrink-0">
                    {hit.space === "learn" ? (
                      <GraduationCap className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                    ) : hit.space === "read" ? (
                      <BookOpen className="h-4 w-4 text-[var(--accent-read-ink)]" />
                    ) : (
                      <NotebookPen className="h-4 w-4 text-[var(--ink-secondary)]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-medium text-sm text-[var(--ink-primary)] truncate">
                        {hit.title}
                      </span>
                      <Badge
                        variant={
                          hit.space === "learn"
                            ? "learn"
                            : hit.space === "read"
                              ? "read"
                              : "default"
                        }
                      >
                        {hit.categoryLabel}
                      </Badge>
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)] line-clamp-1 mt-0.5">
                      {hit.subtitle}
                    </p>
                  </div>
                  {isActive && (
                    <CornerDownLeft className="h-4 w-4 text-[var(--ink-secondary)] shrink-0 mt-1 hidden sm:block" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
          <span className="hidden sm:inline">
            Usa ↑ ↓ para navegar · Enter para abrir · Esc para cerrar
          </span>
          {onNewCornellNote && (
            <button
              type="button"
              onClick={() => {
                onNewCornellNote();
                onOpenChange(false);
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 font-medium text-[var(--accent-learn-ink)] hover:bg-[var(--accent-learn-soft)] transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Nueva Nota Cornell
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
