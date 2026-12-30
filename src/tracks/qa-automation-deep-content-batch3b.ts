import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 3B — QA Automation & DevOps Deep Educational Content (Modules 4–6)
 * Covers:
 * - qaa-m4: CI/CD Quality Gates (Jenkins, Azure DevOps & GitHub Actions)
 * - qaa-m5: SDET Coding Fluency (O(n) Data Structures, Sliding Window & Big-O)
 * - qaa-m6: Mobile Testability in React Native & Flutter (testID, Semantics, Deep Links & Pyramid)
 */

export const QAA_M4_CICD_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "QAA-L3-CICD-QualityGates-Sharding-Quarantine",
  cognitiveLevel: "Evaluate",
  officialSyllabusSource:
    "GitHub Actions, Azure DevOps Pipelines & Jenkins Declarative Pipeline Official Standards (Sharding, Artifacts & Secret Hygiene)",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Un pipeline de QA de 42 minutos con 12% de flakiness y sin artefactos de fallo destruye la velocidad de ingeniería y lleva a los equipos a desactivar los quality gates.",
    problemItSolves:
      "Diseña ejecución escalonada (PR < 8 min vs. Merge vs. Nightly), sharding paralelo con `fail-fast: false`, publicación garantizada de JUnit/Traces (`always` / `succeededOrFailed`), secretos enmascarados y cuarentena `@quarantine` con SLA.",
    prerequisites: [
      "Módulos `qaa-m1`, `qaa-m2` y `qaa-m3` (Playwright, API, k6).",
    ],
    expectedCompetencies: [
      "Diseñar una estrategia CI escalonada (PR < 8 min, Post-Merge 10–15 min, Nightly 30–60 min) (Evaluate).",
      "Configurar sharding paralelo con `fail-fast: false`, caché de browsers/deps y publicación garantizada de JUnit + Traces (Apply).",
      "Establecer una política de retries controlados (`retries: 1`) y cuarentena `@quarantine` con SLA de 48–72h (Evaluate).",
    ],
  },
  foundations: {
    formalDefinition:
      "Un Quality Gate de CI/CD es una barrera automatizada determinista por evento de repositorio que valida calidad dentro de un presupuesto estricto de tiempo, conserva evidencias forenses en fallos y gestiona el flakiness mediante telemetría y cuarentena.",
    pedagogicalExplanation:
      "Nunca metas 200 tests E2E secuenciales en un Pull Request. Divide por evento: en **PR (< 8 min)** corres Static Analysis + Unit + API Contract + Playwright `@smoke` en 4 shards paralelos. En **Merge** corres E2E crítico + k6 Smoke. En **Nightly** corres la regresión completa + Mobile Cloud Farm + k6 Load/Soak. Y SIEMPRE sube JUnit XML y Playwright Traces con `if: always()` / `post { always }` / `succeededOrFailed()`.",
    analogyOrMentalModel:
      "Controles de aeropuerto escalonados: filtro rápido en puerta de embarque (PR < 8 min), escáner de equipaje en bodega (Post-Merge) y mantenimiento mayor nocturno en hangar (Nightly).",
    corePrinciples: [
      "PR Gate < 8 minutos: bloqueante (`required check`), 0 tests flaky permitidos.",
      "Sharding con `fail-fast: false`: nunca canceles otros shards al primer fallo o perderás visibilidad del impacto real.",
      "Publicación garantizada de artefactos: `if: always()` (GitHub), `post { always }` (Jenkins), `condition: succeededOrFailed()` (Azure DevOps).",
      "Cuarentena con SLA: si un test supera 2% flakiness semanal, pasa a `@quarantine` (no bloqueante) con ticket de 48–72h para reparar o borrar.",
    ],
    bilingualTerminology: [
      {
        en: "fail-fast: false",
        es: "Ejecución completa de matriz sin cancelación temprana",
        definition:
          "Permite que todos los shards terminen y reporten fallos completos en el informe consolidado.",
      },
      {
        en: "Quarantine Policy (`@quarantine`)",
        es: "Política de cuarentena de tests flaky",
        definition:
          "Aislamiento temporal de tests inestables fuera del PR gate con SLA de reparación obligatorio.",
      },
      {
        en: "Required Status Check",
        es: "Verificación obligatoria de merge",
        definition:
          "Regla de protección de rama que impide mergear un PR si el Quality Gate falla.",
      },
      {
        en: "Blob Report Merging",
        es: "Consolidación de reportes de shards",
        definition:
          "Fusión de reportes individuales de N shards (`playwright merge-reports`) en un único HTML/JUnit.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Separar suites por tags (`@smoke`, `@regression`, `@quarantine`) y asignar presupuesto de tiempo por evento (PR < 8m, Merge < 15m, Nightly).",
      "Paso 2 — Configurar matriz de 4 shards con `fail-fast: false`, caché de `npm` + `~/.cache/ms-playwright` e inyección de secretos desde Vault/Secrets.",
      "Paso 3 — Publicar JUnit XML + `blob-report` + Playwright Traces (`retain-on-failure`) usando `if: always()` / `post { always }` / `succeededOrFailed()`.",
      "Paso 4 — Medir flakiness con `retries: 1` (sin silenciar retries en telemetría) y mover infractores (>2%) a `@quarantine` con SLA de 48–72h.",
    ],
    internalMechanisms:
      "Sin `post { always }` (Jenkins) o `if: always()` (GitHub Actions), cuando el paso de `playwright test` sale con código 1, el runner aborta los pasos siguientes y jamás sube los traces ni el JUnit XML — obligando a los devs a adivinar por stdout.",
    formulasOrRules: [
      "PR Gate < 8 min = Static + Unit + API Contract + @smoke sharded (fail-fast: false).",
      "Retries = max 1 en CI + telemetría de flakiness + @quarantine > 2% con SLA 48–72h.",
    ],
    conceptRelationships: [
      "Integra `qaa-m1` (Playwright), `qaa-m2` (Newman/Inso) y `qaa-m3` (k6) en un único pipeline gobernado.",
    ],
    limitationsAndExceptions: [
      "Nunca pongas `continue-on-error: true` sobre el PR Gate principal: convierte las pruebas en ruido decorativo que nadie atiende.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "cicd",
      scenario: "Publicar artefactos de fallo en GitHub Actions aunque fallen los tests.",
      reasoning:
        "Usamos `if: always()` en `actions/upload-artifact@v4` con retención acotada de 7 días.",
      solution:
        "`- if: always()\n  uses: actions/upload-artifact@v4\n  with:\n    name: playwright-traces-${{ matrix.shard }}\n    path: test-results/\n    retention-days: 7`",
    },
    {
      level: "intermediate",
      domain: "cicd",
      scenario:
        "Jenkinsfile declarativo corriendo API tests + 2 shards de Playwright en paralelo con credenciales seguras.",
      reasoning:
        "Usamos `parallel`, `withCredentials` para no exponer secretos y `post { always }` para JUnit + traces.",
      solution:
        "`stage('Quality Gate') { parallel { stage('API') { ... } stage('E2E 1/2') { ... } stage('E2E 2/2') { ... } } }` + `withCredentials([string(credentialsId: 'qa-api-key', variable: 'API_KEY')])` + `post { always { junit '**/junit*.xml'; archiveArtifacts 'test-results/**' } }`.",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "Rediseñar pipeline de 42 min por PR (200 E2E secuenciales, 12% flakiness, 0 evidencias) en Azure DevOps para 25 devs.",
      reasoning:
        "Escalonamos PR/Merge/Nightly, metemos sharding 4x + caché + `PublishTestResults@2` con `succeededOrFailed()` y política de cuarentena.",
      solution:
        "PR (<8 min): lint + unit + API contract + 40 `@smoke` en 4 shards (`fail-fast: false`, caché npm/Playwright). Merge (12 min): API full + E2E críticos + k6 smoke. Nightly (45 min): 200 E2E + Mobile Farm + k6 load. Evidencias: `PublishTestResults@2` + `PublishBuildArtifacts@1` con `condition: succeededOrFailed()`. Flakiness: `retries: 1` + cuarentena `@quarantine` si >2% semanal con ticket SLA 72h.",
    },
  ],
  misconceptions: [
    {
      mistake: "Dejar `fail-fast: true` (valor por defecto en GitHub Actions) en una matriz de shards E2E.",
      whyItHappens:
        "Por no declarar explícitamente `fail-fast: false` bajo `strategy:`.",
      incorrectExample:
        "Shard 1 falló en el minuto 2 y canceló automáticamente Shards 2, 3 y 4.",
      correctedExample:
        "Declarar `strategy: { fail-fast: false }` para obtener el reporte consolidado de los 4 shards y arreglar todas las regresiones en un solo commit.",
      examTrapNote:
        "Cancelar shards oculta múltiples fallos y multiplica ciclos de espera en PR.",
    },
    {
      mistake: "Agregar `continue-on-error: true` al job de QA para no 'molestar' a los desarrolladores.",
      whyItHappens:
        "Presión por velocidad cuando la suite está flaky.",
      incorrectExample:
        "Dejamos el job de Playwright con `continue-on-error: true` para que puedan mergear.",
      correctedExample:
        "Mantener el PR Gate bloqueante pero estricto/pequeño (`@smoke` 0% flaky) y mover únicamente los tests inestables a `@quarantine` con SLA de reparación.",
      examTrapNote:
        "Un gate no bloqueante se ignora en menos de 2 semanas.",
    },
  ],
  comparisonOrVisualMarkdown: `| Plataforma CI | Paralelismo / Matriz | Condición Artefactos en Fallo | Gestión de Secretos |
| :--- | :--- | :--- | :--- |
| **GitHub Actions** | \`strategy.matrix\` (\`fail-fast: false\`) | \`if: always()\` | GitHub Secrets / OIDC |
| **Azure DevOps** | \`strategy.matrix\` | \`condition: succeededOrFailed()\` | Key Vault / Variable Groups |
| **Jenkins** | \`parallel { stage(...) }\` | \`post { always { junit ... } }\` | \`withCredentials([...])\` |`,
  practicalApplication: {
    title: "Pipeline Declarativo Multi-Stage con Sharding y Artefactos Garantizados",
    environmentSetup:
      "Repositorio con `.github/workflows/ci.yml` (o `azure-pipelines.yml` / `Jenkinsfile`).",
    prerequisites: [
      "Tener scripts `npm run check`, `test:unit`, `test:integration`, `test:e2e`.",
    ],
    commandsOrCode: `# Verificar localmente los 8 quality gates del CI de MasteryHub
npm run check && npm run test:unit && npm run test:integration && npm run test:security && npm run test:e2e && npm run test:a11y && npm run build`,
    expectedOutputs:
      "Archivo YAML/Jenkinsfile con sharding 4x, caché, secretos seguros, publicación de JUnit+Traces y SLA de cuarentena.",
    verificationSteps: [
      "Confirma que existe `fail-fast: false` en matrices de sharding.",
      "Verifica que la publicación de JUnit y traces corre incluso cuando el comando de test devuelve exit code 1.",
    ],
    troubleshooting: [
      "Si el job tarda 4 minutos solo instalando browsers: usa la imagen oficial `mcr.microsoft.com/playwright` o cachea `~/.cache/ms-playwright`.",
    ],
    deliverables: [
      "Rediseño completo del pipeline de 42 min → < 8 min PR Gate + política de cuarentena.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "¿Por qué se debe usar `if: always()` (GitHub Actions) o `post { always }` (Jenkins) en el paso de subir JUnit XML y Playwright Traces?",
      hint: "Piensa qué pasa con los pasos posteriores cuando un test falla con exit code 1.",
      hiddenSolution:
        "Porque si un test falla, CI detiene los pasos siguientes por defecto; sin `always` / `succeededOrFailed()`, nunca se suben las evidencias justamente cuando más se necesitan.",
      specificFeedback:
        "Regla imprescindible en cualquier pipeline de QA.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Asigna cada suite al evento correcto (PR, Merge o Nightly): (a) Lint + Unit + API Contract, (b) k6 Soak 4h + Mobile Cloud Farm, (c) Playwright `@smoke` en 4 shards.",
      hint: "PR debe quedarse < 8 minutos.",
      hiddenSolution:
        "PR: (a) y (c). Nightly: (b).",
      specificFeedback:
        "Mantener el PR Gate bajo 8 minutos sostiene la adopción voluntaria de todo ingeniería.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Resuelve el escenario de los 25 devs (pipeline 42 min, 200 E2E secuenciales, 12% flakiness, 0 evidencias): (1) estrategia PR/Merge/Nightly, (2) estructura YAML/Jenkinsfile con sharding/caché/secretos/artefactos, (3) política de retries y cuarentena.",
      hint: "Cubre presupuestos de tiempo, `fail-fast: false`, `succeededOrFailed()`/`always`, `retries: 1` y SLA 48–72h.",
      hiddenSolution:
        "1) PR (<8 min): static + unit + API + 30–40 `@smoke` en 4 shards; Merge (12m): E2E críticos + k6 smoke; Nightly (45m): 200 E2E + k6 load. 2) Matriz 4x con `fail-fast: false`, caché npm+browsers, secretos en Vault/Secrets, y `PublishTestResults@2` + upload traces con `succeededOrFailed()`. 3) `retries: 1` registrando flakiness; >2% semanal pasa a `@quarantine` no bloqueante con ticket de SLA 72h.",
      specificFeedback:
        "Solución completa de nivel Staff QA.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Gobernanza CI] Después de 2 meses, la carpeta `@quarantine` acumuló 45 tests olvidados y nadie los arregla. ¿Qué regla de gobernanza impones?",
      hint: "Piensa en WIP limit, vencimiento de SLA y borrado automático o bloqueo de nuevo trabajo.",
      hiddenSolution:
        "Fijar un límite WIP de cuarentena (ej. máx. 5 tests por squad) y vencimiento estricto de 7 días: si un test en `@quarantine` no se repara en 7 días, se escala en triage para reescribirlo en una capa inferior (unit/API) o eliminarlo definitivamente para no acumular deuda fantasma.",
      specificFeedback:
        "La cuarentena sin SLA ni límite WIP se convierte en cementerio de tests.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Asignación PR/Merge/Nightly y condición `always` para artefactos.",
    masteryEvaluation:
      "Rediseño del pipeline de 42 min → <8 min con sharding y cuarentena (rúbrica >= 80%).",
    certificationSimulation:
      "Resolución de deuda acumulada en `@quarantine` con gobernanza WIP/SLA.",
  },
  consolidation: {
    essentialSummary: [
      "Escala por evento: PR (<8m bloqueante) → Merge (<15m) → Nightly (full + k6 + mobile farm).",
      "Sharding con `fail-fast: false`, caché, secretos enmascarados y artefactos con `always`/`succeededOrFailed()`.",
      "Política de flakiness: `retries: 1` + telemetría + `@quarantine` con SLA 48–72h y límite WIP.",
    ],
    activeRecallQuestions: [
      "¿Por qué `fail-fast: false` es obligatorio en sharding de tests?",
      "¿Cómo aseguras que se publiquen JUnit y Traces cuando el test falla en Jenkins vs. Azure DevOps?",
      "¿Cómo evitas que `@quarantine` se vuelva un cementerio de tests?",
    ],
    srsCandidates: [
      {
        front: "CI/CD QA: ¿Cuál es la condición para publicar reportes/traces aunque fallen tests en GitHub Actions, Azure DevOps y Jenkins?",
        back: "GitHub Actions: `if: always()` · Azure DevOps: `condition: succeededOrFailed()` · Jenkins: `post { always { ... } }`.",
      },
    ],
    connectionsToPrevious: [
      "Orquesta las suites de `qaa-m1`, `qaa-m2` y `qaa-m3` en CI/CD real.",
    ],
    suggestedNextLessonId: "qaa-m5",
  },
  structuredResources: [
    {
      source: "GitHub Actions Official Documentation — Matrix & Artifacts",
      author: "GitHub",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2025",
      validatedAt: "2026-12-29",
      url: "https://docs.github.com/en/actions",
      associatedActivity: "Revisar `strategy.fail-fast` y `actions/upload-artifact` con `if: always()`.",
      recommendationReason: "Documentación oficial de referencia para pipelines YAML.",
    },
    {
      source: "Jenkins Declarative Pipeline Official Docs",
      author: "Jenkins Project",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2.x",
      validatedAt: "2026-12-29",
      url: "https://www.jenkins.io/doc/book/pipeline/",
      associatedActivity: "Validar sintaxis `parallel`, `withCredentials` y `post { always }`.",
      recommendationReason: "Estándar oficial de Jenkins.",
    },
  ],
};

export const QAA_M5_CODING_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "QAA-L4-SDET-Algorithms-BigO-TypeScript",
  cognitiveLevel: "Apply",
  officialSyllabusSource:
    "TypeScript Official Handbook & Algorithmic Complexity Standards for SDET Tooling (Map, Set, Sliding Window, Big-O)",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Procesar logs de CI, resultados JUnit, diffs de JSON o métricas de flakiness con bucles anidados `O(n²)` congela pipelines y reprueba entrevistas técnicas de Senior SDET / QA Architect.",
    problemItSolves:
      "Convierte operaciones ingenuas `O(n²)` (`.find()`/`.includes()` dentro de bucles) en utilidades tipadas `O(n)` usando `Map`, `Set` y Sliding Window, cubriendo edge cases críticos (`__proto__`, `SKIP`, arrays vacíos, `.sort()` numérico).",
    prerequisites: [
      "TypeScript intermedio y ejecución de pruebas unitarias con Vitest.",
    ],
    expectedCompetencies: [
      "Implementar agrupadores y analizadores de flakiness en `O(n)` con `Map` y `Set` en TypeScript estricto (Apply).",
      "Aplicar Sliding Window en `O(n)` tiempo y `O(1)` espacio para detección de ráfagas de error en logs (Apply).",
      "Analizar complejidad Big-O (temporal y espacial) y cubrir >= 5 edge cases críticos en Vitest (Analyze/Apply).",
    ],
  },
  foundations: {
    formalDefinition:
      "La fluidez algorítmica SDET consiste en elegir estructuras de datos con acceso `O(1)` promedio (`Map`, `Set`) y patrones lineales (Sliding Window, Two Pointers) para construir tooling de calidad determinista, tipado y seguro contra edge cases.",
    pedagogicalExplanation:
      "Si cruzas 2,000 endpoints contra 50,000 logs usando `.includes()` dentro de `.filter()`, haces 100 millones de comparaciones (`O(n × m)`). Al meter los logs en un `Set` primero, bajas a 52,000 operaciones (`O(n + m)`). Y usar `Map` en lugar de objetos planos `{}` evita bugs sutiles con claves como `__proto__` o `constructor`.",
    analogyOrMentalModel:
      "Buscar un libro en una biblioteca sin índice recorriendo cada estante para cada título (`O(n²)`) vs. consultar un catálogo indexado por código (`Map`/`Set` en `O(1)`).",
    corePrinciples: [
      "Pre-indexa colecciones en `Set` o `Map` antes de cruzarlas (`O(n + m)` en lugar de `O(n × m)`).",
      "Un test flaky DEBE tener al menos 1 `PASS` y 1 `FAIL` (solo `FAIL` es roto/broken; `SKIP` se ignora).",
      "En JavaScript/TypeScript, `.sort()` sin comparador ordena números como texto (`[10, 2]`): usa siempre `(a, b) => a - b` o `(a, b) => b.flakyRate - a.flakyRate`.",
      "Prefiere `Map` sobre `{}` para claves dinámicas arbitrarias (inmune a colisiones de prototipo).",
    ],
    bilingualTerminology: [
      {
        en: "Time & Space Complexity (Big-O)",
        es: "Complejidad temporal y espacial",
        definition:
          "Cota asintótica del crecimiento de operaciones y memoria en función del tamaño `n` de la entrada.",
      },
      {
        en: "Sliding Window",
        es: "Ventana deslizante",
        definition:
          "Patrón de dos punteros (`left`, `right`) sobre datos ordenados para detectar ráfagas en `O(n)`.",
      },
      {
        en: "Prototype Pollution / Collision",
        es: "Colisión de prototipo en objetos planos",
        definition:
          "Riesgo de que claves como `constructor` o `__proto__` rompan diccionarios `{}` en JS; se evita con `Map`.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Definir tipos estrictos sin `any` (`readonly TestEvent[]`, unión literal `'PASS' | 'FAIL' | 'SKIP'`).",
      "Paso 2 — Acumular en una sola pasada `O(n)` usando `Map<suiteId, Map<testId, { pass: number; fail: number }>>`, ignorando `SKIP`.",
      "Paso 3 — Filtrar únicamente tests con `pass > 0 && fail > 0`, calcular `flakyRate = Number((fail / (pass + fail)).toFixed(2))` y ordenar descendentemente con comparador numérico explícito.",
      "Paso 4 — Validar edge cases en Vitest: `[]`, solo `FAIL`, solo `SKIP`, claves `__proto__`, empates de `flakyRate` y 10,000 registros.",
    ],
    internalMechanisms:
      "En JS/TS, `Map.get()` y `Set.has()` operan en `O(1)` amortizado mediante tablas hash internas y no heredan de `Object.prototype`, eliminando falsos positivos al buscar claves como `toString`.",
    formulasOrRules: [
      "flakyRate = Number((failCount / (passCount + failCount)).toFixed(2))",
      "Complejidad: Tiempo O(n + k log k) (ordenando k tests flaky), Espacio O(u) (pares únicos suite+test).",
    ],
    conceptRelationships: [
      "Alimenta la telemetría de cuarentena automática del Quality Gate en `qaa-m4`.",
    ],
    limitationsAndExceptions: [
      "Recuerda no mutar el array de entrada (`readonly`); copia antes de ordenar si recibes referencias externas.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "automation_appium_playwright",
      scenario: "Optimizar el cruce de 2,000 endpoints OpenAPI contra 50,000 logs ejecutados.",
      reasoning:
        "Sustituimos `executedPaths.includes(p)` dentro de `.filter()` por lookup `O(1)` en `Set`.",
      solution:
        "`const executedSet = new Set(executedPaths); const uncovered = openApiPaths.filter((p) => !executedSet.has(p));` — pasa de `O(n × m)` a `O(n + m)`.",
    },
    {
      level: "intermediate",
      domain: "cicd",
      scenario: "Detectar >= 4 errores HTTP 500 en cualquier ventana de 15 segundos sobre timestamps ordenados.",
      reasoning:
        "Dos punteros (`left`, `right`) avanzan como máximo `n` pasos cada uno → `O(n)` tiempo y `O(1)` espacio.",
      solution:
        "`let left = 0; for (let right = 0; right < ts.length; right++) { while (ts[right] - ts[left] > 15) left++; if (right - left + 1 >= 4) return true; } return false;`",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "Calcular `flakyRate` por `suiteId` ordenado de mayor a menor ignorando `SKIP` y diferenciando broken de flaky.",
      reasoning:
        "Una pasada en `Map` anidado cuenta `pass` y `fail`; luego filtramos `pass > 0 && fail > 0` y ordenamos con `(a, b) => b.flakyRate - a.flakyRate || a.testId.localeCompare(b.testId)`.",
      solution:
        "Complejidad temporal: `O(n + k log k)` (con `k <= n` tests flaky); espacial: `O(u)` pares únicos `(suiteId, testId)`. Inmune a `__proto__` gracias a `Map`.",
    },
  ],
  misconceptions: [
    {
      mistake: "Clasificar un test que falló 5 de 5 veces (`pass=0, fail=5`) como '100% flaky'.",
      whyItHappens:
        "Se calcula `fail / total` sin verificar `pass > 0 && fail > 0`.",
      incorrectExample:
        "Test X tuvo 5 FAIL y 0 PASS → flakyRate = 1.0.",
      correctedExample:
        "Test X es determinísticamente **roto (broken)**, NO flaky; un test flaky debe mostrar tanto `PASS` como `FAIL` en la misma ventana.",
      examTrapNote:
        "Distinción clásica en entrevistas de Senior SDET.",
    },
    {
      mistake: "Ordenar números con `[10, 2, 1].sort()` esperando `[1, 2, 10]`.",
      whyItHappens:
        "En JavaScript, `Array.prototype.sort()` sin comparador convierte elementos a string y devuelve `[1, 10, 2]`.",
      incorrectExample:
        "`durations.sort()` para calcular p95.",
      correctedExample:
        "`[...durations].sort((a, b) => a - b)` sin mutar el array original.",
      examTrapNote:
        "Olvidar el comparador numérico rompe cualquier cálculo de percentiles (p95/p99).",
    },
  ],
  comparisonOrVisualMarkdown: `| Operación | Enfoque Ingenuo | Enfoque SDET Senior | Mejora Big-O |
| :--- | :--- | :--- | :--- |
| **Buscar en lista dentro de loop** | \`arr.includes(x)\` | \`set.has(x)\` | \`O(n²)\` → \`O(n)\` |
| **Diccionario con IDs arbitrarios** | \`const obj = {}\` | \`new Map()\` | Inmune a \`__proto__\` |
| **Ráfagas en logs ordenados** | Doble loop por ventana | Sliding Window (\`left/right\`) | \`O(n²)\` → \`O(n)\` |
| **Ordenar números (p95)** | \`arr.sort()\` | \`[...arr].sort((a,b) => a - b)\` | Sin bug lexicográfico ni mutación |`,
  practicalApplication: {
    title: "Kata SDET en TypeScript: `flakyRate` + Sliding Window en Vitest",
    environmentSetup:
      "Proyecto TypeScript + Vitest (`npm test`).",
    prerequisites: [
      "Node.js 22 y TypeScript 5.8.",
    ],
    commandsOrCode: `# Verificar tipos estrictos y ejecutar tu kata unitaria
npm run typecheck && npx vitest run`,
    expectedOutputs:
      "Funciones `computeFlakyRatesBySuite` y `detectErrorBurst` tipadas (cero `any`) pasando >= 6 edge cases en Vitest.",
    verificationSteps: [
      "Verifica que un test con 5 `FAIL` y 0 `PASS` NO aparece como flaky.",
      "Verifica que una clave `suiteId: '__proto__'` no lanza error ni corrompe el resultado.",
    ],
    troubleshooting: [
      "Si el orden con empates de `flakyRate` varía: añade desempate determinista `|| a.testId.localeCompare(b.testId)`.",
    ],
    deliverables: [
      "Función TypeScript `O(n)` + análisis Big-O + lista de 5 edge cases probados.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "¿Qué devuelve `[100, 20, 3].sort()` en JavaScript y cómo lo corriges sin mutar el array original?",
      hint: "Recuerda el orden lexicográfico por defecto y la copia superficial `[...arr]`.",
      hiddenSolution:
        "Devuelve `[100, 20, 3]` (ordenado como strings `'100' < '20' < '3'`). Corrección: `[...arr].sort((a, b) => a - b)` → `[3, 20, 100]`.",
      specificFeedback:
        "Crucial cuando calculas p95 o p99 de `durationMs`.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Tienes `events` con 50,000 logs de CI. ¿Cuál es la complejidad temporal y espacial de agrupar errores por `endpoint` usando `Map` frente a usar `.filter()` por cada endpoint único?",
      hint: "Cuenta pasadas sobre `n` registros.",
      hiddenSolution:
        "Con `Map`: `O(n)` tiempo y `O(u)` espacio (`u` = endpoints únicos). Con `.filter()` por cada endpoint único: `O(n × u)` (hasta `O(n²)` en el peor caso).",
      specificFeedback:
        "Exacto: una sola pasada lineal con `Map` escala a millones de líneas.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Resuelve el escenario de evaluación: escribe en TypeScript la función que calcula `flakyRate` por `suiteId` ordenado de mayor a menor, explica su Big-O y lista 5 edge cases.",
      hint: "Ignora `SKIP`, exige `pass > 0 && fail > 0`, usa `Map` y comparador numérico.",
      hiddenSolution:
        "Usar `Map<string, Map<string, { pass: number; fail: number }>>` en 1 pasada `O(n)`, filtrar `pass > 0 && fail > 0`, calcular `Number((fail / (pass + fail)).toFixed(2))` y ordenar con `(a,b) => b.flakyRate - a.flakyRate || a.testId.localeCompare(b.testId)`. Complejidad: `O(n + k log k)` tiempo, `O(u)` espacio. Edge cases: `[]`, solo `FAIL` (broken), solo `SKIP`, `suiteId: '__proto__'`, empates de `flakyRate`.",
      specificFeedback:
        "Respuesta limpia, determinista y lista para entrevista técnica SDET.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Interview Coding] ¿Cómo calcularías el percentil `p95` de `durationMs` para un array de 10,000 corridas sin mutar el array original y manejando el caso de array vacío?",
      hint: "Ordena una copia numéricamente y calcula `Math.ceil(0.95 * n) - 1`.",
      hiddenSolution:
        "Si `durations.length === 0` retornar `0` (o `null`). Copiar y ordenar: `const sorted = [...durations].sort((a, b) => a - b); const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil(0.95 * sorted.length) - 1)); return sorted[idx];`. Complejidad: `O(n log n)` tiempo y `O(n)` espacio.",
      specificFeedback:
        "Controlar el índice con `Math.min/Math.max` evita `undefined` en arrays de 1 elemento.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Ordenamiento numérico seguro y análisis de complejidad `Map` vs `.filter()`.",
    masteryEvaluation:
      "Implementación TypeScript de `flakyRate` + Big-O + 5 edge cases con rúbrica >= 80%.",
    certificationSimulation:
      "Pregunta de entrevista SDET: cálculo seguro de `p95` sin mutación.",
  },
  consolidation: {
    essentialSummary: [
      "Usa `Map` y `Set` para bajar cruces de datos de `O(n²)` a `O(n)` y evitar colisiones de prototipo.",
      "Un test flaky requiere `pass > 0 && fail > 0`; `SKIP` no entra en el denominador.",
      "Sliding Window resuelve detección de ráfagas en logs en `O(n)` tiempo y `O(1)` espacio.",
      "Nunca uses `.sort()` sin comparador numérico en JS/TS ni mutes el array de entrada.",
    ],
    activeRecallQuestions: [
      "¿Por qué `Map` es más seguro que `{}` cuando las claves vienen de datos externos?",
      "¿Cuál es la diferencia entre un test flaky y un test broken?",
      "¿Por qué `[10, 2].sort()` devuelve `[10, 2]` en JavaScript?",
    ],
    srsCandidates: [
      {
        front: "SDET TypeScript: ¿Cuál es la condición exacta para clasificar un test como flaky (y no broken)?",
        back: "Debe tener al menos 1 `PASS` y al menos 1 `FAIL` (`passCount > 0 && failCount > 0`), ignorando `SKIP`.",
      },
    ],
    connectionsToPrevious: [
      "Soporta el análisis automatizado de flakiness del pipeline CI de `qaa-m4`.",
    ],
    suggestedNextLessonId: "qaa-m6",
  },
  structuredResources: [
    {
      source: "TypeScript Official Handbook",
      author: "Microsoft TypeScript Team",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "5.8",
      validatedAt: "2026-12-29",
      url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      associatedActivity: "Practicar tipado estricto (`readonly`, uniones discriminadas, cero `any`).",
      recommendationReason: "Referencia oficial del lenguaje usado en Playwright, WDIO y MasteryHub.",
    },
  ],
};

export const QAA_M6_MOBILE_TESTABILITY_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "QAA-L4-MobileTestability-RN-Flutter",
  cognitiveLevel: "Evaluate",
  officialSyllabusSource:
    "React Native Official Docs (Accessibility/testID) & Flutter Official Testing Docs (Widget, Integration, Semantics)",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Automatizar apps React Native o Flutter con XPaths por texto en español y sleeps produce suites de 50 minutos que se rompen en cada cambio de copy o animación Lottie. La testabilidad se acuerda en el código antes de automatizar.",
    problemItSolves:
      "Establece contratos claros con Mobile Devs (`testID` sin la trampa de `accessible={true}` en RN; `ValueKey` + `Semantics(identifier)` en Flutter), desactiva animaciones en builds de test, salta onboarding con Deep Links y elige la pirámide correcta (Widget/Unit → Detox/Patrol/Maestro → Real Devices).",
    prerequisites: [
      "Módulo `istqb-ctmat-1` (Device Matrix) y `qaa-m1` (arquitectura anti-flaky).",
    ],
    expectedCompetencies: [
      "Definir contratos de testabilidad para React Native (`testID` en componente interactivo, evitando `accessible={true}` en contenedores) y Flutter (`ValueKey` vs. `Semantics`) (Apply/Evaluate).",
      "Eliminar XPaths por texto, bloqueos por animaciones Lottie y lentitud de onboarding/login mediante Deep Links, API setup y permisos CLI (`adb`/`simctl`) (Apply).",
      "Diseñar una pirámide de automatización móvil balanceada eligiendo entre Unit/Widget, Detox, Patrol, Maestro y Appium (Evaluate).",
    ],
  },
  foundations: {
    formalDefinition:
      "La testabilidad móvil es la propiedad arquitectónica de una app React Native o Flutter que expone identificadores estables en el árbol de accesibilidad/semántica, soporta inicialización rápida de estado (Deep Links/API) y permite desactivar animaciones no deterministas en entornos de prueba.",
    pedagogicalExplanation:
      "React Native renderiza vistas nativas reales (Appium ve `testID` como `accessibilityIdentifier`/`resource-id`), pero si el padre tiene `accessible={true}`, colapsa a sus hijos y esconde los `testID` internos. Flutter dibuja en canvas (Impeller/Skia): para tests internos en Dart usa `ValueKey`, pero para Appium/Maestro DEBES exponer `Semantics(identifier: ...)` o el árbol nativo se verá vacío.",
    analogyOrMentalModel:
      "Etiquetas RFID en fábrica: sin `testID` ni `Semantics`, el robot (Appium/Maestro) tiene que adivinar cajas leyendo el texto impreso (XPath frágil). Con contrato de etiquetas + Deep Links, va directo al paquete exacto en segundos.",
    corePrinciples: [
      "Convención de contrato: `<screen>_<component>_<action>` (ej. `checkout_pay_button`) en el DoR del sprint.",
      "React Native: colocar `testID` en el componente interactivo (`Pressable`/`TouchableOpacity`), nunca bajo un contenedor padre con `accessible={true}`.",
      "Flutter: `ValueKey` sirve para `flutter_test`/`integration_test`; `Semantics(identifier: ...)` es obligatorio para Appium/Maestro.",
      "Velocidad móvil: Deep Links (`myapp://checkout?cartId=123`) + API setup + desactivar animaciones Lottie + permisos por CLI (`adb shell pm grant` / `xcrun simctl privacy`).",
    ],
    bilingualTerminology: [
      {
        en: "Semantics Tree (Flutter)",
        es: "Árbol de semántica de Flutter",
        definition:
          "Capa que expone widgets dibujados en canvas al árbol de accesibilidad nativo (iOS/Android) y a drivers como Appium/Maestro.",
      },
      {
        en: "Deep Link Test Shortcut",
        es: "Atajo de navegación por Deep Link",
        definition:
          "Abrir directamente una pantalla objetivo con estado preparado vía API sin recorrer 5 pantallas de onboarding.",
      },
      {
        en: "Grey-box Synchronization (Detox)",
        es: "Sincronización caja gris",
        definition:
          "Monitoreo interno de red, animaciones e hilos de JS para esperar automáticamente sin sleeps.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Acordar el contrato de IDs en el DoR: `<screen>_<component>_<action>` (`testID` en RN; `ValueKey` + `Semantics(identifier)` en Flutter).",
      "Paso 2 — Resolver animaciones Lottie/shimmer: exponer un flag de build `IS_E2E=true` que desactive animaciones infinitas en builds de QA.",
      "Paso 3 — Acelerar de 50 min a < 10 min: pre-autenticar vía API/token, navegar con Deep Links (`xcrun simctl openurl` / `adb shell am start`) y otorgar permisos nativos por CLI.",
      "Paso 4 — Elegir la pirámide correcta: 70% Unit/Widget tests (ms, sin emulador), 20% Integration (Detox/Patrol/Flutter `integration_test` en emulador PR), 10% E2E críticos en dispositivos reales (Cloud Farm Nightly con Maestro/Appium/Patrol).",
    ],
    internalMechanisms:
      "`integration_test` nativo de Flutter corre dentro del proceso Dart y NO puede interactuar con diálogos nativos del OS (permisos de cámara, notificaciones, Apple Pay); para cruzar esa frontera necesitas **Patrol**, **Maestro**, **Appium** o pre-otorgar permisos vía CLI.",
    formulasOrRules: [
      "RN: `testID` en elemento interactivo + evitar `accessible={true}` en contenedor padre.",
      "Flutter: `ValueKey` (Dart tests) + `Semantics(identifier)` (Appium/Maestro) + Patrol para diálogos nativos OS.",
    ],
    conceptRelationships: [
      "Conecta el RFC de `accessibilityIdentifier`/`testTag` (`eng-c1-2`) con la Device Matrix de CT-MAT (`istqb-ctmat-1`).",
    ],
    limitationsAndExceptions: [
      "En listas virtualizadas (`FlatList` / `ListView.builder`), los ítems fuera de pantalla no existen en el árbol hasta hacer scroll; usa IDs dinámicos (`cart_item_${id}`) + scroll determinista.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "mobile_android_ios",
      scenario: "Locator `testID=\"promo_apply_btn\"` invisible para Appium iOS en React Native.",
      reasoning:
        "El `<TouchableOpacity>` padre tiene `accessible={true}` y colapsa el `<Text testID=...>` interno.",
      solution:
        "Mover `testID=\"promo_apply_btn\"` al `<Pressable>` interactivo padre y quitar `accessible={true}` de contenedores que envuelven múltiples botones.",
    },
    {
      level: "intermediate",
      domain: "mobile_android_ios",
      scenario: "Test de KYC en Flutter se cuelga en el diálogo nativo de permiso de cámara.",
      reasoning:
        "Flutter `integration_test` no controla UI del sistema operativo.",
      solution:
        "Usar **Patrol** (`await $.native.grantPermissionWhenInUse()`) o pre-otorgar el permiso en CI antes del test con `adb shell pm grant <pkg> android.permission.CAMERA` y `xcrun simctl privacy booted grant camera <bundleId>`.",
    },
    {
      level: "advanced",
      domain: "mobile_android_ios",
      scenario:
        "Equipo migrando de React Native a Flutter tiene 50 min de Appium con XPaths en español, fallos por Lottie y login repetido.",
      reasoning:
        "Aplicamos contrato dual RN/Flutter, desactivación de animaciones por flag, Deep Links + API setup y pirámide 70/20/10.",
      solution:
        "1) Contrato DoR: `testID` (RN) y `ValueKey` + `Semantics(identifier)` (Flutter) con naming `<screen>_<component>_<action>`. 2) Velocidad/estabilidad: flag `IS_E2E=true` desactiva Lottie; Deep Links saltan onboarding; API crea sesión/datos; permisos por `adb`/`simctl`. 3) Pirámide: 70% Flutter Widget/RN Jest tests (<2 min PR), 20% Patrol/Detox en emulador PR (<8 min), 10% E2E críticos en Cloud Farm real nightly.",
    },
  ],
  misconceptions: [
    {
      mistake: "Creer que agregar `ValueKey` en Flutter hace visible el widget automáticamente para Appium.",
      whyItHappens:
        "Se asume que `ValueKey` funciona igual que `testID` en React Native.",
      incorrectExample:
        "Agregamos `key: ValueKey('pay_btn')` en Flutter pero Appium Inspector no lo ve.",
      correctedExample:
        "`ValueKey` es interno de Flutter (`flutter_test`); para que Appium/Maestro lo vean en el árbol nativo debes envolverlo con `Semantics(identifier: 'pay_btn', ...)` (o usar Appium Flutter Integration Driver).",
      examTrapNote:
        "Error #1 al automatizar Flutter con equipos que vienen de React Native o nativo.",
    },
    {
      mistake: "Usar XPaths por texto en español (`//*[@text='Pagar']`) para automatizar mobile.",
      whyItHappens:
        "Parece rápido de copiar desde Appium Inspector.",
      incorrectExample:
        "`await $('//*[@text=\"Pagar\"]').click();`",
      correctedExample:
        "`await $('~checkout_pay_button').click();` (accessibility id independiente del idioma y de la jerarquía visual).",
      examTrapNote:
        "Los XPaths por texto se rompen con i18n, A/B tests de copy y diferencias entre iOS y Android.",
    },
  ],
  comparisonOrVisualMarkdown: `| Capa Pirámide Mobile | Herramienta (RN / Flutter) | Velocidad | Qué valida |
| :--- | :--- | :---: | :--- |
| **70% Unit / Widget** | Jest + RNTL / \`flutter_test\` | Segundos | Lógica, estados de UI, edge cases sin emulador |
| **20% Integration (PR)** | Detox / Patrol / \`integration_test\` | 5–8 min | Flujos clave con Deep Links y mocks/API en emulador |
| **10% E2E Real (Nightly)** | Maestro / Appium / Patrol en Cloud Farm | 20–30 min | Pagos reales, permisos OS, biometría, dispositivos Tier 1 |`,
  practicalApplication: {
    title: "Contrato de Testabilidad Mobile + Comandos CLI de Deep Links y Permisos",
    environmentSetup:
      "Proyecto React Native o Flutter + `adb` / `xcrun simctl` + Appium Inspector o Maestro.",
    prerequisites: [
      "Emulador Android o Simulador iOS arrancado.",
    ],
    commandsOrCode: `# 1. Pre-otorgar permiso de cámara sin tocar diálogo nativo
adb shell pm grant com.app.package android.permission.CAMERA
xcrun simctl privacy booted grant camera com.app.bundleid

# 2. Saltar onboarding abriendo pantalla objetivo por Deep Link
adb shell am start -W -a android.intent.action.VIEW -d "myapp://checkout?cartId=123"
xcrun simctl openurl booted "myapp://checkout?cartId=123"`,
    expectedOutputs:
      "Documento `mobile-testability-contract.md` acordado en el DoR + apertura directa de pantalla vía Deep Link sin pasar por onboarding.",
    verificationSteps: [
      "Abre Appium Inspector y verifica que el botón aparece por `accessibility id` (`checkout_pay_button`) en iOS y Android.",
      "Confirma que el build QA con `IS_E2E=true` desactiva animaciones Lottie infinitas.",
    ],
    troubleshooting: [
      "Si el `testID` no aparece en iOS RN: revisa ancestros con `accessible={true}` y muévelo al elemento interactivo.",
    ],
    deliverables: [
      "Guía `mobile-testability-contract.md` (RN + Flutter) + pirámide 70/20/10.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "¿Qué identificador usa React Native (`testID` vs `ValueKey`) y cuál necesita Flutter para ser visible desde Appium/Maestro?",
      hint: "Flutter dibuja en canvas y requiere exponer el árbol de semántica.",
      hiddenSolution:
        "React Native usa `testID` (en el elemento interactivo). Flutter usa `ValueKey` para tests Dart internos y `Semantics(identifier: ...)` para ser visible en Appium/Maestro.",
      specificFeedback:
        "Dominar esta diferencia evita horas perdidas buscando locators invisibles.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "¿Por qué una animación Lottie infinita rompe suites de Detox/Espresso y cómo la resuelves limpiamente?",
      hint: "Piensa en el mecanismo de espera automática (idling resources) de los drivers grey-box.",
      hiddenSolution:
        "Los drivers sincronizados esperan a que el hilo principal y las animaciones queden en reposo (idle); una animación infinita nunca termina y dispara timeout. Solución: desactivar o acotar animaciones Lottie cuando el build corre con flag `IS_E2E=true` (o `adb shell settings put global animator_duration_scale 0`).",
      specificFeedback:
        "Desactivar animaciones en builds de prueba es estándar oficial de Android Espresso y Detox.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Resuelve el escenario del equipo migrando RN → Flutter (50 min Appium, XPaths en español, Lottie, login repetido): (1) contrato RN y Flutter, (2) cómo eliminar XPaths, Lottie y lentitud, (3) pirámide móvil 70/20/10.",
      hint: "Incluye `accessible={true}` trap, `Semantics`, Deep Links, API setup, permisos CLI y herramientas por capa.",
      hiddenSolution:
        "1) Contrato DoR `<screen>_<component>_<action>`: RN con `testID` en `Pressable` (sin `accessible={true}` en padres); Flutter con `ValueKey` + `Semantics(identifier)`. 2) Migrar XPaths a accessibility IDs, desactivar Lottie con `IS_E2E=true`, saltar onboarding/login vía API + Deep Links y pre-otorgar permisos con `adb`/`simctl`. 3) Pirámide: 70% Unit/Widget (`flutter_test`/Jest), 20% Integration PR (Patrol/Detox en emulador), 10% E2E críticos Nightly (Maestro/Appium/Patrol en dispositivos reales).",
      specificFeedback:
        "Arquitectura completa de QA Mobile Architect.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Debugging Mobile] En una `FlatList` de 100 productos, tu test busca `cart_item_85` al cargar la pantalla y falla con `ElementNotFound`, aunque el producto 85 existe en el JSON de la API. ¿Por qué ocurre y cómo lo pruebas sin sleeps?",
      hint: "Piensa en virtualización de listas en mobile.",
      hiddenSolution:
        "Las listas virtualizadas (`FlatList` / `ListView.builder`) solo montan en memoria los ítems visibles en el viewport + un pequeño buffer; el ítem 85 aún no existe en el árbol. Solución: hacer scroll determinista (`scrollIntoView` / `scrollUntilVisible`) sobre el contenedor de lista o filtrar/buscar el ítem vía Deep Link/búsqueda en vez de hacer scroll ciego.",
      specificFeedback:
        "Entender virtualización móvil evita diagnósticos falsos de 'bug de locator'.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Diferencias RN `testID` vs. Flutter `Semantics` y manejo de Lottie.",
    masteryEvaluation:
      "Plan de migración RN→Flutter (contrato, anti-flaky, pirámide) con rúbrica >= 80%.",
    certificationSimulation:
      "Diagnóstico de `ElementNotFound` en listas virtualizadas (`FlatList`/`ListView.builder`).",
  },
  consolidation: {
    essentialSummary: [
      "RN: `testID` en elemento interactivo (evita `accessible={true}` en contenedores padre).",
      "Flutter: `ValueKey` (Dart tests) + `Semantics(identifier)` (Appium/Maestro) + Patrol para diálogos nativos OS.",
      "Acelera y estabiliza mobile E2E con Deep Links, API setup, `IS_E2E=true` (sin Lottie) y permisos por CLI.",
      "Pirámide móvil 70/20/10: Unit/Widget → Integration PR → Real Devices Nightly.",
    ],
    activeRecallQuestions: [
      "¿Qué efecto tiene `accessible={true}` en un contenedor padre de React Native?",
      "¿Cuándo necesitas Patrol/Maestro/Appium en lugar de solo Flutter `integration_test`?",
      "¿Cómo eliminas los 40 minutos de onboarding y login repetido en E2E móvil?",
    ],
    srsCandidates: [
      {
        front: "Mobile Testability: ¿Qué requiere Flutter para exponer un botón a Appium/Maestro?",
        back: "Envolverlo en `Semantics(identifier: '<screen>_<component>_<action>')` (además de `ValueKey` para tests internos en Dart).",
      },
    ],
    connectionsToPrevious: [
      "Cierra el 100% del track `qa-automation-devops` (6/6 módulos COMPLETE).",
    ],
  },
  structuredResources: [
    {
      source: "Flutter Official Docs — Testing Flutter Apps",
      author: "Google Flutter Team",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "3.x",
      validatedAt: "2026-12-29",
      url: "https://docs.flutter.dev/testing/overview",
      associatedActivity: "Comparar Unit, Widget e Integration tests en la pirámide móvil.",
      recommendationReason: "Documentación canónica oficial de testing en Flutter.",
    },
    {
      source: "React Native Official Docs — Accessibility & testID",
      author: "Meta React Native Team",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "0.7x",
      validatedAt: "2026-12-29",
      url: "https://reactnative.dev/docs/accessibility",
      associatedActivity: "Revisar el comportamiento de `accessible={true}` y `testID` en iOS y Android.",
      recommendationReason: "Fuente oficial de React Native para contratos de accesibilidad y testabilidad.",
    },
  ],
};
