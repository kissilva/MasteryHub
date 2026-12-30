import type { DeepEducationalContent } from "@/types/learning";

/**
 * Batch 3A — QA Automation & DevOps Deep Educational Content (Modules 1–3)
 * Covers:
 * - qaa-m1: Playwright & WebdriverIO Anti-Flaky Architecture & AI Self-Healing Guardrails
 * - qaa-m2: API Testing Profesional (Postman/Insomnia, JSON Schema, Auth Chains, BOLA/IDOR, CI)
 * - qaa-m3: Performance Engineering with k6 & Grafana (Arrival Rate, Coordinated Omission, SLO Gates)
 */

export const QAA_M1_PLAYWRIGHT_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "QAA-L1-Playwright-WDIO-AntiFlaky-Architecture",
  cognitiveLevel: "Evaluate",
  officialSyllabusSource:
    "Playwright Official Best Practices & WebdriverIO Architecture Guidelines (Anti-Flakiness, Sharding & Test Isolation)",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Una suite E2E de 120 tests que tarda 38 minutos y falla aleatoriamente destruye la confianza del equipo: los desarrolladores ignoran CI rojo o pulsan 'Re-run' a ciegas, dejando pasar regresiones reales a producción.",
    problemItSolves:
      "Reemplaza `pause(5000)`, XPaths frágiles y estado compartido por una arquitectura determinista (locators semánticos, API fixtures de setup, web-first assertions, sharding en CI) y define guardrails estrictos para AI Self-Healing.",
    prerequisites: [
      "TypeScript/JavaScript async/await y fundamentos de DOM / Mobile Accessibility Trees.",
    ],
    expectedCompetencies: [
      "Refactorizar suites lentas y flaky usando API fixtures, `storageState`, web-first assertions y sharding en CI (Apply/Evaluate).",
      "Diseñar locators resilientes (`getByRole`, `getByLabel`, `accessibilityIdentifier`/`testTag`) eliminando XPaths absolutos y `waitForTimeout` (Apply).",
      "Establecer reglas seguras para AI Self-Healing (PR-only + revisión humana, nunca auto-curación silenciosa en CI) (Evaluate).",
    ],
  },
  foundations: {
    formalDefinition:
      "Una arquitectura E2E anti-flaky garantiza aislamiento total por test (sin estado compartido), sincronización basada en estado observable (auto-waiting / web-first assertions), locators orientados al usuario/contrato y ejecución paralela distribuida (sharding).",
    pedagogicalExplanation:
      "El 90% de la lentitud y flakiness en E2E viene de 3 malas prácticas: (1) usar la UI para hacer login y crear datos en cada test (en vez de API fixtures + `storageState`), (2) usar esperas fijas (`pause(5000)` / `waitForTimeout`) que fallan cuando staging tarda 5.2s y desperdician 4.5s cuando carga en 0.5s, y (3) depender de selectores CSS/XPath acoplados a la estructura visual.",
    analogyOrMentalModel:
      "Cocina industrial limpia (Mise en place): cada test recibe su propia mesa limpia y sus ingredientes preparados vía API (fixtures), nunca reutiliza platos sucios del test anterior ni espera con cronómetro ciego (`pause`).",
    corePrinciples: [
      "Cero `waitForTimeout` / `pause(5000)`: usa siempre web-first assertions (`await expect(locator).toBeVisible()`).",
      "Setup vía API + `storageState` para autenticación: reduce 60–75% del tiempo de ejecución E2E.",
      "Prioridad de locators: `getByRole` / `getByLabel` → `data-testid` / `accessibilityIdentifier` → NUNCA XPath posicional (`/div[3]/span[2]`).",
      "AI Self-Healing seguro: solo sugiere parches en modo reporte/PR con aprobación humana; JAMÁS silencia un fallo de contrato en CI.",
    ],
    bilingualTerminology: [
      {
        en: "Web-first Assertions",
        es: "Aserciones con auto-espera inteligente",
        definition:
          "Aserciones como `expect(loc).toBeVisible()` que reintentan automáticamente hasta que el estado converge o vence el timeout.",
      },
      {
        en: "Test Isolation & Fixtures",
        es: "Aislamiento y fixtures reutilizables",
        definition:
          "Cada test crea y limpia su propio estado (idealmente vía API) para correr en paralelo sin colisiones.",
      },
      {
        en: "CI Sharding",
        es: "Fragmentación paralela en CI",
        definition:
          "Dividir una suite en N máquinas simultáneas (`--shard=1/4` .. `--shard=4/4`) reduciendo tiempo linealmente.",
      },
      {
        en: "Silent False Positive (Self-Healing risk)",
        es: "Falso positivo silencioso",
        definition:
          "Riesgo de que un self-healer haga clic en otro botón parecido cuando el botón real desapareció por un bug.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Eliminar estado compartido y login por UI: crea un `setup` project en Playwright que autentique vía API y guarde `storageState` reutilizable, y crea datos únicos por test con API fixtures.",
      "Paso 2 — Reemplazar `pause(5000)` y XPaths: audita el repo con grep (`waitForTimeout|pause\\(|xpath`), sustituye por `getByRole`/`getByTestId` y `expect(locator).toHaveText(...)`.",
      "Paso 3 — Escalar velocidad con paralelismo y sharding: activa `fullyParallel: true`, `retries: process.env.CI ? 1 : 0`, `trace: 'on-first-retry'` y divide en 4 shards en GitHub Actions/Jenkins.",
      "Paso 4 — Gobernar AI Self-Healing: prohíbe auto-curación silenciosa en verde; exige que el fallo quede visible o genere una sugerencia de PR revisada por QA + alerta de contrato roto.",
    ],
    internalMechanisms:
      "Playwright ejecuta cada test en un `BrowserContext` aislado (equivalente a un perfil incógnito en ~15ms), permitiendo ejecutar decenas de tests en paralelo sin contaminación de cookies ni localStorage.",
    formulasOrRules: [
      "Tiempo E2E efectivo ≈ (Tiempo total secuencial × (1 - ahorro_API_fixtures)) / (Workers × Shards).",
      "AI Self-Healing en CI: Report-only / PR-suggestion = SEGURO · Auto-pass silencioso en CI = RIESGO CRÍTICO.",
    ],
    conceptRelationships: [
      "Aplica la Test Pyramid de ISTQB Cap. 5 (`istqb-ctfl-4`) y los contratos de `accessibilityIdentifier`/`testTag` del RFC C1 (`eng-c1-2`).",
    ],
    limitationsAndExceptions: [
      "No intentes probar reglas combinatorias o esquemas JSON en E2E: muévelas a pruebas unitarias y de API (`qaa-m2`) y deja en E2E solo flujos críticos de usuario.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "automation_appium_playwright",
      scenario: "Refactorizar un test flaky con XPath frágil y `waitForTimeout(5000)`.",
      reasoning:
        "Cambiamos selector posicional por `getByRole` y espera fija por web-first assertion.",
      solution:
        "Antes: `await page.click('//div[2]/button[1]'); await page.waitForTimeout(5000);`\nDespués: `await page.getByRole('button', { name: 'Confirm payment' }).click(); await expect(page.getByRole('status')).toHaveText(/Payment confirmed/i);`",
    },
    {
      level: "intermediate",
      domain: "cicd",
      scenario:
        "Reducir una suite de 120 tests de 38 minutos a < 8 minutos en CI sin sacrificar cobertura.",
      reasoning:
        "Eliminamos login UI repetido vía `storageState` (-40% tiempo), creamos datos vía API fixture y repartimos en 4 shards paralelos en CI.",
      solution:
        "38 min → ~22 min con API setup/storageState → 4 shards en CI (`npx playwright test --shard=1/4` .. `4/4`) → ~5.5 min de pared con `trace: 'on-first-retry'` para depuración inmediata.",
    },
    {
      level: "advanced",
      domain: "ai_systems",
      scenario:
        "Un vendor propone activar AI Self-Healing automático en CI para que los tests nunca fallen si cambia un botón.",
      reasoning:
        "Si un bug elimina el botón 'Pay $100' y el self-healer hace clic en 'Pay $10' o 'Cancel', el test pasa en verde ocultando un incidente P0.",
      solution:
        "Política estricta: (1) AI Self-Healing deshabilitado para aprobar builds en silencio; (2) permitido solo en modo 'diagnóstico' que marca el test como `HEALED_WARNING`, adjunta diff visual + trace y abre un PR sugerido que requiere aprobación humana de QA.",
    },
  ],
  misconceptions: [
    {
      mistake: "Subir `retries: 5` en CI para 'arreglar' tests flaky.",
      whyItHappens:
        "Oculta el rojo en el corto plazo sin atacar la causa raíz.",
      incorrectExample:
        "Pusimos `retries: 5` y ahora el pipeline pasa casi siempre.",
      correctedExample:
        "Mantener `retries: 1` con `trace: 'on-first-retry'`, rastrear la tasa de flakiness como métrica y poner en cuarentena/corregir cualquier test que necesite reintento repetido.",
      examTrapNote:
        "Reintentos excesivos enmascaran race conditions reales de la app (no solo del test).",
    },
    {
      mistake: "Activar AI Self-Healing en modo auto-pass silencioso en CI.",
      whyItHappens:
        "Promesa comercial de 'cero mantenimiento de tests'.",
      incorrectExample:
        "El self-healer cambió el locator en runtime y marcó el PR en verde automáticamente.",
      correctedExample:
        "El self-healer nunca debe ocultar un cambio de contrato en CI: debe fallar o emitir alerta y proponer un PR revisado por humanos.",
      examTrapNote:
        "Un test que nunca falla deja de ser un oráculo confiable.",
    },
  ],
  comparisonOrVisualMarkdown: `| Antipattern (Flaky / Lento) | Arquitectura Senior (Resiliente / Rápida) |
| :--- | :--- |
| \`await page.waitForTimeout(5000)\` | \`await expect(locator).toBeVisible()\` |
| \`//div[3]/form/button[2]\` | \`page.getByRole('button', { name: 'Pay' })\` / \`data-testid\` |
| Login por UI en los 120 tests | API Auth + \`storageState\` reutilizado |
| 1 runner secuencial (38 min) | 4 CI Shards paralelos (~6 min) + \`trace: 'on-first-retry'\` |`,
  practicalApplication: {
    title: "Suite E2E Playwright Anti-Flaky con Trace y Auditoría de Selectores",
    environmentSetup:
      "Proyecto Playwright TypeScript (`npm init playwright@latest`) apuntando a `the-internet.herokuapp.com` o app local.",
    prerequisites: [
      "Node.js 22 y Playwright browsers instalados (`npx playwright install`).",
    ],
    commandsOrCode: `# 1. Auditar antipatrones en un repo existente
grep -rnE "waitForTimeout|pause\\(" tests/ || echo "0 hard waits found"

# 2. Ejecutar Playwright con sharding y trace en reintento
npx playwright test --shard=1/2 --retries=1 --trace=on-first-retry`,
    expectedOutputs:
      "Spec de 3 casos (1 feliz, 2 negativos) usando 100% locators semánticos, 0 hard waits y `trace.zip` navegable en caso de fallo.",
    verificationSteps: [
      "Ejecuta el spec 5 veces seguidas con `--repeat-each=5` y verifica 100% de estabilidad (0 flakes).",
      "Confirma que no existe ningún `waitForTimeout` ni XPath absoluto en el archivo.",
    ],
    troubleshooting: [
      "Si un test falla solo en paralelo (`workers > 1`): busca estado compartido (mismo usuario o registro en BD) y genera datos únicos por worker/test vía API.",
    ],
    deliverables: [
      "Plan de refactorización anti-flaky + reglas de gobernanza AI Self-Healing + spec Playwright verificado.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "Reemplaza este código flaky de Playwright por código idiomático anti-flaky: `await page.click('.btn-primary >> nth=2'); await page.waitForTimeout(3000); expect(await page.isVisible('#ok')).toBe(true);`",
      hint: "Usa `getByRole` y `await expect(locator).toBeVisible()`.",
      hiddenSolution:
        "await page.getByRole('button', { name: 'Submit' }).click();\nawait expect(page.getByRole('status')).toBeVisible();",
      specificFeedback:
        "Notar que `expect(await page.isVisible(...)).toBe(true)` NO hace auto-retry; `await expect(locator).toBeVisible()` SÍ reintenta hasta converger.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "¿Por qué una prueba E2E que hace login por UI en 120 tests es un antipatrón y cómo lo resuelves en Playwright?",
      hint: "Piensa en `setup` project + `storageState` + 1 solo test dedicado de UI login.",
      hiddenSolution:
        "Repetir login UI 120 veces añade ~10–15 minutos innecesarios y acopla toda la suite a la pantalla de login. Solución: mantener 2–3 tests dedicados al flujo real de Login UI y usar un proyecto `setup` con API auth + `storageState` para los demás 117 tests.",
      specificFeedback:
        "Misma cobertura funcional real con un recorte drástico de tiempo y flakiness.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Diseña tu plan completo para bajar la suite heredada de 120 tests (Playwright + WDIO/Appium) de 38 min y flaky a < 8 min estables, incluyendo reglas estrictas de gobernanza para AI Self-Healing.",
      hint: "Cubre 4 ejes: eliminación de `pause`, API fixtures, locators/sharding, y política PR-only para self-healing.",
      hiddenSolution:
        "1) Eliminar `pause(5000)` por web-first assertions y `waitForDisplayed`; 2) Setup vía API + `storageState` y datos aislados por worker; 3) Migrar XPaths a `getByRole`/`accessibilityIdentifier` + sharding 4x en CI con `trace: 'on-first-retry'`; 4) AI Self-Healing prohibido para auto-aprobar CI: solo modo diagnóstico que abre PR sugerido con revisión humana de QA.",
      specificFeedback:
        "Plan completo, medible y alineado a estándares Staff SDET.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Diagnóstico de Flakiness] Un test Playwright pasa 10/10 veces en tu Mac local pero falla 3/10 veces en GitHub Actions Ubuntu justo al hacer clic en 'Checkout'. ¿Qué 3 artefactos y hipótesis revisas primero?",
      hint: "Piensa en Trace Viewer, red/animaciones/hydration y datos compartidos entre workers.",
      hiddenSolution:
        "1) Abrir `trace.zip` (DOM snapshot + timeline + console + network) para ver el estado exacto en el milisegundo del clic; 2) Verificar si el botón se renderizó antes de hidratar JS o si una petición API de carrito seguía pendiente (esperar respuesta/estado listo); 3) Comprobar colisión de datos entre workers paralelos en CI.",
      specificFeedback:
        "El Trace Viewer convierte horas de adivinanzas en 2 minutos de diagnóstico determinista.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Refactorización de `waitForTimeout`/`isVisible` a web-first assertions.",
    masteryEvaluation:
      "Plan técnico de refactorización de 120 tests + política AI Self-Healing con rúbrica >= 80%.",
    certificationSimulation:
      "Diagnóstico de flakiness exclusivo de CI usando Trace Viewer y aislamiento.",
  },
  consolidation: {
    essentialSummary: [
      "Cero `waitForTimeout`/`pause`: usa siempre web-first assertions con auto-retry.",
      "Aislamiento real = API fixtures + `storageState` + datos únicos por worker.",
      "Sharding en CI + `trace: 'on-first-retry'` combinan velocidad con observabilidad.",
      "AI Self-Healing jamás debe silenciar fallos en CI; solo sugerir PRs revisados por humanos.",
    ],
    activeRecallQuestions: [
      "¿Por qué `expect(await loc.isVisible()).toBe(true)` es flaky comparado con `await expect(loc).toBeVisible()`?",
      "¿Cuál es el peligro real de activar AI Self-Healing en modo auto-pass en CI?",
      "¿Cómo reduces una suite de 38 minutos a < 8 minutos sin borrar cobertura?",
    ],
    srsCandidates: [
      {
        front: "Playwright Anti-Flaky: Diferencia entre `expect(await loc.isVisible()).toBe(true)` y `await expect(loc).toBeVisible()`",
        back: "`isVisible()` evalúa una sola vez al instante (flaky); `await expect(loc).toBeVisible()` es web-first y reintenta automáticamente hasta converger.",
      },
    ],
    connectionsToPrevious: [
      "Aplica la arquitectura de contratos `testID`/`accessibilityIdentifier` de `eng-c1-2`.",
    ],
    suggestedNextLessonId: "qaa-m2",
  },
  structuredResources: [
    {
      source: "Playwright Official Documentation — Best Practices",
      author: "Microsoft Playwright Team",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 25,
      version: "1.5x",
      validatedAt: "2026-12-29",
      url: "https://playwright.dev/docs/best-practices",
      associatedActivity: "Auditar locators, aislamiento y sharding frente a la guía oficial.",
      recommendationReason: "Referencia canónica oficial de Playwright.",
    },
    {
      source: "WebdriverIO Official Documentation",
      author: "OpenJS Foundation / WebdriverIO",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "9.x",
      validatedAt: "2026-12-29",
      url: "https://webdriver.io/docs/gettingstarted",
      associatedActivity: "Revisar integración WDIO + Appium para mobile iOS/Android.",
      recommendationReason: "Documentación oficial para automatización mobile con Appium.",
    },
  ],
};

export const QAA_M2_API_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "QAA-L1-API-Contract-Security-CI",
  cognitiveLevel: "Evaluate",
  officialSyllabusSource:
    "JSON Schema Specification, OWASP API Security Top 10 (API1 BOLA/IDOR) & Postman/Newman/Inso CI Standards",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Validar solo `status === 200` deja pasar cambios silenciosos de esquema, fugas de permisos entre usuarios (BOLA/IDOR) y credenciales hardcodeadas en Git que comprometen seguridad y contratos móviles.",
    problemItSolves:
      "Estandariza pruebas de API en 5 capas (HTTP semantics, JSON Schema, estado/idempotencia, seguridad/BOLA, SLA), auth chains sin secretos en Git y ejecución headless con reportes JUnit en CI.",
    prerequisites: [
      "HTTP methods/status codes, JSON básico y REST APIs.",
    ],
    expectedCompetencies: [
      "Validar payloads con JSON Schema (Ajv/Zod) incluyendo tipos, campos requeridos y `additionalProperties` (Apply).",
      "Automatizar pruebas negativas de autorización (BOLA/IDOR: Usuario A accediendo a recurso de Usuario B) y auth chains sin secretos en Git (Apply/Evaluate).",
      "Ejecutar colecciones headless en CI con Newman / Postman CLI / Inso generando JUnit XML (Apply).",
    ],
  },
  foundations: {
    formalDefinition:
      "El API Testing profesional valida deterministamente contratos de datos (JSON Schema), semántica HTTP, integridad de estado/idempotencia, autorización multi-tenant (OWASP API1 BOLA) y latencia smoke en ejecución automatizada sin secretos versionados.",
    pedagogicalExplanation:
      "Un cliente móvil iOS/Android se rompe instantáneamente si backend cambia `totalCents: 1500` (integer) a `totalCents: '1500'` (string), aunque el endpoint siga devolviendo `200 OK`. Validar JSON Schema + probar que el Usuario A recibe `403/404` al pedir la factura del Usuario B convierte tu suite API en una red de seguridad real.",
    analogyOrMentalModel:
      "Aduana automatizada de 5 escáneres: 1) Sello HTTP (201/403/409), 2) Plano exacto de caja (JSON Schema), 3) Contenido real guardado (POST→GET), 4) Pasaporte ajeno rechazado (BOLA/IDOR), 5) Tiempo de despacho (<500ms).",
    corePrinciples: [
      "Nunca commitees Bearer tokens ni passwords en `environment.json`; inyéctalos desde CI Secrets (`--env-var`).",
      "Usa Pre-request Scripts para renovar tokens OAuth2/JWT automáticamente (auth chain).",
      "Valida contratos estrictos con JSON Schema (Ajv/Zod) en respuestas `2xx` y `4xx`.",
      "Incluye siempre casos negativos de autorización BOLA/IDOR (Usuario A vs. recurso de Usuario B) y teardown (`DELETE`).",
    ],
    bilingualTerminology: [
      {
        en: "BOLA / IDOR (Broken Object Level Authorization)",
        es: "Autorización rota a nivel de objeto (OWASP API1)",
        definition:
          "Vulnerabilidad donde un usuario autenticado accede o modifica recursos de otro usuario cambiando un ID.",
      },
      {
        en: "JSON Schema Contract Validation",
        es: "Validación de contrato JSON Schema",
        definition:
          "Verificación automatizada de estructura, tipos, formatos y campos obligatorios de un payload JSON.",
      },
      {
        en: "Auth Chain (Pre-request Script)",
        es: "Cadena de autenticación automática",
        definition:
          "Script previo que obtiene y renueva tokens efímeros en runtime sin intervención manual.",
      },
      {
        en: "Idempotency-Key",
        es: "Clave de idempotencia",
        definition:
          "Header que garantiza que reenviar un mismo POST de pago no crea transacciones duplicadas.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Limpiar secretos: deja vacíos `clientSecret`/`apiKey` en `staging.env.template.json` e inyéctalos en CI con `--env-var`.",
      "Paso 2 — Implementar Auth Chain: en el Pre-request Script de colección verifica `tokenExpiresAt` y solicita un token nuevo cuando falten < 60s.",
      "Paso 3 — Validar las 5 capas: código HTTP exacto (`201`, `422`, `403`), esquema Ajv/Zod, persistencia (`POST → GET`), headers (`Content-Type`, sin stack traces) y limpieza (`DELETE`).",
      "Paso 4 — Automatizar en CI: corre `npx newman run ... --reporters cli,junit` para fallar el PR ante cualquier regresión de contrato o BOLA.",
    ],
    internalMechanisms:
      "En Newman/Inso, si cualquier aserción `pm.test(...)` falla, el proceso termina con `exit code 1`, bloqueando automáticamente el merge en GitHub Actions, Jenkins o Azure DevOps y publicando el detalle en JUnit XML.",
    formulasOrRules: [
      "API Test Completo = Status exacto + JSON Schema + Regla de negocio/Idempotencia + Seguridad (401/403 BOLA) + Teardown.",
      "Secretos en Git = 0 (siempre CI Secrets + `--env-var`).",
    ],
    conceptRelationships: [
      "Complementa el nivel System Integration Testing de ISTQB Cap. 2 (`ctfl-v4-m2-sdlc`) y prepara las pruebas de carga k6 (`qaa-m3`).",
    ],
    limitationsAndExceptions: [
      "Los tests de API con Newman validan latencia smoke (1 usuario), pero NO miden comportamiento bajo concurrencia real (para eso se usa k6 en `qaa-m3`).",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "apis_microservices",
      scenario: "Validar un `POST /orders` con Ajv JSON Schema en Postman.",
      reasoning:
        "Verificamos `201 Created`, tipos estrictos (`integer` en `totalCents`) y guardamos `createdOrderId` para limpieza posterior.",
      solution:
        "`pm.response.to.have.status(201); const valid = ajv.validate(orderSchema, pm.response.json()); pm.expect(valid, JSON.stringify(ajv.errors)).to.be.true;`",
    },
    {
      level: "intermediate",
      domain: "security",
      scenario: "Automatizar una prueba negativa BOLA/IDOR en `GET /api/v1/invoices/{id}`.",
      reasoning:
        "Creamos una factura con `tokenUserB` y la consultamos usando `tokenUserA`, exigiendo `403` o `404` y cero fuga de PII.",
      solution:
        "Pre-request obtiene `tokenUserA` y `tokenUserB` → `POST /invoices` con `tokenUserB` → `GET /invoices/{idB}` con `tokenUserA` → assert `status in [403, 404]` y `!responseText.includes(userBEmail)`.",
    },
    {
      level: "advanced",
      domain: "cicd",
      scenario:
        "Refactorizar una colección manual de 60 endpoints con Bearer token hardcodeado en Git a pipeline CI headless.",
      reasoning:
        "Rotamos el token expuesto, parametrizamos credenciales vía CI secrets, añadimos validación de esquema + BOLA y generamos reporte JUnit.",
      solution:
        "`npx newman run tests/api/orders.collection.json -e tests/api/staging.env.template.json --env-var \"clientSecret=$API_CLIENT_SECRET\" --reporters cli,junit --reporter-junit-export reports/api-junit.xml` (sin `--bail` para reportar todos los fallos en el XML).",
    },
  ],
  misconceptions: [
    {
      mistake: "Guardar el `Bearer token` o `apiKey` dentro de `staging.postman_environment.json` en el repositorio.",
      whyItHappens:
        "Comodidad al exportar el entorno directamente desde Postman desktop.",
      incorrectExample:
        "`{ \"key\": \"bearerToken\", \"value\": \"eyJhbGciOi...\" }` commiteado en Git.",
      correctedExample:
        "Mantener `value: \"\"` en el template versionado, rotar tokens expuestos e inyectar secretos en runtime vía CI Secrets (`--env-var`).",
      examTrapNote:
        "Fuga de credenciales en Git es un hallazgo crítico de seguridad (P0).",
    },
    {
      mistake: "Validar únicamente `status === 200` y omitir esquemas y casos `401/403`.",
      whyItHappens:
        "Aserción mínima por defecto en plantillas básicas.",
      incorrectExample:
        "`pm.test('OK', () => pm.response.to.have.status(200));`",
      correctedExample:
        "Validar JSON Schema completo, reglas de negocio (persistencia/idempotencia) y negativos de autorización (`401` sin token, `403` BOLA).",
      examTrapNote:
        "Un endpoint que devuelve `200 { error: 'failed' }` o cambia un tipo de dato pasa un check de solo `200`.",
    },
  ],
  comparisonOrVisualMarkdown: `| Capa de Validación API | Qué detecta | Ejemplo de Aserción |
| :--- | :--- | :--- |
| **1. Semántica HTTP** | Códigos erróneos (\`200\` en vez de \`201/422\`) | \`pm.response.to.have.status(201)\` |
| **2. Contrato JSON Schema** | Breaking changes de tipos/campos | \`ajv.validate(schema, body) === true\` |
| **3. Estado / Idempotencia** | Doble creación o datos no guardados | Reenviar mismo \`Idempotency-Key\` devuelve mismo ID |
| **4. Seguridad (BOLA/Auth)** | Fuga de datos entre usuarios (OWASP API1) | Token A sobre recurso B → \`403/404\` sin PII |
| **5. CI Headless** | Regresiones antes de merge | \`newman run ... --reporters cli,junit\` |`,
  practicalApplication: {
    title: "Colección API Contract-First + Newman Headless en CI",
    environmentSetup:
      "Postman/Insomnia + Node.js 22 (`npx newman`) contra una API REST local o sandbox.",
    prerequisites: [
      "Tener `collection.json` y `env.template.json` sin secretos.",
    ],
    commandsOrCode: `# Ejecutar suite API headless generando JUnit XML para CI
npx newman run tests/api/collection.json \
  -e tests/api/env.template.json \
  --env-var "apiKey=$API_KEY" \
  --reporters cli,junit \
  --reporter-junit-export reports/api-junit.xml`,
    expectedOutputs:
      "Ejecución completa con exit code 0, validación Ajv pasando y archivo `reports/api-junit.xml` generado.",
    verificationSteps: [
      "Verifica con `git grep` que no hay ningún token ni password en `env.template.json`.",
      "Cambia temporalmente un campo en el JSON Schema para confirmar que Newman devuelve `exit code 1`.",
    ],
    troubleshooting: [
      "Si un test `GET` falla al correr de forma aislada: crea la entidad en un pre-request/step propio del caso y elimínala en teardown (`DELETE`).",
    ],
    deliverables: [
      "Plan de refactorización de los 60 endpoints + comando CI Newman/Inso con JUnit XML.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "¿Qué 4 códigos HTTP esperarías para: (a) crear una orden, (b) enviar payload con campo faltante, (c) petición sin token, (d) Usuario A intentando borrar orden de Usuario B?",
      hint: "Revisa la semántica REST estándar (`2xx` y `4xx`).",
      hiddenSolution:
        "(a) `201 Created`; (b) `400 Bad Request` o `422 Unprocessable Entity`; (c) `401 Unauthorized`; (d) `403 Forbidden` (o `404 Not Found` por seguridad).",
      specificFeedback:
        "Distinguir `401` (no autenticado) de `403` (autenticado pero sin permisos) es fundamental en API QA.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Escribe una regla de JSON Schema que exija `totalCents` entero `>= 0` y `currency` exactamente 3 letras mayúsculas (ej. `USD`, `COP`), rechazando propiedades desconocidas.",
      hint: "Usa `type: 'integer'`, `minimum: 0`, `pattern: '^[A-Z]{3}$'` y `additionalProperties: false`.",
      hiddenSolution:
        "`{ type: 'object', required: ['totalCents', 'currency'], additionalProperties: false, properties: { totalCents: { type: 'integer', minimum: 0 }, currency: { type: 'string', pattern: '^[A-Z]{3}$' } } }`",
      specificFeedback:
        "`additionalProperties: false` evita fugas accidentales de campos internos (como `passwordHash` o `internalNotes`).",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Resuelve el escenario de la colección de 60 endpoints: (1) 4 riesgos actuales, (2) arquitectura refactorizada (secretos, auth chain, JSON Schema, BOLA/IDOR y limpieza), (3) comando exacto de Newman/Inso para CI con JUnit.",
      hint: "Cubre seguridad (token en Git), cobertura (solo 200), acoplamiento y ejecución headless.",
      hiddenSolution:
        "1) Riesgos: fuga de credenciales en Git, falsa confianza (solo status 200), ejecución manual lenta y ausencia de pruebas BOLA/aislamiento. 2) Refactor: rotar token + CI Secrets (`--env-var`), Pre-request Auth Chain, Ajv JSON Schema en 2xx/4xx, suite BOLA multi-usuario y teardown DELETE. 3) CI: `npx newman run collection.json -e env.template.json --env-var \"clientSecret=$API_CLIENT_SECRET\" --reporters cli,junit --reporter-junit-export reports/api-junit.xml`.",
      specificFeedback:
        "Cubre las 5 capas con seguridad y CI reales.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Seguridad API] Un desarrollador pregunta por qué falló tu test de API cuando devolvió `200 OK` con `{ \"status\": \"error\", \"message\": \"SQL syntax error near users_table\" }` ante un input inválido. Explica los 2 defectos concretos.",
      hint: "Evalúa semántica HTTP + fuga de información interna.",
      hiddenSolution:
        "Defecto 1 (Semántica HTTP): un error de validación debe devolver `400/422`, nunca `200 OK`. Defecto 2 (Seguridad — Information Exposure): exponer errores internos de SQL en la respuesta revela el esquema de base de datos y facilita ataques de SQL Injection.",
      specificFeedback:
        "Un QA de API audita tanto el contrato funcional como la higiene de errores de seguridad.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Semántica HTTP y escritura de reglas JSON Schema.",
    masteryEvaluation:
      "Refactorización completa de la colección de 60 endpoints + comando CI con rúbrica >= 80%.",
    certificationSimulation:
      "Diagnóstico de seguridad y contrato ante respuesta `200` con fuga SQL.",
  },
  consolidation: {
    essentialSummary: [
      "Valida las 5 capas: HTTP status, JSON Schema, negocio/idempotencia, seguridad (BOLA/IDOR) y latencia smoke.",
      "Cero secretos en Git: templates vacíos + CI Secrets (`--env-var`) + Auth Chain en Pre-request.",
      "Ejecución headless con Newman/Inso + JUnit XML como quality gate en CI.",
    ],
    activeRecallQuestions: [
      "¿Qué diferencia a `401` de `403` y qué es un fallo BOLA/IDOR?",
      "¿Por qué es peligroso commitear `staging.postman_environment.json` con tokens?",
      "¿Por qué `status === 200` no detecta breaking changes de contrato móvil?",
    ],
    srsCandidates: [
      {
        front: "API Testing: ¿Qué es BOLA/IDOR (OWASP API1) y cómo se prueba automáticamente?",
        back: "Cuando el Usuario A accede/modifica un recurso del Usuario B cambiando el ID. Se prueba con 2 tokens distintos exigiendo 403/404 y 0 PII en la respuesta.",
      },
    ],
    connectionsToPrevious: [
      "Mueve validaciones de contrato fuera de la capa E2E lenta de `qaa-m1`.",
    ],
    suggestedNextLessonId: "qaa-m3",
  },
  structuredResources: [
    {
      source: "JSON Schema Official Specification",
      author: "JSON Schema Organization",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2020-12",
      validatedAt: "2026-12-29",
      url: "https://json-schema.org/understanding-json-schema/",
      associatedActivity: "Definir esquemas estrictos con `required`, `pattern` y `additionalProperties: false`.",
      recommendationReason: "Especificación estándar para validación de contratos JSON.",
    },
    {
      source: "OWASP API Security Top 10 (API1:2023 BOLA)",
      author: "OWASP Foundation",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "2023",
      validatedAt: "2026-12-29",
      url: "https://owasp.org/API-Security/",
      associatedActivity: "Añadir casos negativos de BOLA/IDOR a tu colección API.",
      recommendationReason: "Estándar mundial de seguridad de APIs.",
    },
  ],
};

export const QAA_M3_K6_DEEP_CONTENT: DeepEducationalContent = {
  learningObjectiveId: "QAA-L2-k6-ArrivalRate-SLOs-Grafana",
  cognitiveLevel: "Evaluate",
  officialSyllabusSource:
    "Grafana k6 Official Documentation (Executors, Thresholds & Coordinated Omission) & Grafana Observability",
  isOfficialSyllabusRequirement: false,
  learningContext: {
    whyItMatters:
      "Lanzar una campaña push a 500,000 usuarios sin modelar tráfico real con `arrival-rate` ni correlacionar métricas en Grafana hace que el sistema colapse en el primer minuto aunque las pruebas de '50 VUs' parecieran verdes.",
    problemItSolves:
      "Supera el error de 'coordinated omission' al elegir executors de Arrival Rate, convierte SLOs (p95/p99 y error rate) en thresholds bloqueantes de CI y correlaciona k6 con CPU, DB locks y caché en Grafana.",
    prerequisites: [
      "Módulo `qaa-m2` (API Testing y latencia smoke).",
    ],
    expectedCompetencies: [
      "Seleccionar el tipo de prueba correcto (Smoke, Load, Stress, Spike, Soak) según el escenario de negocio (Apply/Evaluate).",
      "Explicar Coordinated Omission y configurar `ramping-arrival-rate` en k6 en lugar de solo `vus` fijos (Evaluate).",
      "Definir thresholds p95/p99 en k6 como quality gates y correlacionar cuellos de botella en Grafana (Apply/Evaluate).",
    ],
  },
  foundations: {
    formalDefinition:
      "Performance Engineering con k6 modela tasas de llegada reales (RPS mediante executors de Arrival Rate), valida objetivos de nivel de servicio (SLOs) mediante thresholds deterministas en percentiles (p95/p99) y correlaciona métricas cliente con telemetría de infraestructura en Grafana.",
    pedagogicalExplanation:
      "Si corres un test con 50 VUs fijos y el servidor se vuelve 10 veces más lento, tus 50 VUs esperan cada respuesta antes de enviar la siguiente — así que sin darte cuenta bajas el tráfico real (RPS) y ocultas el colapso (**Coordinated Omission**). En cambio, `ramping-arrival-rate` inyecta las RPS reales (ej. 500 req/s) pase lo que pase, revelando el comportamiento real en producción.",
    analogyOrMentalModel:
      "Fila de aeropuerto: con VUs fijos, nadie entra a la terminal hasta que el anterior pase seguridad (falso tráfico tranquilo). Con Arrival Rate, los vuelos siguen aterrizando y descargando 500 pasajeros por minuto aunque seguridad se bloquee.",
    corePrinciples: [
      "Nunca midas solo el promedio (`avg`): evalúa **p95 y p99** porque la cola larga (el 1–5% más lento) es donde los clientes abandonan el checkout.",
      "5 tipos con objetivo distinto: Smoke (script sano), Load (pico esperado), Stress (punto de quiebre), Spike (ola súbita push/Black Friday), Soak (horas buscando memory/connection leaks).",
      "`ramping-arrival-rate` evita Coordinated Omission manteniendo RPS constantes independientemente de la latencia del servidor.",
      "k6 muestra el síntoma (latencia/errores); Grafana correlaciona la causa raíz (CPU, DB connection pool, locks, Redis hit rate, GC).",
    ],
    bilingualTerminology: [
      {
        en: "Coordinated Omission",
        es: "Omisión coordinada",
        definition:
          "Sesgo donde el generador de carga frena el envío de peticiones cuando el servidor se ralentiza, ocultando picos reales de latencia.",
      },
      {
        en: "Arrival Rate Executor (`ramping-arrival-rate`)",
        es: "Ejecutor por tasa de llegada (RPS)",
        definition:
          "Ejecutor de k6 que garantiza un número fijo de iteraciones por segundo independientemente del tiempo de respuesta.",
      },
      {
        en: "p95 / p99 Latency",
        es: "Latencia percentil 95 / 99",
        definition:
          "Umbral por debajo del cual responde el 95% o 99% de las peticiones (expone la cola larga).",
      },
      {
        en: "Soak (Endurance) Testing",
        es: "Pruebas de resistencia prolongada",
        definition:
          "Carga sostenida durante horas para detectar memory leaks, agotamiento de pool DB o llenado de disco.",
      },
    ],
  },
  detailedInstruction: {
    stepByStep: [
      "Paso 1 — Elegir tipos de prueba: empieza SIEMPRE por Smoke (1–5 VUs, 1 min) para validar script/auth, luego ejecuta el perfil objetivo (ej. Spike para campaña push masiva + Load para pico sostenido).",
      "Paso 2 — Configurar `ramping-arrival-rate` en k6: define `preAllocatedVUs`, `maxVUs` y `stages` de RPS realistas derivados de analítica.",
      "Paso 3 — Fijar Thresholds como Quality Gate: `http_req_failed: ['rate<0.01']`, `http_req_duration: ['p(95)<250', 'p(99)<600']` (si fallan, k6 retorna exit code != 0).",
      "Paso 4 — Correlacionar en Grafana: cruza la gráfica de k6 (RPS, p95/p99, 5xx) con CPU/RAM de pods, saturación del pool de conexiones DB/locks y hit rate de Redis.",
    ],
    internalMechanisms:
      "Si en `ramping-arrival-rate` ves el warning `Insufficient VUs, reached maxVUs`, significa que el servidor se volvió tan lento que agotó tu techo de `maxVUs` — señal directa de saturación severa del backend o de un `maxVUs` subdimensionado.",
    formulasOrRules: [
      "k6 Threshold breach ⇒ exit code 99 (falla el pipeline CI automáticamente).",
      "Diagnóstico completo = Síntoma cliente (k6 p95/p99 + RPS + 5xx) + Telemetría servidor (Grafana CPU + DB pool/locks + Cache).",
    ],
    conceptRelationships: [
      "Pertenece al Cuadrante Q4 de ISTQB Cap. 5 (`istqb-ctfl-4`) y se integra como job nightly/pre-release en CI/CD (`qaa-m4`).",
    ],
    limitationsAndExceptions: [
      "Nunca ejecutes pruebas de Stress o Spike contra producción sin ventana aprobada, aislamiento de datos sintéticos y kill switch de tráfico.",
    ],
  },
  workedExamples: [
    {
      level: "basic",
      domain: "performance",
      scenario: "Definir un script k6 con thresholds estrictos que fallen el pipeline si se rompe el SLO.",
      reasoning:
        "Declaramos `thresholds` sobre `http_req_failed` y `http_req_duration` p95/p99.",
      solution:
        "`export const options = { thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<250', 'p(99)<600'] } };`",
    },
    {
      level: "intermediate",
      domain: "apis_microservices",
      scenario:
        "Configurar un Spike Test con `ramping-arrival-rate` para una campaña push masiva (de 50 RPS a 600 RPS en 30 segundos).",
      reasoning:
        "Usamos `ramping-arrival-rate` para no caer en coordinated omission si el catálogo se ralentiza durante el pico.",
      solution:
        "`scenarios: { push_spike: { executor: 'ramping-arrival-rate', startRate: 50, timeUnit: '1s', preAllocatedVUs: 100, maxVUs: 600, stages: [{ target: 50, duration: '1m' }, { target: 600, duration: '30s' }, { target: 600, duration: '2m' }, { target: 50, duration: '1m' }] } }`",
    },
    {
      level: "advanced",
      domain: "performance",
      scenario:
        "Durante el Spike Test a 600 RPS, k6 muestra p99 saltando de 220ms a 4.5s y 4% de HTTP 503, pero la CPU de los pods está apenas al 35%.",
      reasoning:
        "CPU baja + latencia disparada + 503 apunta a bloqueo de I/O o saturación de conexiones, no a falta de CPU de aplicación.",
      solution:
        "En Grafana cruzamos 3 paneles: (1) DB Connection Pool (vemos 100% de conexiones activas + cola de espera), (2) Slow Queries / DB Locks (lock en tabla `inventory`), y (3) Redis Hit Rate (caída por cache stampede). La causa raíz es cuello de botella en BD/caché, no escalar más pods de API.",
    },
  ],
  misconceptions: [
    {
      mistake: "Reportar solo 'average latency = 180ms' para aprobar el rendimiento de un checkout.",
      whyItHappens:
        "El promedio suaviza y esconde picos extremos en la cola.",
      incorrectExample:
        "El promedio fue 180ms, así que el checkout es rápido.",
      correctedExample:
        "Aunque el promedio sea 180ms, si p99 es 4.2s, el 1% de los checkouts en hora pico sufre timeouts y abandono. Reportar siempre p95 y p99.",
      examTrapNote:
        "Los SLOs de industria siempre se definen en percentiles (p95/p99), nunca solo en promedio.",
    },
    {
      mistake: "Usar `vus: 100` fijos pensando que genera una tasa constante de tráfico.",
      whyItHappens:
        "Se confunde concurrencia (usuarios esperando) con throughput real (RPS).",
      incorrectExample:
        "Corrimos 100 VUs y el sistema aguantó bien.",
      correctedExample:
        "Si la latencia sube de 100ms a 2s, 100 VUs pasan de generar 1,000 RPS a solo 50 RPS (Coordinated Omission). Usar `constant/ramping-arrival-rate` para fijar RPS reales.",
      examTrapNote:
        "Coordinated Omission es la distinción clave entre un tester junior y un Staff Performance Engineer.",
    },
  ],
  comparisonOrVisualMarkdown: `| Tipo de Prueba k6 | Duración / Forma | Qué descubre |
| :--- | :--- | :--- |
| **Smoke** | 1–5 VUs · 1–2 min | Errores de script, auth o entorno antes de cargar |
| **Load** | Tráfico pico esperado · 15–30 min | Cumplimiento de SLOs (p95/p99, error rate) |
| **Spike** | Salto brusco repentino (ej. push 500k) | Comportamiento de autoscaling, colas y rate limits |
| **Stress** | Rampa ascendente hasta quiebre | Capacidad máxima real y modo de degradación |
| **Soak** | Carga sostenida 4–12h | Memory leaks, fugas de conexiones DB, disco lleno |`,
  practicalApplication: {
    title: "Script k6 con `ramping-arrival-rate`, Thresholds y Paneles Grafana",
    environmentSetup:
      "k6 CLI instalado (`brew install k6` o Docker `grafana/k6`) contra un endpoint de staging/local.",
    prerequisites: [
      "k6 CLI operativo y endpoint de prueba.",
    ],
    commandsOrCode: `# Ejecutar k6 con resumen JSON y exit code automático por threshold
k6 run --summary-export=reports/k6-summary.json tests/perf/checkout-spike.js`,
    expectedOutputs:
      "Archivo `reports/k6-summary.json` con p95/p99, error rate y verificación de exit code != 0 al forzar un threshold estricto.",
    verificationSteps: [
      "Ejecuta primero el perfil Smoke (1–2 VUs) antes de correr el Spike.",
      "Verifica que si bajas temporalmente el threshold `p(95)<1`, k6 termina con exit code 99 (gate funcional).",
    ],
    troubleshooting: [
      "Si aparece `dropped_iterations` en k6: incrementa `maxVUs` o revisa si el servidor objetivo ya colapsó y dejó de responder.",
    ],
    deliverables: [
      "Diseño de Spike + Smoke test con `ramping-arrival-rate`, thresholds p95/p99 y los 3 paneles Grafana de correlación.",
    ],
  },
  progressiveExercises: [
    {
      tier: "beginner",
      assessmentRole: "formative_practice",
      prompt:
        "¿Qué tipo de prueba de performance (Smoke, Load, Spike, Stress o Soak) usarías para detectar una fuga de memoria (memory leak) lenta tras 6 horas de uso?",
      hint: "Busca la prueba de carga sostenida prolongada.",
      hiddenSolution: "Soak (Endurance) Testing.",
      specificFeedback:
        "Un Load test de 15 minutos rara vez hace visible un memory leak gradual; Soak sí lo expone.",
    },
    {
      tier: "intermediate",
      assessmentRole: "formative_practice",
      prompt:
        "Explica en 2 frases qué es Coordinated Omission y cómo `ramping-arrival-rate` en k6 la evita.",
      hint: "Contrasta cómo reaccionan VUs fijos vs. Arrival Rate cuando la latencia del backend se multiplica por 10.",
      hiddenSolution:
        "Coordinated Omission ocurre cuando VUs fijos esperan a que responda un servidor lento, reduciendo artificialmente las RPS enviadas y ocultando la saturación. `ramping-arrival-rate` inyecta nuevas iteraciones a la tasa RPS objetivo independientemente de la latencia del servidor.",
      specificFeedback:
        "Explicación precisa y directa de nivel Staff.",
    },
    {
      tier: "advanced",
      assessmentRole: "mastery_check",
      prompt:
        "Resuelve el escenario de la campaña push a 500,000 usuarios: (1) qué 2 tipos de prueba ejecutas primero, (2) por qué `ramping-arrival-rate`, (3) thresholds exactos en k6 y 3 paneles Grafana de backend.",
      hint: "Smoke → Spike; arrival-rate contra coordinated omission; p95/p99 + error rate; CPU/RAM, DB pool/locks, Redis/downstream.",
      hiddenSolution:
        "1) Smoke (validar script/entorno) seguido de Spike Test (simular ola súbita del push). 2) `ramping-arrival-rate` fija RPS reales sin frenar ante latencia (evita coordinated omission). 3) Thresholds: `http_req_failed: ['rate<0.01']`, `http_req_duration: ['p(95)<300', 'p(99)<800']`. Paneles Grafana: (a) CPU/RAM y autoscaling de pods, (b) DB connection pool + slow queries/locks, (c) Redis hit rate / latencia de pasarela de pagos.",
      specificFeedback:
        "Estrategia completa de Performance Engineering orientada a SLOs.",
    },
    {
      tier: "transfer",
      assessmentRole: "exam_simulation",
      prompt:
        "[Análisis Grafana] Durante una prueba de carga, p95 sube de 200ms a 3s, la CPU de la API está en 20%, pero el pool de conexiones de PostgreSQL está al 100% con 80 consultas en espera. ¿Escalar de 4 a 16 pods de API resolverá el problema?",
      hint: "Piensa qué pasa con las conexiones a PostgreSQL si multiplicas por 4 los pods de la API.",
      hiddenSolution:
        "No — empeorará el problema al abrir aún más conexiones contra un PostgreSQL ya saturado. La mitigación correcta es optimizar las consultas lentas/índices, introducir un connection pooler (PgBouncer), cachear lecturas calientes en Redis o escalar la base de datos.",
      specificFeedback:
        "Correlacionar k6 con Grafana evita decisiones costosas e inútiles de escalado.",
    },
  ],
  assessmentSeparation: {
    formativeCheck: "Selección de tipos de prueba y explicación de Coordinated Omission.",
    masteryEvaluation:
      "Diseño de campaña push 500k (Smoke+Spike, arrival-rate, thresholds, Grafana) con rúbrica >= 80%.",
    certificationSimulation:
      "Diagnóstico de cuello de botella en PostgreSQL vs. escalado de pods.",
  },
  consolidation: {
    essentialSummary: [
      "Siempre Smoke antes de Load/Spike/Stress/Soak.",
      "Usa `ramping-arrival-rate` para evitar Coordinated Omission y medir RPS reales.",
      "Thresholds en p95/p99 + `http_req_failed` convierten k6 en quality gate CI.",
      "Correlaciona k6 en Grafana con CPU, DB pool/locks y caché para hallar la causa raíz.",
    ],
    activeRecallQuestions: [
      "¿Por qué p95/p99 es superior al promedio para SLOs?",
      "¿Qué es Coordinated Omission?",
      "¿Qué 3 paneles de backend cruzas en Grafana cuando k6 muestra p99 alto?",
    ],
    srsCandidates: [
      {
        front: "k6 Performance: ¿Por qué usar `ramping-arrival-rate` en lugar de `vus` fijos?",
        back: "Porque fija RPS reales independientes de la latencia del servidor, evitando Coordinated Omission cuando el backend se ralentiza.",
      },
    ],
    connectionsToPrevious: [
      "Escala los contratos validados en `qaa-m2` hacia ingeniería de rendimiento bajo SLOs.",
    ],
    suggestedNextLessonId: "qaa-m4",
  },
  structuredResources: [
    {
      source: "Grafana k6 Official Documentation — Scenarios & Executors",
      author: "Grafana Labs",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 30,
      version: "0.5x",
      validatedAt: "2026-12-29",
      url: "https://grafana.com/docs/k6/latest/using-k6/scenarios/executors/",
      associatedActivity: "Comparar `ramping-vus` vs. `ramping-arrival-rate` y `thresholds`.",
      recommendationReason: "Documentación canónica oficial de k6.",
    },
    {
      source: "Grafana Observability & Dashboards",
      author: "Grafana Labs",
      resourceType: "documentation",
      authorityLevel: "official_standard",
      language: "en",
      estimatedMinutes: 20,
      version: "11.x",
      validatedAt: "2026-12-29",
      url: "https://grafana.com/docs/grafana/latest/",
      associatedActivity: "Diseñar un dashboard correlacionando métricas k6 con CPU y BD.",
      recommendationReason: "Estándar de observabilidad para performance engineering.",
    },
  ],
};
