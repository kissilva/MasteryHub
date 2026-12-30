# Mastery Hub — contexto de arquitectura y catálogo (actualizado 2026-12-21)

## Alcance y fuentes
- Resumen del contenido incluido en el repositorio; no es una exportación del estado vivo de Supabase ni del progreso personal.
- Persistencia descrita en `SCHEMA.md`: `localStorage` (`mastery_hub_unified_state_v2`) o Supabase, esquema `mastery` (con botón de sincronización de catálogo 1-clic en `AuthDialog.tsx`).
- La semilla de lectura indica fecha `2026-12-21`; cifras de abajo describen esa semilla y pueden diferir de los datos sincronizados.

## Lectura: biblioteca, rutas y hábito
- `public/data/reading-seed.json` contiene **1.140 entradas**, **548 obras** y **106 rutas de lectura** agrupadas por colección (incluyendo *La Primera Vez* T1–T4, *Historia de Colombia & M-19*, *Stranger Things*, *Testing y desarrollo*, *Colombia*, *Literatura*, *Ciencia ficción*, *Fantasía*, *Memoria y Holocausto*, *Hábitos*, *KISS* y *Liderazgo HBR*; *Ruta Hijos* vive exclusivamente en Núcleo Familiar).
- La vista `ReadSpace.tsx` agrupa las rutas por colección con filtro dinámico y barra de progreso (`leídos / total`), permite vincular libros a tracks (`bookTrackLinks`) y convertir hasta 3 aprendizajes clave por libro en tarjetas SRS (Caja 1) con 1 clic.
- `src/content/reading-guides.ts` define «Entre páginas»: hasta 2 libros activos, sesiones sugeridas de 15 min, 75 min semanales y cero deuda por sesiones perdidas.

## Tracks, Academia Guiada y Continuidad Multi-Dispositivo
- El registro de `src/tracks/index.ts` contiene **17 tracks** (máx. 2 activos configurables desde la UI + 15 en Backlog, incluyendo **Italiano Progresivo** y **Música desde 0: Guitarra, Piano & Canto**).
- Continuidad `iPhone` vs. `Mac` (`src/hooks/useDeviceContext.tsx`, `src/lib/device-router.ts`): selector manual en cabecera + bloques en `TodayHome.tsx` (*"Continúa ahora en este dispositivo"* y *"Guardado para cuando estés en Mac / iPhone"*).
- `GuidedLessonView.tsx` + `src/tracks/guided-lessons-seed.ts`: jerarquía `Dummy → Experto` con `deepDive` (ELI5, explicación core, modelo mental, trampas, fuente oficial), ecosistema multimedia con `activeTask` obligatoria, práctica `iPhone` (Web Speech API US/UK a `0.8x`/`1.0x`) + `Mac` (`actionableLab`) y quiz diagnóstico.
- Vista **Filosofía y Sistema** (`PhilosophyPanel.tsx`), **Diagnóstico de Nivel** por track, 8 playbooks técnicos/metacognición (`src/content/playbooks.ts`) y 33 cursos externos (`src/content/career-plan.ts`).

## Evaluaciones Gated, SRS Leitner y Brechas
- **Evaluación IA (`api/evaluate.ts`):** habilitada para todos los tracks con rúbricas ponderadas al 100% y umbral >= 80% en lecciones gated (requiere `GEMINI_API_KEY` en el servidor).
- **Repaso SRS Leitner (`SrsReviewPanel.tsx`):** vista dedicada para repasar tarjetas pendientes hoy, avanzar/reiniciar cajas `[1, 3, 7, 14, 30]` días (`reviewSrsCard`) y resolver brechas en `trackGapLog`.

## Referencias principales
- `AGENTS.md` y `SCHEMA.md`
- `src/tracks/` (`index.ts`, `guided-lessons-seed.ts`, `track-immersion-maps.ts`, `english-immersion-maps.ts`)
- `src/components/learn/` (`LearnSpace.tsx`, `GuidedLessonView.tsx`, `SrsReviewPanel.tsx`, `PhilosophyPanel.tsx`)
- `src/hooks/useDeviceContext.tsx` y `src/lib/device-router.ts`
- `src/components/read/ReadSpace.tsx`, `src/components/today/TodayHome.tsx`, `public/data/reading-seed.json`, `src/lib/mastery-repo.ts`

- **Motor de Competencias 3D y Validación Continua:**
  - `src/types/competency-3d.ts`, `src/lib/competency-3d-engine.ts`, `src/components/learn/Competency3dDashboard.tsx` (madurez independiente Knowledge / Skills / Professional Competency transversal a todos los tracks).
  - `src/tracks/english-b2-c1-program.ts`, `src/components/learn/EnglishAdaptiveProgramView.tsx` (programa adaptativo 8 habilidades + 8 escenarios QA Architect + detector determinista de errores).
  - `api/evaluate.ts`, `api/security.ts`, `api/gemini-config.ts` (evaluación server-side autenticada con Supabase, rate limit, `gemini-3.8-flash`).
  - `.github/workflows/ci.yml` (8 quality gates: check, unit, integration, security, e2e, a11y, full test, production build + PWA artifacts).
