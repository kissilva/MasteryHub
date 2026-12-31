# MasteryHub — Auditoría Integral y Aceptación Final (Inglés A2–C1 + Plataforma)

- **Fecha de auditoría:** 2026-12-31
- **Commit base verificado:** `b3db64b` (`master...origin/master`)
- **Dictamen:** **APROBADO CON OBSERVACIONES DOCUMENTADAS (0 brechas críticas bloqueantes)**

---

## 1. Matriz de Aceptación (Evidencia Verificable)

| Dimensión | Criterio | Estado | Evidencia verificable en código y tests |
| :--- | :--- | :---: | :--- |
| **A. Contenido** | Cobertura gramatical y vocabulario A2–C1 (QA + cotidiano) | **APROBADO** | `11/11` módulos core A2–C1 en `COMPLETE_INTENSIVE` (`english-intensive-content.ts`, `batch4b.ts`, `batch4c.ts`) + `94/94` módulos globales `COMPLETE` (`tests/english-intensive-content.test.ts`, `tests/content-depth-audit.test.ts`). |
| **A. Contenido** | Reading, Listening, Writing y Speaking por módulo | **APROBADO** | Mínimo 2 Reading, 2 Listening (US/UK), 2 Writing y 2 Speaking por cada uno de los 11 módulos core A2–C1 (`tests/english-intensive-content.test.ts`). |
| **A. Contenido** | Fuente curricular única sin duplicados ni huérfanos | **APROBADO** | `validateEnglishUnifiedCurriculum()` en `src/tracks/english-unified-curriculum.ts` (0 duplicados, 6/6 mapas enlazados, A1/C2 aislados como referencia; `tests/english-unified-curriculum.test.ts`). |
| **B. Pedagogía** | Política 100/100 + cero errores críticos en inglés sin afectar otros tracks | **APROBADO** | `getTrackEvaluationPolicy()` y `evaluateMasteryDecision()` en `src/lib/track-evaluation.ts` + `api/evaluate.ts`. Inglés 80/99 reprueba; 100 con crítico reprueba; 100 sin críticos aprueba; ISTQB/AI Quality preservan >= 80 (`tests/evaluate-api.test.ts` 17/17). |
| **B. Pedagogía** | Diagnóstico adaptativo A2–C1 sin asumir A2 ni certificar oficialidad | **APROBADO** | `src/lib/english-adaptive-diagnostic.ts` inicia en B1 neutro, adapta B1→B2→C1 / B1→A2, bloquea C1 por pocos aciertos, guarda historial (`tests/english-adaptive-diagnostic.test.ts` 5/5). |
| **B. Pedagogía** | Ciclo de dominio, variantes sin repetición y retención diferida | **APROBADO** | `src/lib/english-mastery-engine.ts`: 10 etapas, 1 tema pendiente (`eng-b1-0` intacto), `selectFreshReassessmentExercise()` sin repetir `usedPromptIds`, retención +7d y 0 pérdida tras 90d (`tests/english-mastery-engine.test.ts` 4/4). |
| **B. Pedagogía** | Listening sin transcripción inicial + Speaking en 6 dimensiones (anti-TTS) | **APROBADO** | `src/lib/english-listening-speaking.ts` + `EnglishListeningSpeakingLab.tsx`: transcripción oculta hasta enviar; Speaking evaluado en 6 dimensiones; TTS jamás otorga dominio (`tests/english-listening-speaking.test.ts` 4/4). |
| **C. Ingeniería** | Tipado estricto, lint, seguridad, persistencia, tests y build | **APROBADO** | `tsc --noEmit` (0 errores), `eslint .` (0 errores, 0 warnings), `vitest run` (`25/25` archivos, `114/114` tests), `vite build` (`1.48s` + PWA). |
| **D. Experiencia** | Adherencia 10/20/30 min, pausas sin penalización, accesibilidad | **APROBADO** | `src/lib/english-continuity-planner.ts` + `EnglishContinuitySessionPanel.tsx` (`>= 75%` Active Recall, recuperación tras 45d sin penalización; `tests/english-continuity-planner.test.ts` 3/3 + `tests/accessibility-usability.test.tsx` 3/3). |

