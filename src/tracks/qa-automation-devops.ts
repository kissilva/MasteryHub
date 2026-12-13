import type { LearningTrack } from "./types";

export const qaAutomationDevopsTrack: LearningTrack = {
  id: "qa-automation-devops",
  title: "QA Automation, Performance & CI/CD",
  subtitle: "Playwright, WDIO, Postman/Insomnia, k6, Grafana, Jenkins, AzDO & Coding Drills",
  icon: "layers",
  accentColor: "rose",
  evaluatorSystemPrompt: `You are a Principal QA Automation & Performance Architect specializing in Playwright, WebdriverIO (Web & Mobile), API testing (Postman/Insomnia), Performance Engineering (k6 + Grafana), CI/CD Quality Gates (Jenkins & Azure DevOps), and algorithmic coding fluency for SDETs.

STRICT ZERO-GAP RUBRIC:
1. Engineering Depth over Click-Ops: Reject brittle selectors, hardcoded sleeps (waitForTimeout), unisolated test data, and meaningless averages in load tests.
2. Concrete Tool Precision:
   - Playwright / WebdriverIO: require auto-waiting, resilient locators (role/testId), POM/fixture architecture, sharding, tracing, and realistic AI self-healing guardrails (never silently mask real functional bugs).
   - k6 / Grafana: require realistic arrival-rate executors, thresholds on p95/p99 and error rate, Prometheus/InfluxDB → Grafana dashboards, and correlation with backend bottlenecks.
   - Jenkins / Azure DevOps: require declarative pipelines, parallel stages, artifact publishing (JUnit/Allure/Playwright trace), secrets management, and non-flaky quality gates.
   - Coding Drills: require clean time/space complexity analysis, edge cases, and idiomatic TypeScript/JavaScript.
3. Scoring Policy:
   - Score MUST be 100 ONLY when the design/code has ZERO anti-patterns, handles edge cases, and meets every requirement.
4. Feedback Language:
   - Provide feedback in clear, senior Spanish with standard English engineering terminology.`,
  diagnosticQuestions: [
    {
      id: "qaa-diag-1",
      levelCode: "Nivel 1",
      topic: "Playwright & WebdriverIO Anti-Flakiness Architecture",
      prompt:
        "Tu suite E2E en Playwright/WebdriverIO tiene 18% de flakiness en CI. El equipo usa XPaths absolutos, `sleep(3000)` y comparte un mismo usuario entre tests paralelos. Explica cómo refactorizarías la arquitectura para lograr <1% de flakiness.",
    },
    {
      id: "qaa-diag-2",
      levelCode: "Nivel 1",
      topic: "API Contract & Automation (Postman / Insomnia)",
      prompt:
        "¿Qué validaciones mínimas incluyes en una colección automatizada de APIs (más allá del status 200) y cómo encadenas autenticación, variables de entorno y ejecución headless en CI?",
    },
    {
      id: "qaa-diag-3",
      levelCode: "Nivel 2",
      topic: "Performance Testing con k6 & Grafana",
      prompt:
        "Diseña un plan de pruebas de carga en k6 para un endpoint de checkout: diferencia entre smoke, load, stress y soak test; define thresholds en p95/p99 y explica qué métricas cruzarías en Grafana.",
    },
    {
      id: "qaa-diag-4",
      levelCode: "Nivel 3",
      topic: "CI/CD Quality Gates (Jenkins & Azure DevOps)",
      prompt:
        "¿Cómo estructurarías un pipeline en Azure DevOps o Jenkins que corra API tests, Playwright sharded en paralelo y un smoke de k6 sin bloquear el flujo de desarrollo durante 45 minutos?",
    },
    {
      id: "qaa-diag-5",
      levelCode: "Nivel 4",
      topic: "SDET Coding Fluency (Estructuras & Edge Cases)",
      prompt:
        "Escribe una función en TypeScript que agrupe resultados de pruebas por `suiteId` y detecte tests flaky (mismo `testId` que tuvo tanto `PASS` como `FAIL` en la ventana), indicando su complejidad temporal y espacial.",
    },
  ],
  levels: [
    {
      id: "qaa-l1",
      code: "Nivel 1",
      title: "API & E2E Automation (Postman, Insomnia, Playwright & WebdriverIO)",
      description:
        "Automatización resiliente de APIs y E2E Web/Mobile, selectores estables, aislamiento de datos y AI self-healing controlado.",
      modules: [
        {
          id: "qaa-m1",
          title: "Playwright & WebdriverIO: Arquitectura Anti-Flaky y AI Self-Healing",
          subtitle: "Locators resilientes, Fixtures, Sharding y límites seguros del self-healing",
          cognitiveLevel: "Senior SDET",
          objectives: [
            "Eliminar flakiness mediante auto-waiting, locators semánticos (getByRole/testId) y aislamiento de estado por API",
            "Comparar casos de uso ideales de Playwright (Web/API rápido) vs. WebdriverIO (Appium/Mobile + ecosistemas híbridos)",
            "Evaluar riesgos del AI self-healing (no enmascarar bugs reales de UX/contrato)",
          ],
          officialResources: [
            {
              title: "Playwright Official Docs — Best Practices",
              url: "https://playwright.dev/docs/best-practices",
            },
            {
              title: "WebdriverIO Official Documentation",
              url: "https://webdriver.io/docs/gettingstarted",
            },
            {
              title: "Ministry of Testing — Creating Self-Healing Automated Tests with AI and Playwright",
              url: "https://www.ministryoftesting.com/articles/creating-self-healing-automated-tests-with-ai-and-playwright",
            },
          ],
          theoryMarkdown: `### Principios de Automatización E2E Nivel Arquitecto

1. **Aislamiento Total de Estado**: Cada test crea/prepara su propio estado (idealmente vía API en \`beforeEach\` o fixtures), nunca depende del orden de otro test ni comparte cuentas mutables en paralelo.
2. **Locators Semánticos & Zero Sleeps**:
   - Prioriza \`getByRole\`, \`getByLabel\`, \`data-testid\` / \`accessibilityId\`.
   - Prohíbe \`waitForTimeout\` / \`browser.pause\`; usa web-first assertions (\`expect(locator).toBeVisible()\`) y esperas basadas en eventos de red o estado.
3. **Playwright vs. WebdriverIO**:
   - **Playwright**: velocidad, trace viewer nativo, network interception y ejecución paralela de primera clase para Web/API.
   - **WebdriverIO**: protocolo WebDriver + integración madura con **Appium** para apps nativas/híbridas (React Native / Flutter / iOS / Android).
4. **AI Self-Healing con Guardarraíles**:
   - Útil solo para cambios cosméticos de selector (y siempre abriendo un PR/alerta para actualizar el selector en código).
   - **Regla de oro**: nunca auto-sanar fallos de negocio o elementos críticos de checkout sin revisión humana.
5. **Principio de ROI (AICS®)**:
   - *"Automatizar todo es la forma más cara de ir más lento."* Una suite puede pasar 100% verde mientras la app es inutilizable; automatiza flujos estables de alto retorno y deja exploración/usabilidad/flujos volátiles a criterio humano.`,
          examples: [
            {
              label: "Patrón Playwright Fixture + API Setup",
              output:
                "En lugar de loguearse por UI en 80 tests (lento y frágil), el fixture obtiene el token por POST /auth/login, inyecta storageState y ejecuta la prueba enfocada solo en el flujo crítico.",
            },
          ],
          assessmentPrompt:
            "Escenario (Nivel 1): Heredaste una suite de 120 tests E2E (Playwright para Web y WebdriverIO+Appium para Mobile) que tarda 38 minutos, falla aleatoriamente y usa `pause(5000)`. Además, un vendor propone activar 'AI Self-Healing automático en producción de CI'. Diseña: (1) tu plan técnico concreto para bajar tiempo y flakiness (fixtures, locators, paralelismo/sharding), y (2) qué reglas estrictas pondrías al AI self-healing para evitar falsos positivos que oculten bugs reales.",
        },
        {
          id: "qaa-m2",
          title: "API Testing Profesional con Postman, Insomnia & Contract Checks",
          subtitle: "Colecciones mantenibles, JSON Schema, auth chains y Newman/CLI en CI",
          cognitiveLevel: "Senior SDET",
          objectives: [
            "Validar contratos (JSON Schema), códigos HTTP, headers de seguridad y tiempos de respuesta",
            "Gestionar secretos y entornos limpios en Postman/Insomnia y ejecutar en CI headless",
          ],
          officialResources: [
            {
              title: "Insomnia REST Client",
              url: "https://insomnia.rest/download",
            },
            {
              title: "Postman Learning Center",
              url: "https://learning.postman.com/docs/introduction/overview/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
    {
      id: "qaa-l2",
      code: "Nivel 2",
      title: "Performance Engineering con k6 & Grafana",
      description:
        "Modelado de carga realista, tipos de prueba (smoke/load/stress/soak/spike), thresholds SLO y dashboards en Grafana.",
      modules: [
        {
          id: "qaa-m3",
          title: "k6 Load Modeling, Executors, Thresholds & Grafana Observability",
          subtitle: "Pasar de 'tirar VUs' a ingeniería de rendimiento basada en SLOs",
          cognitiveLevel: "Staff QA",
          objectives: [
            "Elegir entre Virtual Users (ramping-vus) y Arrival Rate (constant/ramping-arrival-rate) para evitar coordinated omission",
            "Definir thresholds estrictos en p95/p99 y error rate como quality gates",
            "Correlacionar métricas de k6 en Grafana con CPU, memoria, DB locks y latencia de backend",
          ],
          officialResources: [
            {
              title: "Grafana k6 Official Documentation",
              url: "https://grafana.com/docs/k6/latest/",
            },
            {
              title: "Grafana Dashboards & Observability",
              url: "https://grafana.com/docs/grafana/latest/",
            },
          ],
          theoryMarkdown: `### Ingeniería de Performance con k6 + Grafana

1. **Tipos de prueba con propósito distinto**:
   - **Smoke** (1–5 VUs, 1–2 min): valida que el script y el entorno no tengan errores básicos.
   - **Load**: tráfico esperado en hora pico para validar SLOs (\`p95 < 300ms\`, \`http_req_failed < 0.5%\`).
   - **Stress / Breakpoint**: sube carga hasta encontrar el punto de quiebre y verificar cómo degrada.
   - **Spike**: subida brusca repentina (ej. push notification masiva o Black Friday).
   - **Soak (Endurance)**: carga sostenida durante horas para cazar *memory leaks*, agotamiento de conexiones DB o disco lleno.
2. **Arrival Rate vs. VUs**:
   - Usar \`ramping-arrival-rate\` fija RPS reales independientes de si el servidor se vuelve lento (evita *coordinated omission*).
3. **Grafana como correlador**:
   - Medir solo latencia en k6 no dice *dónde* está el cuello de botella. En Grafana cruza \`http_req_duration (p95/p99)\` + \`RPS\` + \`error rate\` contra métricas de backend (CPU, pool de conexiones DB, Redis hit rate, GC pauses).`,
          examples: [
            {
              label: "k6 Thresholds como Quality Gate",
              output:
                "thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<250', 'p(99)<600'] } — si se rompe, k6 sale con exit code != 0 y falla el pipeline.",
            },
          ],
          assessmentPrompt:
            "Escenario (Nivel 2): Vas a lanzar una campaña push a 500,000 usuarios móviles que abrirán el catálogo y harán checkout simultáneamente. (1) ¿Qué 2 tipos de pruebas de performance ejecutarías primero y por qué? (2) ¿Por qué usarías un executor `ramping-arrival-rate` en k6 en lugar de solo `vus` fijos? (3) Define los thresholds exactos en k6 y qué 3 paneles de backend cruzarías en Grafana para aislar el cuello de botella.",
        },
      ],
    },
    {
      id: "qaa-l3",
      code: "Nivel 3",
      title: "CI/CD Quality Gates (Jenkins & Azure DevOps)",
      description:
        "Pipelines rápidos, ejecución paralela/sharded, artefactos, secretos y estrategias de quality gates por rama.",
      modules: [
        {
          id: "qaa-m4",
          title: "Pipelines de Calidad en Jenkins, Azure DevOps y GitHub Actions",
          subtitle: "PR Gates rápidos, Nightly suites, Sharding y publicación de reportes/traces",
          cognitiveLevel: "Staff QA",
          objectives: [
            "Diseñar estrategia de ejecución escalonada (PR: unit + API + smoke <8 min; Nightly: full regression + k6)",
            "Configurar Jenkinsfile declarativo, YAML en Azure DevOps y workflows de GitHub Actions con paralelismo y artefactos",
          ],
          officialResources: [
            {
              title: "Jenkins Pipeline Official Documentation",
              url: "https://www.jenkins.io/doc/book/pipeline/",
            },
            {
              title: "Microsoft Learn — Azure DevOps Pipelines",
              url: "https://learn.microsoft.com/en-us/azure/devops/pipelines/",
            },
            {
              title: "GitHub Actions Official Documentation",
              url: "https://docs.github.com/en/actions",
            },
            {
              title: "AICS® — Software Testing & Automation ROI Resources",
              url: "https://aicsvirtual.org",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
    {
      id: "qaa-l4",
      code: "Nivel 4",
      title: "Coding Drills & Contexto Mobile (SDET Fluency)",
      description:
        "Resolución algorítmica práctica (Codewars/HackerRank) aplicada a tooling QA + testabilidad en React Native y Flutter.",
      modules: [
        {
          id: "qaa-m5",
          title: "Algoritmos, Estructuras de Datos & Tooling SDET (Codewars / HackerRank)",
          subtitle: "Mapas, conjuntos, ventanas deslizantes, parsing de logs y complejidad O(n)",
          cognitiveLevel: "Senior SDET",
          objectives: [
            "Resolver problemas de datos (agrupación, deduplicación, análisis de traces/logs) en O(n) con TypeScript",
            "Escribir utilidades de testing limpias, tipadas y cubiertas contra edge cases",
          ],
          officialResources: [
            {
              title: "Codewars — Kata Coding Practice",
              url: "https://www.codewars.com/",
            },
            {
              title: "HackerRank — Interview & Coding Prep",
              url: "https://www.hackerrank.com/get-started",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "qaa-m6",
          title: "Testabilidad en React Native & Flutter para QA Mobile Architects",
          subtitle: "testID, Semantics, bridges nativos y estrategias E2E sin flakiness",
          cognitiveLevel: "Senior QA Mobile",
          objectives: [
            "Definir contratos de accesibilidad (`testID` en React Native, `Semantics`/`Key` en Flutter) junto a Mobile Devs",
            "Entender el árbol de renderizado de RN y Flutter para depurar cuellos de botella y locators",
          ],
          officialResources: [
            {
              title: "React Native Official Docs — Getting Started",
              url: "https://reactnative.dev/docs/getting-started",
            },
            {
              title: "Google Codelabs — First Flutter App",
              url: "https://codelabs.developers.google.com/codelabs/flutter-codelab-first?hl=es-419#0",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
  ],
};
