# MasteryHub — Prioritized Content Expansion Plan

> **Regla de ejecución:** Trabajo incremental en lotes revisables (2–5 módulos por lote), expandiendo los módulos existentes **sin duplicar IDs ni romper progreso/SRS**. Cada lote cierra con pruebas automáticas de esquema (`tests/content-depth-audit.test.ts`), `npm run check`, `npm test` y `npm run build`.

## Resumen de Esfuerzo Estimado

- **Total de módulos actuales:** 94 módulos en 17 tracks (`0 COMPLETE` al corte de auditoría 2026-12-29).
- **Foco estratégico prioritario (5 dominios núcleo):** **60 módulos** (`istqb-path` 10 + `english-progressive` 12 + `qa-automation-devops` 6 + `systems-architecture` 18 + `ai-for-qa-roadmap` 5 + `ai-quality-evals` 9).
- **Backlog secundario (11 tracks restantes):** **34 módulos** (se expanden después de cerrar los 5 dominios núcleo).

---

## Plan Priorizado por Lotes Revisables

### Prioridad 1 — ISTQB (`istqb-path`: 10 módulos · CTFL v4.0, CT-MAT, CT-AI)
- **Acción inmediata de higiene:** corregir la bandera `Incorrect/Outdated` en `istqb-path` (actualizar referencia a *"paradoja del pesticida"* aclarando término oficial CTFL v4.0 *"Tests wear out"*).
- **Lote 1A (3 módulos — ~4–6h):** CTFL v4.0 Fundamentos (Cap. 1), SDLC & Shift-Left (Cap. 2), Testing Estático (Cap. 3). Enfoque K1–K2, trampas de examen, terminología EN/ES y ejercicios guiados + simulacro.
- **Lote 1B (3 módulos — ~6–8h):** CTFL v4.0 Técnicas de Diseño de Pruebas (Cap. 4 — EP, BVA 2-value/3-value, Decision Tables, State Transition, Statement/Branch Coverage K3), Gestión de Pruebas (Cap. 5) y Herramientas (Cap. 6).
- **Lote 1C (4 módulos — ~6–8h):** CT-MAT (Mobile Application Testing Android/iOS) y CT-AI (Testing AI-Based Systems). Distinción explícita entre syllabus oficial y práctica avanzada de industria.

### Prioridad 2 — English (`english-progressive`: 12 módulos + CEFR + B2→C1)
- **Lote 2A (4 módulos — ~6h):** Módulos base A2+ / B1 (Past Simple vs. Past Continuous eliminando `was/were + past verb`, preposiciones técnicas, estructura de cláusulas, pronunciación `-ed`).
- **Lote 2B (4 módulos — ~6h):** Módulos B2 (reporte de defectos P1, explicación de causas raíz, lectura de RFCs y escucha US/UK con *shadowing*).
- **Lote 2C (4 módulos — ~6h):** Módulos C1 e Inmersión QA Architect (entrevistas técnicas, negociación, Go/No-Go BLUF y comunicación con stakeholders).

### Prioridad 3 — QA Automation & DevOps (`qa-automation-devops`: 6 módulos)
- **Lote 3A (3 módulos — ~5–7h):** Arquitectura Playwright / POM / fixtures, Mobile Appium (XCUITest / UiAutomator2) y estabilidad anti-flakiness con código ejecutable y troubleshooting.
- **Lote 3B (3 módulos — ~5–7h):** API Testing & Contract Testing, Performance (k6/JMeter p95/p99) y pipelines CI/CD con quality gates.

### Prioridad 4 — Systems Architecture (`systems-architecture`: 18 módulos)
- **Lote 4A–4D (4 lotes de 4–5 módulos — ~24–30h total):** Fundamentos de sistemas, bases de datos/transacciones, sistemas distribuidos, observabilidad, seguridad OWASP y decisiones arquitectónicas (ADR) con diagramas, modos de fallo y trade-offs.

### Prioridad 5 — AI for QA & AI Quality / Evals (`ai-for-qa-roadmap` + `ai-quality-evals`: 14 módulos)
- **Lote 5A (5 módulos — ~8–10h):** `ai-for-qa-roadmap` completo (comportamiento probabilístico, evaluadores deterministas vs. LLM-as-judge, datasets golden, métricas y guardrails).
- **Lote 5B–5C (9 módulos — ~12–15h):** `ai-quality-evals` (agentic harnesses, MCP, pruebas adversariales, reproducibilidad y monitoreo en producción).

### Prioridad 6 — Tracks Secundarios y Backlog (34 módulos)
- Oratoria, Alemán, Italiano, Portugués, Japonés, Música, PMBOK/Scrum, Finanzas, Derecho Tech, Negociación y Salud — se expanden bajo demanda cuando el usuario los active en foco (máx. 2 tracks activos simultáneos).

---

## Criterios de Aceptación por Lote

Un lote se considera cerrado **únicamente** cuando:
1. Todos los módulos del lote alcanzan `COMPLETE (>= 90/100)` y `loCoverageStatus === "Complete"` en `auditModuleDepth()`.
2. Cada módulo incluye `deepContent` completo (A–J), >= 3 ejemplos trabajados (`basic`/`intermediate`/`advanced`), >= 2 `misconceptions`, lab reproducible, 4 ejercicios progresivos con soluciones ocultas y registro `structuredResources` diferenciando fuente oficial vs. terceros.
3. Los 8 *quality gates* de CI pasan en verde (`npm run check`, `npm test`, `npm run build`) y ningún ID histórico ni progreso previo resulta afectado.
