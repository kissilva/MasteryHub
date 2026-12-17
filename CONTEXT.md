# Mastery Hub — contexto para auditoría externa (borrador)

## Alcance y fuentes
- Resumen del contenido incluido en el repositorio; no es una exportación del estado vivo de Supabase ni del progreso personal.
- Persistencia descrita en `SCHEMA.md`: localStorage (`mastery_hub_unified_state_v2`) o Supabase, esquema `mastery`.
- La semilla de lectura indica fecha `2026-12-01`; cifras de abajo describen esa semilla y pueden diferir de los datos sincronizados.

## Lectura: biblioteca, rutas y hábito
- `public/data/reading-seed.json` contiene 1.010 libros, 422 obras y 14 rutas de lectura. Las obras y libros tienen metadatos de área, formato, estado, prioridad, motivo/acción y etiquetas.
- Las rutas enlazan títulos concretos con un área y datos de selección/uso (por qué, cuándo, idioma y fuente); cubren disfrute, crianza, historia de Colombia y mundial, fantasía, ciencia ficción, biografías, cómic y aprendizaje profesional.
- Estados de libro contemplados: leyendo, pendiente, pausado, leído, por conseguir, por identificar y descartado, entre otros estados heredados.
- `src/content/reading-guides.ts` define «Entre páginas»: hasta 2 libros activos, sesiones sugeridas de 15 min (lunes/miércoles/viernes y martes/jueves), 75 min semanales; fines de semana opcionales y sin deuda por sesiones perdidas.
- La app registra por sesión libro, fecha, minutos y nota; muestra totales/progreso semanal. Hay importación JSON legada con deduplicación y exportación `mi-habito-de-lectura.json`.
- Curaduría adicional: rutas de historia de Colombia/mundo; crianza en seis bloques con prácticas y referencias CDC/AAP/NHS (incluye descargo de que no sustituye orientación pediátrica); ideas prácticas rescatadas y resumen de material excluido.
- Lectura se organiza en hábito, catálogo y rutas. La interfaz incluye filtros/fichas, obras, sesiones y creación de notas Cornell enlazadas.

## Tracks y contenido de aprendizaje
- El registro de `src/tracks/index.ts` contiene 7 tracks:
  - Inglés Progresivo (A2–C1), Alemán Progresivo (A1–B1) y Oratoria & Presencia Vocal.
  - Ruta ISTQB (CTFL, CT-MAT, CT-AI) y QA Automation, Performance & CI/CD.
  - Ingeniería de Sistemas & Arquitectura (17 dominios) y AI Quality, Agentic AI & Evals (7 pilares).
- Los módulos tipados pueden incluir objetivos, teoría Markdown, ejemplos, recursos oficiales y un prompt de evaluación. Los tracks también contienen rúbrica/prompt de evaluador y preguntas diagnósticas.
- Temas representativos: comunicación profesional/idiomas; testing y certificaciones; automatización/performance; sistemas distribuidos, seguridad móvil, observabilidad, IA/RAG, evaluación y seguridad de agentes.
- La vista actual de tracks muestra niveles, títulos, hasta 3 objetivos y hasta 2 recursos por módulo; permite marcar/desmarcar manualmente «dominado» y crear nota Cornell.
- También existen programa de automatización/carrera, guías y hábitos de idiomas, ruta de liderazgo, playbooks técnicos y notas Cornell (`src/content/`, `src/components/learn/LearnSpace.tsx`).

## Rutinas, progreso y falencias
- Progreso de tracks que la vista actual persiste: listas de módulos dominados separadas por `trackId` (`LearningStateData.masteredTrackModules`).
- `src/types/learning.ts` define además estructuras para diagnóstico por nivel, resultados de evaluación, fortalezas/falencias, ejercicio de remediación, intentos, registro de falencias, tarjetas SRS Leitner (cajas 1–5; intervalos 1/3/7/14/30 días), metas diarias y rachas.
- Esas estructuras avanzadas (`TrackProgress`, `GapLogEntry`, `SrsCard`, etc.) están declaradas como tipos, pero no aparecen conectadas a la UI o persistencia actual en el código revisado.
- Los prompts y preguntas diagnósticas son contenido disponible; no se encontró integración de proveedor LLM ni flujo que ejecute diagnósticos/evaluaciones y genere falencias automáticamente.
- Por tanto, las falencias no deben interpretarse como resultados existentes del usuario: actualmente hay modelos y rúbricas para representarlas, no historial funcional de evaluación conectado a la vista.
- Las rutinas fuera de lectura son principalmente checklists/estados manuales, hábitos y reflexión (por ejemplo, horarios/milestones de idiomas y reflexión mensual, programa/carrera y liderazgo), no una agenda automática unificada.

## Referencias principales
- `SCHEMA.md`
- `src/tracks/` y `src/types/learning.ts`
- `src/components/learn/LearnSpace.tsx`
- `src/content/reading-guides.ts` y `public/data/reading-seed.json`
- `src/components/read/ReadSpace.tsx`, `src/lib/habit-import.ts`, `src/lib/mastery-repo.ts`
