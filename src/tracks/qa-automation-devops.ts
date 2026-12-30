import type { LearningTrack } from "./types";
import {
  QAA_M1_PLAYWRIGHT_DEEP_CONTENT,
  QAA_M2_API_DEEP_CONTENT,
  QAA_M3_K6_DEEP_CONTENT,
} from "./qa-automation-deep-content-batch3a";
import {
  QAA_M4_CICD_DEEP_CONTENT,
  QAA_M5_CODING_DEEP_CONTENT,
  QAA_M6_MOBILE_TESTABILITY_DEEP_CONTENT,
} from "./qa-automation-deep-content-batch3b";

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
            {
              title: "The Internet (Herokuapp) — 10 Sitios Demo para Practicar QA Automation",
              url: "https://the-internet.herokuapp.com/",
            },
            {
              title: "Demo OpenCart — E-Commerce Sandbox para Escenarios E2E",
              url: "https://demo.opencart.com/",
            },
            {
              title: "BDD — Ditch The Test Scripts! (Pruebas orientadas a comportamiento)",
              url: "https://cucumber.io/docs/bdd/",
            },
          ],
          theoryMarkdown: `### Principios de Automatización E2E Nivel Arquitecto

1. **Aislamiento Total de Estado**: Cada test crea/prepara su propio estado (idealmente vía API en \`beforeEach\` o fixtures), nunca depende del orden de otro test ni comparte cuentas mutables en paralelo.
2. **Locators Semánticos & Zero Sleeps**:
   - Prioriza \`getByRole\`, \`getByLabel\`, \`data-testid\` / \`accessibilityId\`.
   - Prohíbe \`waitForTimeout\` / \`browser.pause\`; usa web-first assertions (\`expect(locator).toBeVisible()\`) y esperas basadas en eventos de red o estado.
3. **Playwright vs. Cypress vs. Selenium / WebdriverIO**:
   - **Playwright**: velocidad, multi-tab/multi-origin, trace viewer nativo, network interception y ejecución paralela de primera clase para Web/API (ideal para historias de usuario en JS/TS).
   - **Cypress**: excelente DX frontend dentro del navegador, pero con más fricción en multi-dominio/multi-tab y menos flexibilidad multi-lenguaje.
   - **Selenium (Java / C# + Selenium Manager) & WebdriverIO**: estándar W3C maduro, ecosistema empresarial (Java/C#) e integración profunda con **Appium** para apps móviles nativas/híbridas.
4. **BDD (*Ditch The Test Scripts!*)**:
   - Expresa escenarios críticos en lenguaje de negocio compartido (Given-When-Then) con Product/Dev para evitar scripts rígidos acoplados a la UI.
5. **Toolbox Práctica QA (10 Sitios Demo + 10 Extensiones Chrome)**:
   - **Sitios demo para portafolio GitHub**: \`the-internet.herokuapp.com\`, \`demo.opencart.com\`, \`saucedemo.com\`, \`demoqa.com\`, \`automationexercise.com\`, \`restful-booker.herokuapp.com\`.
   - **Extensiones Chrome imprescindibles**: **Page Ruler**, **Window Resizer**, **WAVE** (accesibilidad), **Lighthouse** (performance/SEO/a11y), **SelectorsHub**, **Bug Magnet**, **EditThisCookie**, **ModHeader**, **JSON Viewer**, **Check My Links**.
6. **AI Self-Healing con Guardarraíles**:
   - Útil solo para cambios cosméticos de selector (y siempre abriendo un PR/alerta para actualizar el selector en código).
   - **Regla de oro**: nunca auto-sanar fallos de negocio o elementos críticos de checkout sin revisión humana.
7. **Principio de ROI (AICS®)**:
   - *"Automatizar todo es la forma más cara de ir más lento."* Una suite puede pasar 100% verde mientras la app es inutilizable; automatiza flujos estables de alto retorno y deja exploración/usabilidad/flujos volátiles a criterio humano.`,
          examples: [
            {
              label: "Patrón Playwright Fixture + API Setup",
              output:
                "En lugar de loguearse por UI en 80 tests (lento y frágil), el fixture obtiene el token por POST /auth/login, inyecta storageState y ejecuta la prueba enfocada solo en el flujo crítico.",
            },
            {
              label: "Historia de Usuario BDD → Playwright JS",
              output:
                "Given usuario autenticado en demo.opencart.com → When agrega producto y aplica cupón → Then el total refleja el descuento (implementado con getByRole + expect web-first, sin waitForTimeout).",
            },
          ],
          actionableLab: {
            title: "Suite E2E Playwright + Auditoría Chrome QA sobre Sitios Demo",
            durationMinutes: 25,
            stack: ["Playwright TS/JS", "the-internet.herokuapp.com / demo.opencart.com", "WAVE + Lighthouse"],
            steps: [
              "Elige 1 flujo real en `the-internet.herokuapp.com` o `demo.opencart.com` y redáctalo primero como escenario BDD (Given/When/Then).",
              "Automatiza 3 casos (1 feliz, 2 negativos) en Playwright usando exclusivamente locators semánticos (`getByRole`/`getByLabel`) y trace activado en reintento.",
              "Ejecuta una auditoría rápida de la misma página con **WAVE**, **Lighthouse** y **Window Resizer** anotando 2 hallazgos reales de accesibilidad o responsive.",
              "Publica el mini-proyecto en tu portafolio QA de GitHub con README claro y evidencia de trace.",
            ],
            deliverable:
              "Spec Playwright reproducible (3 casos) + mini reporte de auditoría con WAVE/Lighthouse listo para portafolio.",
          },
          assessmentPrompt:
            "Escenario (Nivel 1): Heredaste una suite de 120 tests E2E (Playwright para Web y WebdriverIO+Appium para Mobile) que tarda 38 minutos, falla aleatoriamente y usa `pause(5000)`. Además, un vendor propone activar 'AI Self-Healing automático en producción de CI'. Diseña: (1) tu plan técnico concreto para bajar tiempo y flakiness (fixtures, locators, paralelismo/sharding), y (2) qué reglas estrictas pondrías al AI self-healing para evitar falsos positivos que oculten bugs reales.",
          deepContent: QAA_M1_PLAYWRIGHT_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "qaam1-c1",
              label: "Plan anti-flaky (esperas, locators, aislamiento)",
              weightPercent: 40,
              passingStandard:
                "Elimina pause(5000) por web-first assertions, migra a locators semánticos y aísla datos vía API fixtures.",
              source: "Playwright Best Practices",
            },
            {
              id: "qaam1-c2",
              label: "Reducción de tiempo (storageState + sharding + trace)",
              weightPercent: 30,
              passingStandard:
                "Propone API auth/storageState, paralelismo/sharding en CI y trace on-first-retry.",
              source: "Playwright & WDIO CI Architecture",
            },
            {
              id: "qaam1-c3",
              label: "Gobernanza segura de AI Self-Healing",
              weightPercent: 30,
              passingStandard:
                "Prohíbe auto-pass silencioso en CI; exige reporte/PR sugerido con revisión humana.",
              source: "Test Oracle & QA Governance",
            },
          ],
        },
        {
          id: "qaa-m2",
          title: "API Testing Profesional con Postman, Insomnia & Contract Checks",
          subtitle: "Colecciones mantenibles, JSON Schema, auth chains y Newman/CLI en CI",
          cognitiveLevel: "Senior SDET",
          objectives: [
            "Validar contratos (JSON Schema), códigos HTTP, headers de seguridad y tiempos de respuesta",
            "Gestionar secretos y entornos limpios en Postman/Insomnia y ejecutar en CI headless",
            "Diseñar pruebas de API idempotentes con encadenamiento de auth, datos dinámicos y limpieza de estado",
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
            {
              title: "JSON Schema Official Specification",
              url: "https://json-schema.org/understanding-json-schema/",
            },
            {
              title: "Postman Collection Runner — Run Folder & Ejecución Estructurada",
              url: "https://learning.postman.com/docs/collections/running-collections/intro-to-collection-runs/",
            },
          ],
          theoryMarkdown: `### 1. Más allá del \`200 OK\`: Las 5 Capas de Validación de una API (Funcionales, OAuth/JWT y Carga)
Una prueba de API que solo verifica \`status === 200\` da falsa sensación de seguridad. Toda suite profesional cubre pruebas **funcionales, de seguridad (OAuth2/JWT, expiración y permisos) y smoke de carga**, validando 5 capas:
1. **Status Code & Semántica HTTP**: \`201 Created\` con header \`Location\` al crear, \`204 No Content\` al borrar, \`400/422\` en validación, \`401\` sin auth, \`403\` sin permisos, \`404\` recurso inexistente, \`409\` conflicto/duplicado, \`429\` rate limit.
2. **Contrato de Payload (JSON Schema)**: tipos exactos (\`string\`, \`number\`, \`uuid\`, \`date-time\`), campos \`required\`, \`additionalProperties: false\` cuando aplica, y compatibilidad hacia atrás (*backward compatibility*).
3. **Reglas de Negocio e Integridad de Estado**: persistencia real (POST → GET verifica lo guardado), cálculos monetarios sin drift de punto flotante, idempotencia con \`Idempotency-Key\`.
4. **Headers de Seguridad y Contrato**: \`Content-Type\`, \`Cache-Control\`, \`X-Request-Id\` / \`traceparent\`, ausencia de fuga de stack traces o PII en respuestas \`4xx/5xx\`.
5. **SLA de Latencia**: aserciones de umbral razonable en APIs críticas (ej. \`responseTime < 500ms\` en smoke; el p95 real se valida en k6).

### 2. Arquitectura de Colecciones en Postman / Insomnia y Auth Chains
- **Variables por alcance (Scope)**:
  - *Environment* (\`dev\`, \`staging\`, \`qa\`): \`baseUrl\`, timeouts, flags.
  - *Collection / Runtime*: tokens efímeros (\`accessToken\`), IDs creados durante la corrida (\`createdOrderId\`).
  - *Secrets*: **nunca** commiteados en el JSON de la colección; inyectados vía CI secrets (\`--env-var "apiKey=$API_KEY"\`) o Postman/Insomnia Vault.
- **Pre-request Scripts & Auth Chains**: en lugar de pegar un JWT vencido a mano, un *Pre-request Script* a nivel de colección verifica \`tokenExpiresAt\` y renueva el OAuth2/JWT automáticamente antes de ejecutar las peticiones.
- **Ejecución Headless en CI**:
  - **Postman**: \`newman run collection.json -e staging.env.json --reporters cli,junit --reporter-junit-export results/api-junit.xml\` (o **Postman CLI** \`postman collection run\`).
  - **Insomnia**: \`inso run test "API Suite" --env staging --reporter spec\`.

### 3. Snippet de Validación de Contrato en Postman (Ajv / JSON Schema)
\`\`\`javascript
const Ajv = require("ajv");
const ajv = new Ajv({ allErrors: true });

const orderSchema = {
  type: "object",
  required: ["id", "status", "totalCents", "currency"],
  additionalProperties: false,
  properties: {
    id: { type: "string", minLength: 8 },
    status: { enum: ["PENDING", "PAID", "CANCELLED"] },
    totalCents: { type: "integer", minimum: 0 },
    currency: { type: "string", pattern: "^[A-Z]{3}$" },
  },
};

pm.test("Status 201 y contrato JSON Schema válido", () => {
  pm.response.to.have.status(201);
  const body = pm.response.json();
  const valid = ajv.validate(orderSchema, body);
  pm.expect(valid, JSON.stringify(ajv.errors)).to.be.true;
  pm.collectionVariables.set("createdOrderId", body.id);
});
\`\`\`

### Trampas Comunes de Ingeniería en API Testing
- **Tests acoplados al orden de ejecución sin limpieza**: si el test \`GET /orders/{id}\` depende de que un test anterior haya creado la orden y no hace \`DELETE\` en teardown, correr un solo caso falla o deja basura en staging.
- **Guardar tokens o passwords en el archivo \`environment.json\` versionado en Git**: es una brecha de seguridad crítica; usa variables vacías en Git e inyecta secretos en runtime desde CI.
- **No probar casos negativos de autorización (BOLA/IDOR)**: probar solo happy path deja pasar fallos graves donde el Usuario A lee o modifica recursos del Usuario B (\`GET /users/B/orders\` con token de A debe devolver \`403\` o \`404\`, nunca \`200\`).`,
          examples: [
            {
              label: "Validación de Contrato + Negativo de Autorización (BOLA/IDOR)",
              input:
                "Endpoint `GET /api/v1/invoices/{invoiceId}`: el Usuario A intenta leer una factura perteneciente al Usuario B.",
              output:
                "La colección obtiene dos tokens (`tokenUserA`, `tokenUserB`) en pre-request, crea una factura con `tokenUserB`, solicita esa factura con `tokenUserA` y valida: status `403` (o `404`), payload conforme a `errorSchema` y ausencia de datos de la factura (monto, email, PII) en el body.",
              note: "Automatizar checks de BOLA/IDOR en la suite API detecta regresiones de permisos en cada PR.",
            },
            {
              label: "Ejecución Headless en CI con Newman y Reporte JUnit",
              input:
                "Integrar una colección de 45 requests de Postman en GitHub Actions / Azure DevOps sin exponer secretos en el repositorio.",
              output:
                "Comando CI: `npx newman run tests/api/orders.postman_collection.json -e tests/api/staging.postman_environment.json --env-var \"clientSecret=$API_CLIENT_SECRET\" --bail --reporters cli,junit --reporter-junit-export reports/newman-junit.xml`. Si falla el contrato, el exit code != 0 bloquea el PR y publica el XML en la pestaña Tests.",
              note: "Evita `--bail` si prefieres ver todos los fallos de la corrida en el reporte JUnit antes de fallar el job.",
            },
          ],
          actionableLab: {
            title: "Colección API Contract-First con Auth Chain y Ejecución Headless en CI",
            durationMinutes: 25,
            stack: ["Postman / Insomnia", "Newman o Inso CLI", "JSON Schema (Ajv)"],
            steps: [
              "Crea una colección CRUD sobre una API REST de prueba (ej. órdenes o usuarios) separando variables de entorno (`baseUrl`) y variables de runtime (`accessToken`, `entityId`).",
              "Implementa un Pre-request Script que obtenga/renueve el token de autenticación automáticamente sin hardcodear credenciales.",
              "Agrega validaciones de JSON Schema en las respuestas `200/201`, al menos 2 casos negativos (`400/422` por payload inválido y `401/403` por auth/permisos) y limpieza de datos (`DELETE`) al final.",
              "Exporta la colección y ejecútala localmente en modo headless con `newman` o `inso`, generando un reporte JUnit XML listo para CI.",
            ],
            deliverable:
              "Colección exportada (`collection.json` + `env.template.json` sin secretos) y comando CLI reproducible que genera `api-junit.xml`.",
          },
          assessmentPrompt:
            "Escenario (Nivel 1 — API Testing): Tu equipo mantiene una colección de Postman con 60 endpoints que hoy se corre manualmente antes de cada release, guarda el `Bearer token` fijo dentro del archivo `staging.json` en Git y solo valida `pm.response.to.have.status(200)`. (1) Identifica 4 riesgos críticos de la situación actual (seguridad, cobertura, mantenibilidad, CI). (2) Diseña la estructura refactorizada: manejo de secretos/auth chain, validación de contratos con JSON Schema, casos negativos (incluyendo BOLA/IDOR) y aislamiento/limpieza de datos. (3) Escribe el comando exacto de Newman o Inso CLI para correrlo en CI con reporte JUnit y salida fallida ante regresiones.",
          deepContent: QAA_M2_API_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "qaam2-c1",
              label: "Diagnóstico de riesgos (seguridad, contratos, CI)",
              weightPercent: 30,
              passingStandard:
                "Identifica fuga de token en Git, falsa confianza de solo status 200, acoplamiento y falta de CI.",
              source: "OWASP API Security & JSON Schema",
            },
            {
              id: "qaam2-c2",
              label: "Arquitectura refactorizada (Auth Chain, Schema, BOLA, Teardown)",
              weightPercent: 40,
              passingStandard:
                "Define CI Secrets, Pre-request Auth Chain, validación JSON Schema, pruebas BOLA/IDOR y limpieza DELETE.",
              source: "Postman/Insomnia Contract-First",
            },
            {
              id: "qaam2-c3",
              label: "Comando CLI headless (Newman/Inso) con JUnit XML",
              weightPercent: 30,
              passingStandard:
                "Proporciona comando exacto inyectando secretos por --env-var y exportando reporte JUnit.",
              source: "Newman / Inso CLI Docs",
            },
          ],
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
          deepContent: QAA_M3_K6_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "qaam3-c1",
              label: "Selección de tipos de prueba (Smoke + Spike)",
              weightPercent: 30,
              passingStandard:
                "Justifica Smoke (sanidad del script) seguido de Spike Test para la ola súbita de la campaña push.",
              source: "Grafana k6 Load Types",
            },
            {
              id: "qaam3-c2",
              label: "Arrival Rate vs. VUs (Coordinated Omission)",
              weightPercent: 35,
              passingStandard:
                "Explica Coordinated Omission y por qué ramping-arrival-rate mantiene RPS reales.",
              source: "Grafana k6 Executors",
            },
            {
              id: "qaam3-c3",
              label: "Thresholds SLO en k6 y correlación en Grafana",
              weightPercent: 35,
              passingStandard:
                "Define thresholds p95/p99 + error rate y 3 paneles backend (CPU/pods, DB pool/locks, caché/downstream).",
              source: "Grafana Observability",
            },
          ],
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
            "Implementar políticas de cuarentena de tests flaky, publicación de JUnit/Allure/Playwright Traces y gestión segura de secretos",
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
          theoryMarkdown: `### 1. Estrategia Escalonada de Quality Gates (Shift-Left sin Bloquear el Flujo)
Correr una suite E2E de 45 minutos en cada Pull Request destruye la productividad del equipo y hace que ignoren los fallos. Un Staff QA diseña **capas por evento**:

| Evento CI | Qué corre | Presupuesto de Tiempo | Política de Gate |
| :--- | :--- | :--- | :--- |
| **Pull Request (PR)** | Lint + Typecheck + Unit + API Contract + Playwright Smoke (sharded) | **< 8 min** | Bloqueante (*required check*), cero tests flaky en el gate. |
| **Merge a \`main\`** | Suite API completa + E2E crítico (sharded 4–8x) + k6 Smoke | **10–15 min** | Bloquea promoción automática a staging/prod. |
| **Nightly / Scheduled** | Full Regression (Web + Mobile Cloud Farm) + k6 Load/Soak + Security scan | **30–60 min** | Reporte a Slack/Teams + creación automática de alertas de regresión. |

### 2. Paralelismo, Sharding y Publicación de Artefactos
- **Sharding en Playwright**: divide la suite en \`N\` workers independientes (\`npx playwright test --shard=1/4\`) y luego consolida los blobs en un único HTML report (\`npx playwright merge-reports --reporter html ./all-blob-reports\`).
- **Artefactos obligatorios en fallos (\`if: always()\` / \`post { always }\`)**:
  - **JUnit XML**: para que Jenkins / Azure DevOps / GitHub muestren resultados nativos y tendencias de flakiness.
  - **Playwright Traces (\`trace: 'retain-on-failure'\`)**: permiten depurar DOM, red y consola sin intentar "reproducir en local".
  - **Screenshots / Videos**: solo en fallo o retry para ahorrar almacenamiento y ancho de banda.
- **Secretos**: usar *Jenkins Credentials Binding* (\`withCredentials\`), *Azure Key Vault / Variable Groups* con secretos enmascarados, o *GitHub Secrets / OIDC* — nunca imprimir variables en logs.

### 3. Comparativa de Sintaxis Declarativa (GitHub Actions / Azure DevOps / Jenkins)
\`\`\`yaml
# Ejemplo GitHub Actions: Playwright Sharded + Artefactos
jobs:
  e2e-smoke:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: "npm" }
      - run: npm ci && npx playwright install --with-deps chromium
      - run: npx playwright test --grep @smoke --shard=\${{ matrix.shard }}/4
        env:
          API_TOKEN: \${{ secrets.STAGING_API_TOKEN }}
      - if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-blob-\${{ matrix.shard }}
          path: blob-report/
          retention-days: 7
\`\`\`

### 4. Gobernanza de Flakiness en CI
- **Retries controlados**: \`retries: 1\` (o máximo \`2\`) en CI solo para distinguir un glitch de red de un fallo determinista, pero **nunca** ocultar un test que pasa solo en retry: regístralo como \`flaky\` en telemetría.
- **Política de Cuarentena (\`@quarantine\`)**: si un test supera 2% de flakiness semanal, se mueve a un job no bloqueante con un ticket de SLA de 48–72h para repararlo o eliminarlo.

### Trampas Comunes de CI/CD en QA
- **Usar \`fail-fast: true\` en matrices de sharding**: cancela los demás shards al primer fallo y te impide ver el panorama real de regresiones del PR.
- **No cachear dependencias (\`npm ci\` + browsers) ni usar imágenes Docker oficiales**: desperdicia 3–5 minutos por job descargando Chromium en cada corrida.
- **Poner \`continue-on-error: true\` en todo el stage de QA**: convierte el Quality Gate en decoración que nadie revisa.`,
          examples: [
            {
              label: "Jenkinsfile Declarativo con Stages Paralelos y Post-Always",
              input:
                "Necesitas ejecutar API tests (Newman) y 2 shards de Playwright en paralelo en Jenkins, publicando JUnit y archivando traces aunque falle un test.",
              output:
                "En `Jenkinsfile`, define `stage('Quality Gate') { parallel { stage('API') { ... } stage('E2E Shard 1') { ... } stage('E2E Shard 2') { ... } } }` con `withCredentials([string(credentialsId: 'qa-api-key', variable: 'API_KEY')])` y un bloque `post { always { junit '**/junit*.xml'; archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true } }`.",
              note: "Sin `post { always }`, Jenkins omite la publicación de reportes cuando el comando de test devuelve exit code != 0.",
            },
            {
              label: "Azure DevOps YAML con Strategy Parallel y PublishTestResults",
              input:
                "Migrar una suite de 36 minutos en un solo agente de Azure DevOps para bajarla a <8 minutos en PR.",
              output:
                "Usar `strategy: { matrix: { Shard1: { SHARD: '1/4' }, ..., Shard4: { SHARD: '4/4' } } }` filtrando `--grep @smoke` en PR, cachear `~/.cache/ms-playwright`, y añadir la tarea `PublishTestResults@2` con `condition: succeededOrFailed()` y `testResultsFormat: 'JUnit'`.",
              note: "En Azure DevOps, `condition: succeededOrFailed()` garantiza publicar resultados incluso cuando fallan tests (pero no si el job fue cancelado).",
            },
          ],
          actionableLab: {
            title: "Diseño de Pipeline Multi-Stage con Sharding y Quality Gates",
            durationMinutes: 30,
            stack: ["GitHub Actions o Azure DevOps YAML / Jenkinsfile", "Playwright", "k6"],
            steps: [
              "Define una política de tags (`@smoke`, `@regression`, `@quarantine`) y asigna cada grupo a PR Gate, Post-Merge o Nightly.",
              "Escribe un pipeline YAML declarativo (GitHub Actions o Azure DevOps) o `Jenkinsfile` que ejecute API tests + Playwright en 4 shards paralelos con `fail-fast: false`.",
              "Configura la inyección segura de secretos, caché de dependencias y publicación obligatoria de JUnit XML + Playwright Traces en caso de fallo.",
              "Agrega un stage de `k6 smoke` (1–2 VUs, 30s) con thresholds estrictos que falle el pipeline si p95 o error rate superan el SLO.",
            ],
            deliverable:
              "Archivo de pipeline (`ci-quality-gate.yml` o `Jenkinsfile`) + diagrama de estrategia PR vs. Nightly con presupuestos de tiempo y política de cuarentena.",
          },
          assessmentPrompt:
            "Escenario (Nivel 3 — CI/CD Quality Gates): Un equipo de 25 desarrolladores se queja porque el pipeline de QA en Azure DevOps/Jenkins tarda 42 minutos por PR, corre 200 tests E2E secuenciales, tiene 12% de flakiness y cuando falla no guarda evidencias (los devs tienen que adivinar el error mirando stdout). (1) Rediseña la estrategia escalonada (PR vs. Merge vs. Nightly) especificando qué corre en cada fase y el tiempo objetivo. (2) Muestra la estructura técnica del pipeline (sharding, paralelismo, caché, secretos, publicación de JUnit + Playwright traces con condición `always`/`succeededOrFailed`). (3) Define tu política de retries y cuarentena para mantener el PR Gate confiable sin enmascarar bugs reales.",
          deepContent: QAA_M4_CICD_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "qaam4-c1",
              label: "Estrategia escalonada (PR <8m vs Merge vs Nightly)",
              weightPercent: 35,
              passingStandard:
                "Asigna suites y presupuestos de tiempo por evento manteniendo PR Gate bloqueante < 8 min.",
              source: "CI/CD Quality Engineering",
            },
            {
              id: "qaam4-c2",
              label: "Arquitectura técnica (sharding, caché, secretos, always)",
              weightPercent: 35,
              passingStandard:
                "Incluye sharding con fail-fast: false, caché, secretos seguros y publicación JUnit/Traces con always/succeededOrFailed.",
              source: "GitHub Actions / AzDO / Jenkins Docs",
            },
            {
              id: "qaam4-c3",
              label: "Política de retries y cuarentena con SLA",
              weightPercent: 30,
              passingStandard:
                "Define retries controlados (max 1) + @quarantine >2% con ticket SLA 48–72h sin continue-on-error global.",
              source: "Flakiness Governance",
            },
          ],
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
            "Analizar complejidad temporal y espacial (Big-O) para entrevistas técnicas y tooling de alto volumen",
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
            {
              title: "TypeScript Official Handbook",
              url: "https://www.typescriptlang.org/docs/handbook/intro.html",
            },
          ],
          theoryMarkdown: `### 1. Por qué un Senior SDET / QA Architect domina Estructuras de Datos
En el día a día (y en entrevistas técnicas de SDET), procesas miles de resultados JUnit, logs HTTP, traces de Playwright, diffs de JSON o eventos de k6. Pasar de un enfoque ingenuo \`O(n²)\` (bucles anidados con \`.find()\` o \`.includes()\`) a \`O(n)\` con \`Map\` y \`Set\` marca la diferencia entre un script que se cuelga en CI y una herramienta sólida.

### 2. Patrones Esenciales en TypeScript y su Complejidad

| Patrón | Estructura clave | Caso de uso en QA / Tooling | Complejidad típica |
| :--- | :--- | :--- | :--- |
| **Agrupación / Frecuencia** | \`Map<K, V>\` | Agrupar resultados de tests por \`suiteId\`, contar códigos HTTP 5xx por endpoint | Tiempo \`O(n)\`, Espacio \`O(n)\` |
| **Deduplicación / Lookup rápido** | \`Set<T>\` | Detectar IDs duplicados en fixtures, comparar listas de tests permitidos vs. ejecutados | Tiempo \`O(n)\`, Espacio \`O(n)\` |
| **Ventana Deslizante (Sliding Window)** | Dos punteros \`left/right\` | Detectar picos de error (>5% en ventana de 60s) en streams de logs ordenados | Tiempo \`O(n)\`, Espacio \`O(1)\` o \`O(k)\` |
| **Two Pointers / Merge** | Índices sobre arrays ordenados | Comparar dos corridas ordenadas por timestamp o calcular intersección de suites | Tiempo \`O(n + m)\`, Espacio \`O(1)\` |
| **Recursión / DFS-BFS** | Stack / Queue | Comparar deep-diff de payloads JSON anidados o recorrer árboles DOM/accesibilidad | Tiempo \`O(V + E)\`, Espacio \`O(h)\` |

### 3. Ejemplo Idiomático en TypeScript: Detector de Tests Flaky en \`O(n)\`
\`\`\`typescript
type TestStatus = "PASS" | "FAIL" | "SKIP";

interface TestRunRecord {
  suiteId: string;
  testId: string;
  status: TestStatus;
}

export function findFlakyTestsBySuite(
  records: readonly TestRunRecord[]
): Record<string, string[]> {
  // suiteId -> (testId -> Set<"PASS" | "FAIL">)
  const seen = new Map<string, Map<string, Set<"PASS" | "FAIL">>>();

  for (const { suiteId, testId, status } of records) {
    if (status === "SKIP") continue; // SKIP no cuenta como PASS ni FAIL
    let suiteMap = seen.get(suiteId);
    if (!suiteMap) {
      suiteMap = new Map();
      seen.set(suiteId, suiteMap);
    }
    let statuses = suiteMap.get(testId);
    if (!statuses) {
      statuses = new Set();
      suiteMap.set(testId, statuses);
    }
    statuses.add(status);
  }

  const result: Record<string, string[]> = {};
  for (const [suiteId, suiteMap] of seen.entries()) {
    const flakyIds: string[] = [];
    for (const [testId, statuses] of suiteMap.entries()) {
      if (statuses.has("PASS") && statuses.has("FAIL")) {
        flakyIds.push(testId);
      }
    }
    if (flakyIds.length > 0) {
      result[suiteId] = flakyIds.sort();
    }
  }
  return result;
}
// Tiempo: O(n + k log k) por el sort final de IDs flaky (O(n) sin ordenar)
// Espacio: O(u) donde u es el número de pares únicos (suiteId, testId)
\`\`\`

### 4. Checklist de Edge Cases que Todo SDET Debe Cubrir
Antes de dar por terminada cualquier función en entrevista o PR:
1. **Entradas vacías o unitarias**: \`[]\`, \`""\`, \`0\`, un solo elemento.
2. **Duplicados y estados intermedios**: \`SKIP\`, \`TIMEOUT\`, múltiples \`FAIL\` seguidos sin \`PASS\` (eso es **broken**, NO **flaky**).
3. **Orden y mutabilidad**: no mutar el array de entrada (\`readonly T[]\`); si usas \`.sort()\` en JS sobre números, pasar comparador \`(a, b) => a - b\` (por defecto ordena lexicográficamente).
4. **Valores límite y tipos**: \`NaN\`, \`Infinity\`, timestamps desordenados, claves especiales (\`__proto__\`, \`constructor\` → por eso \`Map\` es más seguro que un objeto plano \`{}\`).

### Trampas Comunes en Entrevistas SDET
- **Usar \`array.includes()\` o \`array.find()\` dentro de un \`for\`**: convierte silenciosamente un algoritmo \`O(n)\` en \`O(n²)\`.
- **Confundir test *flaky* con test *roto***: un test que falla 5 veces seguidas es determinísticamente roto; solo es flaky si alterna \`PASS\` y \`FAIL\` bajo el mismo commit/ventana.
- **Usar \`{}\` como diccionario con IDs arbitrarios**: usar \`Map\` evita colisiones con propiedades del prototipo (\`toString\`, \`constructor\`) y ofrece \`O(1)\` limpio.`,
          examples: [
            {
              label: "Refactor de O(n²) a O(n) — Diff de Endpoints Probados vs. Spec OpenAPI",
              input:
                "Tienes 2,000 endpoints en `openApiPaths` y 50,000 logs en `executedPaths`. El script actual hace `openApiPaths.filter(p => !executedPaths.includes(p))`.",
              output:
                "Convertir `executedPaths` a `const executedSet = new Set(executedPaths)` y luego `openApiPaths.filter(p => !executedSet.has(p))`. Baja de `O(n × m)` (~100M comparaciones) a `O(n + m)` (~52K operaciones) con espacio `O(m)`.",
              note: "Siempre pre-indexa en `Set` o `Map` antes de cruzar dos colecciones.",
            },
            {
              label: "Ventana Deslizante (Sliding Window) — Alerta de Picos de Error en Logs",
              input:
                "Stream ordenado de timestamps (en segundos) de errores HTTP 500: `[1, 4, 10, 12, 15, 18, 70]`. Detectar si hubo >= 4 errores en cualquier ventana de 15 segundos.",
              output:
                "Con dos punteros (`left = 0`, iterando `right` de `0` a `n-1`), mientras `ts[right] - ts[left] > 15` incrementa `left`. En `right = 5` (`ts = 18`), `left = 1` (`ts = 4`): ventana `[4, 10, 12, 15, 18]` tiene 5 errores >= 4 → dispara alerta en `O(n)` tiempo y `O(1)` espacio extra.",
              note: "Sliding Window evita recomputar conteos para cada segundo.",
            },
          ],
          actionableLab: {
            title: "Kata SDET en TypeScript: Analizador de Flakiness y P95 en O(n)",
            durationMinutes: 25,
            stack: ["TypeScript", "Vitest", "Node.js"],
            steps: [
              "Implementa `findFlakyTestsBySuite(records)` en TypeScript usando `Map` y `Set`, ignorando `SKIP` y diferenciando tests flaky de tests consistentemente rotos.",
              "Implementa una segunda utilidad `detectErrorBurst(timestampsSec, windowSec, threshold)` usando Sliding Window en `O(n)`.",
              "Escribe una suite de unit tests en Vitest cubriendo al menos 6 edge cases: array vacío, solo `FAIL`, solo `SKIP`, claves `__proto__`, ventana exacta en el límite `ts[right] - ts[left] === windowSec` y arrays grandes (10,000 registros).",
              "Documenta la complejidad Big-O temporal y espacial exacta de ambas funciones en comentarios JSDoc.",
            ],
            deliverable:
              "Módulo `sdet-log-analyzer.ts` + `sdet-log-analyzer.test.ts` pasando 100% en Vitest con análisis Big-O verificado.",
          },
          assessmentPrompt:
            "Escenario (Nivel 4 — SDET Coding Fluency): Recibes un arreglo de eventos de ejecución en CI: `{ runId: string; suiteId: string; testId: string; status: 'PASS' | 'FAIL' | 'SKIP'; durationMs: number }[]`. (1) Escribe una función en TypeScript que devuelva, por cada `suiteId`, los `testId` flaky (al menos un `PASS` y un `FAIL`) junto con su `flakyRate = failCount / (passCount + failCount)` redondeado a 2 decimales, ordenados de mayor a menor `flakyRate`. (2) Indica la complejidad temporal y espacial exacta (Big-O) y por qué evitaste objetos planos o `.find()` anidados. (3) Lista 5 edge cases críticos y cómo los prueba tu suite unitaria.",
          deepContent: QAA_M5_CODING_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "qaam5-c1",
              label: "Implementación TypeScript O(n) con Map/Set y flakyRate",
              weightPercent: 40,
              passingStandard:
                "Ignora SKIP, exige pass>0 && fail>0, calcula flakyRate redondeado y ordena descendentemente con comparador numérico.",
              source: "TypeScript & SDET Algorithms",
            },
            {
              id: "qaam5-c2",
              label: "Análisis Big-O y justificación de Map vs. objetos planos",
              weightPercent: 30,
              passingStandard:
                "Reporta O(n + k log k) tiempo, O(u) espacio y explica prevención de O(n²) y colisiones __proto__.",
              source: "Algorithmic Complexity",
            },
            {
              id: "qaam5-c3",
              label: "Cobertura de 5 edge cases críticos en unit tests",
              weightPercent: 30,
              passingStandard:
                "Cubre array vacío, solo FAIL (broken), solo SKIP, __proto__ y empates/gran volumen.",
              source: "Unit Testing Best Practices",
            },
          ],
        },
        {
          id: "qaa-m6",
          title: "Testabilidad en React Native & Flutter para QA Mobile Architects",
          subtitle: "testID, Semantics, bridges nativos y estrategias E2E sin flakiness",
          cognitiveLevel: "Senior QA Mobile",
          objectives: [
            "Definir contratos de accesibilidad (`testID` en React Native, `Semantics`/`Key` en Flutter) junto a Mobile Devs",
            "Entender el árbol de renderizado de RN y Flutter para depurar cuellos de botella y locators",
            "Elegir la pirámide correcta de automatización móvil (Detox / Appium / Maestro / Flutter integration_test)",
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
            {
              title: "Flutter Official Docs — Testing Flutter Apps",
              url: "https://docs.flutter.dev/testing/overview",
            },
          ],
          theoryMarkdown: `### 1. Cómo Renderizan React Native y Flutter (y por qué le importa a QA)
Para evitar locators frágiles y tests lentos, un QA Mobile Architect entiende qué ve realmente el driver de automatización:

| Aspecto | React Native (RN) | Flutter |
| :--- | :--- | :--- |
| **Motor de UI** | Mapea componentes JS/TS a vistas nativas reales (\`UIView\` iOS / \`android.view.View\` Android) vía *New Architecture (Fabric/JSI)*. | Dibuja cada píxel directamente en un canvas (Impeller/Skia) — **no** crea vistas nativas estándar. |
| **Árbol que ve Appium** | Árbol de accesibilidad nativo (XCUITest / UiAutomator2). | Sin \`Semantics\`, el árbol nativo aparece casi vacío; requiere exponer el **Semantics Tree** o usar *Flutter Driver / integration_test*. |
| **Identificador estable** | \`testID\` (mapea a \`accessibilityIdentifier\` en iOS y \`resource-id\` en Android) + \`accessibilityLabel\`. | \`ValueKey('checkout_submit_btn')\` (para Flutter tests) + \`Semantics(identifier: 'checkout_submit_btn')\` (para Appium/Maestro). |
| **Herramientas óptimas** | **Detox** (grey-box sincronizado), **Maestro** (YAML rápido), **WebdriverIO + Appium** (cross-platform/híbrido). | **Flutter \`integration_test\`** (nativo Dart, veloz), **Patrol** (maneja permisos/diálogos nativos), **Maestro / Appium Flutter Integration Driver**. |

### 2. Contratos de Testabilidad (Acuerdo QA ↔ Mobile Devs)
La testabilidad **se diseña en el código**, no se parchea después con XPaths:
- **Convención de nombres**: \`<screen>_<component>_<action>\` (ej. \`checkout_pay_button\`, \`login_email_input\`), documentada en el DoR de cada historia.
- **React Native — Trampa de \`accessible={true}\` y Android**:
  \`\`\`tsx
  // BIEN: accesible en iOS (accessibilityIdentifier) y Android (resource-id)
  <Pressable
    testID="checkout_pay_button"
    accessibilityLabel="Pagar pedido"
    accessibilityRole="button"
    onPress={handlePay}
  >
    <Text>Pagar</Text>
  </Pressable>
  \`\`\`
  Si un contenedor padre tiene \`accessible={true}\`, **fusiona** a sus hijos en un solo nodo y hace invisibles los \`testID\` internos para Appium/Detox.
- **Flutter — Exponer \`Key\` y \`Semantics\`**:
  \`\`\`dart
  Semantics(
    identifier: 'checkout_pay_button', // visible para Appium / Maestro
    button: true,
    child: ElevatedButton(
      key: const ValueKey('checkout_pay_button'), // visible para Widget/Integration tests
      onPressed: _handlePay,
      child: const Text('Pagar'),
    ),
  );
  \`\`\`

### 3. Estrategia Anti-Flakiness en Mobile E2E
1. **Desactivar animaciones en builds de prueba**: animaciones infinitas (spinners, Lottie, shimmer) bloquean la sincronización automática de Espresso/Detox y generan timeouts falsos.
2. **Deep Links para saltar navegación repetitiva**: en lugar de recorrer 5 pantallas de onboarding en cada test, abre directamente \`myapp://checkout?cartId=123\` y prepara el estado vía API.
3. **Permisos y diálogos nativos del OS**: el código de \`integration_test\` de Flutter no puede tocar diálogos del sistema (cámara, notificaciones); usa **Patrol**, **Maestro** o **Appium** (o otorga permisos previos vía \`adb shell pm grant\` / \`xcrun simctl privacy\`).
4. **Pirámide móvil realista**: 70% Unit/Widget/Component tests (corren en milisegundos sin emulador), 20% Integration tests en emulador/simulador por PR, 10% E2E críticos en dispositivos reales (Cloud Farm / Nightly).

### Trampas Comunes en QA Mobile (RN & Flutter)
- **Usar XPaths por texto visible (\`//*[@text="Pagar"]\`)**: se rompen con cambios de copy, localización (i18n ES/EN/PT) o variaciones entre iOS y Android.
- **Olvidar \`testID\` en listas virtualizadas (\`FlatList\` / \`ListView.builder\`)**: los ítems fuera de viewport no existen en el árbol hasta hacer scroll; usa \`scrollTo\` sobre el contenedor con \`testID\` dinámico (\`cart_item_\${id}\`).
- **Automatizar el 100% en Appium con sleeps**: genera suites de >40 min que nadie mantiene; combina Widget/Component tests rápidos + Maestro/Detox/Patrol para flujos E2E clave.`,
          examples: [
            {
              label: "Diagnóstico React Native — Locator Invisible en iOS/Android",
              input:
                "En React Native, un QA no puede encontrar `testID=\"promo_apply_btn\"` con Appium en iOS, aunque el desarrollador confirmó que lo agregó en el `<Text>` interno.",
              output:
                "Causa típica: el `<TouchableOpacity>` o `<View>` padre tiene `accessible={true}`, lo que colapsa a los hijos en el árbol de accesibilidad de iOS y oculta el `testID` del `<Text>`. Solución: mover `testID=\"promo_apply_btn\"` al componente interactivo padre (`Pressable`/`TouchableOpacity`) y verificar en Appium Inspector que aparezca como `accessibility id`.",
              note: "Siempre coloca el `testID` en el elemento interactivo, nunca en un `<Text>` decorativo anidado.",
            },
            {
              label: "Estrategia Flutter — Diálogo Nativo de Permiso de Cámara en E2E",
              input:
                "Un flujo de KYC en Flutter abre el diálogo nativo de permiso de cámara de iOS/Android; el test en `flutter_test / integration_test` se queda colgado porque no puede pulsar 'Permitir'.",
              output:
                "Como `integration_test` corre dentro del motor Flutter y no controla UI del sistema operativo, se resuelve de dos formas: (1) usar **Patrol** (`$.native.grantPermissionWhenInUse()`) o **Maestro**/**Appium** para flujos que cruzan fronteras nativas; o (2) pre-otorgar permisos antes de lanzar el test en CI (`adb shell pm grant <pkg> android.permission.CAMERA` / `xcrun simctl privacy`).",
              note: "Elegir la herramienta según si el flujo toca o no UI nativa del OS ahorra semanas de workarounds frágiles.",
            },
          ],
          actionableLab: {
            title: "Contrato de Testabilidad Mobile (RN/Flutter) y Plan E2E sin Flakiness",
            durationMinutes: 25,
            stack: ["React Native / Flutter", "Appium Inspector o Maestro", "adb / xcrun simctl"],
            steps: [
              "Redacta una convención de `testID` / `Semantics(identifier)` para 10 elementos de una pantalla de checkout (inputs, botones, ítems de lista dinámica, estados de error).",
              "Revisa un componente de ejemplo (RN o Flutter) e identifica al menos 2 anti-patrones de accesibilidad (contenedor padre `accessible={true}`, texto hardcodeado, animación infinita sin flag de test).",
              "Define un flujo E2E usando Deep Link + setup de estado por API + pre-otorgamiento de permisos por CLI (`adb`/`simctl`) para reducir el tiempo de ejecución.",
              "Establece la pirámide de testing móvil (Unit/Widget vs. Emulador PR vs. Real Device Cloud Farm) con criterios claros de qué herramienta usar en cada capa.",
            ],
            deliverable:
              "Guía `mobile-testability-contract.md` lista para compartir con Mobile Devs en el DoR del sprint.",
          },
          assessmentPrompt:
            "Escenario (Nivel 4 — QA Mobile Architect): Te unes a un equipo que migra su app a Flutter (con algunos módulos legados en React Native). Actualmente los tests E2E en Appium usan XPaths largos sobre textos en español, fallan por animaciones Lottie y tardan 50 minutos porque cada test pasa por onboarding y login. (1) Define el contrato de testabilidad que acordarías con los devs para React Native (`testID` + trampa de `accessible`) y para Flutter (`ValueKey` vs. `Semantics`). (2) Explica cómo eliminarías los XPaths, el problema de animaciones y la lentitud de onboarding/login (deep links, API setup, permisos por CLI). (3) Propón una pirámide de automatización móvil indicando qué correría en Unit/Widget tests, qué en Detox/Patrol/Maestro/Appium y qué en dispositivos reales.",
          deepContent: QAA_M6_MOBILE_TESTABILITY_DEEP_CONTENT,
          rubricCriteria: [
            {
              id: "qaam6-c1",
              label: "Contrato de testabilidad RN (testID/accessible) y Flutter (ValueKey/Semantics)",
              weightPercent: 35,
              passingStandard:
                "Define convención de nombres, evita trampa accessible={true} en RN y distingue ValueKey vs Semantics en Flutter.",
              source: "RN & Flutter Official Testing Docs",
            },
            {
              id: "qaam6-c2",
              label: "Eliminación de XPaths, Lottie y lentitud (Deep Links/API/CLI)",
              weightPercent: 35,
              passingStandard:
                "Propone accessibility IDs, flag IS_E2E para animaciones, Deep Links + API setup y permisos vía adb/simctl.",
              source: "Mobile Anti-Flaky Architecture",
            },
            {
              id: "qaam6-c3",
              label: "Pirámide de automatización móvil 70/20/10",
              weightPercent: 30,
              passingStandard:
                "Asigna correctamente Unit/Widget, Detox/Patrol/Maestro/Appium y Cloud Farm en dispositivos reales.",
              source: "Mobile QA Strategy",
            },
          ],
        },
      ],
    },
  ],
};
