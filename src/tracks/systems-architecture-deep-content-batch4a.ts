import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const SYSTEMS_ARCH_DEEP_BATCH4A_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "sys-d1": {
    learningObjectiveId: "SYS-D1-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "AWS Builders' Library (Timeouts, Retries & Backoff with Jitter) & RFC 9114 (HTTP/3)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En aplicaciones móviles reales (delivery, banca, pagos), una mala política de timeouts y retries amplifica caídas menores en tormentas de tráfico (retry storms) que mantienen el backend caído mucho después de recuperarse.",
      problemItSolves:
        "Elimina sockets colgados, cobros/órdenes duplicadas por reintentos ciegos y reconexiones rotas al pasar de WiFi a 4G/5G.",
      prerequisites: [
        "Fundamentos de TCP/UDP, TLS y códigos de estado HTTP (4xx vs. 5xx).",
        "Concepto básico de idempotencia en APIs REST.",
      ],
      expectedCompetencies: [
        "Diseñar presupuestos de timeout en capas (connect, read, end-to-end deadline) y exponential backoff con Full Jitter.",
        "Proteger mutaciones (`POST`) contra duplicados mediante `Idempotency-Key` y acotar tráfico de recuperación con Retry Budgets y Circuit Breakers.",
        "Justificar la adopción de HTTP/3 (QUIC) frente a HTTP/2 en redes móviles con pérdida de paquetes y cambio de interfaz WiFi ↔ 5G.",
      ],
    },
    foundations: {
      formalDefinition:
        "La resiliencia de red en sistemas distribuidos es el conjunto de controles en cliente y servidor (timeouts acotados, backoff con jitter, retry budgets, circuit breakers, idempotencia y transporte resiliente como QUIC) que contienen fallos parciales sin provocar fallos en cascada.",
      pedagogicalExplanation:
        "Imagina un estadio con 10,000 personas intentando entrar por una puerta que se traba 5 segundos. Si todos empujan al mismo tiempo cada segundo sin esperar (retries inmediatos sin jitter), nadie entra y la puerta se rompe del todo (retry storm). Si cada persona espera un tiempo aleatorio creciente (exponential backoff + full jitter), tiene un boleto numerado para que no le cobren dos veces (`Idempotency-Key`) y el portero avisa cuándo volver (`Retry-After`), el sistema se recupera en segundos.",
      analogyOrMentalModel:
        "Full Jitter desincroniza la multitud; Retry Budget fija cuántas personas extra pueden reintentar; HTTP/3 Connection Migration es cambiar de teléfono sin colgar la llamada.",
      corePrinciples: [
        "Nunca hagas una llamada de red sin `connectTimeout` y `deadline` end-to-end explícito.",
        "Solo reintenta errores transitorios (`429`, `503`, timeouts de red) y operaciones idempotentes o protegidas con `Idempotency-Key`.",
        "Exponential Backoff + Full Jitter rompe olas sincronizadas; Retry Budgets (ej. <= 10% tráfico extra) frenan retry storms.",
        "HTTP/3 (QUIC sobre UDP) elimina el Head-of-Line blocking de TCP y mantiene sesiones activas con Connection Migration.",
      ],
      bilingualTerminology: [
        {
          en: "Retry Storm (Thundering Herd)",
          es: "Tormenta de Reintentos",
          definition:
            "Amplificación exponencial de tráfico causada por clientes que reintentan simultáneamente contra un backend degradado.",
        },
        {
          en: "Exponential Backoff with Full Jitter",
          es: "Retroceso Exponencial con Aleatoriedad Completa",
          definition:
            "Espera aleatoria en `[0, min(cap, base * 2^attempt)]` que dispersa los reintentos en el tiempo.",
        },
        {
          en: "TCP Head-of-Line (HoL) Blocking",
          es: "Bloqueo de Cabecera de Línea TCP",
          definition:
            "En HTTP/2 sobre TCP, la pérdida de un solo paquete detiene todos los streams multiplexados hasta retransmitir ese paquete.",
        },
        {
          en: "QUIC Connection Migration",
          es: "Migración de Conexión QUIC",
          definition:
            "Capacidad de HTTP/3 de mantener una conexión TLS viva mediante Connection ID aunque cambie la IP del dispositivo (WiFi ↔ 5G).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Define timeouts en capas: `connectTimeout` corto (2–3s), `readTimeout` acotado (5–8s) y deadline global propagado entre microservicios para no procesar trabajo que el cliente ya abandonó.",
        "2. Clasifica errores: reintenta solo transitorios (`429`, `503`, `ECONNRESET`, timeouts); jamás reintentes `400`, `401`, `403`, `404` ni `422`.",
        "3. Implementa Full Jitter (`sleep = random(0, min(cap, base * 2^attempt))`), respeta el header `Retry-After` y limita a 2–3 intentos con un Retry Budget global.",
        "4. Exige `Idempotency-Key` (UUID generado por el cliente antes del primer intento) en todo `POST` mutador (`POST /orders`, `POST /payments`).",
        "5. Habilita HTTP/3 (QUIC) en el edge/CDN para clientes móviles con alta movilidad y pérdida de paquetes.",
      ],
      internalMechanisms:
        "En HTTP/2, una conexión TCP ordena bytes estrictamente: perder 1 paquete en el stream #1 congela los streams #2..#10 en el kernel. QUIC implementa entrega independiente por stream sobre UDP con TLS 1.3 integrado (1-RTT / 0-RTT).",
      formulasOrRules: [
        "Full Jitter: wait = random_between(0, min(cap_ms, base_ms * 2^attempt))",
        "Amplificación sin budget en N capas: tráfico = (1 + r)^N  (3 capas con 3 retries = 4^3 = 64x carga!)",
      ],
      conceptRelationships: [
        "Conecta directamente con Idempotencia en D4 (`sys-d4`) y Rate Limiting/Backpressure en D7.",
      ],
      limitationsAndExceptions: [
        "Algunos firewalls corporativos bloquean UDP/443; el cliente móvil debe soportar fallback transparente a HTTP/2 sobre TCP.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "mobile_android_ios",
        scenario:
          "Una app de delivery reintenta inmediatamente 5 veces `POST /orders` ante un `503` durante un pico de lluvia.",
        reasoning:
          "Sin jitter ni idempotencia, 10,000 usuarios generan 60,000 requests simultáneos y duplican pedidos.",
        solution:
          "Limitar a máx 3 intentos con Full Jitter (base 300ms, cap 5s), respetar `Retry-After`, aplicar Circuit Breaker en cliente/API Gateway y adjuntar `Idempotency-Key` persistida en servidor.",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Una cadena de 3 microservicios (Gateway → Orders → Payments) reintenta 3 veces en cada salto ante latencia alta.",
        reasoning:
          "Los reintentos anidados multiplican la carga por `4^3 = 64x` colapsando el servicio hoja.",
        solution:
          "Retirar retries en capas intermedias (reintentar solo en el borde o con Retry Budget <= 10%) y propagar un `Deadline` decreciente en cada hop.",
      },
      {
        level: "advanced",
        domain: "mobile_android_ios",
        scenario:
          "Repartidores pierden el estado de entrega y tardan 4s en reconectar cada vez que salen de un edificio (WiFi → 4G).",
        reasoning:
          "En TCP/HTTP2 cambiar de IP invalida la tupla `(srcIP, srcPort)` obligando a un nuevo handshake TCP + TLS.",
        solution:
          "Activar HTTP/3 (QUIC) en el edge: el Connection ID mantiene la sesión viva durante el cambio de red y elimina TCP HoL blocking en pérdida de paquetes celular.",
      },
    ],
    misconceptions: [
      {
        mistake: "Usar Exponential Backoff sin Jitter ('1s, 2s, 4s') para todos los clientes.",
        whyItHappens:
          "Se cree que espaciar los intentos basta para proteger el servidor.",
        incorrectExample:
          "10,000 apps fallan a las 19:00:00 y todas golpean juntas a las 19:00:01, 19:00:03 y 19:00:07.",
        correctedExample:
          "Aplicar Full Jitter para distribuir uniformemente los reintentos a lo largo de toda la ventana.",
      },
      {
        mistake: "Reintentar `POST /orders` sin `Idempotency-Key` cuando ocurre un read timeout.",
        whyItHappens:
          "Se asume que un timeout significa que el servidor no procesó la petición.",
        incorrectExample:
          "El servidor sí creó la orden pero la respuesta se perdió en 4G; el retry crea una segunda orden y doble cobro.",
        correctedExample:
          "Generar `Idempotency-Key` antes del primer intento y devolver la orden original en el servidor si la clave ya existe.",
      },
    ],
    comparisonOrVisualMarkdown: `| Característica | HTTP/2 (TCP) | HTTP/3 (QUIC / UDP) |
| :--- | :--- | :--- |
| **Multiplexing** | Múltiples streams en 1 conexión TCP | Streams independientes sobre UDP |
| **Head-of-Line Blocking** | Sí, a nivel TCP si se pierde 1 paquete | Eliminado entre streams independientes |
| **Cambio WiFi ↔ 5G** | Rompe conexión (nuevo TCP + TLS handshake) | **Connection Migration** transparente por Connection ID |
| **Fallback requerido** | N/A | Sí, fallback a HTTP/2 si firewall bloquea UDP/443 |`,
    practicalApplication: {
      title: "Implementación de Cliente Resiliente con Full Jitter, Retry Budget e Idempotency-Key",
      environmentSetup: "Node.js 20+ / TypeScript + Vitest.",
      prerequisites: ["Endpoint mock que devuelve 503 con `Retry-After` y timeouts simulados"],
      commandsOrCode: `function fullJitterDelayMs(attempt: number, baseMs = 300, capMs = 5000): number {
  const maxDelay = Math.min(capMs, baseMs * Math.pow(2, attempt));
  return Math.floor(Math.random() * maxDelay);
}`,
      expectedOutputs:
        "Suite que verifica dispersión de tiempos de espera, respeto a `Retry-After`, cero retries en `400/401` y envío consistente del mismo `Idempotency-Key` en todos los intentos.",
      verificationSteps: [
        "Simular 100 clientes concurrentes recibiendo `503` y confirmar que los reintentos se distribuyen sin picos sincronizados.",
      ],
      troubleshooting: [
        "Si un cliente móvil regenera el UUID de `Idempotency-Key` dentro del loop de retry, la protección falla: genéralo una sola vez antes del loop.",
      ],
      deliverables: [
        "Wrapper `resilientFetch` con pruebas unitarias de backoff, budget e idempotencia.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué códigos HTTP son seguros para reintentar y cuáles nunca deben reintentarse automáticamente?",
        hint: "Distingue fallos transitorios de errores permanentes del cliente.",
        hiddenSolution:
          "Transitorios reintentables: `429` (respetando `Retry-After`), `503`, `502`, `504` y timeouts/errores de red (solo si es idempotente). Nunca reintentar: `400`, `401`, `403`, `404`, `422`.",
        specificFeedback: "Reintentar 4xx desperdicia recursos y puede disparar bloqueos WAF.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Si tienes 3 microservicios en cadena y cada uno hace hasta 3 reintentos sin Retry Budget, ¿cuál es el factor máximo de amplificación sobre el servicio final?",
        hint: "Cada llamada puede generar `1 + 3 = 4` intentos.",
        hiddenSolution:
          "`4^3 = 64x` la carga original. Por eso los reintentos deben vivir en un solo nivel (idealmente el borde/cliente) o estar acotados por Retry Budgets.",
        specificFeedback: "La amplificación multiplicativa es la causa #1 de caídas prolongadas.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña la política cliente+servidor para `POST /orders` en una app de delivery que sufre picos de `503` durante lluvias.",
        hint: "Incluye timeouts, Full Jitter, Retry-After, Retry Budget, Circuit Breaker e Idempotency-Key.",
        hiddenSolution:
          "Cliente: `connectTimeout=3s`, `readTimeout=8s`, máx 3 intentos con Full Jitter (base 300ms, cap 5s), respetar `Retry-After`, Circuit Breaker local y mismo `Idempotency-Key` por orden. Servidor: tabla/store de idempotencia con lock atómico devolviendo la orden creada si ya existía, más load shedding con `503 + Retry-After`.",
        specificFeedback: "Combina protección de red con integridad transaccional.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Arquitectura Móvil] Un equipo migra su API a HTTP/3 esperando bajar la latencia p99 de un endpoint que tarda 1.8s en una consulta SQL sin índice. ¿Por qué HTTP/3 casi no moverá la aguja aquí y dónde sí brillaría?",
        hint: "Separa latencia de transporte de latencia de cómputo/DB.",
        hiddenSolution:
          "HTTP/3 optimiza transporte (handshake 0/1-RTT, eliminación de TCP HoL blocking y Connection Migration), ahorrando decenas o cientos de ms en redes móviles inestables, pero no acelera una query SQL lenta de 1.8s. Brilla en clientes móviles con alta pérdida de paquetes y cambios frecuentes WiFi ↔ 4G/5G.",
        specificFeedback: "Diagnostica siempre el cuello de botella real antes de cambiar protocolo.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Full Jitter, códigos reintentables y amplificación `(1+r)^N`.",
      masteryEvaluation: "Escenario arquitectónico de delivery con `503` y `POST /orders` (`sys-d1`).",
      certificationSimulation: "Evaluación realista del impacto de HTTP/3 frente a cuellos de botella de DB.",
    },
    consolidation: {
      essentialSummary: [
        "Define siempre `connectTimeout`, `readTimeout` y `deadline` propagado.",
        "Usa Exponential Backoff + Full Jitter + Retry Budgets + `Idempotency-Key` para erradicar retry storms y duplicados.",
        "HTTP/3 (QUIC) resuelve TCP HoL blocking y aporta Connection Migration en redes móviles.",
      ],
      activeRecallQuestions: [
        "¿Por qué Exponential Backoff sin Jitter sigue causando picos sincronizados?",
        "¿Cómo evita HTTP/3 que una pérdida de paquete congele todos los streams?",
        "¿Por qué no se deben apilar retries en cada salto de microservicios?",
      ],
      srsCandidates: [
        {
          front: "D1 Sistemas: ¿Qué dos ventajas concretas aporta HTTP/3 (QUIC) sobre HTTP/2 en apps móviles?",
          back: "1) Elimina TCP Head-of-Line blocking entre streams sobre UDP; 2) Soporta Connection Migration manteniendo la sesión viva al cambiar de IP entre WiFi y 4G/5G.",
        },
      ],
      connectionsToPrevious: [
        "Abre el bloque de Sistemas Distribuidos y conecta directamente con Idempotencia en D4 (`sys-d4`).",
      ],
      suggestedNextLessonId: "sys-d2",
    },
    structuredResources: [
      {
        source: "AWS Builders' Library — Timeouts, Retries and Backoff with Jitter",
        author: "Marc Brooker / AWS",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
        associatedActivity: "Estudiar demostraciones de Full Jitter y Retry Budgets en sistemas a escala.",
        recommendationReason: "Referencia canónica de arquitectura de resiliencia en producción.",
      },
      {
        source: "RFC 9114 — HTTP/3",
        author: "IETF",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "RFC 9114",
        validatedAt: "2026-12-30",
        url: "https://www.rfc-editor.org/rfc/rfc9114.html",
        associatedActivity: "Revisar mapeo de streams sobre QUIC y migración de conexión.",
        recommendationReason: "Especificación oficial del estándar HTTP/3.",
      },
    ],
  },

  "sys-d2": {
    learningObjectiveId: "SYS-D2-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Designing Data-Intensive Applications (DDIA) & Daniel Abadi PACELC Theorem",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "La mayoría de incidentes de 'datos fantasma' (crear un registro y ver 404 al recargar) ocurren porque los equipos agregan read-replicas asíncronas sin modelar replication lag ni el trade-off latencia vs. consistencia (PACELC).",
      problemItSolves:
        "Permite escalar lecturas con réplicas sin exponer datos obsoletos al autor del cambio ni sufrir pérdidas silenciosas por split-brain.",
      prerequisites: [
        "Conceptos de latencia de red y RTT (`sys-d1`).",
        "Operación básica de bases de datos relacionales (Primary/Replica).",
      ],
      expectedCompetencies: [
        "Aplicar PACELC (no solo CAP) para decidir topologías de replicación según SLOs de latencia y consistencia.",
        "Diagnosticar y mitigar anomalías de replication lag: Read-Your-Writes, Monotonic Reads y Consistent Prefix.",
        "Evaluar quorums (`W + R > N`), sloppy quorums y prevención de split-brain con fencing/STONITH.",
      ],
    },
    foundations: {
      formalDefinition:
        "El modelo PACELC extiende CAP estableciendo que si hay Partición (P) un sistema elige entre Disponibilidad (A) y Consistencia (C), pero en operación normal sin particiones (E, Else) sigue obligado a elegir entre Latencia baja (L) y Consistencia fuerte (C).",
      pedagogicalExplanation:
        "Imagina una tienda con una caja central (Primary) y 3 pantallas informativas (Read Replicas) que se actualizan cada 3 segundos. Si compras un boleto y miras de inmediato una pantalla, parece que no compraste nada (violación de Read-Your-Writes). Si miras la pantalla 1 (actualizada) y luego la pantalla 2 (atrasada), tu boleto aparece y desaparece (violación de Monotonic Reads). No necesitas quitar las pantallas: basta con mostrarle al comprador su recibo desde la caja central por 5 segundos o esperar a que la pantalla muestre el número de recibo (LSN).",
      analogyOrMentalModel:
        "LSN Watermark es el número de turno en una pantalla: solo lees de una réplica cuando ya procesó al menos tu número de turno.",
      corePrinciples: [
        "La red opera sin particiones >99.9% del tiempo: el trade-off diario real es Latencia vs. Consistencia (EL vs. EC).",
        "Read-Your-Writes se garantiza con LSN/GTID watermark o enrutamiento temporal al leader para el autor del cambio.",
        "Monotonic Reads se garantiza con sticky routing por `user_id` al mismo follower (con health fallback).",
        "`W + R > N` no implica linearizability por sí solo; y el failover automático sin fencing/quórum arriesga split-brain.",
      ],
      bilingualTerminology: [
        {
          en: "PACELC Theorem",
          es: "Teorema PACELC",
          definition:
            "Extensión de CAP que captura el trade-off Latencia vs. Consistencia en ausencia de particiones.",
        },
        {
          en: "Read-Your-Writes Consistency",
          es: "Consistencia Leer-Tus-Propias-Escrituras",
          definition:
            "Garantía de que un usuario siempre observa inmediatamente sus propias mutaciones posteriores al commit.",
        },
        {
          en: "Monotonic Reads",
          es: "Lecturas Monotónicas",
          definition:
            "Garantía de que el tiempo nunca 'retrocede' entre dos lecturas consecutivas del mismo usuario.",
        },
        {
          en: "Split-Brain & Fencing (STONITH)",
          es: "Cerebro Dividido y Aislamiento",
          definition:
            "Escenario donde dos nodos creen ser el leader simultáneamente; se previene aislando al viejo leader antes de aceptar escrituras.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Clasifica cada entidad por requisito de negocio: catálogo/feed tolera lag (PA/EL); saldos, inventario o sesiones exigen consistencia fuerte (PC/EC).",
        "2. Calcula el costo físico de RTT: replicación síncrona intra-región (entre AZs) añade ~1–3 ms; cross-region (US ↔ EU) añade 80–120 ms inevitables.",
        "3. Para Read-Your-Writes en réplicas asíncronas: devuelve `X-Replication-LSN` en el write y exige que la réplica cumpla `pg_last_wal_replay_lsn() >= LSN` (o fallback al primary si excede 30–50ms).",
        "4. Para Monotonic Reads: aplica sticky routing consistente por `user_id` hacia la misma read-replica.",
        "5. En failover, exige consenso/quórum y fencing para evitar que un leader revivido acepte escrituras obsoletas.",
      ],
      internalMechanisms:
        "PostgreSQL replica enviando registros del WAL (Write-Ahead Log) identificados por un LSN (Log Sequence Number) monotónico; comparar el LSN del commit contra `pg_last_wal_replay_lsn()` determina con precisión exacta si una réplica ya aplicó el cambio.",
      formulasOrRules: [
        "Quórum estricto: W + R > N  (ej. N=3, W=2, R=2 garantiza intersección de al menos 1 réplica)",
        "Latencia write síncrona >= RTT_entre_nodos_quorum + commit_disco",
      ],
      conceptRelationships: [
        "Interactúa con el motor WAL/B-Tree en D3 (`sys-d3`) y con los niveles de aislamiento y fencing tokens en D6 (`sys-d6`).",
      ],
      limitationsAndExceptions: [
        "En replicación síncrona con 2 AZs (N=2, quórum=2), la caída de 1 sola AZ bloquea todas las escrituras (sacrifica disponibilidad A para preservar consistencia C); por eso en producción se usan 3 AZs (N=3, quórum=2).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "apis_microservices",
        scenario:
          "Un usuario crea un ticket de soporte, es redirigido al detalle y recibe 404; al refrescar el listado el ticket aparece y desaparece.",
        reasoning:
          "El 404 inmediato viola Read-Your-Writes; el parpadeo entre refrescos viola Monotonic Reads al golpear réplicas con distinto lag.",
        solution:
          "Propagar `X-Replication-LSN` del write para garantizar Read-Your-Writes (con fallback al primary si lag > 50ms) y usar sticky routing por `user_id` para garantizar Monotonic Reads.",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Un e-commerce global (US y EU) exige `p99 < 150ms` para catálogo y cero overselling en inventario de flash sales.",
        reasoning:
          "Separar consistencia por dominio evita pagar RTT transatlántico donde no hace falta.",
        solution:
          "Catálogo en modo PA/EL (réplicas locales + CDN, lag 5s aceptable); reserva de inventario en modo PC/EC particionado por almacén/región con leader local (RTT intra-región < 15ms).",
      },
      {
        level: "advanced",
        domain: "apis_microservices",
        scenario:
          "Un equipo cambia PostgreSQL a replicación síncrona estricta entre 2 zonas de disponibilidad (AZ-A y AZ-B) para 'eliminar el lag'.",
        reasoning:
          "Según PACELC (PC/EC), aumenta la latencia de cada write (RTT inter-AZ) y con solo 2 nodos pierde tolerancia a fallos de zona.",
        solution:
          "Usar 3 AZs con quórum de 2 (tolerando 1 caída de AZ sin detener escrituras) o mantener replicación asíncrona + LSN watermark para lecturas críticas sin penalizar todas las escrituras.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que `W + R > N` garantiza linearizability automáticamente.",
        whyItHappens:
          "Se memoriza la desigualdad de quórum sin estudiar escrituras concurrentes ni sloppy quorums.",
        incorrectExample:
          "Asumir que Cassandra con `QUORUM` nunca devuelve datos obsoletos ante fallos de nodo o escrituras en vuelo.",
        correctedExample:
          "Reconocer que sin consenso/read-repair coordinado y evitando sloppy quorums, `W + R > N` puede exponer lecturas no linearizables.",
      },
      {
        mistake: "Enviar el 100% de las lecturas al Primary para resolver un bug de replication lag.",
        whyItHappens:
          "Es el parche más rápido, pero destruye la razón de existir de las read-replicas.",
        incorrectExample:
          "Desactivar el pool de lectura y saturar la CPU del Primary en horas pico.",
        correctedExample:
          "Aplicar LSN watermark o ventana corta post-write solo para el autor del cambio, manteniendo >95% del tráfico en réplicas.",
      },
    ],
    comparisonOrVisualMarkdown: `| Anomalía de Replication Lag | Síntoma visible al usuario | Mitigación recomendada |
| :--- | :--- | :--- |
| **Violación Read-Your-Writes** | Crea un recurso y al instante ve 404 | LSN/GTID watermark o enrutar al primary por ventana corta (5–10s) |
| **Violación Monotonic Reads** | El dato aparece y desaparece al refrescar | Sticky routing por \`user_id\` hacia la misma réplica |
| **Violación Consistent Prefix** | Lee una respuesta antes que la pregunta | Particionar eventos causalmente relacionados en el mismo shard/partición |`,
    practicalApplication: {
      title: "Simulación de Replication Lag y Middleware LSN Watermark en PostgreSQL",
      environmentSetup: "Docker Compose con PostgreSQL 16 (Primary + Read Replica con `recovery_min_apply_delay = '1500ms'`).",
      prerequisites: ["Node.js/TypeScript con `pg`", "Streaming replication activo"],
      commandsOrCode: `-- En Primary tras UPDATE:
SELECT pg_current_wal_lsn() AS write_lsn;
-- En Replica antes de SELECT:
SELECT pg_wal_lsn_diff(pg_last_wal_replay_lsn(), $1::pg_lsn) >= 0 AS caught_up;`,
      expectedOutputs:
        "Reducción de stale reads post-escritura de ~100% a 0% manteniendo >90% de lecturas generales en la réplica.",
      verificationSteps: [
        "Ejecutar 100 ciclos `UPDATE -> GET` inmediatos y verificar 0 lecturas obsoletas y fallback limpio cuando el lag supera 50ms.",
      ],
      troubleshooting: [
        "Si `pg_last_wal_replay_lsn()` retorna `NULL`, el nodo conectado es el Primary y no una réplica en recovery.",
      ],
      deliverables: [
        "Middleware LSN router + métricas comparativas de consistencia y latencia p50/p99.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué agrega el teorema PACELC que el teorema CAP no explica?",
        hint: "Piensa en el 99.9% del tiempo en que NO hay partición de red.",
        hiddenSolution:
          "CAP solo habla del trade-off ante particiones (P: A vs C). PACELC añade la rama Else (E): incluso sin particiones de red, un sistema distribuido debe elegir entre Latencia baja (L, replicación asíncrona) y Consistencia fuerte (C, replicación síncrona/consenso).",
        specificFeedback: "PACELC es mucho más útil para decisiones diarias de arquitectura.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Explica cómo funciona un LSN watermark para resolver Read-Your-Writes sin saturar el Primary.",
        hint: "Usa `pg_current_wal_lsn()` y `pg_last_wal_replay_lsn()`.",
        hiddenSolution:
          "Al confirmar una escritura, el servidor devuelve el LSN del commit al cliente/sesión. En lecturas inmediatas, el router comprueba si la réplica ya alcanzó ese LSN (`pg_last_wal_replay_lsn() >= write_lsn`); solo si la réplica va atrasada por encima de un presupuesto (ej. 30–50ms) enruta esa lectura puntual al Primary.",
        specificFeedback: "Mantiene la escalabilidad de lectura con experiencia consistente.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "En una plataforma SaaS con 1 Primary + 3 réplicas asíncronas (lag 3s), los usuarios ven 404 al crear un ticket y luego ven el ticket aparecer y desaparecer al refrescar. Diagnostica las 2 anomalías y diseña la solución.",
        hint: "Combina Read-Your-Writes + Monotonic Reads.",
        hiddenSolution:
          "Anomalía 1: violación de Read-Your-Writes (404 post-creación) → mitigación con LSN watermark o ventana post-write al primary. Anomalía 2: violación de Monotonic Reads (aparece/desaparece al balancear entre réplicas con distinto lag) → mitigación con sticky routing por `user_id` hacia la misma réplica saludable.",
        specificFeedback: "Cada anomalía requiere un control distinto pero complementario.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Diseño Multi-AZ] Un arquitecto propone replicación síncrona entre exactamente 2 AZs (Primary en AZ-1, Standby síncrono en AZ-2) para tener cero pérdida de datos y alta disponibilidad. ¿Cuál es la falla crítica de disponibilidad en esta topología?",
        hint: "Calcula qué pasa si AZ-2 se cae.",
        hiddenSolution:
          "Con N=2 en modo síncrono estricto, toda escritura requiere confirmación de ambos nodos. Si AZ-2 cae o sufre partición, AZ-1 no puede confirmar escrituras y la disponibilidad de escritura cae a 0%. Para tolerar 1 caída de AZ manteniendo consistencia fuerte se necesitan al menos 3 nodos/AZs con quórum de 2.",
        specificFeedback: "Un clúster de 2 nodos síncronos empeora la disponibilidad en lugar de mejorarla.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "PACELC, Read-Your-Writes y Monotonic Reads.",
      masteryEvaluation: "Escenario SaaS con lag de 3s y análisis de replicación síncrona (`sys-d2`).",
      certificationSimulation: "Detección de fallo de disponibilidad en topología síncrona de 2 AZs.",
    },
    consolidation: {
      essentialSummary: [
        "Usa PACELC para evaluar Latencia vs. Consistencia incluso sin particiones.",
        "Corrige Read-Your-Writes con LSN watermark y Monotonic Reads con sticky routing por usuario.",
        "En consenso/replicación síncrona, usa 3 AZs (quórum 2) y fencing para evitar split-brain y bloqueos por caída de 1 nodo.",
      ],
      activeRecallQuestions: [
        "¿Cuál es la diferencia práctica entre CAP y PACELC?",
        "¿Qué dos anomalías de lag se ven cuando un registro recién creado da 404 y luego parpadea?",
        "¿Por qué se requiere fencing (STONITH) durante un failover automático?",
      ],
      srsCandidates: [
        {
          front: "D2 Sistemas: ¿Cómo se corrigen Read-Your-Writes y Monotonic Reads sin enviar 100% de lecturas al Primary?",
          back: "Read-Your-Writes: LSN/GTID watermark (o ventana corta al primary para el autor). Monotonic Reads: sticky routing por `user_id` hacia la misma read-replica.",
        },
      ],
      connectionsToPrevious: [
        "Conecta los RTT de red de `sys-d1` con la replicación de almacenamiento que profundizaremos en `sys-d3`.",
      ],
      suggestedNextLessonId: "sys-d3",
    },
    structuredResources: [
      {
        source: "Designing Data-Intensive Applications — Reference Notes",
        author: "Martin Kleppmann",
        resourceType: "book",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 40,
        version: "1st Ed.",
        validatedAt: "2026-12-30",
        url: "https://dataintensive.net/",
        associatedActivity: "Revisar Capítulos 5 (Replication) y 9 (Consistency and Consensus).",
        recommendationReason: "Obra de referencia definitiva en sistemas distribuidos modernos.",
      },
      {
        source: "PACELC Paper — Problems with CAP, and Yahoo's Little Known NoSQL System",
        author: "Daniel Abadi",
        resourceType: "paper",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2012",
        validatedAt: "2026-12-30",
        url: "https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf",
        associatedActivity: "Analizar la clasificación PC/EC vs. PA/EL de bases de datos reales.",
        recommendationReason: "Paper fundacional del modelo PACELC.",
      },
    ],
  },

  "sys-d3": {
    learningObjectiveId: "SYS-D3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "PostgreSQL Indexing Internals & RocksDB LSM-Tree Architecture Guide",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Elegir el motor de almacenamiento incorrecto, una PK aleatoria (UUIDv4) en un B-Tree masivo o una shard key con un cliente gigante (hot partition) crea cuellos de botella de disco que no se arreglan comprando más CPU.",
      problemItSolves:
        "Permite diseñar esquemas, índices y claves de particionado capaces de sostener decenas de miles de escrituras por segundo con latencia p99 predecible.",
      prerequisites: [
        "SQL básico y nociones de replicación (`sys-d2`).",
      ],
      expectedCompetencies: [
        "Comparar B-Trees vs. LSM-Trees según amplificación de lectura, escritura y espacio, además de compaction stalls y bloat.",
        "Diseñar índices compuestos siguiendo la regla ESR (Equality, Sort, Range) y Covering Indexes (`INCLUDE`).",
        "Evitar hot partitions en sistemas shardeados mediante key salting / compound shard keys y consistent hashing con vnodes.",
      ],
    },
    foundations: {
      formalDefinition:
        "Los motores de almacenamiento organizan datos en disco principalmente mediante estructuras B-Tree (actualización de páginas in-place + WAL, optimizadas para lectura predecible) o LSM-Tree (escritura secuencial en MemTable + SSTables inmutables + compactación, optimizadas para alto throughput de escritura).",
      pedagogicalExplanation:
        "Un B-Tree es como un archivador alfabético impecable: buscar un expediente siempre toma 3 pasos, pero si metes fichas con códigos totalmente aleatorios (UUIDv4), abres cajones al azar y partes carpetas todo el día (page splits). Un LSM-Tree es como una bandeja de entrada donde apilas hojas rapidísimo en orden de llegada y por la noche un asistente las ordena en cajas (compactación): escribir vuela, pero buscar puede requerir revisar varias pilas (mitigado con Bloom Filters) y si el asistente se atrasa ordenando, el escritorio se congela (compaction stall).",
      analogyOrMentalModel:
        "Regla ESR (Equality, Sort, Range) es ordenar una guía telefónica primero por Ciudad (=), luego por Apellido (ORDER BY) y al final por Fecha (>).",
      corePrinciples: [
        "B-Tree: lecturas `O(log N)` muy predecibles; usa UUIDv7/ULID ordenados por tiempo en vez de UUIDv4 para evitar fragmentación.",
        "LSM-Tree: throughput de escritura secuencial masivo; mitiga read amplification con Bloom Filters y vigila compaction stalls en p99.",
        "Índice compuesto ESR + `INCLUDE` (Covering Index) habilita Index-Only Scans y evita saltos al heap.",
        "Nunca uses solo `created_at` ni solo `tenant_id` (cuando existe un cliente ballena) como shard key: usa key salting + consistent hashing con vnodes.",
      ],
      bilingualTerminology: [
        {
          en: "Write / Read / Space Amplification",
          es: "Amplificación de Escritura / Lectura / Espacio",
          definition:
            "Relación entre bytes escritos/leídos físicamente en disco frente a los bytes lógicos de la operación.",
        },
        {
          en: "Covering Index (Index-Only Scan)",
          es: "Índice de Cobertura",
          definition:
            "Índice que incluye todas las columnas necesarias para responder una query sin leer las páginas de la tabla (heap).",
        },
        {
          en: "Hot Partition",
          es: "Partición Caliente",
          definition:
            "Desbalance de tráfico donde una sola partición/shard recibe una proporción desmedida de requests y se satura mientras el resto del clúster está ocioso.",
        },
        {
          en: "Compaction Stall",
          es: "Bloqueo por Compactación",
          definition:
            "Pico severo de latencia p99 en LSM-Trees cuando la compactación en background satura IOPS y frena nuevas escrituras.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Analiza el perfil de carga (read-heavy vs. write-heavy, retención TTL, patrón de rangos) para elegir B-Tree (PostgreSQL/InnoDB) o LSM-Tree (Cassandra/ScyllaDB/RocksDB).",
        "2. En B-Trees de alta inserción, usa llaves ordenadas por tiempo (`UUIDv7` / `ULID`) y monitorea `autovacuum` para prevenir MVCC bloat.",
        "3. Diseña índices compuestos con la regla **ESR** (Equality → Sort → Range) y agrega `INCLUDE (col)` solo cuando elimine accesos costosos al heap.",
        "4. Valida cada índice crítico con `EXPLAIN (ANALYZE, BUFFERS)` revisando `shared hit/read` y el costo extra en escritura.",
        "5. Para sharding con tráfico sesgado (un tenant con 45% de eventos), aplica key salting (`org_id#bucket` con `bucket = 0..K-1`) más sort key temporal (`timestamp#event_id`), asumiendo scatter-gather acotado en `K` buckets al consultar.",
      ],
      internalMechanisms:
        "En PostgreSQL, cada `UPDATE` crea una nueva tupla (MVCC); si una columna indexada cambia, se desactivan las actualizaciones HOT (*Heap-Only Tuples*), multiplicando la amplificación de escritura en todos los índices secundarios.",
      formulasOrRules: [
        "Consistent Hashing: al añadir/quitar 1 nodo solo se mueven ~K/N claves",
        "Regla ESR: CREATE INDEX ON t (eq_col, sort_col DESC, range_col) INCLUDE (payload_col)",
      ],
      conceptRelationships: [
        "Conecta el almacenamiento físico con el Outbox/WAL de D4 (`sys-d4`) y las estrategias de caché de D5 (`sys-d5`).",
      ],
      limitationsAndExceptions: [
        "El key salting elimina hot partitions de escritura pero obliga a hacer `K` lecturas paralelas (scatter-gather) y merge ordenado en aplicación al leer un rango completo del tenant.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "performance",
        scenario:
          "Tabla `events` en PostgreSQL con 200M filas e inserciones a 8,000 TPS usando `UUIDv4` como PK sufre `p99 > 180ms`.",
        reasoning:
          "UUIDv4 inserta en páginas hoja aleatorias del B-Tree, disparando cache misses en `shared_buffers` y page splits.",
        solution:
          "Migrar nuevas inserciones a `UUIDv7` (prefijo temporal monotónico), convirtiendo el patrón en append-only sobre las hojas recientes y reduciendo IOPS de escritura ~60% (`p99 < 15ms`).",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Una consulta de paginación por `(tenant_id, status, created_at DESC)` hace Sequential Scan aunque existe un índice `(created_at, tenant_id)`.",
        reasoning:
          "Viola la regla de prefijo izquierdo y ESR: el índice empieza por rango/ordenamiento antes que igualdad.",
        solution:
          "Crear índice `(tenant_id, status, created_at DESC) INCLUDE (amount_cents)` y confirmar `Index Only Scan` en `EXPLAIN (ANALYZE, BUFFERS)`.",
      },
      {
        level: "advanced",
        domain: "banking_fintech",
        scenario:
          "Sistema de auditoría a 50,000 writes/s (retención 90 días, `p99 < 200ms` por `org_id` + rango de fechas) donde un banco genera el 45% del tráfico.",
        reasoning:
          "50k writes/s sostenidos + TTL 90 días favorecen LSM-Tree (I/O secuencial + drop de SSTables viejas por time-window compaction), pero particionar solo por `org_id` crea una hot partition.",
        solution:
          "Motor LSM-Tree (ej. ScyllaDB/Cassandra con TWCS), partition key compuesta `(org_id, day_bucket, shard_salt)` (con `shard_salt` 0..15 para el banco) y sort key `(created_at DESC, event_id)`, haciendo scatter-gather paralelo sobre 16 buckets para ese cliente.",
      },
    ],
    misconceptions: [
      {
        mistake: "Crear un índice individual para cada columna de la tabla ('por si acaso').",
        whyItHappens:
          "Se piensa solo en lecturas sin medir el costo acumulado en escrituras.",
        incorrectExample:
          "Añadir 8 índices individuales en una tabla de eventos con 10,000 inserts/s.",
        correctedExample:
          "Diseñar pocos índices compuestos ESR alineados a las queries reales y medir su impacto con `EXPLAIN (ANALYZE, BUFFERS)`.",
      },
      {
        mistake: "Usar `timestamp` / `created_at` como única partition key en un clúster distribuido.",
        whyItHappens:
          "Parece natural para consultas de rango temporal.",
        incorrectExample:
          "Particionar por día/hora hace que el 100% de las escrituras actuales caigan en un único nodo.",
        correctedExample:
          "Usar `created_at` como **sort/clustering key** dentro de una partition key distribuida (`org_id#salt`).",
      },
    ],
    comparisonOrVisualMarkdown: `| Dimensión | B-Tree (PostgreSQL / InnoDB) | LSM-Tree (RocksDB / ScyllaDB / Cassandra) |
| :--- | :--- | :--- |
| **Escritura** | In-place en páginas + WAL (sufre en claves aleatorias) | Secuencial en MemTable + SSTables (throughput masivo) |
| **Lectura** | Muy predecible (\`O(log N)\`) | Puede consultar varios niveles (mitigado con Bloom Filters) |
| **Modo de fallo típico** | Page splits, MVCC bloat sin autovacuum | Compaction stalls (picos p99 por saturación de I/O) |
| **Ideal para** | OLTP transaccional, joins, rangos predecibles | Ingestión write-heavy, series temporales, logs con TTL |`,
    practicalApplication: {
      title: "Benchmark `EXPLAIN (ANALYZE, BUFFERS)` con ESR y Covering Index",
      environmentSetup: "PostgreSQL 16 en Docker con 2 millones de filas en `orders`.",
      prerequisites: ["psql / pgbench", "Tabla `orders(id, tenant_id, status, amount_cents, created_at)`"],
      commandsOrCode: `CREATE INDEX CONCURRENTLY idx_orders_esr
  ON orders (tenant_id, status, created_at DESC)
  INCLUDE (amount_cents);
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, amount_cents FROM orders
WHERE tenant_id = 42 AND status = 'PAID'
ORDER BY created_at DESC LIMIT 50;`,
      expectedOutputs:
        "Transición de `Seq Scan` / `Bitmap Heap Scan` a `Index Only Scan` con reducción drástica de `shared read buffers`.",
      verificationSteps: [
        "Comparar buffers leídos y tiempo de inserción de 100k filas con 1 índice ESR vs. 6 índices redundantes.",
      ],
      troubleshooting: [
        "Si `Index Only Scan` muestra muchos `Heap Fetches`, ejecuta `VACUUM orders` para actualizar el visibility map.",
      ],
      deliverables: [
        "Comparativa de 3 planes `EXPLAIN (ANALYZE, BUFFERS)` + guía de diseño de índices.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué `UUIDv7` supera a `UUIDv4` como Primary Key en una tabla B-Tree de alto volumen?",
        hint: "Piensa en dónde se inserta cada fila dentro del árbol y la localidad de caché.",
        hiddenSolution:
          "`UUIDv4` es completamente aleatorio, provocando inserciones dispersas en páginas frías, cache misses en `shared_buffers` y page splits constantes. `UUIDv7` tiene prefijo de timestamp monotónico, convirtiendo las inserciones en append-only sobre las páginas hoja calientes.",
        specificFeedback: "Una sola elección de tipo de ID puede reducir IOPS en más del 50%.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Aplica la regla ESR para crear el índice óptimo para: `WHERE org_id = $1 AND severity = 'HIGH' AND created_at >= $2 ORDER BY created_at DESC`.",
        hint: "Equality → Sort → Range.",
        hiddenSolution:
          "`(org_id, severity, created_at DESC)` — primero las columnas de igualdad (`org_id`, `severity`), luego `created_at DESC` que cubre tanto el ordenamiento como el rango.",
        specificFeedback: "ESR evita pasos costosos de `Sort` en memoria/disco.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña el motor y las claves de particionado/ordenamiento para 50,000 writes/s de auditoría (retención 90 días, `p99 < 200ms`) donde un banco genera el 45% de los eventos.",
        hint: "Elige entre B-Tree y LSM-Tree y mitiga la hot partition del banco sin romper rangos de fecha.",
        hiddenSolution:
          "Motor LSM-Tree (por I/O secuencial y expiración eficiente por ventanas de tiempo, vigilando compaction stalls con TWCS). Partition key `(org_id, day_bucket, salt)` con salting dinámico para el banco (ej. 16 buckets) y sort key `(created_at DESC, event_id)`. Las lecturas del banco ejecutan scatter-gather paralelo sobre los 16 buckets con merge ordenado en memoria.",
        specificFeedback: "Equilibra throughput extremo con consultas por rango acotadas.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Debugging Producción] Una tabla en Cassandra empieza a sufrir picos `p99` de 4 segundos cada 30 minutos aunque el tráfico de clientes es constante. ¿Qué mecanismo interno del LSM-Tree investigas primero?",
        hint: "Piensa en el mantenimiento en background de SSTables.",
        hiddenSolution:
          "Compaction stalls (tormentas de compactación): al fusionar múltiples SSTables simultáneamente se satura el ancho de banda de disco/IOPS y se frenan lecturas y escrituras. Se audita la estrategia de compactación (ej. pasar a TWCS para datos con TTL), límites de throughput de compactación y ratio de espacio libre en disco.",
        specificFeedback: "Conocer la estructura interna del motor acorta horas de triage.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "B-Tree vs. LSM-Tree, UUIDv7 y regla ESR.",
      masteryEvaluation: "Escenario de auditoría a 50,000 writes/s con cliente ballena (`sys-d3`).",
      certificationSimulation: "Diagnóstico de picos p99 periódicos por compaction stalls.",
    },
    consolidation: {
      essentialSummary: [
        "Elige B-Tree para OLTP predecible (con UUIDv7 y autovacuum sano) y LSM-Tree para ingestión write-heavy (vigilando compaction stalls y Bloom Filters).",
        "Diseña índices compuestos con la regla ESR y verifica siempre con `EXPLAIN (ANALYZE, BUFFERS)`.",
        "Evita hot partitions con key salting / compound partition keys y consistent hashing con vnodes.",
      ],
      activeRecallQuestions: [
        "¿Qué significa la regla ESR para índices compuestos?",
        "¿Por qué una partition key basada solo en `tenant_id` falla cuando existe un cliente enterprise dominante?",
        "¿Qué problema mitigan los Bloom Filters en un LSM-Tree?",
      ],
      srsCandidates: [
        {
          front: "D3 Sistemas: ¿Qué trade-off introduce el Key Salting para mitigar una Hot Partition?",
          back: "Reparte las escrituras de una clave caliente en K shards eliminando el throttling, a cambio de requerir scatter-gather (K lecturas paralelas + merge) al consultar el rango completo.",
        },
      ],
      connectionsToPrevious: [
        "Complementa la replicación de `sys-d2` y prepara el patrón Transactional Outbox sobre WAL en `sys-d4`.",
      ],
      suggestedNextLessonId: "sys-d4",
    },
    structuredResources: [
      {
        source: "PostgreSQL Documentation — Indexes & Concurrency",
        author: "PostgreSQL Global Development Group",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 35,
        version: "PostgreSQL 16+",
        validatedAt: "2026-12-30",
        url: "https://www.postgresql.org/docs/current/indexes.html",
        associatedActivity: "Revisar Index-Only Scans, Covering Indexes (`INCLUDE`) y costos de mantenimiento.",
        recommendationReason: "Documentación oficial de referencia para B-Trees y MVCC.",
      },
      {
        source: "RocksDB Architecture Guide (LSM-Tree)",
        author: "Meta / RocksDB",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://github.com/facebook/rocksdb/wiki/RocksDB-Overview",
        associatedActivity: "Estudiar MemTable, SSTables, Bloom Filters y estrategias de compactación.",
        recommendationReason: "Referencia técnica oficial de motores LSM-Tree modernos.",
      },
    ],
  },

  "sys-d4": {
    learningObjectiveId: "SYS-D4-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Microservices.io Transactional Outbox & Debezium CDC Outbox Event Router",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Escribir en PostgreSQL y luego publicar en Kafka/SQS sin coordinación (dual-write) garantiza eventos perdidos o fantasmas en producción. Y asumir entrega 'exactly-once' en consumidores provoca cobros o créditos duplicados cada vez que un broker rebalancea.",
      problemItSolves:
        "Garantiza entrega confiable sin 2PC distribuido mediante Transactional Outbox + consumidores idempotentes + manejo disciplinado de Poison Pills con DLQ.",
      prerequisites: [
        "Transacciones ACID básicas y WAL (`sys-d3`).",
        "Idempotencia de cliente (`sys-d1`).",
      ],
      expectedCompetencies: [
        "Eliminar el dual-write aplicando Transactional Outbox y evaluando Polling Publisher (`SKIP LOCKED`) vs. CDC (Debezium).",
        "Diseñar consumidores idempotentes atómicos (`processed_events` en la misma transacción) bajo entrega at-least-once.",
        "Separar errores transitorios de poison pills, configurar DLQ con alertas/redrive y garantizar orden por `aggregate_id`.",
      ],
    },
    foundations: {
      formalDefinition:
        "El patrón Transactional Outbox persiste los eventos de dominio en una tabla local dentro de la misma transacción ACID que muta el estado de negocio, delegando su publicación asíncrona al broker con garantía at-least-once que se combina con consumidores idempotentes para lograr semántica efectivamente-una-vez (effectively-once).",
      pedagogicalExplanation:
        "Si anotas una venta en tu cuaderno y luego caminas al correo a enviar la factura, un tropiezo a mitad de camino deja la venta anotada pero el paquete sin enviar (dual-write). Con Outbox, dejas el recibo y la carta sellada juntos dentro de la misma caja fuerte en un solo acto (transacción ACID). Luego un mensajero (Polling o Debezium) recoge las cartas de la caja fuerte. Como el mensajero puede entregar dos veces una carta si duda de que llegó (at-least-once), el receptor anota el número de carta en su libreta (`processed_events`) para nunca acreditar dos veces el mismo cheque.",
      analogyOrMentalModel:
        "Transactional Outbox + Consumidor Idempotente = 'At-least-once' en el cable + 'At-most-once' en el efecto secundario = 'Effectively-once' en negocio.",
      corePrinciples: [
        "Nunca hagas dual-write directo entre DB y broker sin Outbox.",
        "Asume siempre entrega at-least-once y posibles reordenamientos: la idempotencia del consumidor es obligatoria.",
        "Usa `partition_key = aggregate_id` cuando el orden por entidad importa (ej. `created` antes de `cancelled`).",
        "Clasifica errores en el consumidor: reintenta transitorios con backoff y desvía poison pills a DLQ para no bloquear la partición.",
      ],
      bilingualTerminology: [
        {
          en: "Dual-Write Problem",
          es: "Problema de Doble Escritura",
          definition:
            "Inconsistencia silenciosa cuando una operación escribe en dos sistemas independientes (DB y broker) sin atomicidad.",
        },
        {
          en: "Transactional Outbox + CDC",
          es: "Bandeja de Salida Transaccional + Captura de Datos de Cambio",
          definition:
            "Inserción atómica del evento en tabla `outbox_events` seguida de publicación vía polling o lectura del WAL (Debezium).",
        },
        {
          en: "Poison Pill & Dead-Letter Queue (DLQ)",
          es: "Mensaje Venenoso y Cola de Mensajes Muertos",
          definition:
            "Mensaje corrupto o deterministamente fallido que se desvía a una cola separada con metadatos de error para evitar bloqueos infinitos.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. En el productor, inserta el cambio de negocio y la fila en `outbox_events` dentro de un único `BEGIN ... COMMIT`.",
        "2. Elige relay: **Polling Publisher** (`SELECT ... FOR UPDATE SKIP LOCKED`, simple, 100ms–1s) o **CDC / Debezium** (lee el WAL, latencia ~20ms, sin polling pero requiere monitorear replication slots).",
        "3. Publica al broker usando `partition_key = aggregate_id` (ej. `subscription_id`) para preservar orden por entidad.",
        "4. En cada consumidor, ejecuta `INSERT INTO processed_events (event_id) VALUES ($1) ON CONFLICT DO NOTHING` dentro de la misma transacción que suma créditos o muta estado; si ya existía, haz ACK inmediato.",
        "5. Para efectos externos (emails/pagos), propaga `event_id` como `Idempotency-Key`.",
        "6. Configura retry topics para errores transitorios y DLQ con alerta `dlq_messages > 0` + runbook de redrive para poison pills; purga/particiona `outbox_events` periódicamente.",
      ],
      internalMechanisms:
        "Si un consumidor CDC (Debezium) cae y su *replication slot* en PostgreSQL queda inactivo durante horas, PostgreSQL retiene todos los segmentos WAL pendientes y puede llenar el disco del Primary; por eso `max_slot_wal_keep_size` y alertas de slot lag son obligatorias.",
      formulasOrRules: [
        "Effectively-Once = At-Least-Once (Outbox + Broker) ∩ Idempotent Consumer (PK event_id en misma TX)",
      ],
      conceptRelationships: [
        "Extiende la idempotencia HTTP de `sys-d1` a pipelines asíncronos y se apoya en transacciones/locks de `sys-d6`.",
      ],
      limitationsAndExceptions: [
        "La tabla `processed_events` crece indefinidamente si no se particiona por fecha o se define una ventana de retención acorde al horizonte máximo de replay del broker.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Facturación actualiza `subscription` en Postgres y publica `subscription.renewed` en Kafka; a veces el evento se pierde y en rebalanceos algunos usuarios reciben 2,000 tokens en vez de 1,000.",
        reasoning:
          "La pérdida viene del dual-write; los 2,000 tokens vienen de entrega at-least-once en rebalanceo sin consumidor idempotente.",
        solution:
          "Transactional Outbox en Postgres + consumidor de créditos que inserta `event_id` en `processed_events` dentro de la misma TX que suma `+1,000` tokens (`ON CONFLICT DO NOTHING`).",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Un mensaje con JSON corrupto en la partición 3 de Kafka lanza `JsonParseException` y frena otros 10,000 eventos válidos.",
        reasoning:
          "Reintentar indefinidamente un error de deserialización permanente bloquea la partición completa.",
        solution:
          "Clasificar `JsonParseException` como error no recuperable, enviarlo a `orders.dlq` con headers de causa/stacktrace, avanzar el offset y disparar alerta P2.",
      },
      {
        level: "advanced",
        domain: "apis_microservices",
        scenario:
          "Decidir entre Polling Publisher (`SKIP LOCKED`) y Debezium CDC para un servicio de 4,000 eventos/s con requisito de latencia `< 100ms`.",
        reasoning:
          "A 4,000 eventos/s y `< 100ms`, el polling constante añade contención y CPU al Primary; CDC lee el WAL secuencialmente.",
        solution:
          "Elegir Debezium CDC con `Outbox Event Router`, configurando `max_slot_wal_keep_size`, alertas de WAL lag y particionado/purga automática de `outbox_events`.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que activar 'exactly-once' en Kafka elimina la necesidad de consumidores idempotentes.",
        whyItHappens:
          "Se confunde Kafka Transactions (dentro de Kafka) con efectos secundarios en bases de datos o APIs externas.",
        incorrectExample:
          "Sumar `credits = credits + 1000` en Postgres sin registrar `event_id` confiando en la configuración del broker.",
        correctedExample:
          "Guardar `event_id` en `processed_events` dentro de la misma transacción SQL que modifica el saldo.",
      },
      {
        mistake: "Crear una DLQ sin alertas ni proceso de redrive.",
        whyItHappens:
          "Se configura la DLQ para 'que no bloquee' y nadie vuelve a mirarla.",
        incorrectExample:
          "Acumular 4,000 facturas fallidas en una DLQ durante 2 semanas sin que nadie se entere.",
        correctedExample:
          "Instrumentar alerta `dlq_messages > 0`, guardar causa/stacktrace en headers y disponer de herramienta segura de replay.",
      },
    ],
    comparisonOrVisualMarkdown: `| Mecanismo Outbox | Latencia típica | Carga sobre DB | Complejidad operativa |
| :--- | :--- | :--- | :--- |
| **Polling Publisher (\`SKIP LOCKED\`)** | 100ms – 1s | Media (queries periódicas) | Baja (solo un worker en tu stack) |
| **Log Tailing / CDC (Debezium)** | 10ms – 50ms | Muy baja (lee WAL secuencial) | Alta (Kafka Connect + monitoreo de replication slots) |`,
    practicalApplication: {
      title: "Implementación de Transactional Outbox + Consumidor Idempotente con Inyección de Crash",
      environmentSetup: "PostgreSQL 16 + Node.js/TypeScript.",
      prerequisites: ["Tablas `orders`, `outbox_events` y `processed_events`"],
      commandsOrCode: `-- Consumidor idempotente atómico
BEGIN;
INSERT INTO processed_events (event_id) VALUES ($1) ON CONFLICT (event_id) DO NOTHING RETURNING event_id;
-- Solo si retornó fila (nuevo evento):
UPDATE user_credits SET balance = balance + 1000 WHERE user_id = $2;
COMMIT;`,
      expectedOutputs:
        "Prueba automatizada inyectando crash antes de marcar `published_at` que demuestra 0 eventos perdidos y 0 créditos duplicados.",
      verificationSteps: [
        "Entregar el mismo `event_id` 3 veces seguidas al consumidor y confirmar que el saldo solo aumentó una vez (`+1000`).",
      ],
      troubleshooting: [
        "Si insertas en `processed_events` en una transacción separada de `UPDATE user_credits`, un crash entre ambas rompe la garantía: deben compartir la misma TX.",
      ],
      deliverables: [
        "Relay Outbox + consumidor idempotente + test de crash-recovery.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué invertir el orden del dual-write (publicar primero en Kafka y hacer COMMIT después en Postgres) tampoco resuelve el problema?",
        hint: "Piensa qué pasa si el COMMIT falla por constraint o timeout.",
        hiddenSolution:
          "Si la publicación en Kafka tiene éxito pero el COMMIT en PostgreSQL falla, los consumidores reciben un evento fantasma de un cambio que nunca existió en la base de datos.",
        specificFeedback: "Cualquier secuencia de dos escrituras separadas tiene una ventana de fallo.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué riesgo operativo crítico debes monitorear al usar Debezium CDC con replication slots en PostgreSQL?",
        hint: "Piensa en el disco del Primary si el conector se detiene.",
        hiddenSolution:
          "Si el conector CDC falla o se retrasa, PostgreSQL retiene el WAL indefinidamente para ese replication slot hasta llenar el disco del Primary y tumbar la DB. Se mitiga con `max_slot_wal_keep_size` y alertas de lag del slot.",
        specificFeedback: "CDC reduce polling pero introduce riesgo de disco por WAL retenido.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña la arquitectura end-to-end para facturación (`subscription.renewed` → notificaciones + +1,000 créditos) eliminando eventos perdidos y créditos duplicados en rebalanceos Kafka.",
        hint: "Cubre productor Outbox, partition key, ambos consumidores y DLQ.",
        hiddenSolution:
          "Productor: `UPDATE subscriptions` + `INSERT INTO outbox_events` en la misma TX; relay (Polling o Debezium) publica con `partition_key = subscription_id`. Consumidor créditos: `INSERT INTO processed_events(event_id) ON CONFLICT DO NOTHING` + `UPDATE credits` en la misma TX. Consumidor notificaciones: propaga `event_id` como `Idempotency-Key` al proveedor de email. Errores de esquema van a DLQ con alerta y redrive.",
        specificFeedback: "Cubre atomicidad de origen, orden por entidad e idempotencia en destino.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Incident Post-Mortem] Un servicio usa Outbox correctamente, pero 6 meses después las escrituras de pedidos se volvieron 4x más lentas y la tabla `outbox_events` ocupa 180 GB. ¿Qué faltó en el diseño?",
        hint: "Piensa en el ciclo de vida de eventos ya publicados.",
        hiddenSolution:
          "Faltó estrategia de retención/purga: `outbox_events` acumuló millones de filas publicadas generando bloat de tabla/índices y sobrecarga de vacuum. Solución: particionar `outbox_events` por día/hora y hacer `DROP PARTITION` (o eliminar inmediatamente en CDC tras commit si Debezium captura el `INSERT`).",
        specificFeedback: "En producción, toda tabla append-only necesita política de purga/particionado.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Dual-write, Polling vs. CDC y manejo de poison pills.",
      masteryEvaluation: "Escenario de facturación + créditos con rebalanceo Kafka (`sys-d4`).",
      certificationSimulation: "Diagnóstico de degradación por crecimiento sin purga de `outbox_events`.",
    },
    consolidation: {
      essentialSummary: [
        "Elimina el dual-write con Transactional Outbox (Polling `SKIP LOCKED` para simplicidad o CDC Debezium para baja latencia/alto volumen).",
        "Combina at-least-once con consumidores idempotentes (`processed_events` en la misma TX) y `partition_key = aggregate_id`.",
        "Desvía poison pills a DLQ monitoreadas y particiona/purga `outbox_events`.",
      ],
      activeRecallQuestions: [
        "¿Por qué `processed_events` debe actualizarse en la misma transacción que el estado de negocio?",
        "¿Cuándo prefieres Polling Publisher vs. Debezium CDC?",
        "¿Cómo evita una DLQ que un solo mensaje corrupto detenga toda una partición?",
      ],
      srsCandidates: [
        {
          front: "D4 Sistemas: ¿Cómo se logra semántica 'effectively-once' entre PostgreSQL y un consumidor Kafka?",
          back: "Transactional Outbox en el productor (garantía at-least-once sin dual-write) + tabla `processed_events (event_id PK)` en la misma transacción SQL del consumidor.",
        },
      ],
      connectionsToPrevious: [
        "Cierra el Tier 1 de Fundamentos Distribuidos (`sys-d1` a `sys-d4`) y da paso a Caché y Concurrencia (`sys-d5`).",
      ],
      suggestedNextLessonId: "sys-d5",
    },
    structuredResources: [
      {
        source: "Microservices.io — Transactional Outbox Pattern",
        author: "Chris Richardson",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://microservices.io/patterns/data/transactional-outbox.html",
        associatedActivity: "Revisar variantes Polling Publisher vs. Transaction Log Tailing.",
        recommendationReason: "Especificación canónica del patrón Transactional Outbox.",
      },
      {
        source: "Debezium Documentation — Outbox Event Router",
        author: "Red Hat / Debezium",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2.x",
        validatedAt: "2026-12-30",
        url: "https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html",
        associatedActivity: "Estudiar enrutamiento de eventos Outbox desde WAL hacia Kafka.",
        recommendationReason: "Documentación oficial de implementación CDC en producción.",
      },
    ],
  },

  "sys-d5": {
    learningObjectiveId: "SYS-D5-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Redis Caching Patterns & Distributed Caching Reliability Engineering",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Agregar Redis 'para que vuele' sin diseñar expiración, coalescing y defensa contra claves inexistentes convierte la caché en un amplificador de caídas cuando una clave caliente expira o bots atacan IDs aleatorios.",
      problemItSolves:
        "Previene colapsos de PostgreSQL causados por Cache Stampede, Cache Penetration y Cache Avalanche.",
      prerequisites: [
        "Conceptos de latencia, timeouts y almacenamiento (`sys-d1`, `sys-d3`).",
      ],
      expectedCompetencies: [
        "Diferenciar Cache-Aside, Write-Through y Write-Behind con sus trade-offs de consistencia y latencia.",
        "Diagnosticar y mitigar Cache Stampede (Singleflight, PER, Stale-While-Revalidate), Cache Penetration (Null caching + Bloom Filter) y Cache Avalanche (TTL Jitter).",
        "Diseñar políticas de invalidación seguras bajo alta concurrencia.",
      ],
    },
    foundations: {
      formalDefinition:
        "Una arquitectura de caché distribuida desacopla la tasa de lectura de la capacidad de la base de datos primaria mediante almacenamiento rápido en memoria, gobernado por estrategias de poblado/invalidación y controles contra tres fallos sistémicos: Stampede, Penetration y Avalanche.",
      pedagogicalExplanation:
        "Imagina una cafetería con una pizarra de menú (Redis) frente a la cocina (PostgreSQL). Si borras toda la pizarra a las 12:00 en punto (Avalanche), 5,000 clientes entran a preguntar a la cocina a la vez. Si borras solo el plato del día (Stampede), 5,000 preguntan por ese plato al mismo segundo. Y si un bromista pregunta por 100 platos inventados que nunca están en la pizarra (Penetration), cada pregunta entra directo a la cocina. Soluciones: renovar precios con tiempos escalonados (TTL Jitter), que solo 1 mesero pregunte a la cocina mientras los demás esperan (Singleflight) y poner un cartel de 'No existe' o un portero con lista rápida (Bloom Filter).",
      analogyOrMentalModel:
        "Singleflight = 1 solo mesero entra a la cocina por todos; TTL Jitter = escalonar vencimientos; Bloom Filter = filtro ultrarrápido de 'definitivamente no existe'.",
      corePrinciples: [
        "Cache Stampede: mitigar con Request Coalescing / Singleflight, Probabilistic Early Expiration (PER) o Stale-While-Revalidate.",
        "Cache Penetration: mitigar cacheando negativos (TTL corto 30–60s) + Bloom Filter delante de Redis.",
        "Cache Avalanche: mitigar siempre añadiendo TTL Jitter (`baseTTL + random(0..jitter)`) y protegiendo la DB con circuit breaker.",
        "Cache-Aside domina lecturas tolerantes a breve staleness; Write-Through asegura consistencia de escritura a costa de latencia; Write-Behind arriesga pérdida de datos si cae Redis.",
      ],
      bilingualTerminology: [
        {
          en: "Cache Stampede (Thundering Herd)",
          es: "Estampida de Caché",
          definition:
            "Expiración de una clave ultra caliente que provoca miles de misses simultáneos hacia la base de datos.",
        },
        {
          en: "Cache Penetration",
          es: "Penetración de Caché",
          definition:
            "Tráfico dirigido a claves inexistentes que siempre produce cache miss y golpea directamente la DB.",
        },
        {
          en: "Cache Avalanche",
          es: "Avalancha de Caché",
          definition:
            "Expiración sincronizada de miles de claves en el mismo instante (o caída del nodo caché) que satura el origen.",
        },
        {
          en: "Request Coalescing (Singleflight)",
          es: "Fusión de Peticiones Concurrentes",
          definition:
            "Patrón donde múltiples requests concurrentes por la misma clave comparten una única consulta en vuelo a la DB.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Selecciona el patrón base: Cache-Aside para catálogos/perfiles; evalúa Write-Through solo si las lecturas exigen frescura inmediata tras cada escritura.",
        "2. Añade **TTL Jitter** obligatorio a toda clave (`3600 + random(0..600)`) para erradicar Cache Avalanche.",
        "3. Implementa **Singleflight** por pod (y/o Stale-While-Revalidate con refresh asíncrono en Redis) para absorber Cache Stampede en claves calientes.",
        "4. Protege contra bots/IDs inexistentes con un **Bloom Filter** (memoria mínima, 0% falsos negativos) + cacheo de resultados nulos (`NOT_FOUND` con TTL corto de 60s).",
        "5. Instrumenta métricas de `cache_hit_ratio`, latencia de miss y tasa de recálculos concurrentes.",
      ],
      internalMechanisms:
        "Un Bloom Filter garantiza 0% de falsos negativos (si dice 'no existe', definitivamente no existe en DB) y una tasa pequeña configurable de falsos positivos (ej. 1%), usando solo ~10 bits por elemento frente a kilobytes de caché completa.",
      formulasOrRules: [
        "TTL_efectivo = TTL_base + random(0, jitter_max)",
        "Carga DB bajo miss = RPS × (1 - HitRatio)  (bajar HitRatio de 99% a 90% multiplica la carga en DB por 10x!)",
      ],
      conceptRelationships: [
        "Protege el almacenamiento B-Tree/LSM de `sys-d3` y se combina con locks/fencing de `sys-d6`.",
      ],
      limitationsAndExceptions: [
        "Un Bloom Filter estándar no soporta borrados fácilmente (requiere Counting Bloom Filter o reconstrucción periódica); además, cachear nulos con TTL demasiado largo puede ocultar registros recién creados si no invalidas al crear.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "performance",
        scenario:
          "Un catálogo de promociones (20,000 RPS) carga todas las claves cada hora con TTL fijo de `3600s` y cada hora en punto PostgreSQL colapsa.",
        reasoning:
          "Todas las claves expiran en el mismo segundo provocando **Cache Avalanche**.",
        solution:
          "Aplicar TTL Jitter (`3600s + random(0..600s)`) y precarga escalonada (Stale-While-Revalidate), aplanando el pico de recomputación.",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "Bots envían millones de peticiones con `promo_id` aleatorios inexistentes que atraviesan Redis y tumban PostgreSQL.",
        reasoning:
          "Es **Cache Penetration**: los IDs inexistentes nunca se guardan en Redis y cada request golpea la DB.",
        solution:
          "Colocar un Bloom Filter con los `promo_id` válidos delante de Redis (rechaza el 99% de IDs falsos en microsegundos) + cachear `NOT_FOUND` con TTL corto (60s) + rate limiting en borde.",
      },
      {
        level: "advanced",
        domain: "performance",
        scenario:
          "Una sola clave ultra caliente (`home:flash-sale`) expira bajo 5,000 requests simultáneos.",
        reasoning:
          "Es **Cache Stampede**: los 5,000 requests ven miss a la vez y ejecutan 5,000 queries idénticas.",
        solution:
          "Combinar Singleflight en cada pod (reduce 5,000 queries a 1 por pod) + Stale-While-Revalidate / mutex lock en Redis (1 solo pod recalcula en background mientras todos sirven el valor ligeramente obsoleto sin degradar p99).",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que bajar el cache hit ratio de 99% a 95% 'solo es un 4% de diferencia'.",
        whyItHappens:
          "Se mira el hit ratio en lugar del miss ratio que llega a la DB.",
        incorrectExample:
          "Ignorar una caída de hit ratio de 99% a 95% en un endpoint de 20,000 RPS.",
        correctedExample:
          "Calcular el tráfico a DB: pasar de 1% miss (200 RPS) a 5% miss (1,000 RPS) **quintuplica (5x)** la carga sobre PostgreSQL.",
      },
      {
        mistake: "Usar Write-Behind (write-back) en caché para datos financieros críticos.",
        whyItHappens:
          "Atrae la latencia ultrabaja de escribir solo en Redis.",
        incorrectExample:
          "Confirmar un pago tras escribir solo en Redis esperando que un worker asíncrono lo vuelque a Postgres.",
        correctedExample:
          "Si Redis falla antes del flush, el dinero confirmado se pierde; usa persistencia ACID en DB + Cache-Aside o invalidación tras commit.",
      },
    ],
    comparisonOrVisualMarkdown: `| Modo de Fallo | Causa Raíz | Mitigación Principal | Trade-off |
| :--- | :--- | :--- | :--- |
| **Cache Stampede** | Expira 1 clave muy caliente bajo concurrencia | Singleflight + Stale-While-Revalidate / PER | Ligero staleness breve o complejidad de lock |
| **Cache Penetration** | Consultas masivas a IDs inexistentes | Bloom Filter + Null Caching (TTL corto) | Memoria del filtro + falsos positivos (~1%) |
| **Cache Avalanche** | Miles de claves expiran al mismo segundo | TTL Jitter + Circuit Breaker en DB | Ventana de frescura menos uniforme |`,
    practicalApplication: {
      title: "Singleflight + TTL Jitter + Null Caching contra Stampede y Penetration",
      environmentSetup: "Node.js 20+ / TypeScript + Vitest.",
      prerequisites: ["Simulador de DB con contador de invocaciones concurrentes"],
      commandsOrCode: `const inflight = new Map<string, Promise<unknown>>();
async function singleflight<T>(key: string, fn: () => Promise<T>): Promise<T> {
  if (inflight.has(key)) return inflight.get(key) as Promise<T>;
  const p = fn().finally(() => inflight.delete(key));
  inflight.set(key, p);
  return p;
}`,
      expectedOutputs:
        "500 requests concurrentes por la misma clave disparan exactamente 1 sola consulta a la DB simulada.",
      verificationSteps: [
        "Verificar que si `fn()` rechaza, la clave se limpia de `inflight` en `finally` para no envenenar futuros intentos.",
      ],
      troubleshooting: [
        "Si un pod tiene Singleflight local pero corres 40 pods, aún pueden pasar 40 queries simultáneas; combina con Stale-While-Revalidate o lock distribuido en Redis.",
      ],
      deliverables: [
        "Módulo `cache-guard.ts` con Singleflight, TTL Jitter y pruebas de concurrencia.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Si tu API recibe 10,000 RPS y el cache hit ratio baja de 99% a 95%, ¿en qué factor se multiplica la carga sobre PostgreSQL?",
        hint: "Compara el miss ratio: 1% vs. 5%.",
        hiddenSolution:
          "Se multiplica por **5x** (de 100 RPS a 500 RPS golpeando directamente la base de datos).",
        specificFeedback: "En sistemas cacheados, piensa siempre en miss ratio, no solo en hit ratio.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué un Bloom Filter es ideal contra Cache Penetration y qué garantía matemática ofrece?",
        hint: "Recuerda falsos positivos vs. falsos negativos.",
        hiddenSolution:
          "Ocupa muy poca memoria (~10 bits/clave) y garantiza **0% falsos negativos**: si el Bloom Filter dice que `promo_id` no existe, es 100% seguro que no está en la DB y se rechaza inmediatamente sin tocar Redis ni PostgreSQL.",
        specificFeedback: "Bloquea tráfico bot de IDs aleatorios con costo casi cero.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Un catálogo de promociones (20,000 RPS) se carga cada hora con TTL fijo de 3600s y además sufre ataques de bots con `promo_id` inexistentes. Identifica los 2 fenómenos y diseña la mitigación completa con sus trade-offs.",
        hint: "Avalanche + Penetration.",
        hiddenSolution:
          "1) Cache Avalanche (TTL fijo 3600s sincronizado) → añadir TTL Jitter (`3600 + random(0..600)`) + Stale-While-Revalidate/Singleflight (trade-off: leve staleness acotado). 2) Cache Penetration (IDs inexistentes de bots) → Bloom Filter delante de Redis + cacheo de nulos con TTL corto 60s (trade-off: memoria del filtro, reconstrucción ante borrados e invalidar el null cache si se crea ese ID).",
        specificFeedback: "Ataca ambos vectores sin sacrificar disponibilidad de la DB.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Race Condition en Invalidación] Tu servicio hace Cache-Aside: al actualizar un precio, primero hace `DEL key` en Redis y luego `UPDATE products` en Postgres. Bajo alta concurrencia, el precio viejo reaparece en Redis durante 1 hora. ¿Por qué ocurrió y cómo lo corriges?",
        hint: "Traza un lector concurrente que llega entre `DEL` y `COMMIT`.",
        hiddenSolution:
          "Entre `DEL key` y el `COMMIT` del `UPDATE`, un lector concurrente ve cache miss, lee el precio viejo de Postgres y vuelve a escribirlo en Redis con TTL de 1 hora. Corrección: ejecutar `UPDATE` + `COMMIT` primero y luego `DEL key` (o invalidación basada en versión/CDC Outbox).",
        specificFeedback: "El orden `DB Commit -> Cache Invalidate` reduce drásticamente la ventana de race condition.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo de impacto de miss ratio y distinción Stampede/Penetration/Avalanche.",
      masteryEvaluation: "Escenario de catálogo 20,000 RPS con TTL fijo y bots (`sys-d5`).",
      certificationSimulation: "Diagnóstico de race condition `DEL -> UPDATE` en Cache-Aside.",
    },
    consolidation: {
      essentialSummary: [
        "Mitiga Cache Stampede con Singleflight + Stale-While-Revalidate, Penetration con Bloom Filter + Null Caching y Avalanche con TTL Jitter.",
        "Evalúa siempre el impacto sobre la DB en términos de miss ratio (`1 - HitRatio`).",
        "Invalida caché después del `COMMIT` en DB (o vía CDC/versionado), nunca antes.",
      ],
      activeRecallQuestions: [
        "¿Qué diferencia exactamente a Cache Stampede de Cache Avalanche?",
        "¿Por qué un Bloom Filter puede tener falsos positivos pero nunca falsos negativos?",
        "¿Por qué Write-Behind es peligroso para datos transaccionales críticos?",
      ],
      srsCandidates: [
        {
          front: "D5 Sistemas: ¿Qué 3 modos de fallo de caché existen y cuál es la mitigación principal de cada uno?",
          back: "Stampede -> Singleflight / Stale-While-Revalidate; Penetration -> Bloom Filter + Null Caching; Avalanche -> TTL Jitter + Circuit Breaker.",
        },
      ],
      connectionsToPrevious: [
        "Protege el almacenamiento de `sys-d3` y abre el análisis profundo de concurrencia y locks en `sys-d6`.",
      ],
      suggestedNextLessonId: "sys-d6",
    },
    structuredResources: [
      {
        source: "Redis Documentation — Caching Patterns",
        author: "Redis",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "Redis 7+",
        validatedAt: "2026-12-30",
        url: "https://redis.io/docs/latest/develop/use/patterns/",
        associatedActivity: "Revisar patrones de caché, expiración y estructuras probabilísticas (Bloom Filters).",
        recommendationReason: "Documentación oficial de patrones de caché en producción.",
      },
      {
        source: "Designing Data-Intensive Applications — Caching & Derived Data",
        author: "Martin Kleppmann",
        resourceType: "book",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "1st Ed.",
        validatedAt: "2026-12-30",
        url: "https://dataintensive.net/",
        associatedActivity: "Analizar invalidación y consistencia de datos derivados.",
        recommendationReason: "Marco conceptual sólido sobre consistencia en cachés distribuidas.",
      },
    ],
  },

  "sys-d6": {
    learningObjectiveId: "SYS-D6-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "PostgreSQL Transaction Isolation (MVCC/SSI) & Martin Kleppmann Distributed Locking",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Los bugs de concurrencia (Lost Updates, Write Skew, Deadlocks y locks distribuidos vencidos tras pausas de GC) pasan todas las pruebas unitarias locales y solo explotan bajo tráfico real corrompiendo saldos, reservas o inventario.",
      problemItSolves:
        "Proporciona criterios exactos para elegir aislamiento SQL, Optimistic vs. Pessimistic Locking y Fencing Tokens cuando la corrección de datos es no negociable.",
      prerequisites: [
        "Transacciones SQL y replicación (`sys-d2`, `sys-d4`).",
      ],
      expectedCompetencies: [
        "Distinguir anomalías por nivel de aislamiento (Read Committed → Lost Updates; Repeatable Read/Snapshot → Write Skew; Serializable/SSI → retries `40001`).",
        "Elegir entre Optimistic Locking (`version`) y Pessimistic Locking (`SELECT FOR UPDATE` con orden determinista y `lock_timeout`).",
        "Explicar por qué un distributed lock sin Fencing Token (como Redis `SET NX` o Redlock solo) falla ante GC pauses y cómo cerrar la brecha en storage.",
      ],
    },
    foundations: {
      formalDefinition:
        "El control de concurrencia coordina operaciones simultáneas sobre estado compartido mediante niveles de aislamiento transaccional (MVCC, Snapshot Isolation, SSI), protocolos de bloqueo (Optimistic CAS vs. Pessimistic Locks) y tokens monotónicos de cercado (Fencing Tokens) en sistemas distribuidos.",
      pedagogicalExplanation:
        "Imagina dos recepcionistas reservando la última sala de juntas (Write Skew): ambas ven que la sala está libre en su pantalla y cada una anota una reunión en su propia hoja, provocando doble reserva. Y con un lock distribuido en Redis pasa algo aún más sutil: si Ana toma la llave de la bodega por 10 segundos pero se queda congelada 12 segundos (pausa de GC), la llave expira y Luis entra a guardar cajas; cuando Ana despierta sin saber que su llave venció, sobrescribe el trabajo de Luis. La única cura real es un número de turno creciente (Fencing Token) que la propia bodega verifica antes de aceptar cualquier escritura.",
      analogyOrMentalModel:
        "Fencing Token es un sello numérico creciente: si la bodega ya aceptó el sello #34 de Luis, rechaza automáticamente el sello atrasado #33 de Ana aunque Ana jure que tenía la llave.",
      corePrinciples: [
        "Read Committed permite Lost Updates; Repeatable Read/Snapshot permite Write Skew; Serializable (SSI) bloquea ambos exigiendo retry loop ante `SQLSTATE 40001`.",
        "Optimistic Locking (`WHERE version = $v`) brilla en baja contención; Pessimistic Locking (`SELECT FOR UPDATE` en orden `ORDER BY id ASC` + `lock_timeout`) brilla en alta contención.",
        "Un lock en Redis (`SET NX PX`) sirve para eficiencia (evitar trabajo duplicado), NUNCA para corrección de datos sin Fencing Token verificado en el storage.",
      ],
      bilingualTerminology: [
        {
          en: "Lost Update & Write Skew",
          es: "Actualización Perdida y Sesgo de Escritura",
          definition:
            "Lost Update ocurre cuando dos TX sobrescriben la misma fila; Write Skew ocurre cuando dos TX leen una precondición compartida y modifican filas distintas violando una invariante global.",
        },
        {
          en: "Optimistic vs. Pessimistic Locking",
          es: "Bloqueo Optimista vs. Pesimista",
          definition:
            "Optimista detecta conflictos al escribir (`WHERE version = $v`); Pesimista serializa al leer (`SELECT FOR UPDATE`).",
        },
        {
          en: "Fencing Token",
          es: "Token de Cercado Monotónico",
          definition:
            "Número estrictamente creciente emitido por el servicio de consenso al otorgar un lock y validado por el recurso de almacenamiento para rechazar escrituras de holders expirados.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Identifica la invariante de negocio: si afecta una sola fila (ej. saldo de cuenta), basta actualización atómica (`SET balance = balance - $x WHERE balance >= $x`) o Optimistic/Pessimistic Locking.",
        "2. Si la invariante abarca múltiples filas (ej. 'máximo 1 reserva solapada' o 'al menos 1 médico de guardia'), Snapshot Isolation NO basta: usa `SERIALIZABLE` (con retry loop en `40001`), constraint de exclusión (`EXCLUDE USING gist`) o lock sobre un registro padre.",
        "3. Al usar `SELECT FOR UPDATE` en múltiples filas (ej. transferencia entre cuenta A y cuenta B), adquiere siempre los locks en orden determinista (`ORDER BY id ASC`) y fija `SET LOCAL lock_timeout = '2s'` para evitar deadlocks y colas infinitas.",
        "4. Si necesitas exclusión mutua distribuida para **corrección** (no solo eficiencia), usa un servicio de consenso (etcd/ZooKeeper) que emita un **Fencing Token** monotónico y haz que el almacenamiento rechace cualquier escritura con `token < last_accepted_token`.",
      ],
      internalMechanisms:
        "PostgreSQL implementa `SERIALIZABLE` mediante SSI (*Serializable Snapshot Isolation*): rastrea dependencias lectura-escritura (SIREAD locks) sin bloquear lectores y aborta una transacción con `SQLSTATE 40001` cuando detecta un ciclo potencial de Write Skew.",
      formulasOrRules: [
        "CAS Optimista: UPDATE accounts SET balance = balance - $amt, version = version + 1 WHERE id = $id AND version = $v",
        "Regla Fencing en Storage: ACCEPT write IFF incoming_token > stored_max_token",
      ],
      conceptRelationships: [
        "Cierra el bloque de concurrencia/estado iniciado en `sys-d2` y `sys-d4`, y prepara Rate Limiting y Backpressure en `sys-d7`.",
      ],
      limitationsAndExceptions: [
        "El uso indiscriminado de `SERIALIZABLE` bajo alta contención multiplica aborts `40001`; cuando la invariante puede expresarse con una constraint física (`UNIQUE` / `EXCLUDE`) o `SELECT FOR UPDATE` sobre un aggregate root, suele ser más rápido y predecible.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Dos retiros concurrentes de $30 sobre una cuenta con $100 bajo Read Committed leen ambos `100` y escriben `70` (Lost Update).",
        reasoning:
          "El patrón read-modify-write en aplicación bajo Read Committed no es atómico.",
        solution:
          "Usar actualización atómica `UPDATE accounts SET balance = balance - 30 WHERE id = $1 AND balance >= 30`, o Optimistic Locking con `version` / `SELECT FOR UPDATE`.",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "En una clínica, dos médicos en guardia ven que hay 2 médicos activos bajo `REPEATABLE READ` y ambos se dan de baja simultáneamente dejando 0 médicos (Write Skew).",
        reasoning:
          "Cada transacción modifica una fila diferente, por lo que Snapshot Isolation no detecta conflicto de fila.",
        solution:
          "Usar `SERIALIZABLE` (SSI en Postgres) con retry loop en `SQLSTATE 40001`, o materializar el conflicto bloqueando la fila del turno (`SELECT ... FROM shifts WHERE shift_id = $1 FOR UPDATE`).",
      },
      {
        level: "advanced",
        domain: "apis_microservices",
        scenario:
          "Worker A toma un lock en Redis (TTL 10s), sufre un GC pause de 12s; Worker B toma el lock y escribe versión nueva; Worker A despierta y sobrescribe el archivo.",
        reasoning:
          "Un lock con TTL sin validación en el storage no protege contra pausas arbitrarias de procesos o retrasos de red.",
        solution:
          "Emitir un Fencing Token monotónico (`token = 33` para A, `token = 34` para B) desde consenso (etcd/DB sequence) y exigir que el storage valide `incoming_token > current_token`, rechazando la escritura tardía de A.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que `REPEATABLE READ` en PostgreSQL previene todas las anomalías de concurrencia.",
        whyItHappens:
          "Como Postgres previene Lost Updates en `REPEATABLE READ`, muchos asumen que equivale a `SERIALIZABLE`.",
        incorrectExample:
          "Usar `REPEATABLE READ` para garantizar que no haya doble reserva de horarios solapados.",
        correctedExample:
          "Reconocer que `REPEATABLE READ` permite Write Skew; usar `SERIALIZABLE` + retry `40001` o una constraint `EXCLUDE USING gist`.",
      },
      {
        mistake: "Usar Redis `SET key val NX PX 10000` (o Redlock) como única garantía de corrección financiera.",
        whyItHappens:
          "Se asume que los relojes y los tiempos de ejecución de procesos son acotados.",
        incorrectExample:
          "Confiar en un lock Redis sin Fencing Token ni constraint única en DB para evitar doble desembolso.",
        correctedExample:
          "Usar locks de Redis solo para eficiencia y garantizar la corrección con Fencing Tokens o constraints transaccionales en la base de datos.",
      },
    ],
    comparisonOrVisualMarkdown: `| Nivel / Mecanismo | Previene Lost Update | Previene Write Skew | Trade-off principal |
| :--- | :--- | :--- | :--- |
| **Read Committed** | No | No | Menor overhead, requiere CAS/locks explícitos |
| **Repeatable Read (PG)** | Sí (abort \`40001\`) | **No** | Permite Write Skew entre filas distintas |
| **Serializable (SSI)** | Sí | Sí | Mayor tasa de aborts \`40001\` (exige retry loop) |
| **Distributed Lock sin Fencing** | Solo eficiencia | No (falla ante GC pause) | Inseguro para corrección sin validación en storage |`,
    practicalApplication: {
      title: "Reproducción de Write Skew y Prevención con SSI + Fencing Token",
      environmentSetup: "PostgreSQL 16 + Node.js/TypeScript.",
      prerequisites: ["Tabla `on_call(doctor_id, shift_id, active)` y tabla `fenced_state(id, fencing_token, payload)`"],
      commandsOrCode: `-- Validación atómica de Fencing Token en storage
UPDATE fenced_state
SET payload = $2, fencing_token = $3
WHERE id = $1 AND fencing_token < $3;`,
      expectedOutputs:
        "1) Demostración de Write Skew bajo `REPEATABLE READ` y bloqueo correcto bajo `SERIALIZABLE` (`40001`); 2) Rechazo determinista de escritura con `fencing_token` obsoleto.",
      verificationSteps: [
        "Simular Worker A con `token=33` llegando después de Worker B con `token=34` y confirmar `rowCount === 0`.",
      ],
      troubleshooting: [
        "Al usar `SELECT FOR UPDATE` entre 2 cuentas (transferencias), si A bloquea `(1 -> 2)` y B bloquea `(2 -> 1)` habrá deadlock; ordena siempre `[minId, maxId]` antes de bloquear.",
      ],
      deliverables: [
        "Script reproducible de Write Skew + prueba de Fencing Token y prevención de deadlocks.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Cuál es la diferencia exacta entre Lost Update y Write Skew?",
        hint: "Fíjate si las dos transacciones modifican la misma fila o filas diferentes.",
        hiddenSolution:
          "En Lost Update dos transacciones leen y modifican la **misma fila**, sobrescribiendo el cambio de la otra. En Write Skew dos transacciones leen una precondición compartida y modifican **filas distintas**, violando una invariante global.",
        specificFeedback: "Distinguir ambos evita elegir un nivel de aislamiento insuficiente.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Cómo previenes deadlocks cuando dos transferencias bancarias concurrentes bloquean pares de cuentas con `SELECT FOR UPDATE`?",
        hint: "Piensa en el orden de adquisición de locks.",
        hiddenSolution:
          "Adquiriendo siempre los locks en un orden total determinista (ej. `ORDER BY account_id ASC`, bloqueando primero el ID menor y luego el mayor) y configurando un `lock_timeout` corto.",
        specificFeedback: "Romper la espera circular elimina deadlocks por diseño.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Explica paso a paso cómo un GC pause de 12s rompe un distributed lock de Redis con TTL 10s y cómo los Fencing Tokens cierran esa vulnerabilidad.",
        hint: "Traza Cliente A, expiración, Cliente B, despertar de A y validación en storage.",
        hiddenSolution:
          "1) A adquiere lock (TTL 10s) y se pausa 12s por GC; 2) el lock expira y B lo adquiere escribiendo nuevo estado; 3) A despierta y sobrescribe el estado de B. Con Fencing Tokens: el servicio de consenso emite token monotónico (`A=33`, `B=34`) y el storage solo acepta escrituras con `incoming_token > stored_token`, rechazando la escritura tardía de A (`33 < 34`).",
        specificFeedback: "La seguridad real exige cooperación del almacenamiento, no solo del lock.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Diseño Alta Contención] Una venta flash de 100 entradas recibe 5,000 compras simultáneas sobre el mismo evento. Un dev usa Optimistic Locking (`WHERE version = $v`). ¿Qué falla bajo esta contención extrema y qué alternativa propones?",
        hint: "Calcula cuántos de los 5,000 fallarán el CAS y reintentarán a la vez.",
        hiddenSolution:
          "Bajo altísima contención sobre la misma fila, Optimistic Locking produce 99%+ de colisiones, causando livelock y tormenta de reintentos. Alternativa: actualización atómica condicional (`UPDATE events SET seats_left = seats_left - 1 WHERE id = $1 AND seats_left > 0`), Pessimistic Locking con cola/sharding de inventario (ej. 10 buckets de 10 entradas) o reserva en Redis Lua atómico + Outbox.",
        specificFeedback: "Optimistic Locking es para baja contención; en alta contención se serializa o se particiona el contador.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Lost Update vs. Write Skew, prevención de deadlocks y Fencing Tokens.",
      masteryEvaluation: "Escenario completo de concurrencia, aislamiento SQL y distributed locks (`sys-d6`).",
      certificationSimulation: "Rediseño de venta flash donde Optimistic Locking entra en livelock.",
    },
    consolidation: {
      essentialSummary: [
        "Conoce qué anomalía permite cada nivel: Read Committed (Lost Updates), Repeatable Read (Write Skew), Serializable (exige retry `40001`).",
        "Usa Optimistic Locking en baja contención y Pessimistic Locking (orden determinista + `lock_timeout`) o atomic updates en alta contención.",
        "Nunca confíes en un distributed lock sin Fencing Token verificado en storage para corrección de datos.",
      ],
      activeRecallQuestions: [
        "¿Por qué `REPEATABLE READ` en PostgreSQL no evita Write Skew?",
        "¿Cuándo conviene Optimistic Locking frente a Pessimistic Locking?",
        "¿Por qué un lock en Redis sirve para eficiencia pero no para corrección sin Fencing Tokens?",
      ],
      srsCandidates: [
        {
          front: "D6 Sistemas: ¿Por qué un Distributed Lock en Redis (TTL 10s) no garantiza corrección ante un GC pause?",
          back: "Porque el proceso pausado puede despertar tras vencer el TTL y sobrescribir datos del nuevo holder; solo un Fencing Token monotónico validado por el storage garantiza corrección.",
        },
      ],
      connectionsToPrevious: [
        "Cierra el Lote 4A (`sys-d1` a `sys-d6`) y prepara Rate Limiting, APIs y Seguridad Móvil en Lote 4B (`sys-d7` a `sys-d12`).",
      ],
      suggestedNextLessonId: "sys-d7",
    },
    structuredResources: [
      {
        source: "Martin Kleppmann — How to do distributed locking",
        author: "Martin Kleppmann",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "2016",
        validatedAt: "2026-12-30",
        url: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
        associatedActivity: "Estudiar la demostración de GC pause + Redlock y el uso de Fencing Tokens.",
        recommendationReason: "Artículo clásico imprescindible sobre corrección en locks distribuidos.",
      },
      {
        source: "PostgreSQL Documentation — Transaction Isolation",
        author: "PostgreSQL Global Development Group",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "PostgreSQL 16+",
        validatedAt: "2026-12-30",
        url: "https://www.postgresql.org/docs/current/transaction-iso.html",
        associatedActivity: "Contrastar Read Committed, Repeatable Read y Serializable Snapshot Isolation (SSI).",
        recommendationReason: "Especificación oficial de aislamiento y códigos `40001` en PostgreSQL.",
      },
    ],
  },
};

export const SYSTEMS_ARCH_RUBRICS_BATCH4A_BY_ID: Record<
  string,
  RubricCriterion[]
> = {
  "sys-d1": [
    {
      id: "sys-d1-r1",
      label: "Timeouts en capas, Full Jitter y Retry Budgets",
      weightPercent: 40,
      passingStandard:
        "Define connect/read/deadline timeouts, exponential backoff con Full Jitter, respeto a Retry-After y límite anti-retry-storm.",
      source: "AWS Builders' Library — Timeouts, Retries and Backoff with Jitter",
    },
    {
      id: "sys-d1-r2",
      label: "Protección idempotente de mutaciones POST",
      weightPercent: 35,
      passingStandard:
        "Exige Idempotency-Key generada antes del primer intento y persistida atómicamente en servidor.",
      source: "Distributed API Resilience Standards",
    },
    {
      id: "sys-d1-r3",
      label: "Ventajas concretas de HTTP/3 (QUIC) en móvil",
      weightPercent: 25,
      passingStandard:
        "Explica eliminación de TCP Head-of-Line blocking y Connection Migration entre WiFi y 4G/5G.",
      source: "RFC 9114 — HTTP/3",
    },
  ],
  "sys-d2": [
    {
      id: "sys-d2-r1",
      label: "Identificación exacta de anomalías de Replication Lag",
      weightPercent: 35,
      passingStandard:
        "Nombra correctamente violación de Read-Your-Writes y Monotonic Reads.",
      source: "Designing Data-Intensive Applications (DDIA)",
    },
    {
      id: "sys-d2-r2",
      label: "Mitigación sin saturar el Primary",
      weightPercent: 35,
      passingStandard:
        "Propone LSN/GTID watermark (o ventana post-write) y sticky routing por user_id manteniendo >90% de lecturas en réplicas.",
      source: "PostgreSQL Streaming Replication Practices",
    },
    {
      id: "sys-d2-r3",
      label: "Análisis PACELC de replicación síncrona en 2 AZs",
      weightPercent: 30,
      passingStandard:
        "Explica aumento de latencia (EC) y pérdida de disponibilidad de escritura si cae 1 de las 2 AZs (necesidad de 3 AZs).",
      source: "Daniel Abadi — PACELC Theorem",
    },
  ],
  "sys-d3": [
    {
      id: "sys-d3-r1",
      label: "Elección B-Tree vs. LSM-Tree con amplificaciones",
      weightPercent: 40,
      passingStandard:
        "Analiza write/read/space amplification, compaction stalls y retención TTL para 50,000 writes/s.",
      source: "PostgreSQL & RocksDB Architecture Guides",
    },
    {
      id: "sys-d3-r2",
      label: "Diseño de Partition Key anti-Hot-Partition",
      weightPercent: 35,
      passingStandard:
        "Aplica key salting / compound partition key para repartir el cliente con 45% de tráfico.",
      source: "Distributed Storage Partitioning Standards",
    },
    {
      id: "sys-d3-r3",
      label: "Sort key temporal y trade-off de scatter-gather",
      weightPercent: 25,
      passingStandard:
        "Preserva consultas por rango de fechas con sort key y reconoce el scatter-gather acotado en lectura.",
      source: "DDIA Chapter 6 — Partitioning",
    },
  ],
  "sys-d4": [
    {
      id: "sys-d4-r1",
      label: "Eliminación de dual-write con Transactional Outbox",
      weightPercent: 40,
      passingStandard:
        "Inserta negocio + outbox_events en la misma transacción ACID y compara Polling (SKIP LOCKED) vs. CDC (Debezium).",
      source: "Microservices.io Transactional Outbox & Debezium",
    },
    {
      id: "sys-d4-r2",
      label: "Consumidores idempotentes atómicos bajo at-least-once",
      weightPercent: 35,
      passingStandard:
        "Persiste event_id en processed_events dentro de la misma TX que aplica créditos y propaga Idempotency-Key externa.",
      source: "Event-Driven Idempotency Standards",
    },
    {
      id: "sys-d4-r3",
      label: "Orden por partición y gestión operativa de DLQ",
      weightPercent: 25,
      passingStandard:
        "Usa partition_key por entidad, separa poison pills hacia DLQ con alerta y runbook de redrive.",
      source: "Kafka & Messaging Reliability Patterns",
    },
  ],
  "sys-d5": [
    {
      id: "sys-d5-r1",
      label: "Diagnóstico exacto de Cache Avalanche y Cache Penetration",
      weightPercent: 35,
      passingStandard:
        "Identifica expiración sincronizada (Avalanche) y consultas de bots a IDs inexistentes (Penetration).",
      source: "Redis Caching Patterns",
    },
    {
      id: "sys-d5-r2",
      label: "Mitigaciones técnicas concretas",
      weightPercent: 40,
      passingStandard:
        "Propone TTL Jitter + Singleflight/Stale-While-Revalidate y Bloom Filter + Null Caching de TTL corto.",
      source: "High-Throughput Caching Engineering",
    },
    {
      id: "sys-d5-r3",
      label: "Análisis de trade-offs de consistencia y memoria",
      weightPercent: 25,
      passingStandard:
        "Cuantifica staleness acotado, memoria del Bloom Filter, falsos positivos e invalidación de negativos.",
      source: "DDIA & Redis Architecture",
    },
  ],
  "sys-d6": [
    {
      id: "sys-d6-r1",
      label: "Aislamiento SQL y anomalías (Lost Update vs. Write Skew)",
      weightPercent: 35,
      passingStandard:
        "Distingue Read Committed, Repeatable Read y Serializable (SSI + retry 40001) sobre casos concretos.",
      source: "PostgreSQL Transaction Isolation Documentation",
    },
    {
      id: "sys-d6-r2",
      label: "Optimistic vs. Pessimistic Locking y prevención de deadlocks",
      weightPercent: 30,
      passingStandard:
        "Elige estrategia según nivel de contención y aplica orden determinista + lock_timeout.",
      source: "Database Concurrency Control Standards",
    },
    {
      id: "sys-d6-r3",
      label: "Distributed Locks y Fencing Tokens ante GC pauses",
      weightPercent: 35,
      passingStandard:
        "Demuestra por qué Redis SET NX falla para corrección y exige Fencing Token validado por el storage.",
      source: "Martin Kleppmann — How to do distributed locking",
    },
  ],
};
