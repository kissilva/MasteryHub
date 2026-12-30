# Esquema de datos — Mastery Hub

## Persistencia

- **Estado local:** `src/lib/mastery-repo.ts` guarda `MasteryWorkspaceState` en `localStorage` bajo `mastery_hub_unified_state_v2`. La preferencia manual de dispositivo (`iphone` | `mac`) se guarda aparte en `mastery_hub_device_override_v1` (`src/hooks/useDeviceContext.tsx`).
- **Evaluaciones, SRS y Academia Guiada:** `learning.trackGapLog` y `learning.trackSrsCards` guardan brechas y tarjetas creadas por evaluaciones reprobadas, diagnósticos, mapas visuales, Interview Playbook C1 o aprendizajes de lectura (Caja 1 Leitner, deduplicadas por `id`/`mapId` o `front`; repaso activo mediante `reviewSrsCard()` en `SrsReviewPanel.tsx`). Campos aditivos: `learning.activeTrackIds` (máx. 2 tracks activos editables), `learning.guidedResourceTasks` (micro-tareas multimedia), `learning.lessonQuizPassed`, `learning.bookTrackLinks`, `learning.englishImmersionTasks`, `learning.trackImmersionTasks`, `learning.interviewChecklist` y `learning.tenMinuteSessions`. Estados locales/remotos anteriores se completan con valores por defecto al cargar.
- **Carga inicial:** usa semilla JSON (`public/data/reading-seed.json`, 1.140 entradas, 548 obras, 106 rutas) y contenido embebido; los datos locales tienen fallback seguro y merge no destructivo vía `mergeCatalogByKey`.
- **Sincronización:** `src/lib/mastery-repo.ts` carga/guarda libros, trabajos, rutas, sesiones, playbooks, notas Cornell y estado de aprendizaje en Supabase (`syncCatalogSeedToSupabase` permite sincronizar en 1 clic el catálogo nuevo desde `AuthDialog.tsx`).
- **Supabase:** cliente en `src/lib/supabase.ts`; esquema `mastery`, tablas `books`, `works`, `reading_routes`, `reading_sessions`, `playbooks`, `cornell_notes`, `learning_state`; auth con sesión persistida.
- **Sincronización UI:** `syncMode` puede ser `supabase` o `local` (`SyncMode` en `src/lib/types.ts`).

## Interfaces principales

- `LearningTrack`, `TrackLevel`, `Module`, `GuidedLesson`, `GuidedDeepDive`, `GuidedResource`, `ActionableLab`: rutas, módulos, lecciones guiadas (`Dummy → Experto`, `deviceTarget`, `estimatedMinutes`, `energyLevel`, 8 categorías multimedia con `activeTask` obligatoria) y prácticas de 20–30 min en `src/types/learning.ts`; registro central en `src/tracks/index.ts`.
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

- El endpoint serverless `api/evaluate.ts` usa Gemini con `GEMINI_API_KEY` configurada solo en el entorno servidor y soporta todos los tracks (`ai-for-qa-roadmap`, `istqb-path`, `GuidedLesson` y cualquier módulo con `assessmentPrompt`).
- Los prompts viven como datos tipados: `evaluatorSystemPrompt` por track y `assessmentPrompt` / `rubricCriteria` (suma 100%) por módulo/lección.
- Las respuestas de evaluación se validan con Zod antes de persistir progreso. No usar `any`.
- Las lecciones gated aprueban únicamente al alcanzar >= 80/100; el servidor calcula el puntaje ponderado y nunca confía en un puntaje de aprobación enviado por el cliente. Al reprobar, se generan automáticamente `GapLogEntry` y `SrsCard` en Caja 1 Leitner.
- Cambios del proveedor, modelo o límites de generación requieren aprobación HITL.


## Arquitectura de Competencias (Motor + 3D + Inglés B2→C1)
- **Tablas aditivas en esquema `mastery` (RLS estricto `auth.uid() = user_id`):**
  - `mastery.competency_attempts` (`supabase/migrations/20261229_competency_engine.sql`): historial versionado de intentos, puntajes por criterio, errores y evidencia práctica.
  - `mastery.competency_3d_evidence` (`supabase/migrations/20261229_competency_3d.sql`): evidencias independientes por dimensión (`knowledge`, `skills`, `professional`) con criterios críticos obligatorios y reevaluaciones diferidas por dimensión.
- **Estado unificado aditivo en `mastery_hub_unified_state_v2` / `mastery.learning_state.state`:**
  - `competencyStateByTrack`: diagnóstico inicial, historial de intentos y estado de retención independiente por track.
  - `competency3dByTrack`: modelo normalizado 3D (`schemaVersion: "3d-v1"`) no compensatorio con estados `not_assessed | in_progress | demonstrated | mastered | retention_confirmed`.
  - `englishAdaptiveState`: 8 habilidades independientes, 8 escenarios profesionales QA Architect, radar de errores recurrentes (`was/were + past verb`, calcos, falsos amigos) y puertas CEFR B2/C1 anti-MCQ.
