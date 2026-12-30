import type {
  ActionableLab,
  DeepEducationalContent,
  Module,
  ModuleExample,
  RubricCriterion,
} from "@/types/learning";
import {
  ISTQB_CTFL_M1_DEEP_CONTENT,
  ISTQB_CTFL_M2_DEEP_CONTENT,
  ISTQB_CTFL_M3_DEEP_CONTENT,
} from "./istqb-deep-content-batch1a";

export const ISTQB_CTFL_V4_PASSING_SCORE = 80;

export interface AuditedRoadmapModule {
  id: string;
  title: string;
  objectives: string[];
  source: string;
  coreConcept: string;
  mentalModel: string;
  realWorldExample: string;
  commonMistake: string;
  detailedTheoryMarkdown?: string;
  examples?: ModuleExample[];
  deepContent?: DeepEducationalContent;
  actionableLab: ActionableLab;
  assessmentPrompt: string;
  rubricCriteria: [RubricCriterion, RubricCriterion, RubricCriterion];
}

export const istqbCtflV4Roadmap: AuditedRoadmapModule[] = [
  {
    id: "ctfl-v4-m1-fundamentals",
    title: "Fundamentos del Testing y los 7 Principios",
    objectives: [
      "Distinguir error humano, defecto y fallo.",
      "Aplicar los 7 principios del testing.",
      "Diferenciar verificación, validación y depuración.",
    ],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 1",
    coreConcept: "El testing evalúa la calidad y reduce el riesgo de fallos; no demuestra la ausencia de defectos.",
    mentalModel: "Error humano -> defecto -> fallo observable.",
    realWorldExample: "Un cálculo UTC mal definido causa transacciones duplicadas al cruzar medianoche.",
    commonMistake: "Prometer 100% libre de bugs o confundir testing con depuración.",
    detailedTheoryMarkdown: `### 1. Cadena Causal en CTFL v4.0 (Sección 1.2.3)
Comprender la secuencia exacta es pregunta obligatoria en examen (K2):
1. **Error (Mistake)**: Acción humana que produce un resultado incorrecto (ej. presión de tiempo, requisito ambiguo, fatiga o falta de experiencia).
2. **Defect (Fault / Bug)**: Imperfección en un producto de trabajo (requisito, especificación, diseño o código) que, si se ejecuta o propaga, puede causar un fallo.
3. **Failure (Fallo)**: Evento observable en el que un componente o sistema no cumple una función requerida dentro de los límites especificados. *Nota CTFL v4.0*: no todos los fallos provienen de defectos de código; también pueden originarse por condiciones ambientales (radiación, campos electromagnéticos, fallo de hardware/firmware).
4. **Root Cause (Causa Raíz)**: Razón fundamental por la cual se cometió el error (ej. ausencia de checklist de zonas horarias o falta de revisión de requisitos). Corregir el defecto repara el síntoma; eliminar la causa raíz previene futuros defectos similares.

### 2. Testing vs. Debugging y Verification vs. Validation (Secciones 1.1.2 & 1.2)
| Concepto | Propósito exacto en CTFL v4.0 | Quién suele ejecutarlo |
| :--- | :--- | :--- |
| **Testing (Dinámico)** | Ejecutar el software para provocar y detectar **fallos** y evaluar calidad/riesgo. | QA / Testers / Developers |
| **Testing (Estático)** | Revisar o analizar artefactos **sin ejecutar código** para hallar **defectos** directamente. | QA, Devs, BAs, Arquitectos |
| **Debugging (Depuración)** | Reproducir el fallo, analizar el código, encontrar la causa (defecto) y **corregirla**. | Developers |
| **Verification** | *¿Construimos el producto correctamente?* (Cumple especificaciones y requisitos). | Revisiones + pruebas contra spec |
| **Validation** | *¿Construimos el producto correcto?* (Satisface necesidades reales del usuario/negocio). | UAT, pruebas exploratorias, usuarios |

Tras el debugging, el equipo de QA ejecuta **Confirmation Testing** (verificar que el defecto específico quedó resuelto) y **Regression Testing** (verificar que el fix no introdujo efectos secundarios no deseados).

### 3. Los 7 Principios del Testing (CTFL v4.0 — Sección 1.3)
1. **Testing muestra la presencia de defectos, no su ausencia**: puede reducir la probabilidad de defectos no encontrados, pero incluso si no se hallan defectos, **no prueba** que el sistema esté 100% libre de bugs.
2. **Testing exhaustivo es imposible**: probar todas las combinaciones de entradas y precondiciones solo es factible en casos triviales; por eso se usan **técnicas de diseño de pruebas**, **priorización** y **análisis de riesgo**.
3. **Testing temprano ahorra tiempo y dinero (Shift-Left)**: encontrar un defecto en requisitos o diseño cuesta una fracción de corregirlo en producción.
4. **Los defectos se agrupan (Defect Clustering)**: un número pequeño de módulos suele concentrar la mayoría de los defectos (principio de Pareto 80/20); úsalo para focalizar el esfuerzo basado en riesgo.
5. **Las pruebas se desgastan (Tests wear out — antes "paradoja del pesticida")**: repetir exactamente los mismos casos una y otra vez deja de encontrar nuevos defectos; las suites deben revisarse, actualizarse y complementarse con nuevos datos y pruebas exploratorias.
6. **Testing depende del contexto**: una app bancaria regulada, un dispositivo médico y un MVP de marketing requieren rigor, técnicas y cobertura distintos.
7. **Falacia de la ausencia de defectos (Absence-of-defects fallacy)**: corregir todos los defectos encontrados no sirve si el sistema no cumple las necesidades reales de los usuarios ni los objetivos de negocio (falla de validación).

### Trampas Comunes de Examen (CTFL v4.0 Cap. 1)
- **Decir que "QA hace debugging"**: en ISTQB, QA encuentra fallos/defectos y confirma la corrección; **debugging** es la actividad de desarrollo que diagnostica y remueve el defecto en el código.
- **Confundir "Tests wear out" con obsolescencia de herramienta**: el principio #5 se refiere a que los **mismos casos de prueba** pierden eficacia para hallar **nuevos defectos** en el código cambiado (aunque siguen siendo útiles para regresión).`,
    examples: [
      {
        label: "Escenario K2 — Cadena Error → Defect → Failure → Root Cause",
        input:
          "Por falta de especificación sobre zonas horarias, un desarrollador escribe `new Date().getHours()` (hora local) en vez de UTC para calcular el corte diario de pagos. A las 23:30 en Colombia, los usuarios sufren cobros duplicados.",
        output:
          "Root Cause: ausencia de estándar/requisito explícito de manejo de zonas horarias. Error: el desarrollador asume hora local al implementar. Defect: uso de `getHours()` en lugar de `getUTCHours()` en el código. Failure: cobros duplicados observables por el usuario a las 23:30.",
        note: "En examen CTFL v4.0 distingue siempre el defecto estático (en el código/doc) del fallo dinámico (comportamiento observable en ejecución).",
      },
      {
        label: "Escenario K2 — Respuesta al PO usando los 7 Principios",
        input:
          "Un Product Owner exige 'probar el 100% de combinaciones del checkout para garantizar cero bugs en el lanzamiento del viernes'.",
        output:
          "Se refuta con 3 principios CTFL v4.0: (#2) Testing exhaustivo es imposible por explosión combinatoria → usar análisis de riesgo y técnicas como BVA/tablas de decisión; (#1) Testing muestra presencia de defectos, nunca su ausencia total; (#7) Falacia de ausencia de defectos → validar además que el checkout cumpla las expectativas reales del usuario, no solo 0 bugs técnicos.",
        note: "En CTFL v4.0 el principio #5 se denomina oficialmente 'Tests wear out' (ya no 'Pesticide paradox').",
      },
    ],
    actionableLab: {
      title: "Clasificación Error-Defecto-Fallo en 3 bugs móviles reales",
      durationMinutes: 20,
      stack: ["Appium", "Jira / Bug Triage", "ISTQB CTFL"],
      steps: [
        "Toma 3 incidentes recientes de tu app móvil y separa Error humano, Defecto en artefacto y Fallo observable.",
        "Asocia cada caso con al menos 2 de los 7 principios ISTQB para justificar priorización de riesgo.",
      ],
      deliverable: "Tabla de triage con cadena causal + nota de comunicación al PO.",
    },
    deepContent: ISTQB_CTFL_M1_DEEP_CONTENT,
    assessmentPrompt: "Un PO pide garantizar 0 bugs ejecutando todas las combinaciones. Responde en máximo 200 palabras usando 3 principios ISTQB y explica error, defecto y fallo.",
    rubricCriteria: [
      { id: "m1-c1", label: "Cadena Error-Defecto-Fallo", weightPercent: 35, passingStandard: "Distingue los conceptos con un ejemplo concreto.", source: "ISTQB CTFL 1.2.3" },
      { id: "m1-c2", label: "Aplicación de principios", weightPercent: 40, passingStandard: "Cita y aplica al menos 3 principios.", source: "ISTQB CTFL 1.3" },
      { id: "m1-c3", label: "Testing vs. depuración", weightPercent: 25, passingStandard: "Separa evaluación del software de la corrección de causas.", source: "ISTQB CTFL 1.1.2" },
    ],
  },
  {
    id: "ctfl-v4-m2-sdlc",
    title: "Testing a lo Largo del SDLC y Shift-Left",
    objectives: ["Ubicar niveles de prueba", "Diferenciar tipos de prueba", "Aplicar Shift-Left"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 2",
    coreConcept: "El testing acompaña cada actividad del SDLC y debe comenzar temprano.",
    mentalModel: "Pirámide de riesgo y feedback rápido.",
    realWorldExample: "Revisar criterios de aceptación antes de escribir el checkout evita retrabajo E2E.",
    commonMistake: "Confundir re-testing de confirmación con regresión.",
    detailedTheoryMarkdown: `### 1. Testing en el SDLC y Enfoque Shift-Left (Secciones 2.1.1 & 2.1.5)
El testing no es una fase al final del desarrollo: en **CTFL v4.0**, cada actividad de desarrollo tiene una actividad de prueba correspondiente (en modelos secuenciales como V-Model o iterativos/ágiles como Scrum/CI-CD).

**Shift-Left** consiste en mover las actividades de prueba hacia la izquierda (etapas más tempranas del ciclo de vida) sin abandonar las pruebas tardías:
- Revisar requisitos e historias de usuario antes de codificar (criterios de aceptación testeables, BDD/ATDD).
- Escribir casos de prueba y contratos de API antes o en paralelo al código (TDD).
- Ejecutar análisis estático (linters, tipos, SAST) y pruebas de componente en cada commit vía CI.
- Realizar pruebas no funcionales tempranas (ej. perfiles de rendimiento en componentes críticos).

### 2. Los 5 Niveles de Prueba en CTFL v4.0 (Sección 2.2.1)
| Nivel de Prueba | Objeto bajo prueba | Enfoque principal | Velocidad / Aislamiento |
| :--- | :--- | :--- | :--- |
| **1. Component Testing (Unit)** | Módulos, clases o funciones individuales aisladas | Lógica interna, ramas, manejo de errores con mocks/stubs | Muy rápido / Máximo aislamiento |
| **2. Component Integration Testing** | Interfaces e interacciones entre componentes | Contratos internos, paso de datos, excepciones entre módulos | Rápido / Aislamiento medio |
| **3. System Testing** | Sistema completo e integrado en entorno similar a producción | Requisitos funcionales y no funcionales end-to-end | Medio-lento / Sistema completo |
| **4. System Integration Testing** | Integración con sistemas externos (pasarelas, APIs terceros, microservicios) | Contratos externos, timeouts, formatos, resiliencia | Medio / Dependencias externas |
| **5. Acceptance Testing** | Sistema completo frente a necesidades de negocio/usuarios | UAT, OAT (operacional), contractual/regulatorio, Alpha/Beta | Lento / Enfoque de validación |

### 3. Los 4 Tipos de Prueba (Sección 2.2.2)
- **Functional Testing**: evalúa *qué* hace el sistema (completitud, corrección y adecuación funcional).
- **Non-Functional Testing**: evalúa *qué tan bien* se comporta el sistema según ISO/IEC 25010 (performance, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad, portabilidad).
- **Black-Box Testing**: deriva pruebas desde documentación externa/especificaciones sin mirar la estructura interna.
- **White-Box Testing**: deriva pruebas desde la arquitectura, diseño interno o código fuente.

### 4. Confirmation Testing vs. Regression Testing (Sección 2.2.3)
| Dimensión | Confirmation Testing (Re-testing) | Regression Testing |
| :--- | :--- | :--- |
| **Objetivo** | Confirmar que un **defecto específico corregido** ya no se reproduce. | Confirmar que el cambio **no rompió funcionalidad existente** en otras áreas. |
| **Alcance** | Casos que fallaron originalmente + nuevos casos para el cambio puntual. | Subconjunto priorizado por riesgo (smoke/sanity) o suite completa automatizada. |
| **Automatización** | Opcional (a menudo se añade luego a la suite de regresión). | **Altamente recomendada** para correr en cada PR/release (CI/CD). |

### 5. Maintenance Testing (Sección 2.3)
Se dispara cuando el sistema ya está en producción ante: modificaciones (correcciones/mejoras), migraciones (nueva nube, OS o BD) o retiro de sistemas (*retirement* — migración/archivado de datos). Siempre exige **análisis de impacto** para acotar qué partes requieren regresión.

### Trampas Comunes de Examen (CTFL v4.0 Cap. 2)
- **Creer que "Shift-Left" elimina las pruebas de sistema o aceptación**: Shift-Left complementa y previene retrabajo, nunca reemplaza la validación end-to-end.
- **Mezclar Component Integration con System Integration**: CTFL v4.0 los separa explícitamente (interfaces internas entre módulos vs. interfaces con sistemas externos).`,
    examples: [
      {
        label: "Escenario K3 — Estrategia tras Corrección de Bug de Intereses en Pagos",
        input:
          "Se corrige un defecto en el cálculo de intereses compuestos para cuotas > 12 meses. El equipo quiere validar el fix rápido antes del despliegue.",
        output:
          "1) Nivel inicial: Component Testing sobre la función de cálculo (feedback en milisegundos con límites 12 y 13 meses) + Component Integration con el servicio de facturación. 2) Confirmation Testing: re-ejecutar el caso fallido exacto de 13–24 cuotas. 3) Regression Testing: correr suite @smoke de pagos al contado, descuentos y reembolsos para descartar efectos secundarios. 4) Shift-Left futuro: exigir tabla de ejemplos numéricos en los criterios de aceptación antes de desarrollar.",
        note: "Probar primero en Component Testing aísla el cálculo y evita depurar el bug solo a través de una prueba E2E lenta.",
      },
      {
        label: "Escenario K2 — Maintenance Testing por Migración de Base de Datos",
        input:
          "Una app bancaria migra de PostgreSQL 13 a PostgreSQL 16 sin cambiar ninguna pantalla ni regla funcional.",
        output:
          "Disparador de Maintenance Testing por migración (entorno operativo). Requiere análisis de impacto sobre consultas críticas, migración/integridad de datos históricos y pruebas no funcionales de rendimiento + regresión funcional en flujos transaccionales.",
        note: "Maintenance Testing no solo aplica a cambios de código; también aplica a migraciones de plataforma y retiro de sistemas.",
      },
    ],
    actionableLab: {
      title: "Shift-Left + Smoke Regression en Playwright/TypeScript",
      durationMinutes: 25,
      stack: ["Playwright", "TypeScript", "CI/CD"],
      steps: [
        "Audita 1 historia de usuario antes de desarrollo y redacta 3 criterios de aceptación testeables.",
        "Separa 1 test de confirmación puntual y 3 tests de regresión críticos etiquetados @smoke.",
      ],
      deliverable: "Checklist Shift-Left + spec etiquetado con confirmación vs. regresión.",
    },
    deepContent: ISTQB_CTFL_M2_DEEP_CONTENT,
    assessmentPrompt: "Corrigieron un bug de intereses en pagos. Diseña una estrategia con nivel inicial, confirmación vs. regresión y una acción Shift-Left.",
    rubricCriteria: [
      { id: "m2-c1", label: "Niveles de prueba", weightPercent: 35, passingStandard: "Prioriza niveles rápidos y aislados antes de E2E.", source: "ISTQB CTFL 2.2.1" },
      { id: "m2-c2", label: "Confirmación y regresión", weightPercent: 35, passingStandard: "Separa re-testing del alcance de regresión.", source: "ISTQB CTFL 2.2.3" },
      { id: "m2-c3", label: "Shift-Left", weightPercent: 30, passingStandard: "Propone una práctica temprana concreta.", source: "ISTQB CTFL 2.1.5" },
    ],
  },
  {
    id: "ctfl-v4-m3-static",
    title: "Testing Estático y Revisiones",
    objectives: ["Identificar defectos estáticos", "Diferenciar tipos de revisión", "Aplicar roles formales"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 3",
    coreConcept: "El testing estático evalúa productos de trabajo sin ejecutar el software.",
    mentalModel: "Inspección de planos antes de construir.",
    realWorldExample: "SonarQube detecta secretos y una revisión técnica descubre estados de error ausentes.",
    commonMistake: "Usar revisión formal para evaluar el desempeño personal del autor.",
    detailedTheoryMarkdown: `### 1. Testing Estático: Revisiones vs. Análisis Estático (Sección 3.1)
El **testing estático** evalúa productos de trabajo **sin ejecutar el software**, detectando **defectos directamente** (a diferencia del testing dinámico que detecta fallos en ejecución).
- **Revisiones (Manuales)**: aplicables a *cualquier* producto de trabajo legible (historias de usuario, épicas, RFCs, arquitectura, código, casos de prueba, manuales).
- **Análisis Estático (Herramientas)**: aplicable a artefactos con estructura formal (código fuente, TypeScript, YAML/IaC, HTML, contratos OpenAPI) mediante herramientas como \`tsc\`, ESLint, SonarQube, Semgrep o MobSF.

### 2. Defectos Típicos que el Testing Estático Detecta Mejor que el Dinámico (Sección 3.1.3)
- **Defectos de requisitos**: inconsistencias, ambigüedades, contradicciones u omisiones (ej. falta definir qué pasa si un cupón expiró).
- **Defectos de código difíciles de alcanzar dinámicamente**: código inalcanzable (*unreachable / dead code*), variables declaradas pero no usadas, fugas de memoria potenciales, violaciones de estándares de codificación.
- **Vulnerabilidades de seguridad estáticas**: secretos/API keys hardcodeados, dependencias con CVEs conocidos, patrones inseguros de deserialización o SQL injection.
- **Mantenibilidad y complejidad**: complejidad ciclomática excesiva, acoplamiento alto o falta de trazabilidad entre requisitos y tests.

### 3. Tipos de Revisión en CTFL v4.0 (Sección 3.2.3)
| Tipo de Revisión | Nivel de formalidad | Propósito principal | Líder típico |
| :--- | :--- | :--- | :--- |
| **Informal Review** | Bajo (sin proceso formal) | Detectar anomalías rápido (ej. pair review, comentario rápido en PR). | Ninguno formal |
| **Walkthrough** | Medio | Aprender, compartir conocimiento, explorar escenarios y hallar anomalías. | **Autor** |
| **Technical Review** | Medio-Alto | Consenso técnico entre pares y expertos sobre decisiones y defectos. | **Moderador** (idealmente no el autor) |
| **Inspection** | **Máximo (Formal)** | Detectar el máximo número de defectos usando checklists, criterios de entrada/salida y métricas. | **Moderador** (nunca el autor) |

### 4. Proceso de Revisión y los 6 Roles Clave en CTFL v4.0 (Secciones 3.2.1 & 3.2.2)
Proceso en 5 pasos: **Planning → Review Initiation → Individual Review → Communication and Analysis → Fixing and Reporting**.

| Rol | Responsabilidad clave en CTFL v4.0 |
| :--- | :--- |
| **Manager** | Decide qué se revisa, asigna tiempo y presupuesto en el cronograma. |
| **Author** | Crea y corrige el producto de trabajo bajo revisión (nunca debe moderar una Inspection). |
| **Moderator (Facilitator)** | Garantiza la eficacia de las reuniones, gestiona tiempos y media discusiones sin sesgos. |
| **Scribe (Recorder)** | Registra anomalías, decisiones y puntos abiertos durante la reunión. |
| **Reviewers** | Inspectores/pares que identifican anomalías en el artefacto usando checklists o perspectivas. |
| **Review Leader** | Responsable general de la revisión (planificación, selección de participantes y fechas). |

### 5. Factores de Éxito Humano (Sección 3.2.4)
- **Evaluar el producto, nunca a la persona**: usar hallazgos de revisión para evaluar el desempeño del autor destruye la confianza psicológica y fomenta ocultar defectos.
- Entregar artefactos en **fragmentos pequeños** (fatiga reduce drásticamente la detección tras 60–90 minutos), asignar tiempo real de preparación individual y usar checklists enfocados en riesgos.

### Trampas Comunes de Examen (CTFL v4.0 Cap. 3)
- **Creer que el testing estático reemplaza al dinámico**: son complementarios; el análisis estático no puede medir tiempos de respuesta reales bajo carga ni comportamiento de red/hardware.
- **Confundir quién lidera un Walkthrough vs. una Inspection**: el **Walkthrough** lo lidera el **Autor**; la **Inspection** la lidera un **Moderador** independiente (nunca el autor).`,
    examples: [
      {
        label: "Escenario K2 — Selección de Revisión y Roles para RFC de Pagos",
        input:
          "Un equipo fintech termina la especificación técnica (RFC) de un nuevo motor de pagos regulado. Necesitan máxima detección de omisiones antes de escribir código.",
        output:
          "Aplicar una **Inspection** (máxima formalidad con checklist regulatorio y criterios de entrada/salida). Roles: Review Leader/Moderador independiente (QA Lead o Arquitecto que no escribió el RFC), Autor (Tech Lead del RFC), Revisores (Seguridad, Backend, QA, Negocio) y Escriba (documenta cada anomalía). En paralelo, al pasar a código, correr análisis estático (ESLint + SonarQube + MobSF) en CI.",
        note: "La Inspection previene defectos de arquitectura y requisitos que el análisis estático de código no puede ver porque aún no existe código.",
      },
      {
        label: "Escenario K2 — Defectos Estáticos vs. Dinámicos",
        input:
          "¿Qué 2 defectos concretos detecta mejor el testing estático que una suite de pruebas E2E?",
        output:
          "1) Código inalcanzable (unreachable branch) o variables sin usar junto con un secreto hardcodeado en una rama de fallback rara vez ejecutada (detectado por ESLint/SonarQube/MobSF en segundos). 2) Ambigüedad u omisión en una historia de usuario (ej. no especifica redondeo ni moneda) detectada en revisión técnica antes de implementar.",
        note: "En pruebas dinámicas tendrías que ejecutar exactamente la rama oculta para notar un fallo; el análisis estático inspecciona el 100% del AST sin ejecutar.",
      },
    ],
    actionableLab: {
      title: "Análisis estático (ESLint/TS/MobSF) + revisión técnica de PR",
      durationMinutes: 20,
      stack: ["TypeScript", "ESLint", "MobSF"],
      steps: [
        "Ejecuta tsc --noEmit + lint y detecta al menos 2 defectos estáticos sin correr la app.",
        "Redacta una guía de revisión formal de 4 roles (moderador, autor, revisores, escriba) para un RFC.",
      ],
      deliverable: "Checklist de revisión técnica + reporte de hallazgos estáticos.",
    },
    deepContent: ISTQB_CTFL_M3_DEEP_CONTENT,
    assessmentPrompt: "Diseña un plan con una herramienta estática y una revisión formal, roles clave y dos defectos propios del enfoque.",
    rubricCriteria: [
      { id: "m3-c1", label: "Análisis vs. revisión", weightPercent: 30, passingStandard: "Asigna herramientas al código y revisión humana a artefactos.", source: "ISTQB CTFL 3.1.2" },
      { id: "m3-c2", label: "Tipo de revisión y roles", weightPercent: 40, passingStandard: "Define tipo, moderador, autor, revisores y escriba.", source: "ISTQB CTFL 3.2" },
      { id: "m3-c3", label: "Defectos estáticos", weightPercent: 30, passingStandard: "Cita al menos dos defectos difíciles de hallar dinámicamente.", source: "ISTQB CTFL 3.1.3" },
    ],
  },
  {
    id: "ctfl-v4-m4-blackbox",
    title: "Técnicas de Caja Negra",
    objectives: ["Diseñar particiones válidas e inválidas", "Aplicar BVA", "Modelar tablas de decisión"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapter 4.2",
    coreConcept: "Las técnicas derivan casos desde especificaciones sin inspeccionar código.",
    mentalModel: "Comprimir el espacio de pruebas y probar los límites.",
    realWorldExample: "Para $10.000–$5.000.000, BVA prueba 9.999, 10.000, 5.000.000 y 5.000.001.",
    commonMistake: "Crear casos redundantes dentro de una misma partición.",
    detailedTheoryMarkdown: `### 1. Equivalence Partitioning — EP (Sección 4.2.1)
Divide el dominio de entradas (o salidas) en **particiones de equivalencia** donde todos los valores de una misma partición deben ser procesados de forma equivalente por el sistema.
- **Particiones válidas**: valores que el sistema debe aceptar.
- **Particiones inválidas**: valores que el sistema debe rechazar o manejar como error.
- **Criterio de cobertura (Each Choice)**: \`(Particiones cubiertas / Total de particiones) × 100%\`. Para lograr 100% EP, basta **1 valor representativo** por cada partición (válida e inválida). Probar múltiples valores dentro de la misma partición es redundante para EP.

### 2. Boundary Value Analysis — 2-Value vs. 3-Value BVA (Sección 4.2.2)
Solo aplica a particiones **ordenadas** (enteros, montos, fechas, longitudes). Los defectos suelen concentrarse en los bordes (\`<\` en lugar de \`<=\`, off-by-one).

En **CTFL v4.0** existen dos variantes oficiales:
- **2-value BVA**: por cada límite se prueba el **valor límite** y su **vecino inmediato en la partición adyacente** (2 valores por frontera).
- **3-value BVA**: por cada límite se prueba el **valor límite** y **ambos vecinos inmediatos** (anterior y posterior — 3 valores por frontera).

#### Tabla comparativa para rango entero válido \`[10, 50]\`
| Variante BVA | Frontera inferior (10) | Frontera superior (50) | Valores únicos mínimos | Defectos que detecta mejor |
| :--- | :--- | :--- | :--- | :--- |
| **2-value BVA** | \`9, 10\` | \`50, 51\` | **4 valores** (\`9, 10, 50, 51\`) | \`<\` vs \`<=\`, desplazamiento en 1 hacia afuera/adentro |
| **3-value BVA** | \`9, 10, 11\` | \`49, 50, 51\` | **6 valores** (\`9, 10, 11, 49, 50, 51\`) | Además detecta \`==\` en vez de \`>=\` (pasa \`10\` pero falla \`11\`) |

### 3. Decision Table Testing (Sección 4.2.3)
Modela reglas de negocio con **múltiples condiciones combinadas** que determinan acciones.
- Con \`n\` condiciones booleanas existen \`2^n\` reglas en la tabla completa.
- **Tabla reducida (minimizada)**: cuando una condición no afecta el resultado en una columna, se marca como \`-\` (*don't care*) y se fusionan columnas equivalentes.
- **Cobertura**: \`(Columnas factibles ejercitadas / Total de columnas factibles) × 100%\`.

#### Ejemplo de Tabla de Decisión Reducida (Envío Gratis)
Regla: Compra \`< $10.000\` se rechaza; \`$50.000–$200.000\` con Prime o \`> $200.000\` tiene envío gratis.

| Condición / Acción | R1 | R2 | R3 | R4 | R5 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Monto \`< $10.000\` | V | F | F | F | F |
| Monto \`$10.000–$49.999\` | - | V | F | F | F |
| Monto \`$50.000–$200.000\` | - | - | V | V | F |
| Monto \`> $200.000\` | - | - | F | F | V |
| Cliente Prime | - | - | V | F | - |
| **Acción: Rechazar compra** | **X** | | | | |
| **Acción: Cobrar envío** | | **X** | | **X** | |
| **Acción: Envío gratis** | | | **X** | | **X** |

### 4. State Transition Testing (Sección 4.2.4)
Modela sistemas cuyo resultado depende tanto de la entrada como del **estado actual** (ej. pedido: *Creado → Pagado → Enviado → Entregado / Cancelado*).
- **All States coverage**: visitar todos los estados al menos una vez (más débil).
- **Valid Transitions (0-switch) coverage**: ejecutar todas las transiciones válidas al menos una vez.
- **All Transitions coverage**: ejecutar todas las transiciones válidas **y** probar intentos de transiciones inválidas (ej. cancelar un pedido ya entregado).

### Trampas Comunes de Examen (CTFL v4.0 Cap. 4.2)
- **Olvidar las particiones inválidas** al contar cobertura de EP o al listar fronteras BVA (ej. olvidar el límite inferior \`9.999\` o el superior \`200.001\`).
- **Aplicar BVA a valores no ordenados** (ej. colores *"rojo, verde, azul"* o métodos de pago *"tarjeta, PSE, efectivo"*): ahí aplica EP, **no** BVA.`,
    examples: [
      {
        label: "Ejercicio Resuelto K3 — EP + 2-Value BVA con Múltiples Rangos",
        input:
          "Descuento por monto entero de compra: < $10.000 (Rechazado), $10.000–$49.999 (0%), $50.000–$200.000 (Envío gratis si Prime), > $200.000 (Envío gratis siempre).",
        output:
          "Particiones: P1 inválida (<10.000), P2 válida [10.000..49.999], P3 válida [50.000..200.000], P4 válida (>=200.001). En 2-value BVA los límites adyacentes son: 9.999, 10.000 | 49.999, 50.000 | 200.000, 200.001 (6 valores críticos).",
        note: "Observa que cada frontera entre dos particiones adyacentes aporta exactamente 2 valores en 2-value BVA (el último de una y el primero de la siguiente).",
      },
      {
        label: "Ejercicio Resuelto K3 — 3-Value BVA en Edad Válida [18, 65]",
        input:
          "Un formulario acepta edades enteras válidas entre 18 y 65 inclusive. Calcula 2-value BVA vs. 3-value BVA.",
        output:
          "2-value BVA (4 valores): 17, 18, 65, 66. 3-value BVA (6 valores): 17, 18, 19, 64, 65, 66. Si el código tiene el bug `age == 18`, 2-value BVA con 18 y 65 puede detectar el fallo en 65, pero 3-value BVA lo detecta inmediatamente en la frontera inferior al probar 19.",
        note: "En CTFL v4.0 lee con lupa si la pregunta especifica enteros o decimales (el paso mínimo cambia de ±1 a ±0.01).",
      },
    ],
    actionableLab: {
      title: "Tests parametrizados EP + 2/3-value BVA en TypeScript",
      durationMinutes: 25,
      stack: ["TypeScript", "Vitest", "Playwright"],
      steps: [
        "Modela el rango de compra [$10.000, $200.000] con particiones válidas/inválidas y límites BVA.",
        "Implementa un test.each en Vitest cubriendo todos los límites adyacentes y la tabla de decisión reducida.",
      ],
      deliverable: "Archivo de tests parametrizados con 100% cobertura de fronteras BVA.",
    },
    assessmentPrompt: "Compra $50.000–$200.000 con Prime o >$200.000 obtiene envío gratis. Menos de $10.000 se rechaza. Da particiones, BVA de 2 valores y tabla reducida.",
    rubricCriteria: [
      { id: "m4-c1", label: "Particiones", weightPercent: 35, passingStandard: "Define particiones completas, válidas e inválidas.", source: "ISTQB CTFL 4.2.1" },
      { id: "m4-c2", label: "BVA de 2 valores", weightPercent: 35, passingStandard: "Incluye los límites adyacentes críticos.", source: "ISTQB CTFL 4.2.2" },
      { id: "m4-c3", label: "Tabla de decisión", weightPercent: 30, passingStandard: "Combina monto y Prime con acciones consistentes.", source: "ISTQB CTFL 4.2.3" },
    ],
  },
  {
    id: "ctfl-v4-m5-whitebox-exp",
    title: "Caja Blanca y Técnicas basadas en Experiencia",
    objectives: ["Calcular cobertura", "Comprender subsunción", "Diseñar testing exploratorio"],
    source: "ISTQB CTFL Syllabus v4.0 — Chapters 4.3–4.4",
    coreConcept: "La caja blanca mide código recorrido; la experiencia complementa especificaciones incompletas.",
    mentalModel: "Mapa vs. terreno: caminos medidos frente a riesgos explorados.",
    realWorldExample: "Un if sin else puede lograr 100% sentencias y solo 50% ramas.",
    commonMistake: "Tratar exploración como clics aleatorios sin charter.",
    detailedTheoryMarkdown: `### 1. Técnicas de Caja Blanca: Statement vs. Branch Coverage (Sección 4.3)
Las técnicas de **caja blanca** diseñan casos de prueba a partir de la estructura interna del código y miden cobertura estructural:
- **Statement Coverage (Cobertura de Sentencias)**:
  \`\`\`text
  Statement Coverage = (Sentencias ejecutables ejercitadas / Total de sentencias ejecutables) × 100%
  \`\`\`
- **Branch Coverage (Cobertura de Ramas)**: mide las transferencias de control (*branches*) entre bloques del grafo de flujo, incluyendo **ramas incondicionales y condicionales** (tanto el resultado \`true\` como el \`false\` de cada \`if\`, bucle o \`switch\`, **incluyendo el \`else\` implícito**).
  \`\`\`text
  Branch Coverage = (Ramas ejercitadas / Total de ramas en el grafo) × 100%
  \`\`\`

#### Relación de Subsunción (Pregunta Clásica de Examen K2–K3)
**100% Branch Coverage garantiza (subsume) 100% Statement Coverage**, pero **100% Statement Coverage NO garantiza 100% Branch Coverage**.

\`\`\`ts
export function applyVipDiscount(total: number, isVip: boolean): number {
  let finalAmount = total;
  if (isVip) {
    finalAmount = total * 0.9; // Rama TRUE (sentencia dentro del if)
  }
  // Rama FALSE implícita (no hay bloque else)
  return finalAmount;
}
\`\`\`
- **Con 1 solo caso** \`applyVipDiscount(100, true)\`:
  - **Statement Coverage = 100%** (se ejecutaron todas las líneas del archivo).
  - **Branch Coverage = 50%** (solo se cubrió la rama \`true\`; nunca se probó la rama \`false\` implícita).
- **Con 2 casos** (\`isVip = true\` y \`isVip = false\`):
  - **Statement Coverage = 100%** y **Branch Coverage = 100%**.

*Nota CTFL v4.0*: incluso 100% Branch Coverage **no garantiza** ausencia de defectos (ej. no detecta requisitos omitidos que nunca fueron codificados ni errores de lógica en operadores como \`>\` vs \`>=\`).

### 2. Técnicas Basadas en la Experiencia (Sección 4.4)
Complementan caja negra y caja blanca cuando las especificaciones son incompletas, hay alta presión de tiempo o se buscan defectos sutiles de interacción:

| Técnica (CTFL v4.0) | Cómo funciona | Cuándo brilla |
| :--- | :--- | :--- |
| **Error Guessing (4.4.1)** | Anticipar fallos según experiencia previa (división por cero, null, caracteres especiales, fechas bisiestas, doble clic). | Rápida detección de defectos clásicos y *fault attacks*. |
| **Exploratory Testing (4.4.2)** | Diseño, ejecución y aprendizaje **simultáneos** guiados por un **Test Charter** en sesiones acotadas (*Session-Based Test Management — SBTM*, 45–90 min). | Requisitos cambiantes, apps móviles, usabilidad, riesgos emergentes. |
| **Checklist-Based Testing (4.4.3)** | Ejecutar pruebas guiadas por una lista viva de condiciones/riesgos clave (sin pasos rígidos), actualizada con defectos históricos. | Consistencia en regresión rápida, accesibilidad, seguridad y compliance móvil. |

### 3. Anatomía de un Test Charter Profesional (SBTM)
Un buen Test Charter **nunca** es *"clics aleatorios"*; sigue el formato estándar de Elisabeth Hendrickson:
\`\`\`text
Explore  [área / flujo / riesgo objetivo]
With     [recursos, datos, dispositivos, herramientas o perfiles de red]
To discover [información específica, fallos o vulnerabilidades buscadas]
Timebox: [45 minutos] | Debriefing: [hallazgos, preguntas al PO, nuevos riesgos]
\`\`\`

### 4. Complementariedad entre Técnicas (Caja Negra + Blanca + Experiencia)
- **Caja negra** verifica cumplimiento contra especificaciones externas.
- **Caja blanca** descubre código no cubierto, ramas implícitas y lógica muerta que caja negra dejó sin tocar.
- **Experiencia** descubre defectos que *no están escritos en la especificación* (interrupciones móviles, condiciones de carrera, flujos inesperados de usuario).

### Trampas Comunes de Examen (CTFL v4.0 Cap. 4.3–4.4)
- **Contar solo ramas explícitas (\`else\`)**: un \`if\` sin \`else\` siempre tiene **2 ramas** (True y False).
- **Creer que 100% Branch Coverage equivale a 0 bugs**: no detecta funcionalidad faltante (*missing requirements*) ni fallos dependientes de combinaciones de datos específicos.
- **Confundir Exploratory Testing con pruebas ad-hoc sin estructura**: el testing exploratorio profesional es estructurado mediante **Charters, timeboxes y debriefing**.`,
    examples: [
      {
        label: "Cálculo K3 — Statement vs. Branch Coverage en Dos `if` Secuenciales",
        input:
          "Función con 2 bloques `if` independientes secuenciales (sin `else`): `if (a > 0) { x(); } if (b > 0) { y(); }`.",
        output:
          "Mínimo para 100% Statement Coverage: **1 caso** (`a=1, b=1` ejecuta `x()` y `y()`). Mínimo para 100% Branch Coverage: **2 casos** (`a=1, b=1` cubre ambas ramas True; `a=0, b=0` cubre ambas ramas False implícitas).",
        note: "Para 2 `if` independientes, 2 casos logran 100% Branch Coverage (no 4); 4 casos serían necesarios para cobertura de caminos (Path Coverage).",
      },
      {
        label: "Diseño K3 — Test Charter Móvil (45 min) para Red y Permisos",
        input:
          "Diseña un Test Charter acotado para auditar resiliencia de red y revocación de permisos en una app móvil de entregas.",
        output:
          "Charter: 'Explorar el flujo de captura de foto de entrega y confirmación de pedido Con dispositivo Android real (red 3G con 10% packet loss, modo avión y ajustes del OS) Para descubrir crashes, pérdida de evidencia o envíos duplicados al revocar permiso de cámara en background o perder conectividad durante la subida.' Timebox: 45 min (35 min ejecución + 10 min notas/debriefing).",
        note: "Incluye siempre los 4 elementos del charter: objetivo/alcance, recursos, riesgo a descubrir y timebox.",
      },
    ],
    actionableLab: {
      title: "Cobertura de ramas + Test Charter móvil de 25 min",
      durationMinutes: 25,
      stack: ["TypeScript", "Appium / Dispositivo Real", "Exploratory QA"],
      steps: [
        "Revisa una función con if sin else y escribe el caso faltante para subir Branch Coverage al 100%.",
        "Ejecuta un Test Charter acotado sobre cortes de red y revocación de permisos en dispositivo real.",
      ],
      deliverable: "Test unitario de rama implícita + notas del Test Charter con hallazgos.",
    },
    assessmentPrompt: "Explica sentencias vs. ramas y diseña un Test Charter de 45 minutos para red y permisos en app móvil.",
    rubricCriteria: [
      { id: "m5-c1", label: "Cobertura", weightPercent: 40, passingStandard: "Explica la subsunción y las ramas implícitas.", source: "ISTQB CTFL 4.3" },
      { id: "m5-c2", label: "Test Charter", weightPercent: 35, passingStandard: "Define objetivo, alcance, duración y riesgo.", source: "ISTQB CTFL 4.4.2" },
      { id: "m5-c3", label: "Complementariedad", weightPercent: 25, passingStandard: "Justifica combinar técnicas según especificación y riesgo.", source: "ISTQB CTFL 4.4" },
    ],
  },
];

const roadmapIdByTrackModuleId: Record<string, string> = {
  "istqb-ctfl-1": "ctfl-v4-m1-fundamentals",
  "istqb-ctfl-2": "ctfl-v4-m4-blackbox",
  "istqb-ctfl-3": "ctfl-v4-m5-whitebox-exp",
};

export function findIstqbRoadmapModule(
  moduleId: string
): AuditedRoadmapModule | undefined {
  const roadmapId = roadmapIdByTrackModuleId[moduleId] ?? moduleId;
  return istqbCtflV4Roadmap.find((module) => module.id === roadmapId);
}

export function toIstqbLearningModule(roadmapModule: AuditedRoadmapModule): Module {
  return {
    id: roadmapModule.id,
    title: roadmapModule.title,
    subtitle: roadmapModule.source,
    cognitiveLevel: "K2–K3",
    objectives: roadmapModule.objectives,
    officialResources: [
      {
        title: roadmapModule.source,
        url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/",
      },
    ],
    theoryMarkdown:
      roadmapModule.detailedTheoryMarkdown ??
      [
        `### Concepto\n${roadmapModule.coreConcept}`,
        `### Modelo mental\n${roadmapModule.mentalModel}`,
        `### Ejemplo aplicado\n${roadmapModule.realWorldExample}`,
        `### Error común\n${roadmapModule.commonMistake}`,
      ].join("\n\n"),
    examples:
      roadmapModule.examples && roadmapModule.examples.length > 0
        ? roadmapModule.examples
        : [
            { label: "Ejemplo aplicado", output: roadmapModule.realWorldExample },
          ],
    actionableLab: roadmapModule.actionableLab,
    deepContent: roadmapModule.deepContent,
    assessmentPrompt: roadmapModule.assessmentPrompt,
    rubricCriteria: roadmapModule.rubricCriteria,
  };
}
