import { Brain, Compass, Flame, Laptop, ShieldCheck, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const SYSTEM_RULES = [
  {
    id: "rule-max2",
    icon: Compass,
    badge: "Foco Estricto",
    title: "Máximo 2 Tracks Activos en Paralelo",
    description:
      "Todo lo demás vive en Backlog sin culpa. Cambiar tus 2 tracks activos es una decisión consciente, nunca multitarea diaria.",
  },
  {
    id: "rule-zero-passive",
    icon: ShieldCheck,
    badge: "0 Ilusión de Competencia",
    title: "Cero Consumo Pasivo & Evaluación Gated >= 80%",
    description:
      "Ningún video, libro o podcast cuenta si no completas su micro-tarea activa. Las lecciones evaluadas solo se marcan dominadas al aprobar >= 80%; cada fallo alimenta GapLog y Caja 1 Leitner.",
  },
  {
    id: "rule-10min",
    icon: Flame,
    badge: "Cero Deuda",
    title: "Modo 10 Minutos para Días de Energía Baja",
    description:
      "Si un día estás agotado, eliges 1 sola micro-acción de 10 min (SRS, drill oral o 15 min de lectura). Si faltas un día, retomas sin acumular atrasos.",
  },
  {
    id: "rule-device",
    icon: Smartphone,
    badge: "Continuidad Real",
    title: "iPhone para Micro-Drills · Mac para Labs Profundos",
    description:
      "En iPhone avanzas en audio US/UK (0.8x/1.0x), shadowing, lectura y SRS. En Mac ejecutas ActionableLabs de 20–30 min (Playwright, Appium, TypeScript, MobSF, LLM Evals, RFCs C1).",
  },
  {
    id: "rule-leitner",
    icon: Brain,
    badge: "Memoria Larga",
    title: "Pomodoro 25+2+3 + Blurting → Notas Cornell → Leitner",
    description:
      "Estudia 25 min enfocado, haz 2 min de Blurting en blanco y 3 min sin pantallas. Las lagunas pasan a Notas Cornell y a Caja 1 Leitner [1, 3, 7, 14, 30] días.",
  },
  {
    id: "rule-reading",
    icon: Laptop,
    badge: "Entre páginas",
    title: "Máximo 2 Libros Activos → 3 Aprendizajes a SRS",
    description:
      "Vincula tus lecturas con tus tracks activos y convierte hasta 3 ideas clave por capítulo en tarjetas SRS con 1 clic.",
  },
];

export function PhilosophyPanel() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-learn-ink)]">
          Cerebro Determinista · Principios Operativos
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink-primary)] mt-0.5">
          Filosofía y Sistema de Aprendizaje
        </h2>
        <p className="text-sm text-[var(--ink-secondary)] mt-1 max-w-2xl">
          Reglas no negociables para pasar de Dummy a Experto con fuentes verificables, práctica deliberada y sostenibilidad real en el día a día.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SYSTEM_RULES.map((rule) => {
          const Icon = rule.icon;
          return (
            <Card key={rule.id}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="learn">{rule.badge}</Badge>
                  <Icon className="h-4 w-4 text-[var(--accent-learn-ink)]" />
                </div>
                <CardTitle className="text-base mt-2">{rule.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {rule.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0" />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
