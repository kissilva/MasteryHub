import type { ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import {
  BookMarked,
  BookOpen,
  Brain,
  Cloud,
  CloudOff,
  Compass,
  Flame,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Home,
  Laptop,
  Layers,
  Moon,
  NotebookPen,
  Palette,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Wrench,
} from "lucide-react";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import type {
  AppSpace,
  LearnSection,
  ReadSection,
  ReadingTheme,
  SyncMode,
} from "@/lib/types";
import { cn } from "@/lib/utils";

interface AppShellProps {
  activeSpace: AppSpace;
  onChangeSpace: (space: AppSpace) => void;
  learnSection: LearnSection;
  onChangeLearnSection: (section: LearnSection) => void;
  readSection: ReadSection;
  onChangeReadSection: (section: ReadSection) => void;
  theme: ReadingTheme;
  onChangeTheme: (theme: ReadingTheme) => void;
  onOpenSearch: () => void;
  onOpenAuth: () => void;
  user: User | null;
  syncMode: SyncMode;
  activeBooksCount: number;
  cornellCount: number;
  children: ReactNode;
}

const LEARN_NAV: Array<{
  id: LearnSection;
  label: string;
  icon: typeof GraduationCap;
}> = [
  { id: "tracks", label: "Academia / Rutas", icon: Layers },
  { id: "srs", label: "Repaso SRS", icon: Brain },
  { id: "programs", label: "Programas", icon: GraduationCap },
  { id: "playbooks", label: "Playbooks", icon: Wrench },
  { id: "languages", label: "Idiomas", icon: Globe2 },
  { id: "leadership", label: "Liderazgo", icon: HeartHandshake },
  { id: "philosophy", label: "Filosofía", icon: Sparkles },
];

const READ_NAV: Array<{
  id: ReadSection;
  label: string;
  icon: typeof Flame;
}> = [
  { id: "today", label: "Hábito", icon: Flame },
  { id: "catalog", label: "Catálogo", icon: BookMarked },
  { id: "routes", label: "Rutas e Ideas", icon: Compass },
];

const THEME_OPTIONS: Array<{
  id: ReadingTheme;
  label: string;
  icon: typeof Sun;
}> = [
  { id: "light", label: "Claro", icon: Sun },
  { id: "sepia", label: "Sepia", icon: Palette },
  { id: "dark", label: "Oscuro", icon: Moon },
];

function nextTheme(current: ReadingTheme): ReadingTheme {
  if (current === "light") return "sepia";
  if (current === "sepia") return "dark";
  return "light";
}

function spaceTitle(space: AppSpace): string {
  switch (space) {
    case "today":
      return "Hoy";
    case "read":
      return "Entre páginas";
    case "learn":
      return "Aprender";
    case "cornell":
      return "Notas Cornell";
  }
}

export function AppShell({
  activeSpace,
  onChangeSpace,
  learnSection,
  onChangeLearnSection,
  readSection,
  onChangeReadSection,
  theme,
  onChangeTheme,
  onOpenSearch,
  onOpenAuth,
  user,
  syncMode,
  activeBooksCount,
  cornellCount,
  children,
}: AppShellProps) {
  const CurrentThemeIcon =
    THEME_OPTIONS.find((t) => t.id === theme)?.icon ?? Sun;
  const { device, setDevice, toggleDevice } = useDeviceContext();

  return (
    <div className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex flex-col lg:flex-row">
      {/* Desktop Editorial Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-5 z-30">
        <div className="flex items-center justify-between gap-2 px-1">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
              Mastery Hub
            </p>
            <h1 className="font-editorial text-xl font-semibold text-[var(--ink-primary)] leading-tight">
              Estudio · Lectura
            </h1>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--ink-primary)] text-[var(--bg-surface)] text-xs font-bold tracking-tight"
          >
            MH
          </span>
        </div>

        {/* Global Search Trigger (1 step) */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="mt-4 flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--ink-secondary)] hover:border-[var(--ink-secondary)]/60 hover:text-[var(--ink-primary)] transition cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Buscar…
          </span>
          <kbd className="rounded-md bg-[var(--bg-muted)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)] border border-[var(--border-subtle)]">
            ⌘K
          </kbd>
        </button>

        {/* 4 Primary Spaces */}
        <div className="mt-5">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
            Espacios
          </p>
          <nav className="mt-2 space-y-1" aria-label="Espacios principales">
            <button
              type="button"
              onClick={() => onChangeSpace("today")}
              aria-current={activeSpace === "today" ? "page" : undefined}
              className={cn(
                "flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition cursor-pointer",
                activeSpace === "today"
                  ? "bg-[var(--ink-primary)] text-[var(--bg-surface)] shadow-xs"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Home className="h-4 w-4" />
                Hoy
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeSpace("read")}
              aria-current={activeSpace === "read" ? "page" : undefined}
              className={cn(
                "flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition cursor-pointer",
                activeSpace === "read"
                  ? "bg-[var(--accent-read)] text-white shadow-xs"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
              )}
            >
              <span className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4" />
                Leer
              </span>
              <span className="text-xs opacity-90">{activeBooksCount}/2</span>
            </button>

            <button
              type="button"
              onClick={() => onChangeSpace("learn")}
              aria-current={activeSpace === "learn" ? "page" : undefined}
              className={cn(
                "flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition cursor-pointer",
                activeSpace === "learn"
                  ? "bg-[var(--accent-learn)] text-white shadow-xs"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
              )}
            >
              <span className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4" />
                Aprender
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeSpace("cornell")}
              aria-current={activeSpace === "cornell" ? "page" : undefined}
              className={cn(
                "flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition cursor-pointer",
                activeSpace === "cornell"
                  ? "bg-[var(--ink-primary)] text-[var(--bg-surface)] shadow-xs"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
              )}
            >
              <span className="flex items-center gap-2.5">
                <NotebookPen className="h-4 w-4" />
                Notas
              </span>
              <span className="text-xs opacity-85">{cornellCount}</span>
            </button>
          </nav>
        </div>

        {/* Contextual Sub-navigation (Level 2) */}
        {activeSpace === "read" && (
          <div className="mt-6">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              Entre páginas
            </p>
            <nav className="mt-2 space-y-1" aria-label="Secciones de Leer">
              {READ_NAV.map((item) => {
                const Icon = item.icon;
                const active = readSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeReadSection(item.id)}
                    className={cn(
                      "flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition cursor-pointer",
                      active
                        ? "bg-[var(--accent-read-soft)] text-[var(--accent-read-ink)] font-semibold"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {activeSpace === "learn" && (
          <div className="mt-6">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
              En Aprender
            </p>
            <nav className="mt-2 space-y-1" aria-label="Secciones de Aprender">
              {LEARN_NAV.map((item) => {
                const Icon = item.icon;
                const active = learnSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeLearnSection(item.id)}
                    className={cn(
                      "flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition cursor-pointer",
                      active
                        ? "bg-[var(--accent-learn-soft)] text-[var(--accent-learn-ink)] font-semibold"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        {/* Theme Switcher + Device Switcher + Sync Footer */}
        <div className="mt-auto pt-4 space-y-2.5 border-t border-[var(--border-subtle)]">
          <div
            role="group"
            aria-label="Modo de dispositivo"
            className="grid grid-cols-2 gap-1 rounded-xl bg-[var(--bg-muted)] p-1 border border-[var(--border-subtle)]"
          >
            <button
              type="button"
              onClick={() => setDevice("iphone")}
              aria-pressed={device === "iphone"}
              className={cn(
                "flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition cursor-pointer",
                device === "iphone"
                  ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              )}
            >
              <Smartphone className="h-3.5 w-3.5 shrink-0" />
              <span>iPhone</span>
            </button>
            <button
              type="button"
              onClick={() => setDevice("mac")}
              aria-pressed={device === "mac"}
              className={cn(
                "flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition cursor-pointer",
                device === "mac"
                  ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                  : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              )}
            >
              <Laptop className="h-3.5 w-3.5 shrink-0" />
              <span>Mac</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Tema de lectura"
            className="grid grid-cols-3 gap-1 rounded-xl bg-[var(--bg-muted)] p-1 border border-[var(--border-subtle)]"
          >
            {THEME_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const selected = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeTheme(opt.id)}
                  aria-pressed={selected}
                  className={cn(
                    "flex min-h-[44px] items-center justify-center gap-1 rounded-lg text-xs font-medium transition cursor-pointer",
                    selected
                      ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenAuth}
            className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-left hover:bg-[var(--bg-muted)] transition cursor-pointer"
          >
            <span className="flex items-center gap-2 min-w-0">
              {syncMode === "supabase" ? (
                <Cloud className="h-4 w-4 text-[var(--accent-read-ink)] shrink-0" />
              ) : (
                <CloudOff className="h-4 w-4 text-[var(--ink-secondary)] shrink-0" />
              )}
              <span className="truncate text-xs font-medium text-[var(--ink-primary)]">
                {user ? user.email : "Modo local · Conectar"}
              </span>
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Sticky Header (iPhone safe-area top, >= 44px targets) */}
      <header className="lg:hidden sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md safe-top">
        <div className="flex items-center justify-between gap-2 px-4 py-2">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--ink-secondary)]">
              Mastery Hub
            </p>
            <p className="font-editorial text-lg font-semibold text-[var(--ink-primary)] truncate leading-tight">
              {spaceTitle(activeSpace)}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleDevice}
              aria-label={`Cambiar dispositivo (actual: ${device})`}
              className="inline-flex h-11 items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
            >
              {device === "iphone" ? (
                <>
                  <Smartphone className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                  <span>iPhone</span>
                </>
              ) : (
                <>
                  <Laptop className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                  <span>Mac</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buscar en todo Mastery Hub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme(nextTheme(theme))}
              aria-label={`Cambiar tema de lectura (actual: ${theme})`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
            >
              <CurrentThemeIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              aria-label="Sincronización en la nube"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-muted)] cursor-pointer"
            >
              {syncMode === "supabase" ? (
                <Cloud className="h-5 w-5 text-[var(--accent-read-ink)]" />
              ) : (
                <CloudOff className="h-5 w-5 text-[var(--ink-secondary)]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Contextual Sub-pills (>= 44px height) */}
        {activeSpace === "read" && (
          <div className="flex gap-1.5 overflow-x-auto px-4 pb-2.5">
            {READ_NAV.map((item) => {
              const active = readSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeReadSection(item.id)}
                  className={cn(
                    "shrink-0 min-h-[44px] rounded-full px-4 text-sm font-medium border transition cursor-pointer",
                    active
                      ? "bg-[var(--accent-read)] text-white border-[var(--accent-read)]"
                      : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        {activeSpace === "learn" && (
          <div className="flex gap-1.5 overflow-x-auto px-4 pb-2.5">
            {LEARN_NAV.map((item) => {
              const active = learnSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeLearnSection(item.id)}
                  className={cn(
                    "shrink-0 min-h-[44px] rounded-full px-4 text-sm font-medium border transition cursor-pointer",
                    active
                      ? "bg-[var(--accent-learn)] text-white border-[var(--accent-learn)]"
                      : "bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-[var(--border-subtle)]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-68 pb-24 lg:pb-12 min-w-0">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>

      {/* iPhone Bottom Navigation Bar: 4 Tabs (Hoy | Leer | Aprender | Notas) */}
      <nav
        aria-label="Navegación principal móvil"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md safe-bottom"
      >
        <div className="grid grid-cols-4 gap-1 px-2 pt-1.5">
          <button
            type="button"
            onClick={() => onChangeSpace("today")}
            aria-current={activeSpace === "today" ? "page" : undefined}
            className={cn(
              "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium transition cursor-pointer",
              activeSpace === "today"
                ? "bg-[var(--bg-muted)] text-[var(--ink-primary)] font-semibold"
                : "text-[var(--ink-secondary)]"
            )}
          >
            <Home className="h-5 w-5" />
            <span>Hoy</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeSpace("read")}
            aria-current={activeSpace === "read" ? "page" : undefined}
            className={cn(
              "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium transition cursor-pointer",
              activeSpace === "read"
                ? "bg-[var(--accent-read-soft)] text-[var(--accent-read-ink)] font-semibold"
                : "text-[var(--ink-secondary)]"
            )}
          >
            <BookOpen className="h-5 w-5" />
            <span>Leer</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeSpace("learn")}
            aria-current={activeSpace === "learn" ? "page" : undefined}
            className={cn(
              "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium transition cursor-pointer",
              activeSpace === "learn"
                ? "bg-[var(--accent-learn-soft)] text-[var(--accent-learn-ink)] font-semibold"
                : "text-[var(--ink-secondary)]"
            )}
          >
            <GraduationCap className="h-5 w-5" />
            <span>Aprender</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeSpace("cornell")}
            aria-current={activeSpace === "cornell" ? "page" : undefined}
            className={cn(
              "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-medium transition cursor-pointer",
              activeSpace === "cornell"
                ? "bg-[var(--bg-muted)] text-[var(--ink-primary)] font-semibold"
                : "text-[var(--ink-secondary)]"
            )}
          >
            <NotebookPen className="h-5 w-5" />
            <span>Notas</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
