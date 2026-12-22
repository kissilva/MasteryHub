## 1. Stack y Comandos
- **Stack:** React 19 + TypeScript 5 + Vite 6; Tailwind CSS 4 y Radix UI; Vitest, Testing Library y ESLint 9. Persistencia local con `localStorage` y remota con Supabase (`mastery` schema).
- **Comandos:** `npm run dev`, `npm run check`, `npm run build`, `npm run test`.
- **Verificacion obligatoria:** `npm run check` (tsc + lint) y `npm run build` antes de cerrar cualquier tarea.

## 2. Mapa de Dominios (No escanees todo el repo)
- **Tracks/Modulos y Academia Guiada:** `src/tracks/` (`index.ts` registra los 17 tracks e hidrata `GuidedLesson` desde `guided-lessons-seed.ts`; `types.ts` reexporta tipos); UI en `src/components/learn/LearnSpace.tsx`, `GuidedLessonView.tsx`, `PhilosophyPanel.tsx`; continuidad `iPhone`/`Mac` en `src/hooks/useDeviceContext.tsx` y `src/lib/device-router.ts`; tipos en `src/types/learning.ts`.
- **Flashcards/Repeticion espaciada:** Tipos y caja Leitner SRS en `src/types/learning.ts` (`SrsCard`, `LEITNER_INTERVALS_DAYS = [1, 3, 7, 14, 30]`, `GapLogEntry`). Repaso interactivo en `src/components/learn/SrsReviewPanel.tsx` (`section === "srs"`) usando `reviewSrsCard` y `enqueueMapSrsCard` en `src/lib/mastery-repo.ts`; no alterar los intervalos Leitner sin migración.
- **Integracion LLM/IA:** Endpoint serverless `api/evaluate.ts` (Gemini con `GEMINI_API_KEY` solo en servidor) con rúbricas ponderadas al 100% y aprobación >= 80% para todos los tracks (incluyendo `GuidedLesson` y módulos con `rubricCriteria`); validación estricta con Zod (`src/lib/track-evaluation.ts`).
- **Persistencia y exportacion:** Estado local y puente de datos en `src/lib/mastery-repo.ts` (`syncCatalogSeedToSupabase` para backfill 1-clic a `mastery`); JSON/localStorage en `mastery_hub_unified_state_v2`; tipos en `src/lib/types.ts`; Supabase/auth en `src/lib/supabase.ts` y `AuthDialog.tsx`; biblioteca agrupada por rutas y vínculo lectura→SRS en `src/components/read/ReadSpace.tsx` y `public/data/reading-seed.json`. Markdown vive en `src/content/playbooks.ts`. No hay integracion Notion activa; `src/content/career-plan.ts` contiene datos migrados y sanitizados desde Notion.
- **Datos:** Lee `SCHEMA.md` antes de tocar el progreso del usuario, el algoritmo de repaso o los esquemas JSON.

## 4. Reglas rapidas
- Sincronizacion dual (local vs supabase): Toda escritura en **`src/lib/mastery-repo.ts`** debe mantener compatibilidad entre **`syncMode: 'local'`** (**`mastery_hub_unified_state_v2`**) y el esquema **`mastery`** en Supabase sin pisar progreso mas reciente.
- Esquema dedicado: Todas las tablas de esta app viven en el esquema **`mastery`** de Supabase, nunca en **`public`**.
