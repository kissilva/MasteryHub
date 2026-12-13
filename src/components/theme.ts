import type { TrackAccentColor } from "@/types/learning";

export interface AccentPalette {
  text: string;
  bgSoft: string;
  borderSoft: string;
  bar: string;
  badge: string;
  ring: string;
  dot: string;
}

export const ACCENT_STYLES: Record<TrackAccentColor, AccentPalette> = {
  emerald: {
    text: "text-emerald-400",
    bgSoft: "bg-emerald-500/10",
    borderSoft: "border-emerald-500/25",
    bar: "bg-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    ring: "focus:border-emerald-500/50",
    dot: "bg-emerald-400",
  },
  amber: {
    text: "text-amber-400",
    bgSoft: "bg-amber-500/10",
    borderSoft: "border-amber-500/25",
    bar: "bg-amber-400",
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    ring: "focus:border-amber-500/50",
    dot: "bg-amber-400",
  },
  sky: {
    text: "text-sky-400",
    bgSoft: "bg-sky-500/10",
    borderSoft: "border-sky-500/25",
    bar: "bg-sky-400",
    badge: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    ring: "focus:border-sky-500/50",
    dot: "bg-sky-400",
  },
  violet: {
    text: "text-violet-400",
    bgSoft: "bg-violet-500/10",
    borderSoft: "border-violet-500/25",
    bar: "bg-violet-400",
    badge: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    ring: "focus:border-violet-500/50",
    dot: "bg-violet-400",
  },
  rose: {
    text: "text-rose-400",
    bgSoft: "bg-rose-500/10",
    borderSoft: "border-rose-500/25",
    bar: "bg-rose-400",
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    ring: "focus:border-rose-500/50",
    dot: "bg-rose-400",
  },
};
