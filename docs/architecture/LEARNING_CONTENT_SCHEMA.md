# MasteryHub — Learning Content Schema (`DeepEducationalContent`)

Este documento define el contrato pedagógico y técnico para que cualquier módulo de MasteryHub pueda alcanzar el estado **`COMPLETE (90–100)`** y **`Complete`** a nivel de Learning Objective, permitiendo el aprendizaje autónomo desde cero sin depender de cursos externos.

## 1. Principios Arquitectónicos

1. **Aditivo y no destructivo:** el esquema se integra como propiedad opcional `deepContent?: DeepEducationalContent` en `Module` ([src/types/learning.ts](../../src/types/learning.ts)). Preserva el 100% de los `track.id`, `module.id`, progreso en `mastery_hub_unified_state_v2`, Supabase (`mastery` schema) y tarjetas SRS Leitner `[1, 3, 7, 14, 30]`.
2. **Adaptado a la disciplina:** no se rellena contenido artificialmente ni se fuerza una plantilla rígida; la profundidad se ajusta a la complejidad real del concepto (ISTQB, Inglés, QA Automation, Arquitectura de Sistemas, AI Quality).
3. **Trazabilidad estricta:** toda afirmación normativa distingue explícitamente `official_syllabus` / `official_standard` de `supplementary_third_party`. Nunca se inventan Learning Objectives oficiales de ISTQB.

## 2. Bloques Obligatorios (A–J / 17 Elementos Pedagógicos)

| Bloque | Campo en `DeepEducationalContent` | Elementos Cubiertos |
| :--- | :--- | :--- |
| **A. Contexto** | `learningContext` | Importancia del concepto, problema que resuelve, prerrequisitos y competencias esperadas |
| **B. Fundamentos** | `foundations` | Definición formal oficial, explicación pedagógica desde cero, analogía/modelo mental, principios base y terminología bilingüe (`en` / `es`) |
| **C. Instrucción detallada** | `detailedInstruction` | Desarrollo paso a paso, mecanismos internos, fórmulas/reglas, relaciones entre conceptos, limitaciones y excepciones |
| **D. Ejemplos resueltos** | `workedExamples` | Mínimo 3 ejemplos progresivos (`basic`, `intermediate`, `advanced`) en dominios reales (banca, mobile Android/iOS, APIs, Appium/Playwright, rendimiento, seguridad, CI/CD, IA) con razonamiento explícito |
| **E. Errores y trampas** | `misconceptions` | Mínimo 2 errores frecuentes con `whyItHappens`, `incorrectExample`, `correctedExample` y `examTrapNote` |
| **F. Comparaciones / Visual** | `comparisonOrVisualMarkdown` | Tablas comparativas, árboles de decisión, diagramas o flujos cuando aporten claridad |
| **G. Aplicación práctica** | `practicalApplication` | Laboratorio guiado con `environmentSetup`, `prerequisites`, `commandsOrCode`, `expectedOutputs`, `verificationSteps`, `troubleshooting` y `deliverables` |
| **H. Ejercicios progresivos** | `progressiveExercises` | 4 niveles obligatorios (`beginner`, `intermediate`, `advanced`, `transfer`) con `hiddenSolution` oculta por defecto y `specificFeedback` |
| **I. Separación evaluativa** | `assessmentSeparation` | Separación explícita entre `formativeCheck`, `masteryEvaluation` y `certificationSimulation` |
| **J. Consolidación** | `consolidation` | Resumen esencial, >= 3 preguntas de Active Recall, candidatos SRS Leitner, conexiones con módulos previos y lección siguiente |
| **Registro de recursos** | `structuredResources` | Fuente, autor, tipo, `authorityLevel`, idioma, duración, versión, `validatedAt`, URL, actividad asociada y motivo de recomendación |

## 3. Rúbrica Determinista de Calidad (`src/lib/content-depth-audit.ts`)

Cada módulo se evalúa de **0 a 5** en 6 dimensiones (máximo 30 puntos → normalizado a **0–100**):

1. `conceptualExplanation` (0–5)
2. `examples` (0–5)
3. `practice` (0–5)
4. `application` (0–5)
5. `assessment` (0–5)
6. `sourceAccuracy` (0–5)

### Reglas Anti-Inflación
- Un módulo con solo `assessmentPrompt` y `officialResources` recibe **como máximo 45/100** (`INCOMPLETE` / `Missing`).
- Si `conceptualExplanation < 4`, `examples < 4`, `practice < 4`, o existen `outdatedFlags`, el puntaje queda capado en **85/100** (imposible clasificar como `COMPLETE`).
- **Clasificaciones:** `COMPLETE` (90–100), `NEEDS IMPROVEMENT` (70–89), `INCOMPLETE` (40–69), `PLACEHOLDER` (0–39).
