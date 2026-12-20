export const ACTIVE_TRACK_IDS = [
  "ai-for-qa-roadmap",
  "english-progressive",
] as const;

export const MAX_ACTIVE_TRACKS = 2;

export interface WeeklyBudgetSlot {
  id: string;
  days: string;
  trackId: string | "mixed";
  focus: string;
  budgetMinutes: number;
  action: string;
}

export const WEEKLY_ACTIONABLE_BUDGET: WeeklyBudgetSlot[] = [
  {
    id: "wk-mon-wed",
    days: "Lunes y Miércoles",
    trackId: "ai-for-qa-roadmap",
    focus: "IA para QA · Lab práctico + Evaluación",
    budgetMinutes: 30,
    action: "Ejecuta 1 actionableLab (20–30 min) y envía la respuesta contra la rúbrica.",
  },
  {
    id: "wk-tue-thu",
    days: "Martes y Jueves",
    trackId: "english-progressive",
    focus: "Inglés B2→C1 · Mapa Visual + Audio",
    budgetMinutes: 25,
    action: "Shadowing de 2 ejemplos + 1 recurso de inmersión + Mini-Reto a SRS.",
  },
  {
    id: "wk-fri",
    days: "Viernes",
    trackId: "mixed",
    focus: "SRS Leitner + Interview Playbook",
    budgetMinutes: 20,
    action: "Repasa tarjetas Caja 1–5 y practica 2 preguntas Q1–Q11 en modo 3 bullets.",
  },
  {
    id: "wk-weekend",
    days: "Sábado y Domingo",
    trackId: "mixed",
    focus: "Inmersión libre / Entre páginas",
    budgetMinutes: 15,
    action: "Lectura por disfrute, serie/podcast en inglés y cero deuda acumulada.",
  },
];

export function isActiveTrack(trackId: string): boolean {
  return (ACTIVE_TRACK_IDS as readonly string[]).includes(trackId);
}
