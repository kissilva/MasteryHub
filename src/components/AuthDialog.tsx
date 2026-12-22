import { useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Cloud, CloudOff, LogIn, LogOut, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getMasterySupabase, isSupabaseConfigured } from "@/lib/supabase";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: User | null;
  onAuthChanged: () => Promise<void>;
  onSyncCatalog?: () => Promise<void>;
}

export function AuthDialog({
  open,
  onOpenChange,
  user,
  onAuthChanged,
  onSyncCatalog,
}: AuthDialogProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const supabase = getMasterySupabase();

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      if (mode === "magic") {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: { emailRedirectTo: window.location.origin },
        });
        if (otpError) throw otpError;
        setMessage("Enlace mágico enviado. Revisa tu correo para iniciar sesión.");
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
        await onAuthChanged();
        onOpenChange(false);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo iniciar sesión."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleSignOut() {
    if (!supabase) return;
    setLoading(true);
    setError(null);
    try {
      await supabase.auth.signOut();
      await onAuthChanged();
      onOpenChange(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo cerrar sesión."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {user ? (
              <Cloud className="h-5 w-5 text-[var(--accent-read-ink)]" />
            ) : (
              <CloudOff className="h-5 w-5 text-[var(--ink-secondary)]" />
            )}
            Sincronización en la nube
          </DialogTitle>
          <DialogDescription>
            Conecta tu cuenta del ecosistema para sincronizar libros, sesiones,
            progreso y Notas Cornell de forma privada.
          </DialogDescription>
        </DialogHeader>

        {!isSupabaseConfigured ? (
          <div className="rounded-xl border border-[var(--accent-queue-border)] bg-[var(--accent-queue-soft)] p-4 text-sm text-[var(--accent-queue-ink)]">
            Modo local activo. Configura las variables de Supabase para
            sincronizar entre dispositivos.
          </div>
        ) : user ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-[var(--accent-read-border)] bg-[var(--accent-read-soft)] p-4 space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-read-ink)]" />
                <span className="text-sm font-semibold text-[var(--ink-primary)]">
                  Sesión activa
                </span>
              </div>
              <p className="text-sm text-[var(--ink-secondary)] break-all">
                {user.email}
              </p>
              {onSyncCatalog && (
                <Button
                  size="sm"
                  variant="learn"
                  disabled={loading}
                  onClick={async () => {
                    setLoading(true);
                    setError(null);
                    setMessage(null);
                    try {
                      await onSyncCatalog();
                      setMessage("Catálogo, rutas y progreso sincronizados a Supabase (esquema mastery).");
                    } catch (err) {
                      setError(
                        err instanceof Error
                          ? err.message
                          : "No se pudo sincronizar el catálogo."
                      );
                    } finally {
                      setLoading(false);
                    }
                  }}
                >
                  Sincronizar catálogo a Supabase
                </Button>
              )}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <Badge variant="read">Esquema mastery</Badge>
                <Badge variant="done">RLS activo</Badge>
              </div>
            </div>
            {error && (
              <p className="text-sm text-[var(--accent-danger-ink)] bg-[var(--accent-danger-soft)] border border-[var(--accent-danger-border)] rounded-xl p-3">
                {error}
              </p>
            )}
            <Button
              variant="outline"
              className="w-full"
              onClick={handleSignOut}
              disabled={loading}
            >
              <LogOut className="h-4 w-4" />
              Cerrar sesión (modo local)
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[var(--bg-muted)] p-1 border border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setMode("password")}
                className={`min-h-[44px] rounded-lg text-sm font-medium transition cursor-pointer ${
                  mode === "password"
                    ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                Contraseña
              </button>
              <button
                type="button"
                onClick={() => setMode("magic")}
                className={`min-h-[44px] rounded-lg text-sm font-medium transition cursor-pointer ${
                  mode === "magic"
                    ? "bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                Enlace mágico
              </button>
            </div>

            <div className="space-y-1.5">
              <label
                className="text-sm font-medium text-[var(--ink-primary)]"
                htmlFor="auth-email"
              >
                Correo electrónico
              </label>
              <Input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {mode === "password" && (
              <div className="space-y-1.5">
                <label
                  className="text-sm font-medium text-[var(--ink-primary)]"
                  htmlFor="auth-password"
                >
                  Contraseña
                </label>
                <Input
                  id="auth-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            )}

            {error && (
              <p className="text-sm text-[var(--accent-danger-ink)] bg-[var(--accent-danger-soft)] border border-[var(--accent-danger-border)] rounded-xl p-3">
                {error}
              </p>
            )}
            {message && (
              <p className="text-sm text-[var(--accent-read-ink)] bg-[var(--accent-read-soft)] border border-[var(--accent-read-border)] rounded-xl p-3">
                {message}
              </p>
            )}

            <Button
              type="submit"
              variant="learn"
              className="w-full"
              disabled={loading}
            >
              {mode === "magic" ? (
                <Mail className="h-4 w-4" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {loading
                ? "Conectando..."
                : mode === "magic"
                  ? "Enviar enlace mágico"
                  : "Iniciar sesión"}
            </Button>

            <p className="text-xs text-[var(--ink-secondary)] text-center">
              Sin cuenta puedes usar toda la plataforma en modo local privado.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
