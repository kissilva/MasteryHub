"use client";

import { useState } from "react";
import { Check, Copy, Download, X } from "lucide-react";
import { buildTrackMarkdownExport } from "@/lib/markdown-export";
import type { LearningTrack, TrackProgress } from "@/types/learning";

interface ExportModalProps {
  track: LearningTrack;
  progress: TrackProgress;
  onClose: () => void;
}

export function ExportModal({ track, progress, onClose }: ExportModalProps) {
  const markdown = buildTrackMarkdownExport(track, progress);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `mastery-hub-${track.id}-${dateStamp}.md`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0d0d10] shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div>
            <h2 className="text-sm font-semibold text-white">
              Exportar a Markdown / Notion — {track.title}
            </h2>
            <p className="text-xs text-zinc-400">
              Listo para pegar directamente en Notion o guardar como respaldo
              local `.md`.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <pre className="whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-300">
            {markdown}
          </pre>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-zinc-800 px-6 py-4">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 hover:bg-zinc-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Copiado al portapapeles
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copiar para Notion
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" />
            Descargar .md
          </button>
        </div>
      </div>
    </div>
  );
}
