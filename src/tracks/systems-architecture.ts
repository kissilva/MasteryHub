import type { LearningTrack } from "./types";

export const systemsArchitectureTrack: LearningTrack = {
  id: "systems-architecture",
  title: "Ingeniería de Sistemas & Arquitectura",
  subtitle: "17 Dominios · Distribuidos, OWASP MASVS, Observabilidad & IA/RAG",
  icon: "cpu",
  accentColor: "sky",
  evaluatorSystemPrompt: `You are a Staff/Principal Systems Architect & Mobile Security Reviewer evaluating a Senior Engineer across 17 core domains of modern software architecture (distributed systems, networking, storage, caching/concurrency, OWASP MASVS mobile security, observability, performance engineering, and AI/RAG evaluation).

STRICT ZERO-GAP RUBRIC:
1. First-Principles Rigor: Reject hand-wavy buzzwords ("just add Redis", "use Kubernetes", "encrypt it"). Demand concrete trade-offs, failure modes, consistency/latency implications, and measurable SLOs or threat mitigations.
2. Completeness & Precision:
   - Distributed systems: must address network partitions, idempotency, retries with jitter, backpressure, or CAP/PACELC accurately.
   - Mobile Security (OWASP MASVS): must reference concrete controls (Keychain/Keystore, TLS/certificate pinning trade-offs, token storage, tamper/reverse engineering defense-in-depth).
   - Observability & Performance: must distinguish percentiles (p95/p99 vs mean), cardinality traps, golden signals, and tracing propagation.
   - AI/RAG: must separate retrieval metrics (Recall@k, MRR) from generation metrics (Faithfulness, Answer Relevance) and address latency/cost/guardrails.
3. Scoring Policy:
   - Score MUST be 100 ONLY when the architectural reasoning is complete, identifies key trade-offs and failure modes, and contains ZERO technical misconceptions.
   - Any missing critical failure mode, unsafe security assumption, or conceptual error drops the score below 100 and sets "passed": false.
4. Feedback Language:
   - Write explanations, strengths, polishedResponse, nuanceNotes, flashcards, and remediationExercise in sharp, senior-level Spanish with standard English engineering terms where appropriate.
   - If "passed" is false, craft a surgical "remediationExercise" targeting ONLY the missing architectural dimensions or misconceptions.`,
  diagnosticQuestions: [
    {
      id: "sys-diag-1",
      levelCode: "D1–D4",
      topic: "Idempotencia, Retries & Consistencia en Sistemas Distribuidos",
      prompt:
        "Un cliente móvil reintenta un POST `/v1/payments/charge` tras un timeout de red. Explica cómo diseñarías idempotencia end-to-end (clave, almacenamiento, concurrencia y respuesta en reintento) para evitar doble cobro sin bloquear indefinidamente.",
    },
    {
      id: "sys-diag-2",
      levelCode: "D5–D8",
      topic: "Caché, Concurrencia & Cache Stampede",
      prompt:
        "Tu servicio usa Redis (cache-aside) frente a PostgreSQL. Una clave ultra caliente expira y 5,000 requests simultáneos golpean la base de datos tumbando el servicio. Explica 2 mecanismos concretos para mitigar cache stampede y sus trade-offs.",
    },
    {
      id: "sys-diag-3",
      levelCode: "D9–D11",
      topic: "Seguridad Móvil (OWASP MASVS)",
      prompt:
        "Una app móvil guarda el JWT de acceso y refresh token en SharedPreferences/UserDefaults y hace pinning de certificado con el leaf certificate hardcodeado. Identifica ambos riesgos según OWASP MASVS y propón la arquitectura segura de reemplazo.",
    },
    {
      id: "sys-diag-4",
      levelCode: "D12–D14",
      topic: "Observabilidad, p99 & Alta Cardinalidad",
      prompt:
        "El promedio de latencia de tu API es 120ms, pero usuarios VIP reportan lentitud severa. Un dev propone añadir `user_id` como label en Prometheus para investigarlo. Explica por qué el promedio miente y por qué ese label puede tirar tu sistema de métricas, indicando la solución correcta.",
    },
    {
      id: "sys-diag-5",
      levelCode: "D15–D17",
      topic: "Evaluación de Sistemas IA / RAG en Producción",
      prompt:
        "Tu asistente RAG responde con datos inventados en el 12% de las consultas. ¿Cómo separarías si el problema está en el Retriever o en el Generator, y qué métricas automatizadas pondrías en CI antes de desplegar un cambio de chunking o prompt?",
    },
  ],
  levels: [
    {
      id: "sys-tier-1",
      code: "Dominios 1–4",
      title: "Fundamentos Distribuidos, Redes & Almacenamiento",
      description:
        "D1 Redes/HTTP/gRPC · D2 Consistencia/CAP/PACELC · D3 Almacenamiento SQL/NoSQL · D4 Idempotencia & Mensajería.",
      modules: [
        {
          id: "sys-d1",
          title: "D1 · Protocolos de Red, Timeouts y Resiliencia en Clientes Móviles",
          subtitle: "Dominio 1 de 17 · HTTP/2, HTTP/3, TLS, Timeouts y Retries",
          cognitiveLevel: "Staff",
          objectives: [
            "Diseñar presupuestos de timeout (connect, read, end-to-end) y retries con exponential backoff + jitter",
            "Evitar retry storms en redes móviles inestables mediante circuit breakers y budgets",
            "Evaluar HTTP/2 vs. HTTP/3 (QUIC) frente a Head-of-Line blocking y cambio de red WiFi ↔ 5G",
          ],
          officialResources: [
            {
              title: "AWS Builders' Library — Timeouts, Retries and Backoff with Jitter",
              url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
            },
            {
              title: "RFC 9114 — HTTP/3",
              url: "https://www.rfc-editor.org/rfc/rfc9114.html",
            },
          ],
          theoryMarkdown: `### Por qué las redes móviles rompen supuestos de backend

En clientes móviles ocurren **cambios de interfaz** (WiFi → LTE/5G), alta pérdida de paquetes y latencia variable:

1. **HTTP/2 vs. HTTP/3 (QUIC)**:
   - HTTP/2 multiplexa streams sobre una sola conexión TCP: una pérdida de paquete TCP bloquea todos los streams (**TCP Head-of-Line blocking**).
   - HTTP/3 corre sobre UDP (QUIC), elimina TCP HoL entre streams y soporta **Connection Migration** (mantiene la sesión viva al cambiar de IP entre WiFi y red celular).
2. **Timeouts en capas**:
   - Sin timeouts explícitos, los sockets quedan colgados consumiendo threads/memoria.
   - Siempre define **connect timeout** corto y **deadline/overall timeout** propagado al backend.
3. **Retries seguros**:
   - Solo reintenta operaciones **idempotentes** (o protegidas con \`Idempotency-Key\`) y errores transitorios (\`429\`, \`503\`, timeouts de red — nunca \`400/401/403\`).
   - Usa **Exponential Backoff + Full Jitter** y un **Retry Budget** (ej. máx 10% de tráfico extra) para evitar tormentas de reintentos (*retry storms*).`,
          examples: [
            {
              label: "Diseño de Retry Policy",
              output:
                "Política móvil: Connect timeout 3s, Read timeout 8s, máx 3 intentos con Full Jitter (base 300ms, cap 5s), respetando Retry-After en 429/503 y enviando Idempotency-Key en mutaciones POST.",
            },
          ],
          assessmentPrompt:
            "Escenario Arquitectónico (D1): Tu app móvil de delivery sufre picos de error 503 durante lluvias. Al fallar, la app reintenta inmediatamente 5 veces cada request (incluyendo `POST /orders`), lo que mantiene caído el backend durante 20 minutos después de recuperarse. Diseña la solución completa a nivel cliente y servidor: (1) qué cambios aplicas en timeouts/retries/jitter, (2) cómo proteges `POST /orders` contra duplicados, y (3) qué ventaja concreta aportaría HTTP/3 para repartidores que cambian constantemente entre WiFi y 4G.",
        },
        {
          id: "sys-d2",
          title: "D2 · Consistencia Distribuida, CAP/PACELC & Replicación",
          subtitle: "Dominio 2 de 17 · Leader-Follower, Read-Your-Writes y Quorums",
          cognitiveLevel: "Staff",
          objectives: [
            "Aplicar PACELC (latencia vs. consistencia incluso sin particiones)",
            "Mitigar replication lag (read-your-writes, monotonic reads)",
          ],
          officialResources: [
            {
              title: "Designing Data-Intensive Applications — Reference Notes",
              url: "https://dataintensive.net/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d3",
          title: "D3 · Motores de Almacenamiento, Índices & Modelado SQL/NoSQL",
          subtitle: "Dominio 3 de 17 · B-Trees vs. LSM-Trees, Sharding y Hot Partitions",
          cognitiveLevel: "Staff",
          objectives: [
            "Comparar B-Tree vs. LSM-Tree según patrón de lectura/escritura",
            "Evitar hot partitions al elegir shard keys",
          ],
          officialResources: [
            {
              title: "PostgreSQL Documentation — Indexes & Concurrency",
              url: "https://www.postgresql.org/docs/current/indexes.html",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d4",
          title: "D4 · Mensajería Asíncrona, Outbox Pattern & Idempotencia",
          subtitle: "Dominio 4 de 17 · At-least-once, DLQs y Transactional Outbox",
          cognitiveLevel: "Staff",
          objectives: [
            "Resolver el problema de dual-write con Transactional Outbox",
            "Diseñar consumidores idempotentes y estrategias de Dead-Letter Queue",
          ],
          officialResources: [
            {
              title: "Microservices.io — Transactional Outbox Pattern",
              url: "https://microservices.io/patterns/data/transactional-outbox.html",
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
      id: "sys-tier-2",
      code: "Dominios 5–8",
      title: "Caché, Concurrencia, Escalabilidad & APIs",
      description:
        "D5 Estrategias de Caché · D6 Concurrencia & Locks · D7 Rate Limiting & Backpressure · D8 Diseño de APIs & Contratos.",
      modules: [
        {
          id: "sys-d5",
          title: "D5 · Estrategias de Caché, Invalidación y Cache Stampede",
          subtitle: "Dominio 5 de 17 · Cache-Aside, Singleflight y TTL Jitter",
          cognitiveLevel: "Staff",
          objectives: [
            "Comparar Cache-Aside, Write-Through y Write-Behind con sus riesgos de inconsistencia",
            "Prevenir Cache Stampede (thundering herd), Cache Penetration y Cache Avalanche",
            "Diseñar políticas de invalidación seguras bajo alta concurrencia",
          ],
          officialResources: [
            {
              title: "Redis Documentation — Caching Patterns",
              url: "https://redis.io/docs/latest/develop/use/patterns/",
            },
          ],
          theoryMarkdown: `### Los 3 Modos Clásicos de Fallo en Caché

1. **Cache Stampede (Thundering Herd)**: Una clave muy solicitada expira y miles de peticiones concurrentes golpean la DB al mismo tiempo.
   - **Mitigaciones**:
     - *Request Coalescing / Singleflight* (un solo worker recalcula mientras los demás esperan el resultado).
     - *Probabilistic Early Expiration (PER)* o *Stale-While-Revalidate* (servir valor ligeramente viejo mientras se refresca en background).
     - *Distributed Lock* con timeout corto y fallback.
2. **Cache Penetration**: Consultas constantes a IDs inexistentes atraviesan la caché hacia la DB.
   - **Mitigación**: Cachear valores nulos con TTL corto + **Bloom Filter** delante de la caché.
3. **Cache Avalanche**: Miles de claves expiran en el mismo segundo (ej. carga batch con mismo TTL).
   - **Mitigación**: **TTL Jitter** (ej. \`300s + random(0..60s)\`) y circuito de protección en DB.`,
          examples: [
            {
              label: "Combinación Producción",
              output:
                "Catálogo móvil: Cache-Aside en Redis con TTL 5m + jitter 60s, Singleflight por pod para evitar stampede local, y stale-while-revalidate para absorber picos sin degradar p99.",
            },
          ],
          assessmentPrompt:
            "Escenario Arquitectónico (D5): Un catálogo de promociones tiene 20,000 RPS y se carga cada hora en Redis con TTL fijo de 3600s. Además, bots envían millones de peticiones con `promo_id` inexistentes. (1) Identifica los 2 fenómenos exactos que están tumbando tu PostgreSQL. (2) Diseña la mitigación técnica concreta para ambos, explicando sus trade-offs de consistencia y memoria.",
        },
        {
          id: "sys-d6",
          title: "D6 · Concurrencia, Transacciones, Aislamiento y Distributed Locks",
          subtitle: "Dominio 6 de 17 · MVCC, Optimistic Locking y Fencing Tokens",
          cognitiveLevel: "Staff",
          objectives: [
            "Prevenir race conditions con Optimistic Locking (versioning) vs. Pessimistic Locking",
            "Entender por qué los locks distribuidos sin fencing tokens no garantizan exclusión mutua",
          ],
          officialResources: [
            {
              title: "Martin Kleppmann — How to do distributed locking",
              url: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d7",
          title: "D7 · Rate Limiting, Load Shedding & Backpressure",
          subtitle: "Dominio 7 de 17 · Token Bucket, Sliding Window y Priorización de Tráfico",
          cognitiveLevel: "Staff",
          objectives: [
            "Elegir algoritmos de rate limiting y diseñar load shedding por criticidad",
          ],
          officialResources: [
            {
              title: "Stripe Engineering — Scaling your API with rate limiters",
              url: "https://stripe.com/blog/rate-limiters",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d8",
          title: "D8 · Diseño de APIs Evolutivas, Versionado & Contract Testing",
          subtitle: "Dominio 8 de 17 · Backward Compatibility, GraphQL/REST y BFF Móvil",
          cognitiveLevel: "Staff",
          objectives: [
            "Diseñar BFFs para apps móviles que conviven con múltiples versiones viejas en producción",
          ],
          officialResources: [
            {
              title: "Google API Design Guide",
              url: "https://cloud.google.com/apis/design",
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
      id: "sys-tier-3",
      code: "Dominios 9–12",
      title: "Seguridad Móvil (OWASP MASVS) & Observabilidad",
      description:
        "D9 MASVS Storage & Crypto · D10 MASVS Network & Auth · D11 MASVS Resilience · D12 Observabilidad (OpenTelemetry, SLOs & Traces).",
      modules: [
        {
          id: "sys-d9",
          title: "D9 · OWASP MASVS: Almacenamiento Seguro, Keychain/Keystore & Criptografía",
          subtitle: "Dominio 9 de 17 · MASVS-STORAGE & MASVS-CRYPTO",
          cognitiveLevel: "Staff",
          objectives: [
            "Almacenar secretos con Keychain (iOS Secure Enclave) y Android Keystore con biometría ligada a clave criptográfica",
            "Evitar fugas en backups, logs, snapshots de background y portapapeles",
          ],
          officialResources: [
            {
              title: "OWASP MASVS (Mobile Application Security Verification Standard)",
              url: "https://mas.owasp.org/MASVS/",
            },
            {
              title: "OWASP MASTG (Mobile Application Security Testing Guide)",
              url: "https://mas.owasp.org/MASTG/",
            },
          ],
          theoryMarkdown: `### OWASP MASVS-STORAGE & MASVS-AUTH en Arquitectura Móvil

1. **Nunca en texto plano**: \`SharedPreferences\`, \`UserDefaults\`, SQLite sin cifrar o archivos locales accesibles son triviales de extraer en dispositivos comprometidos o backups.
2. **Almacenamiento respaldado por hardware**:
   - **iOS**: Keychain con \`kSecAttrAccessibleWhenUnlockedThisDeviceOnly\` + control de acceso biométrico (\`SecAccessControl\`).
   - **Android**: Android Keystore (StrongBox / TEE) generando claves no exportables para cifrar tokens.
3. **Biometría real vs. cosmética (MASVS-AUTH)**:
   - Un simple booleano \`if (biometricSuccess) login()\` se salta en segundos con Frida.
   - La biometría segura debe **desbloquear una clave criptográfica** (\`CryptoObject\` en Android / Keychain ACL en iOS) que descifra el token o firma un challenge del servidor.
4. **Fugas colaterales**:
   - Desactivar screenshots en app switcher, excluir secretos de iCloud/AutoBackup y sanitizar logs de Crashlytics/Sentry.`,
          examples: [
            {
              label: "Auditoría MASVS",
              output:
                "Hallazgo Crítico: Refresh token guardado en UserDefaults y biometría validada solo por callback booleano. Remediación: migrar a Keychain (ThisDeviceOnly) protegido por SecAccessControl biométrico y rotar refresh tokens con detección de reuso en backend.",
            },
          ],
          assessmentPrompt:
            "Escenario de Auditoría (D9 — OWASP MASVS): Revisas una app fintech iOS/Android antes de salir a producción. Encuentras que: (a) el refresh token se guarda en AsyncStorage/SharedPreferences, (b) el login con FaceID/huella solo verifica un `boolean` local para leer el token, y (c) los headers `Authorization` se registran en logs de debug que a veces se suben a Crashlytics. Explica el riesgo exacto de cada punto según OWASP MASVS y diseña la arquitectura segura de remediación.",
        },
        {
          id: "sys-d10",
          title: "D10 · OWASP MASVS: Seguridad de Red, TLS Pinning & OAuth2/PKCE",
          subtitle: "Dominio 10 de 17 · MASVS-NETWORK & MASVS-AUTH",
          cognitiveLevel: "Staff",
          objectives: [
            "Implementar OAuth 2.0 + PKCE en apps nativas sin client secrets embebidos",
            "Evaluar pinning de SPKI/public key + backup pins vs. riesgo de bricking al rotar certificados",
          ],
          officialResources: [
            {
              title: "OWASP MASVS-NETWORK",
              url: "https://mas.owasp.org/MASVS/controls/MASVS-NETWORK-1/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d11",
          title: "D11 · OWASP MASVS: Resiliencia, Attestation & Anti-Tampering",
          subtitle: "Dominio 11 de 17 · App Attest, Play Integrity y Defense-in-Depth",
          cognitiveLevel: "Staff",
          objectives: [
            "Integrar Apple App Attest y Google Play Integrity con verificación server-side",
          ],
          officialResources: [
            {
              title: "OWASP MASVS-RESILIENCE",
              url: "https://mas.owasp.org/MASVS/09-MASVS-RESILIENCE/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d12",
          title: "D12 · Observabilidad: OpenTelemetry, Golden Signals, SLOs y Cardinalidad",
          subtitle: "Dominio 12 de 17 · Métricas, Logs Estructurados y Distributed Tracing",
          cognitiveLevel: "Staff",
          objectives: [
            "Instrumentar propagación de contexto (W3C Trace Context) de móvil a microservicios",
            "Evitar explosión de cardinalidad en métricas y diseñar alertas basadas en SLO burn-rate",
          ],
          officialResources: [
            {
              title: "OpenTelemetry Documentation",
              url: "https://opentelemetry.io/docs/",
            },
            {
              title: "Google SRE Workbook — Alerting on SLOs",
              url: "https://sre.google/workbook/alerting-on-slos/",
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
      id: "sys-tier-4",
      code: "Dominios 13–17",
      title: "Performance, Resiliencia, CI/CD & Evaluación de IA/RAG",
      description:
        "D13 Performance Móvil & Backend · D14 Chaos & Disaster Recovery · D15 Release Engineering & Feature Flags · D16 Arquitectura de Sistemas IA/RAG · D17 Evaluación, Guardrails & Cost/Latency de LLMs.",
      modules: [
        {
          id: "sys-d13",
          title: "D13 · Ingeniería de Performance: p95/p99, Cold Start y Profiling",
          subtitle: "Dominio 13 de 17 · Tail Latency, ANRs, Jank y Load Testing",
          cognitiveLevel: "Staff",
          objectives: [
            "Analizar tail latency (p95/p99), fan-out amplification y presupuestos de rendimiento móvil (cold start, frame drops)",
          ],
          officialResources: [
            {
              title: "Android Developers — App Performance & Profiling",
              url: "https://developer.android.com/topic/performance",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d14",
          title: "D14 · Resiliencia, Chaos Engineering, Bulkheads & Multi-Region DR",
          subtitle: "Dominio 14 de 17 · RTO/RPO, Graceful Degradation y Game Days",
          cognitiveLevel: "Staff",
          objectives: [
            "Definir RTO/RPO reales y aislar fallos con Bulkheads y degradación elegante",
          ],
          officialResources: [
            {
              title: "Principles of Chaos Engineering",
              url: "https://principlesofchaos.org/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d15",
          title: "D15 · Release Engineering, Canary Rollouts & Feature Flags",
          subtitle: "Dominio 15 de 17 · Progressive Delivery en Mobile + Backend",
          cognitiveLevel: "Staff",
          objectives: [
            "Coordinar staged rollouts en App Store / Play Store con kill-switches remotos y métricas de rollback automático",
          ],
          officialResources: [
            {
              title: "Martin Fowler — Feature Toggles",
              url: "https://martinfowler.com/articles/feature-toggles.html",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d16",
          title: "D16 · Arquitectura de Sistemas IA & RAG en Producción",
          subtitle: "Dominio 16 de 17 · Chunking, Hybrid Search, Reranking y Grounding",
          cognitiveLevel: "Staff",
          objectives: [
            "Diseñar pipelines RAG con búsqueda híbrida (BM25 + embeddings) y reranking",
            "Controlar freshness de índices, ACLs por documento y mitigación de prompt injection indirecta",
          ],
          officialResources: [
            {
              title: "Google AI — Gemini Retrieval & Grounding Guides",
              url: "https://ai.google.dev/gemini-api/docs",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "sys-d17",
          title: "D17 · Evaluación de Sistemas IA/RAG, Evals en CI y Guardrails",
          subtitle: "Dominio 17 de 17 · Retrieval vs. Generation Evals, LLM-as-a-Judge & Drift",
          cognitiveLevel: "Staff",
          objectives: [
            "Separar métricas de Retrieval (Recall@k, MRR/NDCG) y Generation (Faithfulness, Answer Relevance)",
            "Construir golden datasets, calibrar LLM-as-a-Judge y monitorear costo/latencia/calidad en producción",
          ],
          officialResources: [
            {
              title: "OWASP Top 10 for LLM Applications",
              url: "https://genai.owasp.org/llm-top-10/",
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