---

## 2. Porcentaje de Cobertura por Habilidad y Nivel (Inglés A2–C1)

| Nivel CEFR | Módulos Core | `COMPLETE_INTENSIVE` | Grammar & Vocab | Reading | Listening (US/UK) | Writing | Speaking |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **A2** | 3 (`eng-a2-1..3`) | **100% (3/3)** | 100% | 100% (6 act.) | 100% (6 act.) | 100% (6 act.) | 100% (6 act.) |
| **B1** | 4 (`eng-b1-0`, `oct5`, `1`, `2`) | **100% (4/4)** | 100% | 100% (8 act.) | 100% (8 act.) | 100% (8 act.) | 100% (8 act.) |
| **B2** | 2 (`eng-b2-1..2`) | **100% (2/2)** | 100% | 100% (4 act.) | 100% (4 act.) | 100% (4 act.) | 100% (4 act.) |
| **C1** | 2 (`eng-c1-1..2`) | **100% (2/2)** | 100% | 100% (4 act.) | 100% (4 act.) | 100% (4 act.) | 100% (4 act.) |
| **Total Core A2–C1** | **11 módulos** | **100% (11/11)** | **100%** | **22 act. + 4 Lab** | **22 act. + 4 Lab** | **22 act.** | **22 act. + 5 Roleplays** |

*Nota: `eng-immersion-speaking` permanece como toolbox transversal A2–C1 (`COMPLETE` en auditoría general); `A1` y `C2` permanecen aislados como referencia complementaria de solo lectura.*

---

## 3. Evidencia Real de Comandos Ejecutados

```text
> npm run check (tsc --noEmit && eslint .)
Exit code: 0 (0 TypeScript errors, 0 ESLint errors, 0 warnings)

> npm test (vitest run)
Test Files  25 passed (25)
Tests       114 passed (114)
Duration    2.51s

> npm run build (tsc --noEmit && vite build)
✓ 1934 modules transformed.
✓ built in 1.48s
PWA v1.3.0 — dist/sw.js + dist/workbox-e4022e15.js generated
```

---

## 4. Defectos, Temas Incompletos y Riesgos Residuales (Transparencia)

1. **Temas core A2–C1 incompletos:** **0** (11/11 `COMPLETE_INTENSIVE` y 94/94 módulos globales `COMPLETE`).
2. **Limitación técnica de pronunciación en navegador (Riesgo medio, documentado):** el cliente offline no cuenta con análisis fonémico acústico nativo; la pronunciación se apoya en Web Speech Synthesis/Recognition y auditoría guiada. Está divulgado explícitamente en `ORAL_ENGINE_TECHNICAL_LIMITATIONS` dentro de la UI.
3. **Tamaño del bundle principal JS (Riesgo bajo de rendimiento):** `dist/assets/index-*.js` supera 500 kB (`~3.14 MB` sin comprimir / `1.01 MB` gzip) debido a los 94 módulos de contenido profundo y 11 packs intensivos cargados estáticamente. Recomendación: aplicar `import()` dinámico (code-splitting por track) en una iteración futura de optimización.
4. **Criterios críticos en evaluación LLM en vivo (Riesgo bajo):** aunque el servidor (`api/evaluate.ts`) aplica determinísticamente el bloqueo `100/100 + 0 críticos` y evita compensación por promedios, la detección semántica inicial depende del modelo Gemini configurado en `api/gemini-config.ts`.

---

## 5. Recomendaciones Finales de Uso (Siguiente Paso del Estudiante)
1. **Mantener `eng-b1-0` (*Past Simple vs. Past Continuous*)** como tema único pendiente hasta aprobarlo al `100/100` con `0` errores críticos (cero `was/were + past verb`) y confirmar su retención diferida a los 7 días.
2. Usar sesiones de **10 o 20 minutos** en el panel de continuidad priorizando Active Recall (`>= 75%`), sin preocuparse por rachas si hay días de pausa.
3. En una iteración futura de ingeniería (fuera del alcance educativo actual), dividir los archivos `*-deep-content*.ts` y `english-intensive-*.ts` con `React.lazy` / `import()` por track para reducir el bundle inicial en iPhone.
