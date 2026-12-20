# Esquema de datos — Mastery Hub

## Persistencia

- **Estado local:** `src/lib/mastery-repo.ts` guarda `MasteryWorkspaceState` en `localStorage` bajo `mastery_hub_unified_state_v2`.
- **Evaluaciones de tracks:** `learning.trackGapLog` y `learning.trackSrsCards` guardan brechas y tarjetas creadas por evaluaciones reprobadas o enviadas desde los mapas visuales de cualquier track y el Interview Playbook C1 (Caja 1 Leitner, deduplicadas por `id`/`mapId` o `front`). `learning.englishImmersionTasks`, `learning.trackImmersionTasks`, `learning.interviewChecklist` y `learning.tenMinuteSessions` persisten checklists y sesiones de Modo 10 min sin deuda acumulada. Son campos aditivos del JSON existente; estados locales/remotos anteriores se completan con listas/objetos vacíos al cargar.
- **Carga inicial:** usa semilla JSON (`public/data/reading-seed.json`) y contenido embebido; los datos locales tienen fallback seguro.
- **Sincronización:** `src/lib/mastery-repo.ts` carga/guarda libros, trabajos, rutas, sesiones, playbooks, notas Cornell y estado de aprendizaje en Supabase.
- **Supabase:** cliente en `src/lib/supabase.ts`; esquema `mastery`, tablas `books`, `works`, `reading_routes`, `reading_sessions`, `playbooks`, `cornell_notes`, `learning_state`; auth con sesión persistida.
- **Sincronización UI:** `syncMode` puede ser `supabase` o `local` (`SyncMode` en `src/lib/types.ts`).

## Interfaces principales

- `LearningTrack`, `TrackLevel`, `Module`, `ActionableLab`: rutas, módulos y prácticas concretas de 20–30 min en `src/types/learning.ts`; registro central en `src/tracks/index.ts`.
- `LearningStateData` / `MasteryWorkspaceState`: progreso de aprendizaje y estado unificado en `src/lib/types.ts`.
- `ReadingSession`, `BookItem`, `WorkItem`, `ReadingRouteItem`: progreso y catálogo de lectura.
- `TrackProgress` / `UserProgressStore`: progreso avanzado por track, actividades, módulos desbloqueados y dominio.
- El track `ai-for-qa-roadmap` registra aprobación en `masteredTrackModules` solo con puntaje ponderado >= 80; las brechas y tarjetas de una reprobación se guardan en los campos de evaluación de `LearningStateData`.
- La Ruta ISTQB incorpora cinco módulos CTFL v4.0 con rúbricas ponderadas; la vista existente usa `/api/evaluate` y mantiene los IDs persistidos de los módulos originales.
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

- El endpoint serverless `api/evaluate.ts` usa Gemini con `GEMINI_API_KEY` configurada solo en el entorno servidor.
- Los prompts viven como datos tipados: `evaluatorSystemPrompt` por track y `assessmentPrompt` por módulo; el track AI for QA usa rúbricas ponderadas almacenadas con sus módulos.
- Las respuestas de evaluación se validan con Zod antes de persistir progreso. No usar `any`.
- El track AI for QA aprueba al alcanzar 80/100; el servidor calcula el puntaje ponderado y nunca confía en un puntaje de aprobación enviado por el cliente.
- Cambios del proveedor, modelo o límites de generación requieren aprobación HITL.
