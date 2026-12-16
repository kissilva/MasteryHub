# Esquema de datos — Mastery Hub

## Persistencia

- **Estado local:** `src/lib/mastery-repo.ts` guarda `MasteryWorkspaceState` en `localStorage` bajo `mastery_hub_unified_state_v2`.
- **Carga inicial:** usa semilla JSON (`public/data/reading-seed.json`) y contenido embebido; los datos locales tienen fallback seguro.
- **Sincronización:** `src/lib/mastery-repo.ts` carga/guarda libros, trabajos, rutas, sesiones, playbooks, notas Cornell y estado de aprendizaje en Supabase.
- **Supabase:** cliente en `src/lib/supabase.ts`; esquema `mastery`, tablas `books`, `works`, `reading_routes`, `reading_sessions`, `playbooks`, `cornell_notes`, `learning_state`; auth con sesión persistida.
- **Sincronización UI:** `syncMode` puede ser `supabase` o `local` (`SyncMode` en `src/lib/types.ts`).

## Interfaces principales

- `LearningTrack`, `TrackLevel`, `Module`: rutas y módulos en `src/types/learning.ts`; registro central en `src/tracks/index.ts`.
- `LearningStateData` / `MasteryWorkspaceState`: progreso de aprendizaje y estado unificado en `src/lib/types.ts`.
- `ReadingSession`, `BookItem`, `WorkItem`, `ReadingRouteItem`: progreso y catálogo de lectura.
- `TrackProgress` / `UserProgressStore`: progreso avanzado por track, actividades, módulos desbloqueados y dominio.
- `SrsCard`: caja 1–5, próxima revisión, lapsos e historial; intervalos Leitner `[1, 3, 7, 14, 30]` días.
- `GapLogEntry`, `AttemptRecord`, `EvaluationResult`, `DiagnosticResult`: evaluaciones, intentos y métricas de dominio.
- `CornellNote`, `PlaybookEntry`: notas vinculadas y playbooks Markdown.

## Reglas de progreso

- No cambiar `mastery_hub_unified_state_v2` ni claves de estado sin migración retrocompatible.
- Mantener `masteredTrackModules` aislado por `trackId`; no mezclar progreso entre tracks.
- Tratar `SrsCard.nextReviewAt`, `box` e intervalos como algoritmo persistido: cambios requieren migración y preservación histórica.
- Supabase debe respetar RLS y las claves externas existentes.

## Exportación e importación

- JSON de hábitos: `buildHabitExportPayload()` genera `mi-habito-de-lectura.json` desde `src/lib/habit-import.ts`; importación acepta respaldos legados.
- Markdown: playbooks usan `contentMarkdown`; no existe exportador Markdown dedicado ni integración Notion activa.
- Datos etiquetados como migrados desde Notion están en `src/content/career-plan.ts`.

## Configuración de IA

- No hay proveedor LLM configurado ni llamadas implementadas actualmente.
- Los prompts viven como datos tipados: `evaluatorSystemPrompt` por track y `assessmentPrompt` por módulo.
- Las respuestas deben validarse estrictamente contra `EvaluationResult` o `DiagnosticResult`; no usar `any`.
- Variables, modelo, `max_tokens` y proveedor no deben cambiarse sin aprobación HITL.
