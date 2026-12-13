"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import {
  buildGlobalSearchIndex,
  searchGlobalIndex,
  type GlobalSearchItem,
} from "@/lib/search";
import type { LearningTrack, UserProgressStore } from "@/types/learning";

interface GlobalSearchModalProps {
  tracks: LearningTrack[];
  store: UserProgressStore;
  onSelect: (item: GlobalSearchItem) => void;
  onClose: () => void;
}

export function GlobalSearchModal({
  tracks,
  store,
  onSelect,
  onClose,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo(
    () =>
      buildGlobalSearchIndex({
        tracks,
        customPlaybooks: store.hub?.customPlaybooks ?? [],
        cornellNotes: store.hub?.cornellNotes ?? [],
      }),
    [tracks, store.hub?.customPlaybooks, store.hub?.cornellNotes]
  );

  const results = useMemo(
    () => searchGlobalIndex(index, query, 20),
    [index, query]
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && results[activeIdx]) {
      e.preventDefault();
      onSelect(results[activeIdx]);
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar rutas, sesiones M1–M8, errores (relaxed-caps, MobSF), podcasts, libros o notas Cornell..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-xs text-zinc-500">
              Sin coincidencias para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                  idx === activeIdx
                    ? "bg-zinc-800/90 text-white"
                    : "text-zinc-300 hover:bg-zinc-900"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded border border-zinc-700/80 bg-zinc-950 px-1.5 py-0.5 text-[10px] text-zinc-400">
                      {item.areaLabel}
                    </span>
                    <span className="truncate text-xs font-medium text-white">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                    {item.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800 px-4 py-2 text-[10px] text-zinc-500">
          <span>↑↓ navegar · Enter abrir · Esc cerrar</span>
          <span className="font-mono">{index.length} elementos indexados</span>
        </div>
      </div>
    </div>
  );
}
