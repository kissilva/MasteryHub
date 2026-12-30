import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const SYSTEMS_ARCH_DEEP_BATCH4B_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "sys-d7": {
    learningObjectiveId: "SYS-D7-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Stripe Engineering (Rate Limiters) & AWS Builders' Library (Load Shedding & Backpressure)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Un límite fijo de RPS parece suficiente hasta que un servicio downstream se vuelve 30x más lento: según la Ley de Little, la concurrencia en vuelo explota y los pods mueren por OOMKill aun debajo del límite de RPS.",
      problemItSolves:
        "Previene colapsos por saturación de memoria/pools mediante Rate Limiting atómico, Concurrency Limiting adaptativo, Bounded Queues y Priority Load Shedding.",
      prerequisites: [
        "Timeouts y Retry Budgets (`sys-d1`).",
        "Conceptos básicos de pools de conexiones y Redis.",
      ],
      expectedCompetencies: [
        "Comparar Fixed Window, Token Bucket, Sliding Window Log y Sliding Window Counter (evitando race conditions con Redis Lua).",
        "Explicar matemáticamente con la Ley de Little (`L = λ × W`) por qué el Rate Limiting por RPS falla ante degradación de latencia.",
        "Diseñar Concurrency Limiting, Bounded Queues, Priority Load Shedding y LIFO/CoDel con `503 + Retry-After`.",
      ],
    },
    foundations: {
      formalDefinition:
        "La protección contra sobrecarga combina control de tasa externa (Rate Limiting), control de peticiones en vuelo (Concurrency Limiting), colas acotadas (Backpressure) y descarte selectivo por criticidad (Priority Load Shedding) para preservar la disponibilidad del tráfico crítico bajo degradación.",
      pedagogicalExplanation:
        "Imagina un restaurante que deja entrar 20 personas por minuto (Rate Limit por RPS). Si comer tarda 10 minutos, siempre hay 200 personas sentadas y todo funciona. Pero si la cocina se atrasa y ahora cada plato tarda 60 minutos, aunque sigan entrando solo 15 personas por minuto (¡debajo del límite!), en una hora se acumulan 900 personas dentro hasta colapsar el salón (OOMKill). Por eso un buen restaurante no solo limita entradas por minuto: limita el **aforo simultáneo** (Concurrency Limit) y, si hay emergencia, prioriza pedidos críticos descartando rápido los secundarios.",
      analogyOrMentalModel:
        "Ley de Little (`L = λ × W`): Aforo en vuelo (`L`) = Ritmo de llegada (`λ`) × Tiempo de servicio (`W`). Si `W` sube 30x, `L` sube 30x aunque `λ` no cambie.",
      corePrinciples: [
        "Token Bucket (con Redis Lua atómico) es el estándar para cuotas públicas con burst controlado; Fixed Window sufre boundary bursts (2x).",
        "Rate Limit por RPS protege cuotas de negocio; Concurrency Limit protege la estabilidad física del servidor.",
        "Toda cola en memoria debe ser **acotada (bounded)**: una cola ilimitada bajo sobrecarga termina siempre en OOMKill y fallo en cascada.",
        "Priority Load Shedding descarta tráfico P2/P3 rápido con `503 + Retry-After` (<1ms CPU) para salvar el SLO de P0 (checkout/login).",
      ],
      bilingualTerminology: [
        {
          en: "Little's Law (L = λ × W)",
          es: "Ley de Little",
          definition:
            "Relación fundamental entre concurrencia en vuelo (`L`), tasa de llegada (`λ`) y latencia promedio (`W`).",
        },
        {
          en: "Priority Load Shedding",
          es: "Descarte de Carga por Prioridad",
          definition:
            "Rechazo intencional y rápido de tráfico de menor criticidad para proteger la salud del sistema y el tráfico P0.",
        },
        {
          en: "Backpressure & Bounded Queue",
          es: "Contrapresión y Cola Acotada",
          definition:
            "Propagación explícita de saturación hacia el productor mediante límites estrictos de cola y rechazo temprano (`429`/`503`).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Implementa Rate Limiting por cliente/tenant usando Token Bucket en Redis ejecutado con **script Lua atómico (`EVALSHA`)** devolviendo `429 Too Many Requests`, `X-RateLimit-Remaining` y `Retry-After`.",
        "2. Configura fail-open con cuota local conservadora por pod si Redis se degrada para evitar que Redis se vuelva SPOF.",
        "3. Añade un **Concurrency Limiter** por instancia (`maxInFlight` fijo o adaptativo AIMD/Vegas) calculado con `L = λ × W` y el tamaño real de tu pool de DB/threads.",
        "4. Reemplaza cualquier cola ilimitada por **bounded queues** verificando deadlines antes de procesar (CoDel/LIFO en sobrecarga para no procesar requests que el cliente ya canceló).",
        "5. Clasifica rutas por criticidad (`P0: checkout/auth`, `P1: catálogo`, `P2: reportes/exports`) y activa Priority Load Shedding devolviendo `503 Service Unavailable` + `Retry-After` a P2 cuando `pool_wait_ms` o concurrencia superan el 80%.",
      ],
      internalMechanisms:
        "En una cola FIFO saturada, cada request espera tanto que vence el timeout del cliente antes de ejecutarse, produciendo 100% de trabajo útil desperdiciado (goodput = 0%). Con LIFO o verificación de deadline, los requests más frescos sí se completan antes del timeout.",
      formulasOrRules: [
        "L = λ × W  (ej. 1,200 RPS × 0.04s = 48 en vuelo vs. 1,200 RPS × 1.5s = 1,800 en vuelo!)",
        "429 Too Many Requests = cuota de cliente excedida | 503 Service Unavailable = sobrecarga/shedding del servidor",
      ],
      conceptRelationships: [
        "Complementa los Retry Budgets del cliente (`sys-d1`) y protege la base de datos y caché (`sys-d3`, `sys-d5`).",
      ],
      limitationsAndExceptions: [
        "Un Concurrency Limiter mal calibrado (demasiado bajo) rechaza tráfico sano durante micro-ráfagas legítimas; valídalo siempre con pruebas de carga (`k6`) midiendo goodput y p99.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "apis_microservices",
        scenario:
          "Un rate limiter Fixed Window de 100 req/min permite 200 req en 2 segundos (100 a las 12:00:59 y 100 a las 12:01:00).",
        reasoning:
          "El boundary burst bug permite 2x el límite en el cruce de ventana.",
        solution:
          "Migrar a Token Bucket (o Sliding Window Counter `O(1)` memoria) ejecutado atómicamente vía Lua script en Redis.",
      },
      {
        level: "intermediate",
        domain: "performance",
        scenario:
          "API con límite de 2,000 RPS sufre OOMKill a 1,200 RPS cuando un proveedor antifraude pasa de 40ms a 1,500ms.",
        reasoning:
          "Por la Ley de Little, `L = 1,200 × 0.04 = 48` en vuelo normal, pero al subir `W` a `1.5s`, `L` salta a `1,800` requests simultáneos en vuelo (37.5x más memoria/sockets).",
        solution:
          "Añadir Concurrency Limiter por pod (`maxInFlight`), bounded queue, timeout estricto al proveedor antifraude y Priority Load Shedding devolviendo `503 + Retry-After` al tráfico no crítico.",
      },
      {
        level: "advanced",
        domain: "banking_fintech",
        scenario:
          "Durante degradación de PostgreSQL por reportes pesados (`pool_wait_ms > 40ms`), el checkout empieza a dar 504.",
        reasoning:
          "Tráfico de reportes (P2) compite por el mismo pool que checkout (P0).",
        solution:
          "Separar pools/bulkheads por prioridad y activar Priority Load Shedding en el gateway: al detectar `pool_wait_ms > 40ms`, sheddea 100% de P2 con `503` y reserva 70% de capacidad para P0.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que un Rate Limit por RPS protege contra OOMKill y saturación de threads.",
        whyItHappens:
          "Se asume que la latencia del downstream es constante.",
        incorrectExample:
          "Fijar `2,000 RPS` y no limitar concurrencia en vuelo cuando un servicio externo tarda 2 segundos.",
        correctedExample:
          "Combinar Rate Limit por tenant (`429`) con Concurrency Limit por servicio (`503`) aplicando la Ley de Little.",
      },
      {
        mistake: "Hacer `GET` + cálculo en Node + `SET` en Redis para implementar Token Bucket.",
        whyItHappens:
          "Parece más simple que escribir un script Lua.",
        incorrectExample:
          "Bajo 500 RPS concurrentes en 12 pods, múltiples pods leen el mismo saldo y dejan pasar 3x el límite.",
        correctedExample:
          "Ejecutar la lectura, refill y decremento en un único script Lua (`EVALSHA`) atómico en Redis.",
      },
    ],
    comparisonOrVisualMarkdown: `| Mecanismo | Qué protege | Código HTTP | Memoria / Complejidad |
| :--- | :--- | :--- | :--- |
| **Token Bucket (Redis Lua)** | Cuota de negocio por cliente/tenant | \`429\` + \`Retry-After\` | \`O(1)\` por clave, 1 RTT atómico |
| **Sliding Window Log** | Precisión exacta sin boundary burst | \`429\` | \`O(N)\` por usuario (caro a alto RPS) |
| **Concurrency Limiter** | Estabilidad física (RAM/pools) ante latencia | \`503\` + \`Retry-After\` | \`O(1)\` local por pod (sin RTT) |
| **Priority Load Shedding** | SLO de tráfico crítico (P0) bajo sobrecarga | \`503\` a P2/P3 | Costo <1ms CPU por rechazo rápido |`,
    practicalApplication: {
      title: "Token Bucket Atómico en Redis Lua + Concurrency Shedding con `k6`",
      environmentSetup: "Redis + Node.js/Fastify + `k6` (100 VUs durante 30s).",
      prerequisites: ["Endpoint `/work?ms=500` simulando downstream lento"],
      commandsOrCode: `let inFlight = 0;
const MAX_IN_FLIGHT = 20;
app.addHook("onRequest", async (req, reply) => {
  if (inFlight >= MAX_IN_FLIGHT) {
    return reply.code(503).header("Retry-After", "2").send({ error: "OVERLOADED" });
  }
  inFlight++;
});`,
      expectedOutputs:
        "Bajo 100 VUs, el servicio mantiene p99 estable (~520ms) y memoria plana en lugar de crecer hasta OOMKill.",
      verificationSteps: [
        "Confirmar que `inFlight` siempre se decrementa en `onResponse`/`onError` para evitar fugas de contador.",
      ],
      troubleshooting: [
        "Si un cliente ignora `Retry-After` y reintenta en bucle al recibir `503`, aplica rate limiting de borde por IP/API key antes del gateway.",
      ],
      deliverables: [
        "Script Lua Token Bucket + middleware de concurrency shedding + comparativa `k6` antes/después.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Cuándo debes responder `429 Too Many Requests` frente a `503 Service Unavailable`?",
        hint: "Distingue culpa del cliente (cuota) vs. estado del servidor (sobrecarga).",
        hiddenSolution:
          "`429` cuando un cliente específico excedió su cuota de rate limit; `503` (idealmente con `Retry-After`) cuando el servidor está descartando carga (load shedding) o un downstream está sobrecargado.",
        specificFeedback: "Usar el código HTTP correcto permite a clientes y observabilidad distinguir abuso de saturación.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Aplica la Ley de Little: un servicio recibe 1,200 RPS y su latencia sube de 40ms a 1,500ms. ¿Cuántas peticiones simultáneas en vuelo tenía antes y cuántas tendrá ahora?",
        hint: "Convierte ms a segundos: `0.04s` y `1.5s`.",
        hiddenSolution:
          "Antes: `L = 1,200 × 0.04 = 48` peticiones simultáneas. Ahora: `L = 1,200 × 1.5 = 1,800` peticiones simultáneas (37.5x más concurrencia en vuelo, agotando memoria y pools).",
        specificFeedback: "Esa multiplicación explica exactamente por qué los límites de RPS fallan ante latencia.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña la estrategia completa (Concurrency Limiting, Bounded Queues y Priority Load Shedding) para evitar OOMKill cuando el antifraude externo pasa a 1,500ms.",
        hint: "Incluye códigos HTTP, headers, bulkheads y manejo de deadlines.",
        hiddenSolution:
          "1) Concurrency Limiter por pod calibrado a capacidad real del pool (ej. AIMD); 2) Bounded queue pequeña con deadline check (CoDel/LIFO) para no procesar requests ya expirados; 3) Clasificación P0/P1/P2 descartando P2/P1 primero con `503 Service Unavailable` + `Retry-After` y `429` para abusos por cuota; 4) Timeout estricto + circuit breaker hacia el proveedor antifraude.",
        specificFeedback: "Preserva goodput de negocio crítico incluso durante degradaciones externas severas.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Operación Resiliente] Tu Rate Limiter centralizado en Redis se cae durante 5 minutos. ¿Debería tu API Gateway hacer fail-closed (bloquear todo) o fail-open, y cómo evitas quedar desprotegido?",
        hint: "Piensa en disponibilidad del producto vs. protección básica.",
        hiddenSolution:
          "Para la mayoría de APIs de negocio debe hacer **fail-open** respecto a Redis (no tirar el 100% del tráfico legítimo por una caída del rate limiter), activando automáticamente un **fallback de Token Bucket local en memoria por pod** con cuota conservadora hasta que Redis se recupere.",
        specificFeedback: "Evita que el propio mecanismo de protección se convierta en un SPOF.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Ley de Little, códigos 429 vs. 503 y atomicidad Lua en Redis.",
      masteryEvaluation: "Escenario de OOMKill con proveedor antifraude a 1,500ms (`sys-d7`).",
      certificationSimulation: "Política fail-open con fallback local ante caída de Redis.",
    },
    consolidation: {
      essentialSummary: [
        "Aplica Token Bucket atómico (Redis Lua) para cuotas (`429`) y Concurrency Limiting para estabilidad física (`503`).",
        "Por la Ley de Little (`L = λ × W`), un aumento de latencia dispara concurrencia en vuelo aunque el RPS baje.",
        "Usa siempre bounded queues, deadline checks y Priority Load Shedding para proteger P0.",
      ],
      activeRecallQuestions: [
        "¿Por qué Fixed Window Counter permite hasta 2x el límite en el borde de ventana?",
        "¿Qué ocurre con el goodput en una cola FIFO sobrecargada vs. LIFO con deadline check?",
        "¿Por qué toda cola en memoria debe ser acotada (bounded)?",
      ],
      srsCandidates: [
        {
          front: "D7 Sistemas: ¿Por qué un Rate Limit por RPS no impide OOMKill cuando un downstream se vuelve lento?",
          back: "Por la Ley de Little (`L = λ × W`): aunque `λ` (RPS) esté bajo el límite, si `W` (latencia) sube 30x, la concurrencia en vuelo `L` sube 30x agotando RAM y pools; se requiere Concurrency Limiting.",
        },
      ],
      connectionsToPrevious: [
        "Complementa el backoff del cliente (`sys-d1`) y prepara contratos evolutivos de APIs en `sys-d8`.",
      ],
      suggestedNextLessonId: "sys-d8",
    },
    structuredResources: [
      {
        source: "Stripe Engineering — Scaling your API with rate limiters",
        author: "Stripe Engineering",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://stripe.com/blog/rate-limiters",
        associatedActivity: "Contrastarlo con los 4 limitadores en producción (request, concurrent, fleet usage, worker utilization).",
        recommendationReason: "Referencia industrial clásica sobre rate limiters y load shedding.",
      },
      {
        source: "AWS Builders' Library — Using load shedding to avoid overload",
        author: "David Yanacek / AWS",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/",
        associatedActivity: "Estudiar priorización de tráfico, LIFO y descarte temprano.",
        recommendationReason: "Guía práctica oficial de ingeniería de confiabilidad ante sobrecarga.",
      },
    ],
  },

  "sys-d8": {
    learningObjectiveId: "SYS-D8-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Google API Design Guide & Pact Consumer-Driven Contract Testing",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En apps móviles conviven 6 a 18 meses de versiones antiguas simultáneamente. Un cambio aparentemente inofensivo (cambiar un tipo de dato o añadir un valor a un enum estricto) puede crashear al 15% de tu base instalada en minutos.",
      problemItSolves:
        "Permite evolucionar APIs con zero-downtime mediante Expand-Contract, BFFs, paginación por cursor y detección automática de breaking changes en CI.",
      prerequisites: [
        "Diseño REST/JSON y nociones de CI/CD.",
      ],
      expectedCompetencies: [
        "Ejecutar migraciones de esquema zero-downtime con el patrón Expand-Contract y negociación de capacidades para enums.",
        "Elegir entre REST, GraphQL (DataLoader + Persisted Queries + depth limits) y gRPC/BFF para redes móviles.",
        "Migrar de offset pagination a cursor/keyset pagination y bloquear breaking changes en CI con `oasdiff`/`buf breaking`/Pact.",
      ],
    },
    foundations: {
      formalDefinition:
        "El diseño evolutivo de APIs garantiza compatibilidad hacia atrás (backward compatibility) frente a clientes heterogéneos mediante cambios aditivos (Expand-Contract), lectores tolerantes (Tolerant Reader), paginación estable por cursor y verificación contractual automatizada en CI.",
      pedagogicalExplanation:
        "Cambiar el formato de un enchufe en toda una ciudad de golpe deja a medio mundo sin luz. Con Expand-Contract, primero instalas el enchufe nuevo **al lado** del viejo (Expand), migras poco a poco los aparatos midiendo cuántos siguen usando el viejo (Migrate), y solo retiras el viejo cuando casi nadie lo usa (Contract). En móvil eso es ley de vida porque no puedes obligar a todos los teléfonos a actualizarse hoy.",
      analogyOrMentalModel:
        "Expand-Contract = puente paralelo nuevo abierto mientras el puente viejo sigue operando hasta que el tráfico viejo baja de 0.1%.",
      corePrinciples: [
        "Prohibido mutar o eliminar campos in-place: usa siempre Expand → Migrate (medido con `X-App-Version`) → Contract.",
        "Los enums en clientes tipados (Swift/Kotlin) son breaking changes ocultos salvo que implementen `unknown` fallback o negociación vía `X-Client-Capabilities`.",
        "Cursor/Keyset pagination (`O(1)` vía índice) supera a `OFFSET` (`O(N)` lento y propenso a duplicados/saltos).",
        "Un BFF móvil agrega llamadas internas por gRPC en 1 solo RTT celular; automatiza contract testing con `oasdiff`, `buf breaking` y Pact.",
      ],
      bilingualTerminology: [
        {
          en: "Expand-Contract Pattern",
          es: "Patrón Expandir-Contraer",
          definition:
            "Evolución en 3 fases: añadir nuevo contrato en paralelo, migrar consumidores y retirar el legado solo al extinguirse su uso.",
        },
        {
          en: "Tolerant Reader",
          es: "Lector Tolerante",
          definition:
            "Cliente diseñado para ignorar campos desconocidos y mapear valores de enum desconocidos a un caso `UNKNOWN` sin crashear.",
        },
        {
          en: "Keyset / Cursor Pagination",
          es: "Paginación por Cursor",
          definition:
            "Paginación basada en un puntero opaco `(created_at, id)` que evita el escaneo lineal de `OFFSET` y los saltos al insertar filas.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Para migrar `price: number` a `{ amount_cents: int, currency: string }`: añade el campo nuevo `money: { amount_cents, currency }` manteniendo `price` calculado en paralelo (Expand).",
        "2. Para migrar `GET /v1/feed?page=50` a cursor: soporta ambos parámetros (`cursor` preferido, `page` legacy con límite máximo y header `Deprecation`) devolviendo `next_cursor` opaco en base64.",
        "3. Para añadir un nuevo estado a un enum sin crashear apps viejas: lee `X-App-Version` o `X-Client-Capabilities` y mapea el estado nuevo al estado compatible más cercano (ej. `PAYMENT_PENDING_3DS -> PENDING`) para clientes legacy.",
        "4. Integra `oasdiff breaking` (OpenAPI) o `buf breaking` (Protobuf) y Pact en CI como gate bloqueante de PR.",
        "5. Monitorea uso por `X-App-Version` en métricas (baja cardinalidad por versión mayor/menor) antes de ejecutar la fase Contract.",
      ],
      internalMechanisms:
        "En SQL, `OFFSET 100000 LIMIT 20` obliga al motor a leer y descartar 100,020 filas; con keyset (`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`) el B-Tree salta directo al punto exacto en `O(log N)`.",
      formulasOrRules: [
        "Safe Change = Aditivo + Opcional + Tolerant Reader | Breaking Change = Eliminar / Renombrar / Cambiar tipo / Enum sin fallback",
      ],
      conceptRelationships: [
        "Se apoya en los índices compuestos ESR de `sys-d3` para Keyset Pagination y en la seguridad de transporte móvil de `sys-d10`.",
      ],
      limitationsAndExceptions: [
        "Cursor pagination no permite saltar arbitrariamente a 'página 47', solo avanzar/retroceder; en feeds móviles infinitos ese trade-off es totalmente aceptable.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "mobile_android_ios",
        scenario:
          "Añadir `PAYMENT_PENDING_3DS` al enum `order.status` crashea al 18% de usuarios en iOS v3.2 cuyo `enum` Swift no tiene caso `unknown`.",
        reasoning:
          "Agregar valores a un enum cerrado es un breaking change real para clientes tipados.",
        solution:
          "En backend, negociar capacidades (`X-Client-Capabilities: 3ds_status`) mapeando a `PENDING` para versiones antiguas; en futuras versiones móviles exigir caso `unknown(String)`.",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Migrar `price: number` a `{ amount_cents, currency }` y `page=50` a cursor con 6 versiones móviles activas (12% del revenue en la más vieja).",
        reasoning:
          "Romper el 12% del revenue es inaceptable; Expand-Contract permite coexistencia limpia.",
        solution:
          "Expand: devolver `price` + `money: { amount_cents, currency }` y aceptar `cursor` o `page` con `next_cursor`. Migrate: nuevas apps consumen `money` + `cursor` y se mide telemetría. Contract: retirar `price`/`page` cuando tráfico legacy < 0.1% o tras force-update.",
      },
      {
        level: "advanced",
        domain: "mobile_android_ios",
        scenario:
          "Home móvil hace 6 llamadas REST independientes tardando 1,450ms p95 en 4G.",
        reasoning:
          "Múltiples round-trips sobre 4G dominan la latencia percibida y agotan batería.",
        solution:
          "Introducir un BFF móvil que llama a los microservicios en paralelo vía gRPC (<40ms intra-VPC), proyecta solo campos visibles y devuelve 1 respuesta comprimida con Brotli (p95 baja a ~320ms).",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que añadir un nuevo valor a un enum nunca es un breaking change.",
        whyItHappens:
          "En JavaScript/Python sin validación estricta suele pasar desapercibido.",
        incorrectExample:
          "Agregar un nuevo estado de pago al enum y desplegar sin revisar apps iOS/Android en producción.",
        correctedExample:
          "Tratar nuevos valores de enum como potencial breaking change hasta confirmar Tolerant Reader o capability negotiation.",
      },
      {
        mistake: "Adoptar GraphQL público sin límites de profundidad/complejidad ni DataLoader.",
        whyItHappens:
          "Se ve solo la comodidad del frontend para pedir campos.",
        incorrectExample:
          "Un atacante envía una query recursiva de 12 niveles generando un DoS por N+1 queries en DB.",
        correctedExample:
          "Imponer Persisted Queries, límites de profundidad/complejidad y batching con DataLoader.",
      },
    ],
    comparisonOrVisualMarkdown: `| Estilo API | Fortaleza Principal | Riesgo Clásico | Uso Óptimo |
| :--- | :--- | :--- | :--- |
| **REST + OpenAPI** | Caché HTTP nativa, simplicidad, tooling maduro | Over/under-fetching en pantallas complejas | APIs públicas y CRUD estable |
| **gRPC (Protobuf)** | Binario rápido, HTTP/2, contrato estricto | Menos amigable directo desde navegador | Comunicación interna servicio-a-servicio |
| **GraphQL** | Flexibilidad de consulta por pantalla | N+1, query depth DoS, pierde caché HTTP | Clientes complejos con Persisted Queries + DataLoader |
| **BFF Móvil** | 1 RTT optimizado para 4G/5G | Acoplamiento si duplica lógica de negocio | Agregación ligera dedicada a apps móviles |`,
    practicalApplication: {
      title: "Gate CI Anti-Breaking-Changes con `oasdiff` y Expand-Contract",
      environmentSetup: "OpenAPI 3.1 + `oasdiff` CLI en GitHub Actions.",
      prerequisites: ["`openapi-v1.yaml` y `openapi-v2.yaml`"],
      commandsOrCode: `# Fallar el PR automáticamente si existe cualquier breaking change
oasdiff breaking openapi-v1.yaml openapi-v2.yaml --fail-on ERR`,
      expectedOutputs:
        "Exit code != 0 ante cambio de tipo o eliminación de campo; exit code 0 tras aplicar Expand-Contract.",
      verificationSteps: [
        "Cambiar `amount` de `integer` a `string` en `openapi-v2.yaml` y verificar que `oasdiff` bloquea el PR.",
      ],
      troubleshooting: [
        "Recuerda activar la regla de detección de nuevos valores de enum en `oasdiff` cuando sirvas a apps iOS/Android con deserializadores estrictos.",
      ],
      deliverables: [
        "Specs OpenAPI v1/v2 + job de CI bloqueante con `oasdiff`.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué `OFFSET 100000` degrada el rendimiento y provoca elementos duplicados en un feed móvil?",
        hint: "Piensa en cuántas filas lee el motor y qué pasa si entra una publicación nueva arriba.",
        hiddenSolution:
          "El motor escanea y descarta 100,000 filas (`O(N)`) y, si se insertan nuevos ítems mientras el usuario pagina, las filas se desplazan hacia abajo causando duplicados entre páginas. Cursor/Keyset pagination resuelve ambos problemas en `O(log N)`.",
        specificFeedback: "Keyset pagination es obligatoria en feeds profundos.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué dos protecciones obligatorias necesita un endpoint GraphQL público para evitar DoS?",
        hint: "Piensa en queries profundamente anidadas y queries repetidas a DB.",
        hiddenSolution:
          "1) Límites de profundidad y complejidad de query (o Persisted Queries allowlisted); 2) DataLoader para agrupar (batch) y cachear por request evitando el problema N+1.",
        specificFeedback: "Sin estas defensas, GraphQL expone un vector DoS trivial.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña el plan zero-downtime para migrar `price: number` → `{ amount_cents, currency }`, pasar `page=50` a cursor y añadir un valor de enum sin romper 6 versiones móviles activas.",
        hint: "Aplica Expand-Contract, dual-parameter pagination, capability negotiation y CI contract checks.",
        hiddenSolution:
          "1) Expand-Contract: devolver `price` y `money: { amount_cents, currency }` en paralelo; 2) Paginación dual: soportar `cursor` (preferido) y `page` con `next_cursor` + header `Deprecation`; 3) Enum: mapear el nuevo estado a un valor compatible cuando falte `X-Client-Capabilities`; 4) CI: `oasdiff breaking` + Pact bloqueando PRs; 5) Contract solo cuando `X-App-Version` legacy baje del umbral acordado.",
        specificFeedback: "Plan completo de evolución segura para flotas móviles.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Contrato Protobuf/gRPC] Un ingeniero elimina el campo `3: string legacy_code` en un `.proto` y reutiliza el número de campo `3` para `int64 tax_cents`. ¿Qué falla en producción aunque ambos servicios compilen?",
        hint: "Protobuf identifica campos en el cable por su número de tag, no por su nombre.",
        hiddenSolution:
          "Los clientes viejos envían un `string` en el tag `3` y el servidor nuevo intenta decodificarlo como `int64` (corrupción de datos o error de deserialización). Regla Protobuf: jamás reutilizar field numbers borrados; marcarlos explícitamente con `reserved 3;` y validar con `buf breaking` en CI.",
        specificFeedback: "En Protobuf, `reserved` es obligatorio al retirar campos.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cursor vs. offset, GraphQL DoS y Tolerant Reader.",
      masteryEvaluation: "Plan zero-downtime de evolución API con 6 versiones móviles activas (`sys-d8`).",
      certificationSimulation: "Detección de corrupción de contrato al reutilizar field numbers en Protobuf.",
    },
    consolidation: {
      essentialSummary: [
        "Evoluciona APIs móviles siempre con Expand-Contract y telemetría por `X-App-Version`.",
        "Protege enums con Tolerant Reader (`unknown`) y capability negotiation; usa Cursor Pagination en feeds.",
        "Bloquea breaking changes automáticamente en CI con `oasdiff`, `buf breaking` y Pact.",
      ],
      activeRecallQuestions: [
        "¿Cuáles son las 3 fases del patrón Expand-Contract?",
        "¿Por qué añadir un valor a un enum puede crashear una app iOS/Android?",
        "¿Qué problema resuelve un BFF móvil frente a llamar 6 microservicios desde 4G?",
      ],
      srsCandidates: [
        {
          front: "D8 Sistemas: ¿Por qué añadir un nuevo valor a un enum puede ser un breaking change en apps móviles?",
          back: "Porque clientes tipados (Swift/Kotlin) sin caso `unknown` (Tolerant Reader) lanzan excepción de deserialización; se mitiga negociando capacidades vía header para versiones legacy.",
        },
      ],
      connectionsToPrevious: [
        "Cierra el Tier 2 (`sys-d5` a `sys-d8`) y abre Seguridad Móvil OWASP MASVS en `sys-d9`.",
      ],
      suggestedNextLessonId: "sys-d9",
    },
    structuredResources: [
      {
        source: "Google API Design Guide",
        author: "Google Cloud",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://cloud.google.com/apis/design",
        associatedActivity: "Revisar estándares de versionado, paginación y evolución backward-compatible.",
        recommendationReason: "Guía industrial de referencia para diseño de APIs a escala.",
      },
      {
        source: "Pact — Consumer-Driven Contract Testing",
        author: "Pact Foundation",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "v4",
        validatedAt: "2026-12-30",
        url: "https://docs.pact.io/",
        associatedActivity: "Estudiar verificación de contratos consumidor-proveedor en CI.",
        recommendationReason: "Estándar abierto de contract testing para microservicios y clientes móviles.",
      },
    ],
  },

  "sys-d9": {
    learningObjectiveId: "SYS-D9-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "OWASP MASVS v2 (MASVS-STORAGE, MASVS-CRYPTO, MASVS-AUTH) & OWASP MASTG",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En apps fintech y bancarias móviles, guardar tokens en AsyncStorage/SharedPreferences, validar biometría con un booleano local o filtrar headers `Authorization` en Crashlytics son vulnerabilidades críticas triviales de explotar con Frida o backups.",
      problemItSolves:
        "Establece almacenamiento respaldado por hardware (Secure Enclave / Keystore StrongBox), biometría ligada criptográficamente y prevención de fugas colaterales.",
      prerequisites: [
        "Conceptos básicos de JWT, refresh tokens y arquitectura móvil iOS/Android.",
      ],
      expectedCompetencies: [
        "Almacenar secretos en iOS Keychain (`ThisDeviceOnly`) y Android Keystore (TEE/StrongBox) eliminando texto plano.",
        "Implementar biometría criptográfica (`CryptoObject` / `SecAccessControl`) inmune a bypass booleano con Frida.",
        "Eliminar fugas colaterales en backups (iCloud/AutoBackup), app switcher snapshots, portapapeles y Crashlytics/Sentry.",
      ],
    },
    foundations: {
      formalDefinition:
        "OWASP MASVS-STORAGE y MASVS-CRYPTO definen los controles obligatorios para garantizar que ningún dato sensible o credencial persista en texto plano, que las claves criptográficas residan en hardware aislado no exportable y que la autenticación biométrica esté ligada criptográficamente al desbloqueo de claves.",
      pedagogicalExplanation:
        "Guardar un refresh token en `SharedPreferences` o `UserDefaults` es como pegar la llave de tu casa debajo del tapete. Y poner FaceID que solo devuelve `true/false` para dejar pasar al usuario es como poner un guardia de cartón: con Frida un atacante le cambia el resultado a `true` en 3 segundos. La forma real es guardar la llave dentro de una caja fuerte de hardware (Secure Enclave / Android Keystore) cuya cerradura física solo se abre al verificar la huella o el rostro (`CryptoObject` / `SecAccessControl`).",
      analogyOrMentalModel:
        "Biometría booleana = letrero que pregunta '¿eres tú?'; Biometría criptográfica = llave física en hardware que solo descifra el token cuando el chip biométrico firma el desbloqueo.",
      corePrinciples: [
        "Cero secretos en `SharedPreferences`, `UserDefaults`, `AsyncStorage` o SQLite sin cifrar.",
        "iOS: Keychain con `kSecAttrAccessibleWhenUnlockedThisDeviceOnly` + `SecAccessControl`. Android: Keystore (TEE/StrongBox) con clave no exportable.",
        "Biometría real = `CryptoObject` (Android) / Keychain ACL (iOS), jamás `if (biometricSuccess)`.",
        "Bloquear fugas colaterales: excluir de backups (`allowBackup=false`), ocultar pantalla en app switcher (`FLAG_SECURE`), limpiar portapapeles y redactar headers `Authorization` en logs/Crashlytics.",
      ],
      bilingualTerminology: [
        {
          en: "Hardware-Backed Keystore / Secure Enclave",
          es: "Almacén de Claves Respaldado por Hardware",
          definition:
            "Coprocesador seguro (iOS Secure Enclave / Android TEE-StrongBox) que genera y usa claves criptográficas sin exponerlas al sistema operativo.",
        },
        {
          en: "Cryptographic Biometric Binding",
          es: "Vinculación Biométrica Criptográfica",
          definition:
            "Mecanismo donde la autenticación biométrica desbloquea una clave en hardware (`CryptoObject` / `SecAccessControl`) en lugar de devolver un simple booleano.",
        },
        {
          en: "Side-Channel / Collateral Data Leakage",
          es: "Fuga Colateral de Datos",
          definition:
            "Exposición involuntaria de secretos en logs, Crashlytics, backups en la nube, caché de teclado o capturas del app switcher.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Migra tokens y secretos fuera de `AsyncStorage`/`SharedPreferences`/`UserDefaults` hacia Keychain (`kSecAttrAccessibleWhenUnlockedThisDeviceOnly`) en iOS y Android Keystore + Encrypted storage respaldado por clave hardware no exportable.",
        "2. Sustituye el callback booleano de FaceID/huella por autenticación ligada a clave (`SecAccessControl` en iOS; `BiometricPrompt` + `CryptoObject` en Android) que descifra el token o firma un challenge del servidor.",
        "3. Configura rotación de refresh tokens en backend con detección de reuso (si un token revocado se reenvía, revoca toda la familia de sesión).",
        "4. Elimina fugas colaterales: `android:allowBackup=\"false\"` (o reglas de exclusión), `FLAG_SECURE` / vista de privacidad en background en iOS, y un interceptor global de redacción (scrubbing) que elimine `Authorization`, cookies y PII antes de enviar eventos a Crashlytics/Sentry.",
      ],
      internalMechanisms:
        "Con Frida (`Interceptor.replace` / hooking de `BiometricPrompt.AuthenticationCallback`), un atacante intercepta el método `onAuthenticationSucceeded` en memoria y lo invoca directamente sin biometría; si el token está cifrado con una clave Keystore que requiere autenticación del TEE (`setUserAuthenticationRequired(true)`), llamar al callback sin pasar por el hardware falla al intentar descifrar.",
      formulasOrRules: [
        "iOS: kSecAttrAccessibleWhenUnlockedThisDeviceOnly (bloquea migración a iCloud Backup y acceso con pantalla bloqueada)",
        "Android: setUserAuthenticationRequired(true) + BiometricPrompt.CryptoObject",
      ],
      conceptRelationships: [
        "Primer pilar de OWASP MASVS; se complementa con seguridad de red/OAuth2 en `sys-d10` y atestación en `sys-d11`.",
      ],
      limitationsAndExceptions: [
        "Si un dispositivo Android muy antiguo no tiene StrongBox, haz fallback controlado a TEE y registra la señal en telemetría de riesgo; nunca hagas fallback silencioso a texto plano.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "security",
        scenario:
          "Refresh token guardado en `AsyncStorage` / `SharedPreferences` en una app fintech.",
        reasoning:
          "Accesible en texto plano mediante backups, dispositivo rooteado o acceso físico (viola MASVS-STORAGE-1).",
        solution:
          "Migrar a iOS Keychain (`ThisDeviceOnly`) y Android Keystore (TEE/StrongBox) con rotación de refresh tokens y detección de reuso en backend.",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "Login con FaceID/huella verifica un `boolean` local (`if (biometricOk) readToken()`).",
        reasoning:
          "Bypass trivial en segundos con Frida/Objection sin tocar el sensor biométrico (viola MASVS-AUTH-2).",
        solution:
          "Vincular la biometría a una clave criptográfica no exportable (`SecAccessControl` / `CryptoObject`) que descifra el token o firma un challenge de sesión.",
      },
      {
        level: "advanced",
        domain: "security",
        scenario:
          "Headers `Authorization: Bearer ...` se registran en logs de debug que suben a Crashlytics/Sentry en producción.",
        reasoning:
          "Exfiltra credenciales activas a un sistema de telemetría de terceros accesible por personal interno o brechas (viola MASVS-STORAGE-2).",
        solution:
          "Deshabilitar HTTP body/header logging en builds release, implementar scrubber determinista en el SDK de Crashlytics/Sentry (redacción de `Authorization`, `Cookie`, `Set-Cookie`, PII) y agregar test automatizado en CI que verifique 0 secretos en logs.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que `AsyncStorage` en React Native o `UserDefaults` en iOS son seguros porque 'están en el sandbox de la app'.",
        whyItHappens:
          "Se confunde aislamiento de sandbox entre apps con cifrado respaldado por hardware.",
        incorrectExample:
          "Guardar refresh tokens en `AsyncStorage` o `UserDefaults` en una app financiera.",
        correctedExample:
          "Usar exclusivamente Keychain (`ThisDeviceOnly`) y Android Keystore respaldado por hardware.",
      },
      {
        mistake: "Usar `kSecAttrAccessibleAlways` o incluir tokens en iCloud Backup / Android AutoBackup.",
        whyItHappens:
          "Para evitar que el usuario vuelva a iniciar sesión al cambiar de teléfono.",
        incorrectExample:
          "Permitir que el refresh token se respalde en iCloud o Google Drive.",
        correctedExample:
          "Usar `kSecAttrAccessibleWhenUnlockedThisDeviceOnly` y excluir credenciales de cualquier backup en la nube.",
      },
    ],
    comparisonOrVisualMarkdown: `| Control MASVS | Implementación Insegura | Implementación Segura (MASVS v2) |
| :--- | :--- | :--- |
| **Almacenamiento de Tokens** | \`SharedPreferences\` / \`UserDefaults\` / \`AsyncStorage\` | iOS Keychain (\`ThisDeviceOnly\`) / Android Keystore (TEE/StrongBox) |
| **Autenticación Biométrica** | Callback booleano \`if (ok) login()\` | \`SecAccessControl\` (iOS) / \`BiometricPrompt + CryptoObject\` (Android) |
| **Logs & Crash Reporting** | Logging de headers \`Authorization\` | Scrubber determinista + logging HTTP desactivado en release |
| **Backups & Snapshots** | iCloud/AutoBackup activos + screenshot visible | Exclusión de backups + \`FLAG_SECURE\` / privacy overlay |`,
    practicalApplication: {
      title: "Checklist de Auditoría MASVS-STORAGE/AUTH + Scrubber de Logs",
      environmentSetup: "Proyecto móvil iOS/Android o React Native + MobSF / pruebas unitarias de redacción.",
      prerequisites: ["Interceptor HTTP y configuración de Crashlytics/Sentry"],
      commandsOrCode: `const REDACTED_HEADERS = new Set(["authorization", "cookie", "set-cookie", "x-api-key"]);
export function scrubHeaders(headers: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(headers).map(([k, v]) => [k, REDACTED_HEADERS.has(k.toLowerCase()) ? "[REDACTED]" : v])
  );
}`,
      expectedOutputs:
        "0 credenciales en almacenamiento plano, biometría ligada a clave criptográfica y 0 headers `Authorization` en payloads de telemetría.",
      verificationSteps: [
        "Verificar en build release que `scrubHeaders` redacta `Authorization` independientemente de mayúsculas/minúsculas.",
      ],
      troubleshooting: [
        "Al añadir `biometryCurrentSet` en iOS, recuerda manejar el flujo de re-autenticación si el usuario agrega una nueva huella/rostro (la clave se invalida por diseño).",
      ],
      deliverables: [
        "Reporte de auditoría MASVS-STORAGE/AUTH + utilidad de scrubbing probada en CI.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué se debe usar `kSecAttrAccessibleWhenUnlockedThisDeviceOnly` en iOS Keychain en vez de atributos sin `ThisDeviceOnly`?",
        hint: "Piensa en backups en la nube y extracción con el dispositivo bloqueado.",
        hiddenSolution:
          "Garantiza dos protecciones: el secreto solo es accesible mientras el dispositivo está desbloqueado y nunca se exporta a backups de iCloud/iTunes ni se migra a otro dispositivo.",
        specificFeedback: "Evita la extracción silenciosa de credenciales a través de copias de seguridad.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Cómo puentea un atacante una biometría basada en booleano con Frida y por qué `CryptoObject` impide ese ataque?",
        hint: "Piensa en qué necesita la app para descifrar el token realmente.",
        hiddenSolution:
          "Con Frida el atacante hookea el callback de éxito y fuerza el retorno `true`. Con `CryptoObject` (Android) o `SecAccessControl` (iOS), la clave de descifrado reside en hardware (TEE/Secure Enclave) y el hardware se niega a descifrar el token si la autenticación biométrica real no ocurrió.",
        specificFeedback: "La criptografía respaldada por hardware mueve la verificación fuera del código manipulable.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Auditas una app fintech con: (a) refresh token en AsyncStorage/SharedPreferences, (b) FaceID/huella booleano, y (c) headers `Authorization` en Crashlytics. Mapea cada hallazgo a OWASP MASVS y diseña la remediación completa.",
        hint: "Cubre MASVS-STORAGE, MASVS-AUTH y mitigación en backend.",
        hiddenSolution:
          "(a) MASVS-STORAGE-1: migrar a Keychain (`ThisDeviceOnly`) y Android Keystore (TEE/StrongBox) + rotación de refresh token con detección de reuso en backend. (b) MASVS-AUTH-2: vincular biometría a clave criptográfica (`SecAccessControl` / `CryptoObject`) para descifrar token o firmar challenge. (c) MASVS-STORAGE-2: deshabilitar logs HTTP en release, implementar scrubber determinista de headers/PII antes de Crashlytics y rotar tokens potencialmente expuestos.",
        specificFeedback: "Remediación completa a nivel móvil, criptográfico y backend.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Revisión de QA Seguridad] En un test de penetración de una app bancaria, el tester toma una captura automática del menú de apps recientes (app switcher) y ve el saldo y número de tarjeta completo. ¿Qué control OWASP MASVS falló y cómo se corrige en iOS y Android?",
        hint: "Fuga colateral en snapshots de background.",
        hiddenSolution:
          "Falló MASVS-STORAGE-2 (fuga de datos sensibles en el snapshot del sistema operativo). En Android se corrige aplicando `WindowManager.LayoutParams.FLAG_SECURE` en las activities sensibles; en iOS se oculta o difumina la vista en `applicationWillResignActive` / `sceneWillResignActive` antes de que iOS capture la miniatura.",
        specificFeedback: "Las fugas colaterales de UI son hallazgos muy frecuentes en auditorías bancarias.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Keychain `ThisDeviceOnly`, bypass booleano con Frida y `FLAG_SECURE`.",
      masteryEvaluation: "Auditoría MASVS completa de la app fintech (`sys-d9`).",
      certificationSimulation: "Remediación de fuga de datos sensibles en app switcher snapshots.",
    },
    consolidation: {
      essentialSummary: [
        "Guarda tokens únicamente en Keychain (`ThisDeviceOnly`) y Android Keystore (TEE/StrongBox), nunca en texto plano.",
        "Usa biometría criptográfica (`SecAccessControl` / `CryptoObject`), jamás booleanos locales.",
        "Elimina fugas colaterales en logs/Crashlytics, backups y app switcher.",
      ],
      activeRecallQuestions: [
        "¿Por qué una validación biométrica booleana es insegura frente a Frida?",
        "¿Qué protege el sufijo `ThisDeviceOnly` en iOS Keychain?",
        "¿Qué 3 canales de fuga colateral debes auditar según MASVS-STORAGE-2?",
      ],
      srsCandidates: [
        {
          front: "D9 OWASP MASVS: ¿Cómo debe implementarse la biometría para que no sea puenteable con un booleano en Frida?",
          back: "Ligando la biometría a una clave criptográfica no exportable en hardware (`CryptoObject` en Android Keystore / `SecAccessControl` en iOS Keychain) que descifra el token o firma un challenge.",
        },
      ],
      connectionsToPrevious: [
        "Establece seguridad en reposo (`sys-d9`) y da paso a seguridad en tránsito y OAuth2/PKCE en `sys-d10`.",
      ],
      suggestedNextLessonId: "sys-d10",
    },
    structuredResources: [
      {
        source: "OWASP MASVS (Mobile Application Security Verification Standard)",
        author: "OWASP Foundation",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 35,
        version: "v2.1",
        validatedAt: "2026-12-30",
        url: "https://mas.owasp.org/MASVS/",
        associatedActivity: "Revisar controles MASVS-STORAGE, MASVS-CRYPTO y MASVS-AUTH.",
        recommendationReason: "Estándar internacional oficial de verificación de seguridad móvil.",
      },
      {
        source: "OWASP MASTG (Mobile Application Security Testing Guide)",
        author: "OWASP Foundation",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 40,
        version: "v2",
        validatedAt: "2026-12-30",
        url: "https://mas.owasp.org/MASTG/",
        associatedActivity: "Estudiar técnicas de verificación de almacenamiento y bypass biométrico.",
        recommendationReason: "Guía práctica oficial de testing para cada control MASVS.",
      },
    ],
  },

  "sys-d10": {
    learningObjectiveId: "SYS-D10-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "OWASP MASVS-NETWORK / MASVS-AUTH & IETF RFC 8252 (OAuth 2.0 for Native Apps)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Errores en TLS pinning pueden dejar inutilizable (brick) el 100% de tu flota móvil al rotar un certificado de emergencia; y usar WebViews, `client_secret` embebidos o custom schemes (`myapp://`) abre ataques triviales de robo de sesión.",
      problemItSolves:
        "Garantiza transporte TLS estricto sin riesgo de bricking y autenticación OAuth 2.0 + PKCE inmune a hijacking de redirecciones y extracción de binarios.",
      prerequisites: [
        "Almacenamiento seguro móvil (`sys-d9`).",
        "Fundamentos de TLS, certificados X.509 y OAuth 2.0.",
      ],
      expectedCompetencies: [
        "Configurar ATS (iOS) y `network_security_config.xml` (Android) sin cleartext ni CAs de usuario en release.",
        "Diseñar SPKI SHA-256 Pinning con backup pins en HSM/KMS y fecha de expiración segura para prevenir bricking.",
        "Implementar OAuth 2.0 Authorization Code + PKCE (`S256`) con ASWebAuthenticationSession/Custom Tabs y Universal/App Links (RFC 8252).",
      ],
    },
    foundations: {
      formalDefinition:
        "La seguridad de red y autenticación nativa (MASVS-NETWORK & RFC 8252) combina transporte TLS 1.2+/1.3 validado estrictamente (con SPKI pinning operable cuando el modelo de amenaza lo exige) y OAuth 2.0 Authorization Code + PKCE en navegador del sistema con redirecciones HTTPS verificadas por dominio.",
      pedagogicalExplanation:
        "Pinear el certificado hoja (leaf) es como soldar la cerradura de tu casa a una sola llave que caduca en 90 días: si un día tienes que cambiar la cerradura por emergencia, todos los residentes con llaves viejas quedan fuera de casa para siempre (bricking). En cambio, pinear el hash SPKI + una llave de respaldo pre-generada + fecha de expiración te permite cambiar la cerradura sin dejar a nadie fuera. Y en OAuth2 móvil, como cualquiera puede abrir el código de la app, nunca escondas contraseñas (`client_secret`): usa PKCE (`code_verifier` efímero) y el navegador seguro del sistema.",
      analogyOrMentalModel:
        "Backup Pin en HSM = llave maestra de repuesto ya reconocida por todas las apps instaladas antes de que ocurra una emergencia.",
      corePrinciples: [
        "TLS estricto en producción: ATS activo en iOS, `cleartextTrafficPermitted=\"false\"` y solo `<certificates src=\"system\"/>` en Android (nunca `user` CAs ni `TrustManager` vacío).",
        "Si usas pinning: pinea **SPKI SHA-256** (jamás leaf único), incluye **>= 1 backup pin** offline en HSM y configura `expiration` para evitar bricking.",
        "Apps móviles son **clientes públicos** (RFC 8252): cero `client_secret` embebido; usa Authorization Code + PKCE (`S256`) en ASWebAuthenticationSession / Custom Tabs (jamás WebViews).",
        "Redirecciones con Universal Links / App Links verificados por dominio, nunca custom URI schemes (`payapp://cb`) vulnerables a hijacking.",
      ],
      bilingualTerminology: [
        {
          en: "SPKI Pinning (Subject Public Key Info)",
          es: "Fijado de Clave Pública SPKI",
          definition:
            "Pinning del hash SHA-256 de la clave pública del certificado, permitiendo renovar certificados sin romper la app mientras se mantenga la clave o un backup pin.",
        },
        {
          en: "PKCE (Proof Key for Code Exchange)",
          es: "Clave de Prueba para Intercambio de Código",
          definition:
            "Extensión de OAuth 2.0 (`S256`) que vincula criptográficamente la solicitud de autorización con el canje de token mediante `code_verifier` y `code_challenge`.",
        },
        {
          en: "URI Scheme Hijacking",
          es: "Secuestro de Esquema URI Personalizado",
          definition:
            "Ataque donde una app maliciosa registra el mismo esquema `myapp://` para interceptar el authorization code de OAuth.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Elimina cualquier `TrustManager` permisivo o bypass TLS de código compartido; aísla configuraciones de staging en build flavors que nunca entren al APK/IPA de release.",
        "2. Configura `network_security_config.xml` (Android) con `cleartextTrafficPermitted=\"false\"` y `<certificates src=\"system\"/>`, y mantén ATS intacto en iOS.",
        "3. Si tu modelo de amenaza exige pinning: genera clave primaria + clave backup offline en HSM, extrae ambos hashes SPKI SHA-256 y fija `<pin-set expiration=\"YYYY-MM-DD\">` (ej. 6–12 meses) con runbook ensayado de rotación.",
        "4. Migra OAuth2 a Authorization Code + PKCE (`S256`) eliminando `client_secret` del binario, usando `ASWebAuthenticationSession` (iOS) / `Custom Tabs` (Android) y redirecciones HTTPS App Links / Universal Links.",
        "5. Implementa rotación de refresh tokens en backend con revocación de familia ante reuso (y DPoP si se requiere sender-constrained tokens).",
      ],
      internalMechanisms:
        "En PKCE (`S256`), la app genera un `code_verifier` aleatorio en memoria y envía `code_challenge = BASE64URL(SHA256(code_verifier))` al iniciar login. Aunque otra app interceptara el `authorization_code` en tránsito, no puede canjearlo en `/token` sin poseer el `code_verifier` original.",
      formulasOrRules: [
        "code_challenge = BASE64URL(SHA256(code_verifier))  (método S256, nunca plain)",
        "Pin-Set seguro = Primary SPKI Hash + Backup SPKI Hash (en HSM) + Expiration Date",
      ],
      conceptRelationships: [
        "Protege el transporte de las credenciales almacenadas en `sys-d9` y se complementa con App Attest / Play Integrity en `sys-d11`.",
      ],
      limitationsAndExceptions: [
        "Pinning no detiene a un atacante con control físico de un dispositivo rooteado (Frida lo desactiva en memoria); su valor principal es contra CAs comprometidas y MitM en dispositivos legítimos.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "security",
        scenario:
          "Una app bancaria pinea únicamente el hash del leaf certificate y debe revocarlo 4 meses antes por un incidente de seguridad.",
        reasoning:
          "Sin backup pin ni expiración, el 100% de apps instaladas fallan el TLS handshake y quedan brickeadas.",
        solution:
          "Usar 2 SPKI hashes (clave activa + backup key en HSM) con `expiration` de 6 meses y ensayar la rotación en staging antes de producción.",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "App de pagos usa WebView embebido + `client_secret` en código nativo + `payapp://cb`.",
        reasoning:
          "Tres fallos críticos: extracción trivial del `client_secret` con `strings`/`jadx`, phishing/aislamiento roto en WebView y URI hijacking en `payapp://cb`.",
        solution:
          "Migrar a RFC 8252: Authorization Code + PKCE (`S256`) sin `client_secret`, usando ASWebAuthenticationSession / Custom Tabs y Universal Links / App Links verificados por dominio.",
      },
      {
        level: "advanced",
        domain: "security",
        scenario:
          "Un helper de red compartido con producción desactiva la validación de certificados (`TrustAllCerts`) para facilitar pruebas QA en staging.",
        reasoning:
          "Anula por completo la autenticación TLS, exponiendo el 100% del tráfico de producción a ataques MitM pasivos y activos.",
        solution:
          "Eliminar `TrustAllCerts` del codebase, usar certificados válidos en staging (Let's Encrypt / CA interna solo en `debug-overrides` del `network_security_config.xml`) y bloquear `TrustManager`/`NSAllowsArbitraryLoads` mediante reglas SAST en CI.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que guardar `client_secret` en C++/NDK o `BuildConfig` ofuscado lo hace secreto.",
        whyItHappens:
          "Se confunde ofuscación con confidencialidad criptográfica.",
        incorrectExample:
          "Enviar `client_secret` desde una app móvil nativa confiando en ProGuard/R8.",
        correctedExample:
          "Tratar toda app móvil como cliente público (RFC 8252) y usar Authorization Code + PKCE (`S256`).",
      },
      {
        mistake: "Usar WebViews embebidos para login OAuth2 'para que se vea más integrado en la app'.",
        whyItHappens:
          "Priorizar estética sobre el modelo de seguridad de OAuth2 nativo.",
        incorrectExample:
          "Renderizar la pantalla de login de Google/IdP dentro de un `WKWebView` / `WebView`.",
        correctedExample:
          "Usar `ASWebAuthenticationSession` (iOS) y `Chrome Custom Tabs` (Android), soportando Passkeys, SSO y aislamiento real de cookies.",
      },
    ],
    comparisonOrVisualMarkdown: `| Componente | Práctica Vulnerable | Estándar MASVS / RFC 8252 |
| :--- | :--- | :--- |
| **TLS en Producción** | \`TrustManager\` vacío / \`user\` CAs | ATS (iOS) + \`network_security_config\` solo \`system\` CAs |
| **Pinning** | Hash de leaf único sin expiración (riesgo bricking) | SPKI SHA-256 + Backup Pin en HSM + \`expiration\` |
| **Flujo OAuth2** | WebView + \`client_secret\` embebido | Authorization Code + PKCE (\`S256\`) en navegador del sistema |
| **Redirect URI** | Custom scheme \`payapp://cb\` | Universal Links (iOS) / App Links (Android) HTTPS verificados |`,
    practicalApplication: {
      title: "Extracción de SPKI Hash + `network_security_config.xml` + Verificador PKCE",
      environmentSetup: "OpenSSL CLI + Node.js/TypeScript.",
      prerequisites: ["Dominio HTTPS de prueba"],
      commandsOrCode: `openssl s_client -servername example.com -connect example.com:443 </dev/null 2>/dev/null \\
  | openssl x509 -pubkey -noout \\
  | openssl pkey -pubin -outform der \\
  | openssl dgst -sha256 -binary \\
  | openssl enc -base64`,
      expectedOutputs:
        "Hash SPKI SHA-256 en base64 listo para `<pin-set expiration=\"...\">` junto con backup pin y generador PKCE `S256`.",
      verificationSteps: [
        "Verificar que `network_security_config.xml` tiene `cleartextTrafficPermitted=\"false\"` y que `<debug-overrides>` solo confía en CAs de usuario en builds debug.",
      ],
      troubleshooting: [
        "Asegúrate de usar `base64url` (reemplazando `+` por `-`, `/` por `_` y quitando `=`) al calcular `code_challenge` en PKCE.",
      ],
      deliverables: [
        "`network_security_config.xml` de producción, script PKCE `S256` y runbook de rotación de emergencia de pins.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué una app móvil nunca debe usar `client_secret` según RFC 8252?",
        hint: "Piensa en quién tiene acceso físico al archivo APK/IPA.",
        hiddenSolution:
          "Porque el binario se distribuye a millones de dispositivos bajo control del usuario/atacante; cualquier secreto embebido se extrae en minutos con `strings`/`jadx`. Una app móvil es un cliente público y debe usar Authorization Code + PKCE (`S256`).",
        specificFeedback: "Ningún secreto estático en el cliente es realmente secreto.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué pinear únicamente el leaf certificate puede causar un incidente catastrófico de disponibilidad y cómo lo previenes?",
        hint: "Piensa en revocación de emergencia y usuarios sin actualizar.",
        hiddenSolution:
          "Si el certificado leaf expira o debe revocarse de emergencia, todas las apps con ese pin hardcodeado fallan el handshake TLS (bricking). Se previene pineando hashes SPKI SHA-256 con al menos 1 backup pin pre-generado en HSM y una fecha de expiración (`pin-set expiration`).",
        specificFeedback: "La seguridad operable siempre incluye plan de rotación de emergencia.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Audita una app de pagos con: (a) WebView + `client_secret` nativo, (b) `payapp://cb`, (c) validación TLS desactivada en helper compartido + intento de pinning del leaf. Mapea riesgos MASVS y diseña el reemplazo seguro.",
        hint: "Cubre MASVS-AUTH, MASVS-NETWORK y operabilidad de rotación.",
        hiddenSolution:
          "(a) MASVS-AUTH: eliminar `client_secret` y WebView; migrar a Authorization Code + PKCE `S256` en ASWebAuthenticationSession / Custom Tabs. (b) MASVS-AUTH/PLATFORM: sustituir `payapp://cb` por Universal Links / App Links verificados. (c) MASVS-NETWORK: eliminar bypass TLS del código compartido (SAST gate en CI), activar ATS/`network_security_config` estricto y, si se usa pinning, aplicar SPKI SHA-256 + backup pin en HSM + expiración.",
        specificFeedback: "Cierra las 3 vulnerabilidades sin introducir riesgo de bricking.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Incidente de Seguridad] Un refresh token fue interceptado en un dispositivo comprometido y el atacante intenta usarlo después de que el usuario legítimo ya lo rotó. ¿Cómo detecta y contiene esto el servidor de autorización?",
        hint: "Recuerda Refresh Token Rotation + Reuse Detection.",
        hiddenSolution:
          "Con Refresh Token Rotation, cada uso invalida el token anterior y emite uno nuevo dentro de la misma familia de sesión. Cuando el atacante reenvía el token ya usado, el servidor detecta **reuso (reuse detection)** y revoca inmediatamente toda la familia de tokens, forzando re-autenticación del usuario legítimo.",
        specificFeedback: "La detección de reuso convierte un robo silencioso en una revocación inmediata.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "RFC 8252 PKCE, SPKI pinning con backup y riesgos de WebViews.",
      masteryEvaluation: "Auditoría completa de app de pagos móviles (`sys-d10`).",
      certificationSimulation: "Contención de robo de refresh token mediante Reuse Detection.",
    },
    consolidation: {
      essentialSummary: [
        "Mantén TLS estricto (ATS / `network_security_config` solo `system` CAs) y bloquea bypasses TLS en CI.",
        "Usa SPKI SHA-256 + backup pin en HSM + fecha de expiración si implementas pinning.",
        "Implementa OAuth 2.0 Authorization Code + PKCE (`S256`) en navegador del sistema con Universal/App Links.",
      ],
      activeRecallQuestions: [
        "¿Qué es el bricking en TLS pinning y cuáles son los 3 controles que lo previenen?",
        "¿Por qué Universal Links / App Links son más seguros que `myapp://callback`?",
        "¿Por qué RFC 8252 prohíbe WebViews embebidos para OAuth2?",
      ],
      srsCandidates: [
        {
          front: "D10 OWASP MASVS: ¿Qué 3 elementos exige un TLS Pinning seguro para evitar bricking de la flota móvil?",
          back: "1) Hash SHA-256 del SPKI (no leaf único), 2) Al menos 1 backup pin pre-generado en HSM/KMS, 3) Fecha de expiración del pin-set + runbook ensayado de rotación.",
        },
      ],
      connectionsToPrevious: [
        "Protege el canal de red sobre `sys-d9` y prepara la verificación de integridad del binario/dispositivo en `sys-d11`.",
      ],
      suggestedNextLessonId: "sys-d11",
    },
    structuredResources: [
      {
        source: "OWASP MASVS-NETWORK",
        author: "OWASP Foundation",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "v2.1",
        validatedAt: "2026-12-30",
        url: "https://mas.owasp.org/MASVS/controls/MASVS-NETWORK-1/",
        associatedActivity: "Revisar controles de TLS, ATS, Network Security Config y Pinning.",
        recommendationReason: "Estándar oficial de seguridad de transporte móvil.",
      },
      {
        source: "RFC 8252 — OAuth 2.0 for Native Apps",
        author: "IETF",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "RFC 8252",
        validatedAt: "2026-12-30",
        url: "https://datatracker.ietf.org/doc/html/rfc8252",
        associatedActivity: "Estudiar flujo Authorization Code + PKCE en navegadores externos del sistema.",
        recommendationReason: "RFC normativo de OAuth 2.0 para aplicaciones móviles.",
      },
    ],
  },

  "sys-d11": {
    learningObjectiveId: "SYS-D11-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "OWASP MASVS-RESILIENCE, Apple App Attest & Google Play Integrity API",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Los chequeos locales (`if (isRooted()) finish()`) y la ofuscación con ProGuard/R8 se puentean en minutos con Frida. Detener granjas de bots, emuladores y binarios re-empaquetados exige atestación criptográfica verificada en servidor sin introducir un SPOF.",
      problemItSolves:
        "Sustituye defensas locales cosméticas por señales hardware-backed (App Attest / Play Integrity) con anti-replay, binding al payload y degradación segura basada en riesgo.",
      prerequisites: [
        "Seguridad móvil en reposo y transporte (`sys-d9`, `sys-d10`).",
      ],
      expectedCompetencies: [
        "Explicar por qué la regla de oro de MASVS-RESILIENCE es 'nunca confíes en el cliente'.",
        "Diseñar el protocolo completo de Apple App Attest y Google Play Integrity (challenge/nonce single-use, binding al payload, verificación server-side y anti-replay).",
        "Evitar que la atestación se vuelva SPOF mediante Risk-Based Step-Up y circuit breakers ante caídas de Apple/Google o dispositivos sin Play Services.",
      ],
    },
    foundations: {
      formalDefinition:
        "La atestación de aplicaciones respaldada por hardware (App Attest / Play Integrity) genera pruebas criptográficas firmadas por el ecosistema y el hardware del dispositivo que el backend verifica junto a un nonce de un solo uso y el hash de la operación para validar integridad del binario y del dispositivo.",
      pedagogicalExplanation:
        "Preguntarle a una app modificada '¿estás modificada?' es como preguntarle a un falsificador si su billete es falso: siempre responderá que es auténtico. En cambio, App Attest y Play Integrity hacen que el banco central (Apple/Google + chip seguro del teléfono) firme un sello vinculado al monto y a un código único que tu servidor acaba de inventar (nonce). Un emulador o script de Python no puede falsificar esa firma.",
      analogyOrMentalModel:
        "Challenge-Response con Attestation = notario de hardware que sella el contrato con la fecha/número único del servidor para que nadie pueda fotocopiarlo (replay) ni cambiar el monto.",
      corePrinciples: [
        "Nunca confíes en chequeos locales (`RootBeer.isRooted()`, ofuscación) como control de seguridad único: solo elevan el costo del ataque.",
        "Toda verificación de veredicto ocurre **exclusivamente en el servidor**.",
        "Anti-replay obligatorio: nonce criptográfico de un solo uso (`GETDEL` en Redis con TTL 60–120s) + binding del hash a los parámetros críticos (`userId + amount`).",
        "Risk-Based Step-Up en vez de bloqueo binario ciego para evitar SPOFs cuando Apple/Google se degradan o en dispositivos sin Play Services.",
      ],
      bilingualTerminology: [
        {
          en: "Hardware-Backed App Attestation",
          es: "Atestación de App Respaldada por Hardware",
          definition:
            "Prueba criptográfica (Apple App Attest / Google Play Integrity) que verifica autenticidad del binario e integridad del dispositivo ante el servidor.",
        },
        {
          en: "Request Hash Binding & Anti-Replay Nonce",
          es: "Vinculación de Hash de Petición y Nonce Anti-Repetición",
          definition:
            "Inclusión de un nonce de un solo uso y del hash del payload en la firma de atestación para impedir reutilización o alteración de parámetros.",
        },
        {
          en: "Risk-Based Step-Up",
          es: "Escalamiento Basado en Riesgo",
          definition:
            "Política que, ante señal de atestación ausente o degradada, solicita verificación adicional (Passkey/OTP) y límites estrictos en lugar de bloquear ciegamente.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Antes de una operación crítica (login, canje de cupón, transferencia), el cliente pide un nonce a `POST /v1/attest/challenge` (32 bytes aleatorios guardados en Redis con TTL 60s).",
        "2. El cliente calcula `requestHash = SHA256(nonce + userId + amountCents + targetId)` y solicita el assertion/token a App Attest (Secure Enclave + contador monotónico) o Play Integrity (`requestHash`).",
        "3. El backend consume el nonce atómicamente (`GETDEL`), recalcula `expectedHash` desde el payload recibido, verifica en tiempo constante y valida el token con Apple/Google (`PLAY_RECOGNIZED` + `MEETS_DEVICE_INTEGRITY` / App ID + `counter > last_counter`).",
        "4. Combina la atestación con controles server-side de negocio (velocity limits por dispositivo/IP, validación de saldos/puntos en servidor — jamás confiar en puntos calculados en cliente).",
        "5. Envuelve la llamada al verificador externo en un circuit breaker: si falla >5% o es un dispositivo sin Play Services, aplica Risk-Based Step-Up (MFA/OTP + límites estrictos) en vez de provocar una caída global.",
      ],
      internalMechanisms:
        "Sin vincular `requestHash` al payload de la operación, un atacante con un teléfono real puede obtener un token válido para una operación inocua y usarlo para autorizar una transferencia alterada; y sin consumir el nonce en Redis (`GETDEL`), puede repetir ese mismo token 1,000 veces en una granja de bots.",
      formulasOrRules: [
        "requestHash = SHA256(server_nonce || user_id || amount_cents || action_id)",
        "Anti-Replay: Redis GETDEL(nonce_key) == valid && AppAttest.counter > last_counter",
      ],
      conceptRelationships: [
        "Cierra la tríada OWASP MASVS (`sys-d9`, `sys-d10`, `sys-d11`) y se monitorea con alertas SLO/Observabilidad en `sys-d12`.",
      ],
      limitationsAndExceptions: [
        "Play Integrity y App Attest añaden 100–300ms de latencia y tienen cuotas: aplícalos en flujos críticos (registro, login, pagos, canjes), no en cada `GET /feed`.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "security",
        scenario:
          "Una app de recompensas usa `if (RootBeer.isRooted()) finish()` y ProGuard; atacantes con Frida alteran el monto de puntos enviado al API.",
        reasoning:
          "Frida puentea el `if` local en segundos y altera el parámetro en memoria; además la lógica de negocio no debe aceptar montos confiando en el cliente.",
        solution:
          "Mover el cálculo de puntos al servidor + exigir Play Integrity / App Attest ligado a `requestHash` y nonce de un solo uso para bloquear binarios re-empaquetados y scripts.",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "Bots en emuladores canjean 50,000 cupones de $10/hora contra `POST /v1/coupons/redeem`.",
        reasoning:
          "Scripts de Python y emuladores no pueden producir tokens `PLAY_RECOGNIZED` + `MEETS_DEVICE_INTEGRITY` ni assertions del Secure Enclave.",
        solution:
          "Exigir token de atestación vinculado a `SHA256(nonce + user_id + coupon_code)` con consumo atómico de nonce (`GETDEL`) + velocity limits server-side.",
      },
      {
        level: "advanced",
        domain: "apis_microservices",
        scenario:
          "Los servidores de atestación externos sufren 503 durante 10 minutos o usuarios legítimos usan Huawei sin Play Services.",
        reasoning:
          "Un bloqueo binario duro convertiría la atestación en un Single Point of Failure (SPOF) de disponibilidad.",
        solution:
          "Circuit breaker sobre el verificador: al degradarse o faltar Play Services, marcar `att_status = unavailable` y activar Risk-Based Step-Up (Passkey/OTP + límites reducidos) preservando la operación legítima.",
      },
    ],
    misconceptions: [
      {
        mistake: "Validar el veredicto de Play Integrity dentro de la propia app Android.",
        whyItHappens:
          "Parece más fácil ahorrarse la integración en backend.",
        incorrectExample:
          "Descifrar el veredicto en cliente y enviar `isDeviceGenuine: true` al API.",
        correctedExample:
          "Enviar el token firmado opaco al backend y verificar firma, `packageName`, `requestHash` y veredicto exclusivamente server-side.",
      },
      {
        mistake: "Usar un nonce estático o reutilizable en atestación.",
        whyItHappens:
          "Para evitar el endpoint extra de `/challenge`.",
        incorrectExample:
          "Firmar solo `user_id` sin nonce ni timestamp reciente.",
        correctedExample:
          "Un atacante graba un token válido de un teléfono real y lo reutiliza indefinidamente (replay attack); exige siempre nonce single-use con TTL corto.",
      },
    ],
    comparisonOrVisualMarkdown: `| Defensa | Qué bloquea | Debilidad si va sola | Rol en Defense-in-Depth |
| :--- | :--- | :--- | :--- |
| **Root/Jailbreak check + R8** | Curiosos / scripts básicos | Bypass trivial en minutos con Frida | Eleva levemente el costo (nunca control único) |
| **App Attest / Play Integrity** | Bots, emuladores, binarios parcheados | Cuotas, latencia, dispositivos sin GMS | Señal criptográfica fuerte verificada en servidor |
| **Risk-Based Step-Up + Server Logic** | Fraude lógico y SPOF de atestación | Menor fricción si se combina con atestación | Autoridad final de negocio y resiliencia |`,
    practicalApplication: {
      title: "Verificador Server-Side de Attestation Anti-Replay con Redis `GETDEL`",
      environmentSetup: "Node.js/TypeScript + Redis + `crypto.timingSafeEqual`.",
      prerequisites: ["Endpoint `/v1/attest/challenge` y `/v1/transfers`"],
      commandsOrCode: `const stored = await redis.getdel(\`attest:nonce:\${nonce}\`);
if (!stored) return reply.code(403).send({ error: "REPLAY_OR_EXPIRED_NONCE" });
const expectedHash = createHash("sha256").update(\`\${nonce}:\${userId}:\${amountCents}\`).digest();`,
      expectedOutputs:
        "Tests unitarios demostrando rechazo de replay (`403`), rechazo de payload alterado y degradación a step-up cuando el verificador externo falla.",
      verificationSteps: [
        "Reenviar el mismo payload y nonce dos veces y confirmar que el segundo intento siempre retorna `403 REPLAY_OR_EXPIRED_NONCE`.",
      ],
      troubleshooting: [
        "Usa `GETDEL` (o Lua atómico) en vez de `GET` + `DEL` separados para evitar race conditions donde dos requests paralelos consumen el mismo nonce.",
      ],
      deliverables: [
        "Módulo verificador anti-replay + matriz de decisión de risk-scoring.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué la ofuscación (R8/ProGuard) y un chequeo `isRooted()` local nunca son suficientes para proteger una app de recompensas?",
        hint: "Recuerda la regla de oro de MASVS-RESILIENCE.",
        hiddenSolution:
          "En un dispositivo controlado por el atacante, Frida o un binario parcheado puentean `isRooted()` en minutos y la ofuscación solo retrasa la lectura del código sin proteger secretos ni integridad de llamadas.",
        specificFeedback: "Nunca confíes en el cliente como autoridad de seguridad.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué dos ataques distintos previenen (1) el nonce single-use y (2) el `requestHash` que incluye los parámetros de la transferencia?",
        hint: "Distingue repetición de token vs. alteración de datos en vuelo.",
        hiddenSolution:
          "1) El nonce single-use (`GETDEL`) previene **replay attacks** (reutilizar un token válido capturado); 2) El `requestHash` ligado a `userId + amount + destination` previene **tampering / substitution attacks** (usar un token válido para autorizar un monto alterado).",
        specificFeedback: "Ambos elementos son obligatorios para que la atestación proteja la operación real.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña el flujo completo anti-fraude para la app de recompensas (challenge, binding, verificación server-side, anti-replay y manejo de dispositivos sin Play Services o caída de atestación).",
        hint: "Combina lógica de puntos en servidor + Play Integrity/App Attest + Risk-Based Step-Up.",
        hiddenSolution:
          "1) Calcular/validar puntos exclusivamente en backend (nunca aceptar monto libre del cliente); 2) `POST /attest/challenge` genera nonce 32B en Redis (TTL 60s); 3) Cliente firma `requestHash = SHA256(nonce + userId + rewardId)` con Play Integrity/App Attest; 4) Servidor consume nonce con `GETDEL`, valida `PLAY_RECOGNIZED` + `MEETS_DEVICE_INTEGRITY` (o Secure Enclave + `counter > last_counter`); 5) Circuit breaker + Risk-Based Step-Up (OTP/Passkey + velocity limits) para dispositivos sin GMS o fallos de Apple/Google.",
        specificFeedback: "Defensa en profundidad completa sin introducir un SPOF.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Arquitectura de Costo/Latencia] Un PM exige ejecutar verificación completa de Play Integrity en cada uno de los 25 endpoints `GET` del catálogo para 'máxima seguridad'. ¿Por qué rechazas esa propuesta y qué propones?",
        hint: "Analiza cuotas, latencia (+100–300ms) y valor real de seguridad.",
        hiddenSolution:
          "Ejecutar atestación en cada `GET` de catálogo agota cuotas diarias de Google/Apple, añade 100–300ms a cada pantalla y aumenta el riesgo de falsos positivos sin aportar valor real en lecturas públicas. Propuesta: exigir atestación fuerte solo en operaciones de alto riesgo (registro, login, cambio de credenciales, pagos, canjes) y proteger el catálogo con CDN + rate limiting + token de sesión normal.",
        specificFeedback: "La seguridad arquitectónica se alinea al riesgo real de cada endpoint.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Límites de seguridad en cliente, nonce anti-replay y `requestHash`.",
      masteryEvaluation: "Diseño completo de atestación y step-up para app de recompensas (`sys-d11`).",
      certificationSimulation: "Optimización de alcance de atestación frente a cuotas y latencia.",
    },
    consolidation: {
      essentialSummary: [
        "Regla MASVS-RESILIENCE: nunca confíes en el cliente; toda validación de negocio y atestación vive en servidor.",
        "Usa Apple App Attest y Google Play Integrity con nonce single-use (`GETDEL`) y `requestHash` ligado a parámetros críticos.",
        "Aplica Risk-Based Step-Up y circuit breakers para evitar que la atestación se convierta en SPOF.",
      ],
      activeRecallQuestions: [
        "¿Qué dos veredictos mínimos validas en el backend al usar Google Play Integrity?",
        "¿Por qué se debe usar `GETDEL` atómico en Redis para el nonce?",
        "¿Cómo evitas bloquear usuarios legítimos si el servicio de atestación de Apple/Google cae?",
      ],
      srsCandidates: [
        {
          front: "D11 OWASP MASVS: ¿Qué debe incluir el `requestHash` en Play Integrity / App Attest para evitar replay y tampering?",
          back: "Un nonce criptográfico de un solo uso emitido por el servidor (`GETDEL` en Redis) + los parámetros críticos de la operación (`userId`, `amount`, `actionId`), verificado siempre en servidor.",
        },
      ],
      connectionsToPrevious: [
        "Completa OWASP MASVS (`sys-d9` a `sys-d11`) y da paso a Observabilidad y SLOs en `sys-d12`.",
      ],
      suggestedNextLessonId: "sys-d12",
    },
    structuredResources: [
      {
        source: "OWASP MASVS-RESILIENCE",
        author: "OWASP Foundation",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "v2.1",
        validatedAt: "2026-12-30",
        url: "https://mas.owasp.org/MASVS/09-MASVS-RESILIENCE/",
        associatedActivity: "Revisar principios de defensa en profundidad y límites de controles en cliente.",
        recommendationReason: "Estándar oficial de resiliencia móvil contra ingeniería inversa y tampering.",
      },
      {
        source: "Android Developers — Play Integrity API & Apple App Attest",
        author: "Google & Apple",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 35,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://developer.android.com/google/play/integrity/overview",
        associatedActivity: "Estudiar flujo de veredictos, `requestHash` y verificación server-side.",
        recommendationReason: "Documentación oficial de los dos mecanismos hardware-backed de atestación.",
      },
    ],
  },

  "sys-d12": {
    learningObjectiveId: "SYS-D12-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "OpenTelemetry Specification (W3C Trace Context) & Google SRE Workbook (Alerting on SLOs)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Un promedio de 95ms con alertas de `CPU > 80%` te deja completamente ciego mientras el p99 del checkout móvil da timeout; y poner `user_id` o `url_path` crudo en Prometheus puede tumbar tu sistema de monitoreo por explosión de cardinalidad.",
      problemItSolves:
        "Unifica métricas de baja cardinalidad, trazas distribuidas W3C con Tail-Based Sampling y alertas basadas en SLO Burn Rate alineadas al impacto real en el usuario.",
      prerequisites: [
        "Arquitectura de microservicios y latencias de red (`sys-d1`, `sys-d7`).",
      ],
      expectedCompetencies: [
        "Correlacionar Métricas (Golden Signals / RED), Traces (W3C `traceparent`) y Logs estructurados sin PII.",
        "Prevenir explosiones de cardinalidad usando route templates, Exemplars y moviendo IDs de alta cardinalidad a traces/logs.",
        "Configurar Tail-Based Sampling y alertas Multi-Window Multi-Burn-Rate sobre Error Budgets (Google SRE).",
      ],
    },
    foundations: {
      formalDefinition:
        "La observabilidad moderna correlaciona señales numéricas agregadas de baja cardinalidad (métricas/histogramas), trazas distribuidas propagadas vía W3C Trace Context (`traceparent`) y logs estructurados JSON, gobernadas por alertas basadas en consumo de Error Budget (SLO Burn Rate).",
      pedagogicalExplanation:
        "Imagina un hospital que solo mide la temperatura promedio de todos los pacientes (37.0°C) y dispara alarmas cuando la electricidad del edificio sube al 80% (CPU > 80%). Si un paciente crítico tiene 41°C (p99), el promedio ni se entera. Necesitas percentiles (p95/p99), etiquetas limpias sin crear una gráfica distinta por cada número de cédula (baja cardinalidad), cámaras que guarden el 100% de las emergencias (Tail-Based Sampling) y alarmas que suenen solo cuando los pacientes están en riesgo real (SLO Burn Rate).",
      analogyOrMentalModel:
        "Métricas = tablero del avión (qué falla); Traces = caja negra (dónde se fue el tiempo); Logs = bitácora detallada (por qué falló); Exemplars = puente directo de un pico p99 a su `trace_id`.",
      corePrinciples: [
        "El promedio miente: mide siempre p95/p99 con Histogramas nativos.",
        "Baja cardinalidad en métricas (`route_template` como `/orders/:id`, `plan_tier`); alta cardinalidad (`user_id`, `order_id`) solo en Traces, Logs y Exemplars.",
        "Tail-Based Sampling retiene el 100% de errores y requests lentos (> umbral) y muestrea 1–5% del tráfico sano.",
        "Alerta por SLO Multi-Window Burn Rate (impacto al usuario), nunca por `CPU > 80%` sin síntoma.",
      ],
      bilingualTerminology: [
        {
          en: "High Cardinality Explosion",
          es: "Explosión de Alta Cardinalidad",
          definition:
            "Multiplicación incontrolada de series temporales en una TSDB al usar labels no acotados (`user_id`, `order_id`, URLs sin parametrizar).",
        },
        {
          en: "Tail-Based Sampling",
          es: "Muestreo Basado en Cola",
          definition:
            "Decisión de guardar un trace al finalizar la petición en el OTel Collector, reteniendo el 100% de errores y latencias altas.",
        },
        {
          en: "SLO Error Budget & Multi-Window Burn Rate",
          es: "Presupuesto de Error y Tasa de Consumo Multi-Ventana",
          definition:
            "Margen permitido de fallos (ej. 0.1% en 30d = 43.2 min) y alertas que se disparan solo cuando la velocidad de consumo amenaza agotar el presupuesto.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Corrige la cardinalidad en Prometheus: reemplaza `/orders/982341/pay` por `route_template=\"/orders/:id/pay\"` y `customer_id` por `plan_tier=\"enterprise|pro|free\"` (3 valores acotados).",
        "2. Cambia métricas de promedio a Histogramas nativos (`http_request_duration_seconds`) habilitando **Exemplars** para enlazar picos p99 directamente al `trace_id`.",
        "3. Instrumenta OpenTelemetry desde la app móvil propagando W3C `traceparent` a través de los 15 microservicios e inyectando `trace_id`/`span_id` en todos los logs JSON (con PII redactada).",
        "4. Cambia head-sampling al 1% por **Tail-Based Sampling** en OTel Collector (con sticky routing por `trace_id`): 100% de traces con `ERROR` o `duration > 500ms` + 2–5% del tráfico sano.",
        "5. Reemplaza alertas de `CPU > 80%` por **Multi-Window Burn Rate** sobre el SLO de checkout (`99.9%`): Page P1 si burn rate `>= 14.4x` simultáneamente en ventanas `1h` y `5m`; Ticket P3 si `>= 3x` en `24h`.",
      ],
      internalMechanisms:
        "Cada combinación única de labels crea una serie activa en RAM e índice invertido de Prometheus. 1M de `order_id` en `url_path` genera millones de series nuevas por hora hasta matar Prometheus por OOMKill; los Exemplars guardan solo referencias ligeras a `trace_id` sin crear nuevas series.",
      formulasOrRules: [
        "Error Budget (SLO 99.9% en 30 días) = 0.001 × 43,200 min = 43.2 minutos/mes",
        "Burn Rate = Error_Rate_Observado / (1 - SLO)  (14.4x consume 2% del presupuesto mensual en 1 hora)",
      ],
      conceptRelationships: [
        "Cierra el Tier 3 (`sys-d9` a `sys-d12`) y sirve como base de instrumentación para Performance (`sys-d13`) y Chaos (`sys-d14`).",
      ],
      limitationsAndExceptions: [
        "Tail-Based Sampling requiere mantener todos los spans de un trace en memoria del OTel Collector durante unos segundos y enrutar todos los spans del mismo `trace_id` a la misma réplica de collector (load-balancing exporter).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "performance",
        scenario:
          "Un dev propone añadir `user_id` o `url_path` crudo (`/orders/982341/pay`) como label en Prometheus para investigar lentitud de clientes VIP.",
        reasoning:
          "1M usuarios × 50 endpoints × 5 status = 250M series temporales → OOMKill inmediato de Prometheus.",
        solution:
          "Usar `route_template=\"/orders/:id/pay\"` y `plan_tier=\"enterprise|pro|free\"` en Prometheus + Exemplars apuntando a traces OTel que sí llevan `user_id` como atributo de span.",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Head-sampling al 1% pierde el 99% de los timeouts intermitentes de checkout móvil y no hay propagación de contexto desde el teléfono.",
        reasoning:
          "Decidir al inicio del request (head-sampling) descarta los errores raros antes de saber que fallaron.",
        solution:
          "Propagar W3C `traceparent` desde la app móvil a todos los microservicios y aplicar Tail-Based Sampling en OTel Collector reteniendo 100% de errores y latencias > 500ms.",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "40 alertas nocturnas al mes por `CPU > 85%` en jobs batch mientras el checkout móvil sufre timeouts silenciosos.",
        reasoning:
          "Alertar por causas internas (CPU) genera fatiga y no mide síntomas de usuario.",
        solution:
          "Migrar a alertas Multi-Window Burn Rate sobre el SLI de checkout (`99.9%` sin 5xx y `< 400ms`): Page P1 solo si burn rate `> 14.4x` en 5m y 1h; CPU pasa a dashboard de capacity planning.",
      },
    ],
    misconceptions: [
      {
        mistake: "Confiar en la latencia promedio para evaluar la experiencia del usuario.",
        whyItHappens:
          "El promedio es fácil de calcular y oculta colas largas.",
        incorrectExample:
          "Reportar '95ms promedio, todo verde' cuando el p99 está en 4.2 segundos.",
        correctedExample:
          "Usar Histogramas y monitorear p95/p99 junto con el porcentaje de requests que cumplen el SLO.",
      },
      {
        mistake: "Alertar al equipo on-call a las 3 AM cada vez que `CPU > 80%`.",
        whyItHappens:
          "Patrón heredado de monitoreo tradicional de servidores.",
        incorrectExample:
          "Despertar ingenieros por un job nocturno que usa 85% CPU sin afectar a ningún cliente.",
        correctedExample:
          "Despertar on-call únicamente por alertas de síntomas (SLO Multi-Window Burn Rate).",
      },
    ],
    comparisonOrVisualMarkdown: `| Señal | Dónde van IDs (\`user_id\`, \`order_id\`) | Sampling típico | Uso principal |
| :--- | :--- | :--- | :--- |
| **Métricas (Prometheus)** | **PROHIBIDO** (solo labels acotados) | 100% agregado | Detección rápida, SLOs, Burn Rate alerts |
| **Traces (OpenTelemetry)** | **Sí**, como atributos de span | Tail-Based (100% errores/lentos + 2% sanos) | Diagnóstico de latencia distribuida entre servicios |
| **Logs Estructurados JSON** | **Sí** (con \`trace_id\`, sin PII) | Niveles / retención | Causa raíz detallada del error específico |`,
    practicalApplication: {
      title: "OTel Collector Tail-Based Sampling + PromQL Multi-Window Burn Rate",
      environmentSetup: "OpenTelemetry Collector (Docker) + Node.js SDK + Prometheus.",
      prerequisites: ["2 servicios propagando `traceparent`"],
      commandsOrCode: `# Política OTel Collector (tail_sampling)
policies:
  - name: errors-policy
    type: status_code
    status_code: { status_codes: [ERROR] }
  - name: slow-traces
    type: latency
    latency: { threshold_ms: 500 }`,
      expectedOutputs:
        "100% de traces con error o `> 500ms` retenidos en Jaeger/Tempo + alerta PromQL de burn rate 14.4x en `1h` y `5m`.",
      verificationSteps: [
        "Inyectar un delay de 800ms en el 5% de requests y verificar que el 100% de esos traces aparecen con `user_id` en el span sin aparecer como label en Prometheus.",
      ],
      troubleshooting: [
        "Si los spans de un mismo trace terminan en distintos collectors de tail-sampling, añade un tier inicial con `loadbalancingexporter` particionado por `traceID`.",
      ],
      deliverables: [
        "`otel-collector-config.yaml` con tail-sampling + regla PromQL de Multi-Window Burn Rate.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Cuántos minutos de indisponibilidad mensual representa el Error Budget de un SLO de `99.9%` en 30 días?",
        hint: "30 días = `43,200` minutos; Error Budget = `0.1%`.",
        hiddenSolution:
          "`43,200 × 0.001 = 43.2 minutos` al mes de presupuesto de error.",
        specificFeedback: "Cuantificar el Error Budget alinea producto, QA y SRE en una misma métrica.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué usar `url_path` crudo (`/orders/982341/pay`) en Prometheus puede tirar tu monitoreo y cómo lo sustituyes?",
        hint: "Piensa en el número de series temporales únicas.",
        hiddenSolution:
          "Cada `order_id` crea una serie temporal nueva en RAM e índice invertido causando explosión de cardinalidad y OOMKill. Se sustituye por el template parametrizado `/orders/:id/pay` en métricas y se deja `order_id` en atributos de spans/logs enlazados por Exemplars.",
        specificFeedback: "Parametrizar rutas es una de las primeras reglas de higiene en Prometheus.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Rediseña la observabilidad de los 15 microservicios que tienen `url_path` crudo en Prometheus, head-sampling al 1% sin contexto móvil y alertas solo de `CPU > 80%`.",
        hint: "Ataca los 3 defectos y añade Exemplars + Multi-Window Burn Rate.",
        hiddenSolution:
          "1) Métricas: reemplazar `url_path` por `route_template` + Histogramas p95/p99 con Exemplars; 2) Traces: propagar W3C `traceparent` desde la app móvil a los 15 servicios y migrar a Tail-Based Sampling (100% errores y `> 500ms`, 2% sanos) con sticky routing por `trace_id`; 3) Alertas: reemplazar `CPU > 80%` por Multi-Window Burn Rate sobre el SLI de checkout móvil (`14.4x` en 1h y 5m para P1; `3x` en 24h para P3).",
        specificFeedback: "Arquitectura de observabilidad nivel Staff/SRE completa.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Diseño SRE] ¿Por qué Google SRE exige **dos ventanas simultáneas** (ej. `1h` AND `5m`) en una alerta de Burn Rate rápido en lugar de solo `1h`?",
        hint: "Piensa en qué pasa después de que el incidente ya se resolvió hace 10 minutos.",
        hiddenSolution:
          "Si solo miras la ventana de `1h`, la alerta sigue disparada durante casi una hora entera aunque el problema ya se haya resuelto hace 10 minutos (baja velocidad de reset). Exigir simultáneamente que el burn rate siga alto en la ventana corta (`5m`) garantiza que solo alerta mientras el incidente está activo y se limpia en minutos al recuperarse.",
        specificFeedback: "Multi-window elimina falsas alarmas prolongadas post-mitigación.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo de Error Budget, cardinalidad y Tail-Based Sampling.",
      masteryEvaluation: "Rediseño integral de observabilidad de 15 microservicios (`sys-d12`).",
      certificationSimulation: "Justificación matemática de alertas Multi-Window (1h AND 5m).",
    },
    consolidation: {
      essentialSummary: [
        "Correlaciona Golden Signals (Histogramas p95/p99 + Exemplars), W3C `traceparent` y Logs JSON sin PII.",
        "Mantén baja cardinalidad en Prometheus; mueve `user_id`/`order_id` a Traces y Logs con Tail-Based Sampling.",
        "Alerta por SLO Multi-Window Burn Rate, jamás por `CPU > 80%` aislado.",
      ],
      activeRecallQuestions: [
        "¿Qué ventaja concreta tienen los Prometheus Exemplars frente a añadir `user_id` como label?",
        "¿Qué requisito de arquitectura introduce Tail-Based Sampling en múltiples réplicas de OTel Collector?",
        "¿Por qué se combinan ventanas de `1h` y `5m` en una alerta P1 de Burn Rate?",
      ],
      srsCandidates: [
        {
          front: "D12 Sistemas: ¿Dónde deben ir los atributos de alta cardinalidad (`user_id`, `order_id`) y por qué NO en Prometheus?",
          back: "En Traces (spans OTel), Logs estructurados y Exemplars; en Prometheus cada combinación única crea una serie temporal en memoria provocando explosión de cardinalidad y OOMKill.",
        },
      ],
      connectionsToPrevious: [
        "Cierra el Lote 4B (`sys-d7` a `sys-d12`) y prepara el bloque final Lote 4C (`sys-d13` a `sys-d17` + `sys-career-toolbox`).",
      ],
      suggestedNextLessonId: "sys-d13",
    },
    structuredResources: [
      {
        source: "OpenTelemetry Documentation",
        author: "CNCF / OpenTelemetry",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 35,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://opentelemetry.io/docs/",
        associatedActivity: "Revisar W3C Trace Context, SDKs y configuración de Tail-Based Sampling.",
        recommendationReason: "Estándar abierto unificado de métricas, traces y logs.",
      },
      {
        source: "Google SRE Workbook — Alerting on SLOs",
        author: "Google SRE",
        resourceType: "book",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 35,
        version: "Online Edition",
        validatedAt: "2026-12-30",
        url: "https://sre.google/workbook/alerting-on-slos/",
        associatedActivity: "Estudiar alertas Multi-Window, Multi-Burn-Rate y Error Budgets.",
        recommendationReason: "Referencia canónica de SRE para alertas accionables sin fatiga.",
      },
    ],
  },
};

export const SYSTEMS_ARCH_RUBRICS_BATCH4B_BY_ID: Record<
  string,
  RubricCriterion[]
> = {
  "sys-d7": [
    {
      id: "sys-d7-r1",
      label: "Análisis matemático con la Ley de Little (L = λ × W)",
      weightPercent: 35,
      passingStandard:
        "Demuestra por qué el aumento de latencia (40ms -> 1500ms) multiplica la concurrencia en vuelo (48 -> 1,800) causando OOMKill bajo el límite de RPS.",
      source: "Stripe Rate Limiters & Queueing Theory",
    },
    {
      id: "sys-d7-r2",
      label: "Concurrency Limiting, Bounded Queues y Backpressure",
      weightPercent: 35,
      passingStandard:
        "Propone límites de concurrencia en vuelo, colas acotadas y deadline checks (CoDel/LIFO) evitando colas ilimitadas.",
      source: "AWS Builders' Library — Load Shedding",
    },
    {
      id: "sys-d7-r3",
      label: "Priority Load Shedding y semántica HTTP (429 vs 503 + Retry-After)",
      weightPercent: 30,
      passingStandard:
        "Prioriza tráfico P0 descartando rápido P2 con 503 + Retry-After y reserva 429 para cuotas por cliente.",
      source: "HTTP & Resilience Engineering Standards",
    },
  ],
  "sys-d8": [
    {
      id: "sys-d8-r1",
      label: "Evolución Expand-Contract de campos y paginación cursor",
      weightPercent: 40,
      passingStandard:
        "Coexiste `price` y `money` + soporte dual `page`/`cursor` hasta retirar legado guiado por telemetría `X-App-Version`.",
      source: "Google API Design Guide",
    },
    {
      id: "sys-d8-r2",
      label: "Manejo seguro de enums para flotas móviles",
      weightPercent: 30,
      passingStandard:
        "Reconoce que añadir valores de enum puede crashear clientes tipados y aplica Tolerant Reader / capability negotiation.",
      source: "Mobile API Backward Compatibility Patterns",
    },
    {
      id: "sys-d8-r3",
      label: "Controles automáticos de Contract Testing en CI",
      weightPercent: 30,
      passingStandard:
        "Integra `oasdiff breaking` / `buf breaking` y Pact como gates bloqueantes en PR.",
      source: "Pact & OpenAPI Contract Testing",
    },
  ],
  "sys-d9": [
    {
      id: "sys-d9-r1",
      label: "Almacenamiento respaldado por hardware (MASVS-STORAGE-1)",
      weightPercent: 35,
      passingStandard:
        "Migra tokens fuera de AsyncStorage/SharedPreferences hacia Keychain (`ThisDeviceOnly`) y Android Keystore (TEE/StrongBox).",
      source: "OWASP MASVS v2 — MASVS-STORAGE",
    },
    {
      id: "sys-d9-r2",
      label: "Biometría ligada criptográficamente (MASVS-AUTH-2)",
      weightPercent: 35,
      passingStandard:
        "Explica bypass booleano con Frida y sustituye por `SecAccessControl` / `BiometricPrompt + CryptoObject`.",
      source: "OWASP MASVS v2 — MASVS-AUTH & MASTG",
    },
    {
      id: "sys-d9-r3",
      label: "Prevención de fugas colaterales en logs/Crashlytics y backups",
      weightPercent: 30,
      passingStandard:
        "Desactiva logging HTTP en release, aplica scrubber de headers/PII, excluye backups y protege snapshots (`FLAG_SECURE`).",
      source: "OWASP MASVS-STORAGE-2",
    },
  ],
  "sys-d10": [
    {
      id: "sys-d10-r1",
      label: "OAuth 2.0 + PKCE (RFC 8252) sin client_secret ni WebViews",
      weightPercent: 35,
      passingStandard:
        "Reemplaza WebView y `client_secret` por Authorization Code + PKCE `S256` en ASWebAuthenticationSession / Custom Tabs.",
      source: "IETF RFC 8252 — OAuth 2.0 for Native Apps",
    },
    {
      id: "sys-d10-r2",
      label: "Redirecciones seguras (Universal Links / App Links)",
      weightPercent: 25,
      passingStandard:
        "Identifica URI hijacking en `payapp://cb` y exige enlaces HTTPS verificados por dominio.",
      source: "OWASP MASVS-AUTH & MASVS-PLATFORM",
    },
    {
      id: "sys-d10-r3",
      label: "TLS estricto y SPKI Pinning operable anti-bricking",
      weightPercent: 40,
      passingStandard:
        "Elimina bypass TLS compartido, configura ATS/`network_security_config` y usa SPKI SHA-256 + backup pin en HSM + expiración.",
      source: "OWASP MASVS-NETWORK",
    },
  ],
  "sys-d11": [
    {
      id: "sys-d11-r1",
      label: "Límites de seguridad en cliente (MASVS-RESILIENCE)",
      weightPercent: 30,
      passingStandard:
        "Explica por qué `RootBeer.isRooted()` y ProGuard son puenteables con Frida y exige validación de negocio server-side.",
      source: "OWASP MASVS-RESILIENCE",
    },
    {
      id: "sys-d11-r2",
      label: "Protocolo App Attest / Play Integrity con Anti-Replay",
      weightPercent: 40,
      passingStandard:
        "Diseña challenge/nonce single-use (`GETDEL`), `requestHash` ligado al payload y verificación estricta en servidor.",
      source: "Apple App Attest & Google Play Integrity Docs",
    },
    {
      id: "sys-d11-r3",
      label: "Resiliencia operativa sin SPOF (Risk-Based Step-Up)",
      weightPercent: 30,
      passingStandard:
        "Maneja dispositivos sin Play Services y caídas de atestación con circuit breaker + step-up MFA/velocity limits.",
      source: "Defense-in-Depth Mobile Architecture",
    },
  ],
  "sys-d12": [
    {
      id: "sys-d12-r1",
      label: "Higiene de cardinalidad, percentiles p95/p99 y Exemplars",
      weightPercent: 35,
      passingStandard:
        "Elimina `url_path` crudo de Prometheus usando `route_template`, Histogramas p95/p99 y Exemplars hacia traces.",
      source: "Prometheus & OpenTelemetry Best Practices",
    },
    {
      id: "sys-d12-r2",
      label: "Propagación W3C `traceparent` móvil y Tail-Based Sampling",
      weightPercent: 35,
      passingStandard:
        "Propaga contexto desde móvil a microservicios y retiene 100% de errores/lentos en OTel Collector.",
      source: "OpenTelemetry Specification",
    },
    {
      id: "sys-d12-r3",
      label: "Alertas por SLO Multi-Window Burn Rate",
      weightPercent: 30,
      passingStandard:
        "Reemplaza `CPU > 80%` por Error Budget + Burn Rate multi-ventana (ej. 1h AND 5m) alineado a síntomas de usuario.",
      source: "Google SRE Workbook — Alerting on SLOs",
    },
  ],
};
