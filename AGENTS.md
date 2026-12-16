## 1. Stack y Comandos
- **Stack:** React 19 + TypeScript 5 + Vite 6; Tailwind CSS 4 y Radix UI; Vitest, Testing Library y ESLint 9. Persistencia local con `localStorage` y remota con Supabase (`mastery` schema).
- **Comandos:** `npm run dev`, `npm run check`, `npm run build`, `npm run test`.
- **Verificacion obligatoria:** `npm run check` (tsc + lint) y `npm run build` antes de cerrar cualquier tarea.

## 2. Mapa de Dominios (No escanees todo el repo)
- **Tracks/Modulos:** `src/tracks/` (`index.ts` registra todos los tracks; `types.ts` reexporta los tipos); UI en `src/components/learn/LearnSpace.tsx`; tipos en `src/types/learning.ts`.
- **Flashcards/Repeticion espaciada:** Tipos y caja Leitner SRS en `src/types/learning.ts` (`SrsCard`, `LEITNER_INTERVALS_DAYS`, `TrackProgress.srsCards`, `GapLogEntry`, `DailyActivity`). Por ahora no hay implementacion de repaso en otro modulo; no inventar ni alterar el algoritmo.
- **Integracion LLM/IA:** No hay SDK ni llamadas HTTP a IA implementadas. Existen prompts/evaluaciones tipados en `src/types/learning.ts` (`LearningTrack.evaluatorSystemPrompt`, `EvaluationResult`, `DiagnosticResult`) y contenido Markdown de pistas en `src/tracks/` y `src/content/`.
- **Persistencia y exportacion:** Estado local y puente de datos en `src/lib/mastery-repo.ts`; JSON/localStorage en `mastery_hub_unified_state_v2`; tipos en `src/lib/types.ts`; Supabase/auth y tablas en `src/lib/supabase.ts` y repositorio; exportacion JSON/importacion legada en `src/lib/habit-import.ts` y `src/components/read/ReadSpace.tsx`. Markdown vive en playbooks/notas (`src/content/playbooks.ts`, `src/types/learning.ts`). No hay integracion Notion activa; `src/content/career-plan.ts` contiene datos migrados y sanitizados desde Notion.
- **Datos:** Lee `SCHEMA.md` antes de tocar el progreso del usuario, el algoritmo de repaso o los esquemas JSON.

## 4. Reglas rapidas
- Sincronizacion dual (local vs supabase): Toda escritura en **`src/lib/mastery-repo.ts`** debe mantener compatibilidad entre **`syncMode: 'local'`** (**`mastery_hub_unified_state_v2`**) y el esquema **`mastery`** en Supabase sin pisar progreso mas reciente.
- Esquema dedicado: Todas las tablas de esta app viven en el esquema **`mastery`** de Supabase, nunca en **`public`**.
