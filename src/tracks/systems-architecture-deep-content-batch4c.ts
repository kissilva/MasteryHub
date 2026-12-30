import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const SYSTEMS_ARCH_DEEP_BATCH4C_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "sys-d13": {
    learningObjectiveId: "SYS-D13-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Google Research ('The Tail at Scale') & Android/iOS Mobile Performance Standards",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En arquitecturas con fan-out de microservicios, un 1% de latencia p99 por servicio se amplifica hasta afectar al 15%–40% de los usuarios; y en móvil, bloquear el Main Thread durante el arranque o el render provoca ANRs que penalizan la visibilidad en Google Play.",
      problemItSolves:
        "Proporciona técnicas cuantitativas para controlar tail latency (hedged requests, pooling, flamegraphs, open-loop load testing) y presupuestos móviles (TTID/TTFD, 16.6ms/8.3ms frame budget, Baseline Profiles).",
      prerequisites: [
        "Observabilidad, histogramas p95/p99 y traces (`sys-d12`).",
      ],
      expectedCompetencies: [
        "Calcular fan-out tail latency amplification (`1 - (1 - p)^N`) y aplicar Hedged Requests con budget de QPS extra.",
        "Diagnosticar y optimizar Cold Start (TTID/TTFD), Frame Budget (16.6ms a 60Hz / 8.3ms a 120Hz) y ANR Rate (< 0.47% Play Vitals).",
        "Diseñar pruebas de carga open-loop evitando Coordinated Omission y perfilar con flamegraphs (eBPF/Perfetto).",
      ],
    },
    foundations: {
      formalDefinition:
        "La ingeniería de performance optimiza la distribución completa de latencia (p95/p99/p99.9) y el presupuesto de recursos bajo carga realista mediante medición sin Coordinated Omission, profiling basado en evidencia (flamegraphs/Perfetto) y control de amplificación de cola.",
      pedagogicalExplanation:
        "Imagina pedir 16 platos a 16 cocinas distintas y no poder servir la mesa hasta que llegue el último plato: aunque cada cocina falle solo el 1% de las veces, casi 1 de cada 6 mesas (`1 - 0.99^16 ≈ 14.9%`) se atrasará. Y en tu teléfono, la pantalla dibuja 60 o 120 fotos por segundo (16.6ms u 8.3ms por foto): si pones al mesero principal (Main Thread) a inicializar 15 SDKs o leer disco, la imagen se congela (jank) o la app se bloquea >5 segundos (ANR).",
      analogyOrMentalModel:
        "Hedged Request = si tu pedido tarda más que el p95 habitual, lanzas un pedido espejo a otra réplica idempotente y cancelas el más lento.",
      corePrinciples: [
        "Fan-out amplification: `P(al menos 1 lento) = 1 - (1 - p)^N` convierte un 1% en 14.9% (N=16) o 39.5% (N=50).",
        "Hedged requests recortan p99.9 con ~5% tráfico extra, pero solo para lecturas idempotentes y con budget (nunca si el backend ya está saturado).",
        "Móvil: TTID < 500–800ms, 16.6ms (60Hz) / 8.3ms (120Hz) por frame, cero I/O o init pesada de SDKs en Main Thread, usar Baseline Profiles.",
        "Load testing siempre **open-loop** (`constant-arrival-rate` en `k6`) con volumen de datos de producción para evitar Coordinated Omission.",
      ],
      bilingualTerminology: [
        {
          en: "Tail Latency & Fan-Out Amplification",
          es: "Latencia de Cola y Amplificación por Fan-Out",
          definition:
            "Aumento exponencial de la probabilidad de sufrir una respuesta lenta cuando una petición depende de N llamadas paralelas.",
        },
        {
          en: "Hedged Requests",
          es: "Peticiones Cubiertas / Espejo",
          definition:
            "Disparo de una segunda petición idempotente tras superar el p95 de latencia, usando la primera respuesta y cancelando la otra.",
        },
        {
          en: "Coordinated Omission",
          es: "Omisión Coordinada",
          definition:
            "Sesgo de herramientas closed-loop que pausan el envío de nuevas peticiones mientras esperan una respuesta lenta, ocultando el p99 real.",
        },
        {
          en: "TTID / TTFD & ANR",
          es: "Tiempo a Pantalla Inicial/Completa y App Not Responding",
          definition:
            "Métricas clave de arranque móvil y bloqueo del Main Thread (>5s en Android, umbral Play Vitals < 0.47%).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Cuantifica el fan-out (`1 - 0.99^N`) y perfila el backend con flamegraphs (eBPF/Pyroscope) antes de tocar código.",
        "2. Optimiza backend: elimina N+1, usa PgBouncer (`conexiones ≈ 2 × cores_db`), activa Keep-Alive y evalúa Hedged Requests con delay en p95 y budget máximo del +5% de QPS.",
        "3. Perfila móvil en dispositivos reales de gama media con Perfetto (Android) / Instruments (iOS): identifica bloqueos en `Application.onCreate()` / Main Thread.",
        "4. Difiere la inicialización de SDKs no críticos a background post-first-frame, mueve I/O a IO dispatcher/DataStore y empaqueta **Baseline Profiles** (Android ART AOT).",
        "5. Ejecuta load tests **open-loop** (`k6` `constant-arrival-rate`) contra bases de datos con volumen realista de producción.",
      ],
      internalMechanisms:
        "En un generador closed-loop (`constant-vus`), si el servidor se congela 2 segundos, los 50 usuarios virtuales quedan bloqueados esperando y no generan nuevas llegadas durante esos 2 segundos; el reporte registra solo 50 eventos lentos en lugar de los 400 que habrían llegado en producción (Coordinated Omission).",
      formulasOrRules: [
        "P(tail en N llamadas paralelas) = 1 - (1 - p)^N  (ej. N=16, p=0.01 -> 14.85%)",
        "Frame Budget: 1000ms / 60Hz = 16.67ms | 1000ms / 120Hz = 8.33ms",
      ],
      conceptRelationships: [
        "Usa las métricas p95/p99 y traces de `sys-d12` y prepara los experimentos de resiliencia en `sys-d14`.",
      ],
      limitationsAndExceptions: [
        "Aplicar Hedged Requests cuando el servicio ya está saturado de CPU/DB empeora la caída (amplifica carga); deben desactivarse automáticamente mediante circuit breaker o retry/hedge budget.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "performance",
        scenario:
          "API de feed móvil hace fan-out paralelo a 16 microservicios, cada uno con 1% de requests lentos (p99 = 1.8s).",
        reasoning:
          "La probabilidad de que al menos 1 de 16 falle el umbral es `1 - (0.99)^16 = 14.85%` (casi 1 de cada 7 usuarios!).",
        solution:
          "Reducir fan-out agregando vía BFF/caché + Hedged Requests idempotentes con delay en p95 y budget de +5% QPS + profiling con flamegraphs para eliminar GC pauses o N+1.",
      },
      {
        level: "intermediate",
        domain: "mobile_android_ios",
        scenario:
          "App Android tiene Cold Start p90 de 3.1s y ANR rate de 0.65% (sobre el umbral crítico de 0.47% de Google Play Vitals).",
        reasoning:
          "Perfetto revela inicialización síncrona de SDKs y lectura de SharedPreferences/SQLite en el Main Thread durante `Application.onCreate()`.",
        solution:
          "Lazy init de SDKs no críticos post-first-frame, migración de I/O a DataStore/IO dispatcher y compilación de Baseline Profiles → Cold Start baja < 1s y ANR < 0.2%.",
      },
      {
        level: "advanced",
        domain: "performance",
        scenario:
          "Una prueba de carga con `constant-vus` reporta p99 = 120ms, pero en producción el mismo RPS produce p99 = 2,400ms.",
        reasoning:
          "Coordinated Omission escondió la acumulación de cola durante pausas breves del servidor.",
        solution:
          "Cambiar `k6` a executor `constant-arrival-rate` (open-loop) con dataset de tamaño productivo, exponiendo el cuello de botella real de CPU/DB en el flamegraph.",
      },
    ],
    misconceptions: [
      {
        mistake: "Validar el rendimiento móvil solo en el iPhone/Pixel flagship del desarrollador.",
        whyItHappens:
          "Es el dispositivo disponible en el escritorio.",
        incorrectExample:
          "Aprobar un Cold Start porque en un flagship toma 600ms mientras en gama media Android tarda 3.1s.",
        correctedExample:
          "Establecer presupuestos de TTID/TTFD y ANR medidos en dispositivos reales de gama media y telemetría de campo (RUM / Play Vitals).",
      },
      {
        mistake: "Activar Hedged Requests sobre operaciones POST mutadoras o servicios saturados.",
        whyItHappens:
          "Se aplica la técnica como receta mágica para bajar p99.",
        incorrectExample:
          "Enviar doble `POST /payments` tras 40ms o duplicar tráfico sobre una DB al 95% de CPU.",
        correctedExample:
          "Limitar Hedged Requests exclusivamente a lecturas idempotentes con budget <= 5% y desconexión automática bajo saturación.",
      },
    ],
    comparisonOrVisualMarkdown: `| Dominio | Métrica / Presupuesto Clave | Herramienta de Diagnóstico | Optimización Principal |
| :--- | :--- | :--- | :--- |
| **Backend Fan-Out** | p99 / p99.9, \`1 - (1-p)^N\` | Flamegraphs (eBPF / Pyroscope), Traces | Hedged requests (budget 5%), PgBouncer, eliminar N+1 |
| **Load Testing** | Goodput y p99 real sin Coordinated Omission | \`k6 constant-arrival-rate\` (open-loop) | Datos volumen producción + tasas independientes |
| **Móvil Cold Start** | TTID < 500–800ms, TTFD < 1.5s | Perfetto / Xcode Instruments | Lazy init SDKs, Baseline Profiles (ART AOT) |
| **Móvil Render / ANR** | 16.6ms (60Hz) / 8.3ms (120Hz), ANR < 0.47% | Perfetto Main Thread / Play Vitals | Cero I/O/JSON pesado en Main Thread |`,
    practicalApplication: {
      title: "Load Test Open-Loop (`k6`) vs. Closed-Loop + Flamegraph de CPU",
      environmentSetup: "`k6` CLI + Node.js (`--cpu-prof` o `0x`).",
      prerequisites: ["Endpoint HTTP local con cuello de botella CPU/parseo"],
      commandsOrCode: `// k6 open-loop (evita Coordinated Omission)
export const options = {
  scenarios: {
    open_loop: { executor: "constant-arrival-rate", rate: 200, timeUnit: "1s", duration: "30s", preAllocatedVUs: 50, maxVUs: 200 }
  }
};`,
      expectedOutputs:
        "Contraste cuantitativo entre p99 closed-loop (optimista) y p99 open-loop (real) + flamegraph antes/después.",
      verificationSteps: [
        "Confirmar que tras optimizar la función caliente del flamegraph, el p99 en modo open-loop cae drásticamente manteniendo 200 RPS sostenidos.",
      ],
      troubleshooting: [
        "Si `k6` advierte `Insufficient VUs` en `constant-arrival-rate`, incrementa `maxVUs` para que el generador no vuelva a caer en coordinated omission.",
      ],
      deliverables: [
        "Script `k6` open-loop + comparativa de percentiles y resumen del flamegraph.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué en pantallas modernas de 120 Hz el presupuesto por frame se reduce a 8.3 ms y qué ocurre si el Main Thread lo excede?",
        hint: "`1000 ms / 120 frames`.",
        hiddenSolution:
          "`1000 / 120 = 8.33 ms`. Si el Main Thread tarda más en calcular layout o ejecutar I/O/JSON parsing, se pierden frames produciendo *jank* visible (scroll entrecortado) y, si supera 5s en Android, dispara un ANR.",
        specificFeedback: "Cada milisegundo en el Main Thread cuenta el doble en pantallas 120 Hz.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Calcula la probabilidad aproximada de sufrir al menos 1 respuesta lenta en un fan-out paralelo de 16 microservicios si cada uno tiene 1% de latencia p99.",
        hint: "`1 - (0.99)^16`.",
        hiddenSolution:
          "`1 - (0.99)^16 ≈ 1 - 0.8515 = 14.85%` (casi 15% de todos los requests experimentan la latencia p99).",
        specificFeedback: "Por eso reducir fan-out y controlar la cola en cada hop es crítico.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Para el escenario del feed móvil (fan-out 16 servicios, p99 = 1.8s; Android Cold Start 3.1s y ANR 0.65%), propón 2 técnicas backend (con trade-offs) y 2 acciones móviles con herramientas de profiling.",
        hint: "Backend: Hedged requests + caching/pooling/flamegraphs. Móvil: Perfetto + lazy init + Baseline Profiles.",
        hiddenSolution:
          "Backend: 1) Hedged requests idempotentes tras p95 con budget máximo +5% QPS (trade-off: carga extra, prohibido bajo saturación); 2) Reducir fan-out con caché/BFF + PgBouncer + profiling flamegraph para atacar N+1/GC. Móvil: 1) Perfilar con Perfetto en gama media y diferir SDKs no críticos + mover I/O fuera del Main Thread (baja ANR < 0.3%); 2) Compilar Baseline Profiles (ART AOT) para reducir Cold Start < 1s.",
        specificFeedback: "Aborda extremo a extremo backend y cliente móvil con evidencia medible.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Auditoría de Load Test] Un proveedor de QA entrega un reporte en verde (`p99 = 85ms`) ejecutado con 20 hilos en loop cerrado contra una DB con 5,000 filas de prueba. ¿Por qué no aceptas ese reporte como aprobación de producción?",
        hint: "Identifica los dos sesgos metodológicos: generador y datos.",
        hiddenSolution:
          "Dos fallos invalidantes: 1) Loop cerrado con 20 hilos sufre **Coordinated Omission**, ocultando colas reales bajo degradación; 2) 5,000 filas caben completas en RAM (`shared_buffers`), escondiendo Sequential Scans y misses de disco que explotarán con 50M filas en producción.",
        specificFeedback: "Un load test sin open-loop ni volumen productivo da falsa confianza.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo `1 - 0.99^16`, Frame Budget y Coordinated Omission.",
      masteryEvaluation: "Escenario completo Backend Fan-Out + Android Cold Start/ANR (`sys-d13`).",
      certificationSimulation: "Rechazo fundamentado de un reporte de load testing viciado.",
    },
    consolidation: {
      essentialSummary: [
        "El fan-out amplifica la cola (`1 - (1-p)^N`): mitiga con menos hops, Hedged Requests acotados, pooling y flamegraphs.",
        "En móvil protege el Main Thread (16.6ms/8.3ms), difiere SDKs, usa Baseline Profiles y vigila ANR < 0.47%.",
        "Ejecuta siempre load tests open-loop (`constant-arrival-rate`) sobre datos de volumen productivo.",
      ],
      activeRecallQuestions: [
        "¿Por qué el closed-loop load testing oculta el p99 real (Coordinated Omission)?",
        "¿Cuándo es peligroso activar Hedged Requests?",
        "¿Qué umbral de ANR rate penaliza Google Play Vitals?",
      ],
      srsCandidates: [
        {
          front: "D13 Sistemas: ¿Qué es Coordinated Omission en pruebas de carga y cómo se evita?",
          back: "Sesgo de herramientas closed-loop que esperan la respuesta lenta antes de enviar la siguiente petición, ocultando la cola real; se evita con generadores open-loop (`constant-arrival-rate` en `k6`).",
        },
      ],
      connectionsToPrevious: [
        "Explota la observabilidad de `sys-d12` y prepara Chaos Engineering y DR en `sys-d14`.",
      ],
      suggestedNextLessonId: "sys-d14",
    },
    structuredResources: [
      {
        source: "Jeff Dean & Luiz André Barroso — The Tail at Scale",
        author: "Google Research",
        resourceType: "paper",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "CACM 2013",
        validatedAt: "2026-12-30",
        url: "https://research.google/pubs/the-tail-at-scale/",
        associatedActivity: "Estudiar fan-out amplification, hedged requests y tied requests.",
        recommendationReason: "Paper clásico imprescindible sobre latencia de cola en sistemas distribuidos.",
      },
      {
        source: "Android Developers — App Performance & Profiling",
        author: "Google Android",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://developer.android.com/topic/performance",
        associatedActivity: "Revisar Baseline Profiles, Perfetto y presupuestos de Cold Start/ANR.",
        recommendationReason: "Guía oficial de rendimiento móvil Android.",
      },
    ],
  },

  "sys-d14": {
    learningObjectiveId: "SYS-D14-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Principles of Chaos Engineering & AWS Well-Architected Disaster Recovery",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Un plan de Disaster Recovery que solo existe en un PDF casi siempre falla el día real de la caída regional (por cuotas de vCPU, imágenes en otro registry o dependencias al control plane). Y sin Bulkheads, una dependencia secundaria lenta tumba transferencias críticas.",
      problemItSolves:
        "Traduce 'alta disponibilidad' en RTO/RPO medibles, aislamiento estanco de fallos y experimentos científicos de Chaos Engineering con blast radius acotado.",
      prerequisites: [
        "Replicación multi-AZ/región (`sys-d2`) y alertas SLO (`sys-d12`).",
      ],
      expectedCompetencies: [
        "Elegir topología DR (Backup/Restore, Pilot Light, Warm Standby, Active-Active) según RTO, RPO, costo y consistencia.",
        "Diseñar Bulkheads, Circuit Breakers, Graceful Degradation y Static Stability para aislar fallos no críticos.",
        "Planificar y ejecutar Game Days / Chaos Engineering con Steady State, hipótesis falsable, blast radius y abort switch automático.",
      ],
    },
    foundations: {
      formalDefinition:
        "La ingeniería de resiliencia y Disaster Recovery combina objetivos cuantitativos de recuperación (RTO/RPO), aislamiento físico/lógico de fallos (Bulkheads, Static Stability, Graceful Degradation) y verificación empírica controlada mediante Chaos Engineering y Game Days.",
      pedagogicalExplanation:
        "Un barco moderno no se hunde por una sola grieta porque su casco está dividido en compartimentos estancos (**Bulkheads**). Si entra agua en el compartimento de entretenimiento (recomendaciones/marketing), cierras la compuerta (Circuit Breaker + Graceful Degradation) y los motores (transferencias/pagos) siguen navegando sin enterarse. Y nunca esperas a un huracán real para probar si los botes salvavidas funcionan: haces simulacros controlados (**Game Days**) para descubrir cuerdas atascadas antes de la emergencia.",
      analogyOrMentalModel:
        "Static Stability = un edificio con generador local que sigue funcionando aunque se corte la línea telefónica con la central (control plane).",
      corePrinciples: [
        "Cuantifica siempre RTO (tiempo máximo caído) y RPO (datos máximos perdidos) antes de elegir entre Pilot Light, Warm Standby o Active-Active.",
        "Un plan de DR no probado en Game Day NO existe (siempre afloran cuotas cloud, DNS TTLs o imágenes sin replicar).",
        "Bulkheads + timeouts estrictos + Graceful Degradation impiden que servicios secundarios (notificaciones, marketing) tumben flujos P0.",
        "Chaos Engineering sigue el método científico: Steady State → Hipótesis → Blast Radius acotado → Abort Switch automático.",
      ],
      bilingualTerminology: [
        {
          en: "RTO & RPO",
          es: "Objetivo de Tiempo y Punto de Recuperación",
          definition:
            "RTO es el tiempo máximo aceptable de inactividad; RPO es la pérdida máxima aceptable de datos medida en tiempo.",
        },
        {
          en: "Bulkhead Pattern & Cell-Based Architecture",
          es: "Patrón Mamparo y Arquitectura Celular",
          definition:
            "Aislamiento de pools de conexiones, threads, colas o celdas completas para contener el radio de impacto de un fallo.",
        },
        {
          en: "Static Stability",
          es: "Estabilidad Estática",
          definition:
            "Propiedad de un sistema de seguir operando con su configuración actual aun cuando el control plane (config/flags/autoscaler) caiga.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Mapea `RPO <= 60s` y `RTO <= 10 min`: descarta Backup/Restore (horas) y Pilot Light (10–30 min cold compute); evalúa **Warm Standby** (óptimo costo/consistencia con réplica DB continua y compute pre-calentado) frente a **Active-Active** (2x+ costo y conflictos multi-región en saldos financieros).",
        "2. Aísla flujos P0 (transferencias) con **Bulkheads**: pools HTTP/DB y colas dedicados, timeouts cortos a dependencias secundarias (ej. 250ms) y fallbacks deterministas (Graceful Degradation: notificaciones/scoring por cola Outbox asíncrona fuera del camino síncrono).",
        "3. Garantiza **Static Stability**: caché local de configuración/feature flags y replicación cross-region de imágenes de contenedor y secretos.",
        "4. Diseña el Game Day: define Steady State (`transfer_success > 99.9%`, `p99 < 400ms`), hipótesis falsable, blast radius (staging o 1% / 1 celda) y **abort switch** automático si el error rate supera el umbral.",
        "5. Ejecuta el simulacro, verifica cuotas vCPU/KMS/DNS en la región secundaria y convierte cada hallazgo en corrección permanente.",
      ],
      internalMechanisms:
        "En fallos regionales reales, la dependencia oculta más común hacia la región primaria es el *control plane* (autoscaling, registry de imágenes, KMS o proveedor de feature flags); sin Static Stability ni replicación de artefactos, el failover se atasca a mitad de camino.",
      formulasOrRules: [
        "RPO <= 60s + RTO <= 10m + consistencia financiera -> Warm Standby (óptimo) vs. Active-Active (conflictos multi-master)",
      ],
      conceptRelationships: [
        "Se apoya en replicación (`sys-d2`), Outbox (`sys-d4`) y Burn Rate alerts (`sys-d12`), y prepara Release Engineering (`sys-d15`).",
      ],
      limitationsAndExceptions: [
        "Active-Active multi-región para saldos financieros exige consenso global (alta latencia por PACELC) o particionado estricto de usuarios por región hogar (cell routing) para evitar doble gasto.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "apis_microservices",
        scenario:
          "Microservicio de 'Recomendaciones IA' sufre memory leak (12s) y bloquea catálogo y carrito por compartir el mismo HTTP client pool del BFF.",
        reasoning:
          "Falta de Bulkhead provoca fallo en cascada de una dependencia no crítica sobre una crítica.",
        solution:
          "Pool aislado de 15 conexiones + timeout 250ms + circuit breaker + fallback cacheado 'Más vendidos' en <5ms.",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Fintech exige DR multi-región con `RPO <= 60s` y `RTO <= 10 min` manteniendo consistencia de transferencias.",
        reasoning:
          "Active-Active multi-writer introduce conflictos graves de doble gasto y 2x+ costo; Pilot Light arriesga superar 10 min de RTO.",
        solution:
          "Elegir **Warm Standby**: DB replicada continuamente (`RPO < 60s`), compute mínimo siempre encendido listo para escalar (`RTO ~5–8 min`), imágenes/secretos replicados y notificaciones/marketing desacoplados vía Outbox + Bulkheads.",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "Primer Game Day de evacuación de `us-east-1` a `us-west-2` falla porque el límite de vCPUs era 64 (vs. 400 requeridos) y el registry Docker solo existía en `us-east-1`.",
        reasoning:
          "Solo ejercitar el failover real expone cuotas y dependencias ocultas a la región primaria.",
        solution:
          "Aumentar cuotas preventivamente en región secundaria, activar replicación cross-region de imágenes/secretos y repetir el Game Day hasta lograr RTO real de 9 minutos.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que Chaos Engineering consiste en matar servidores al azar en producción sin aviso.",
        whyItHappens:
          "Caricatura popular del Chaos Monkey sin leer los principios reales.",
        incorrectExample:
          "Apagar una base de datos en producción un viernes sin hipótesis ni abort switch.",
        correctedExample:
          "Seguir el método científico: Steady State medible, hipótesis falsable, blast radius acotado (staging/1 celda) y abort switch automático.",
      },
      {
        mistake: "Elegir Active-Active Multi-Region automáticamente para todo sistema que pide 'alta disponibilidad'.",
        whyItHappens:
          "Se ignora el costo 2x+ y la complejidad extrema de conflictos de escritura multi-región.",
        incorrectExample:
          "Montar Active-Active multi-writer para un ledger financiero sin particionado por región hogar.",
        correctedExample:
          "Alinear la topología al RTO/RPO real: Warm Standby cumple `RPO <= 60s` y `RTO <= 10 min` con una fracción del costo y cero conflictos multi-master.",
      },
    ],
    comparisonOrVisualMarkdown: `| Estrategia DR | RPO Típico | RTO Típico | Costo | Cuándo elegirla |
| :--- | :--- | :--- | :--- | :--- |
| **Backup & Restore** | Horas | Horas | Bajo | Cargas no críticas / analítica |
| **Pilot Light** | Minutos | 10–30 min | Medio-Bajo | Presupuesto ajustado, tolera arranque frío |
| **Warm Standby** | Segundos–Min | Minutos (<10m) | Medio-Alto | **Óptimo fintech/SaaS** con consistencia simple |
| **Active-Active** | ~0 / eventual | Segundos | Muy Alto (2x+) | Latencia global crítica + celdas/particionado por usuario |`,
    practicalApplication: {
      title: "Experimento de Chaos con Toxiproxy + Bulkhead + Plantilla de Game Day",
      environmentSetup: "Docker con `Toxiproxy` + servicio Node.js/TypeScript.",
      prerequisites: ["Dependencia no crítica simulada detrás de Toxiproxy"],
      commandsOrCode: `# Inyectar 2,000ms de latencia y 30% timeout en dependencia no crítica
toxiproxy-cli toxic add -t latency -a latency=2000 reco_proxy`,
      expectedOutputs:
        "El endpoint principal mantiene steady state (`p99 < 300ms`, `0% 5xx`) activando el fallback cacheado mientras la dependencia falla.",
      verificationSteps: [
        "Confirmar que el bulkhead acota concurrencia hacia la dependencia degradada sin tocar el pool de pagos.",
      ],
      troubleshooting: [
        "Si el fallback cacheado también expira durante la caída prolongada, asegúrate de permitir servir valores stale (`stale-if-error`) mientras el circuit breaker esté abierto.",
      ],
      deliverables: [
        "Script de inyección Toxiproxy + matriz de degradación por dependencia + ficha de Game Day.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué diferencia exactamente a RTO de RPO?",
        hint: "Uno mide tiempo de inactividad y el otro mide pérdida máxima de datos.",
        hiddenSolution:
          "RTO (Recovery Time Objective) es el tiempo máximo aceptable para restaurar el servicio tras un desastre. RPO (Recovery Point Objective) es la antigüedad máxima del último dato recuperable (cuántos datos recientes podemos tolerar perder).",
        specificFeedback: "Sin RTO y RPO numéricos no se puede diseñar ni auditar un DR.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué es Static Stability y por qué es crucial durante una caída regional o del control plane?",
        hint: "Piensa en un servicio de feature flags o configuración central.",
        hiddenSolution:
          "Static Stability es la capacidad del data plane de seguir operando con su último estado/configuración conocido aunque el control plane (config server, feature flags, autoscaler) caiga, evitando que un fallo de gestión derribe el tráfico vivo.",
        specificFeedback: "Desacopla el plano de datos del plano de control.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Para la fintech (`RPO <= 60s`, `RTO <= 10 min`), justifica tu elección DR (Pilot Light vs. Warm Standby vs. Active-Active), diseña aislamiento de transferencias frente a notificaciones/marketing y define un Game Day completo.",
        hint: "Warm Standby + Outbox/Bulkheads + Game Day con hipótesis, blast radius y abort switch.",
        hiddenSolution:
          "1) DR: Warm Standby (cumple RPO <= 60s vía replicación continua y RTO <= 10m con compute pre-calentado, evitando conflictos multi-writer y costo 2x+ de Active-Active). 2) Aislamiento: sacar notificaciones y scoring de marketing del path síncrono usando Transactional Outbox + Bulkheads separados + Static Stability + Graceful Degradation. 3) Game Day: Steady State (`transfer > 99.9%`, `p99 < 400ms`), hipótesis de evacuación regional en staging/1 celda, blast radius acotado y abort switch automático si error rate > 1% en 2 minutos.",
        specificFeedback: "Solución arquitectónica completa y operable en producción.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Auditoría DR] Un equipo afirma cumplir `RTO < 10 min` en Warm Standby, pero nunca ha ejecutado un failover real. Nombra 3 fallos ocultos concretos que suelen romper el primer simulacro.",
        hint: "Piensa en infraestructura, artefactos y redes.",
        hiddenSolution:
          "1) Cuotas de nube (vCPUs/IPs) insuficientes en la región secundaria al intentar escalar; 2) Imágenes Docker, secretos o llaves KMS alojados únicamente en la región primaria; 3) TTLs de DNS demasiado largos o conexiones hardcodeadas al endpoint de la región primaria.",
        specificFeedback: "Exactamente por eso un DR no ejercitado no existe.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "RTO/RPO, Static Stability y método científico de Chaos Engineering.",
      masteryEvaluation: "Diseño DR Warm Standby + Bulkheads + Game Day para fintech (`sys-d14`).",
      certificationSimulation: "Identificación de 3 fallos ocultos en failovers no probados.",
    },
    consolidation: {
      essentialSummary: [
        "Elige topología DR por RTO/RPO, costo y consistencia (Warm Standby suele ser el punto óptimo para fintech).",
        "Aísla flujos críticos con Bulkheads, Static Stability y Graceful Degradation.",
        "Valida hipótesis de resiliencia con Chaos Engineering y Game Days periódicos con blast radius y abort switch.",
      ],
      activeRecallQuestions: [
        "¿Por qué Warm Standby suele preferirse sobre Active-Active en ledgers financieros?",
        "¿Cuáles son los 4 pasos del método científico en Chaos Engineering?",
        "¿Cómo evita el patrón Bulkhead que un memory leak en recomendaciones tumbe pagos?",
      ],
      srsCandidates: [
        {
          front: "D14 Sistemas: ¿Qué es Static Stability en arquitecturas resilientes?",
          back: "Capacidad del data plane de seguir operando con su estado/configuración actual incluso si el control plane (feature flags, config server, autoscaler) cae por completo.",
        },
      ],
      connectionsToPrevious: [
        "Complementa la ingeniería de performance de `sys-d13` y prepara Progressive Delivery en `sys-d15`.",
      ],
      suggestedNextLessonId: "sys-d15",
    },
    structuredResources: [
      {
        source: "Principles of Chaos Engineering",
        author: "Chaos Community",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "v2",
        validatedAt: "2026-12-30",
        url: "https://principlesofchaos.org/",
        associatedActivity: "Revisar los 5 principios del método científico de Chaos Engineering.",
        recommendationReason: "Manifiesto técnico de referencia para pruebas de caos responsables.",
      },
      {
        source: "AWS Well-Architected — Disaster Recovery Options in the Cloud",
        author: "AWS Architecture",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 35,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html",
        associatedActivity: "Comparar RTO/RPO, replicación de datos y trade-offs entre las 4 estrategias DR.",
        recommendationReason: "Guía arquitectónica oficial de referencia en Disaster Recovery.",
      },
    ],
  },

  "sys-d15": {
    learningObjectiveId: "SYS-D15-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Martin Fowler (Feature Toggles) & Google Play / App Store Progressive Delivery",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En móvil no existe el 'rollback de binario' (una app rota queda en el teléfono del usuario 24–48h esperando revisión de tienda) y en backend un `DROP COLUMN` prematuro imposibilita revertir un deploy malo.",
      problemItSolves:
        "Desacopla deploy de release mediante Feature Flags con Static Stability, Staged Rollouts móviles con Kill-Switches, Canary Analysis automático y migraciones SQL rollback-safe.",
      prerequisites: [
        "Evolución Expand-Contract (`sys-d8`) y Static Stability (`sys-d14`).",
      ],
      expectedCompetencies: [
        "Coordinar Staged Rollouts / Phased Releases con Remote Kill-Switches y Static Stability en móvil.",
        "Diseñar Automated Canary Analysis (ACA) con rollback automático en <2 min en backend.",
        "Aplicar migraciones de base de datos Expand-Contract rollback-safe y gobernar el ciclo de vida contra Flag Debt.",
      ],
    },
    foundations: {
      formalDefinition:
        "Release Engineering / Progressive Delivery desacopla el despliegue técnico de código (Deploy) de su exposición progresiva a usuarios (Release) mediante Feature Flags gobernados, Canary Rollouts con análisis estadístico automático y migraciones de esquema compatibles hacia atrás.",
      pedagogicalExplanation:
        "En backend puedes bajar una palanca y volver a la versión anterior en 60 segundos; en iOS y Android, una vez que el cliente instaló la app nueva, no puedes desinstalarla a distancia. Por eso necesitas dos seguros: publicar primero solo al 1% (Staged Rollout) y esconder cada pantalla nueva detrás de un interruptor remoto (Kill-Switch) para apagarla en 30 segundos sin esperar 48 horas a Apple o Google.",
      analogyOrMentalModel:
        "Deploy = instalar el cableado eléctrico en la casa; Release = subir el breaker de una habitación a la vez (1% → 5% → 25% → 100%).",
      corePrinciples: [
        "Móvil: Staged Rollout (`1% → 5% → 20% → 50% → 100%`) vigilando Crash-Free Sessions (>99.8%) + Remote Kill-Switches con Static Stability (defaults compilados + caché local).",
        "Backend: Canary Rollout (`1% → 5% → 25% → 100%`) con Automated Canary Analysis (ACA) comparando canary vs. baseline y rollback automático <2 min.",
        "DB Migrations Rollback-Safe: jamás `DROP COLUMN` en el mismo deploy que lee la nueva columna; usa Expand-Contract en 2–3 deploys separados.",
        "Gobernanza de Flag Debt: todo Release Toggle lleva fecha de expiración (`expiresAt`) y alerta en CI; bucketing determinista `hash(flag + userId) % 100`.",
      ],
      bilingualTerminology: [
        {
          en: "Automated Canary Analysis (ACA)",
          es: "Análisis Automático de Canario",
          definition:
            "Comparación estadística automatizada de métricas (5xx, p99, conversión) entre tráfico canary y baseline para promover o revertir sin intervención manual.",
        },
        {
          en: "Remote Kill-Switch",
          es: "Interruptor Remoto de Apagado",
          definition:
            "Feature flag operativo de larga vida que permite desactivar en segundos un flujo móvil riesgoso sin esperar revisión de App Store/Play Store.",
        },
        {
          en: "Flag Debt",
          es: "Deuda de Feature Flags",
          definition:
            "Acumulación de flags temporales olvidados que crea `2^N` combinaciones de ramas imposibles de probar y mantener.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Clasifica cada flag por ciclo de vida: Release Toggle (expira en <= 30 días), Ops/Kill-Switch (larga vida para degradación/emergencia) o Experiment Toggle (hash determinista `hash(flagKey:userId) % 100`).",
        "2. Implementa Static Stability en el cliente de flags: timeout corto (ej. 300ms), caché local persistida y `compiledDefault` seguro para que una caída de LaunchDarkly/Firebase nunca bloquee el arranque.",
        "3. En móvil, publica siempre con Staged Rollout / Phased Release monitoreando Crash-Free Sessions > 99.8%, ANRs y funnel de pagos; ante regresión, pausa el rollout y apaga el Kill-Switch en <60s.",
        "4. En backend, ejecuta Canary (`1% → 5% → 25% → 100%`) con ACA comparando canary vs. baseline del mismo tamaño y rollback automático si p99 o 5xx se degradan.",
        "5. Exige migraciones DB Expand-Contract en 3 pasos: (1) añadir columna nullable + dual-write + backfill; (2) leer nueva con fallback; (3) retirar vieja y `DROP COLUMN` solo cuando ningún deploy activo ni rollback candidato la referencie.",
      ],
      internalMechanisms:
        "Usar `hash(flagKey + ':' + userId) % 100` garantiza monotonicidad de rollout: un usuario con bucket `7` entra al 10% y permanece dentro al subir a 25% y 50%, evitando que el usuario parpadee entre versión nueva y vieja.",
      formulasOrRules: [
        "Combinaciones de código sin limpieza de flags = 2^N  (10 flags olvidados = 1,024 estados posibles!)",
        "Bucket determinista: hash(flagKey + ':' + userId) % 100 < rolloutPercent",
      ],
      conceptRelationships: [
        "Aplica Expand-Contract (`sys-d8`) y Static Stability (`sys-d14`) al ciclo semanal de entregas Mobile + Backend.",
      ],
      limitationsAndExceptions: [
        "Aplicar un cambio de feature flag de UI en caliente a mitad de una sesión puede provocar saltos visuales o estados inconsistentes; para cambios no críticos, descarga en background y activa en el próximo arranque (mientras Kill-Switches críticos sí se evalúan al entrar al flujo).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "mobile_android_ios",
        scenario:
          "La versión iOS 5.4 falla en el 15% de tarjetas corporativas al llegar al 20% del Phased Release.",
        reasoning:
          "Sin kill-switch, ese 20% queda roto 24–48h esperando revisión de Apple.",
        solution:
          "Pausar Phased Release en App Store Connect y apagar `checkout_v2_enabled = false` en 30 segundos, devolviendo al 100% de usuarios al flujo v1 mientras se publica v5.4.1.",
      },
      {
        level: "intermediate",
        domain: "cicd",
        scenario:
          "Migrar `users.full_name` a `first_name` + `last_name` en PostgreSQL sin romper rollbacks durante un canary.",
        reasoning:
          "Un `DROP COLUMN full_name` en el mismo deploy rompe inmediatamente cualquier rollback a v1.",
        solution:
          "Release 1: añade columnas nullable + dual-write + backfill; Release 2: lee nuevas con fallback a `full_name` (rollback a R1 100% seguro); Release 3 (días después): elimina `full_name`.",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "Una empresa con 2M MAU sufre crash 100% en pagos móviles (36h de espera de hotfix) y un backend sin rollback posible tras eliminar columna SQL.",
        reasoning:
          "Faltan desacoplamiento deploy/release, migraciones rollback-safe y análisis canary automatizado.",
        solution:
          "Móvil: Staged Rollout `1% -> 5% -> 20% -> 100%` + Kill-Switches con Static Stability. Backend: Canary ACA con rollback automático <2 min. DB: política Expand-Contract obligatoria en CI + check de expiración `expiresAt <= 30d` para erradicar flag debt.",
      },
    ],
    misconceptions: [
      {
        mistake: "Bloquear el splash screen de la app esperando la respuesta remota de Feature Flags.",
        whyItHappens:
          "Se quiere garantizar el valor más fresco antes de dibujar el primer frame.",
        incorrectExample:
          "`await remoteConfig.fetch()` sin timeout corto ni caché en `Application.onCreate()`.",
        correctedExample:
          "Aplicar Static Stability: leer caché local o `compiledDefault` al arrancar y refrescar en background con timeout de 300ms.",
      },
      {
        mistake: "Dejar Release Toggles activos indefinidamente una vez alcanzan el 100%.",
        whyItHappens:
          "Nadie prioriza tickets de limpieza tras lanzar una feature.",
        incorrectExample:
          "Acumular 40 flags viejos generando dead code y bugs solo reproducibles en combinaciones raras.",
        correctedExample:
          "Exigir `expiresAt` en cada Release Toggle y fallar un check de CI/alerta cuando supera 30 días sin retirarse.",
      },
    ],
    comparisonOrVisualMarkdown: `| Tipo de Toggle | Vida útil | Ejemplo | Gobernanza |
| :--- | :--- | :--- | :--- |
| **Release Toggle** | Corta (días / <=30d) | Ocultar \`checkout_v2\` en trunk | \`expiresAt\` obligatorio + ticket de limpieza |
| **Ops / Kill-Switch** | Larga / permanente | Apagar recomendaciones IA o pagos v2 | Static Stability + probado en Game Days |
| **Experiment Toggle** | Duración del A/B | Probar 2 layouts de onboarding | Bucketing determinista \`hash(flag:userId) % 100\` |`,
    practicalApplication: {
      title: "Evaluador de Feature Flags Determinista con Kill-Switch y Static Stability",
      environmentSetup: "TypeScript + Vitest.",
      prerequisites: ["Función hash determinista (SHA-256 / MurmurHash)"],
      commandsOrCode: `export function isInRollout(flagKey: string, userId: string, percent: number): boolean {
  if (percent <= 0) return false;
  if (percent >= 100) return true;
  const bucket = stableHash(\`\${flagKey}:\${userId}\`) % 100;
  return bucket < percent;
}`,
      expectedOutputs:
        "Tests verificando monotonicidad de bucket (usuario en 10% sigue dentro al subir a 25%), kill-switch inmediato, fallback offline y alerta de `expiresAt`.",
      verificationSteps: [
        "Simular fallo de red del servicio remoto de flags y confirmar arranque instantáneo usando último valor cacheado o `compiledDefault`.",
      ],
      troubleshooting: [
        "No incluyas un salt aleatorio en cada arranque para Experiment Toggles o el usuario cambiará de variante A/B cada vez que abra la app.",
      ],
      deliverables: [
        "Módulo `feature-flags.ts` con tests de bucketing, static stability y control de flag debt.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué la asimetría de releases móviles hace obligatorios los Remote Kill-Switches?",
        hint: "Compara revertir un pod de backend vs. un binario en App Store / Play Store.",
        hiddenSolution:
          "En móvil no puedes hacer downgrade remoto de un binario ya instalado y un hotfix tarda 24–48h en revisión de tienda. Un Kill-Switch remoto permite apagar el flujo defectuoso en <60 segundos volviendo al camino estable.",
        specificFeedback: "Es el seguro de vida indispensable de cualquier app móvil a escala.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué una migración `ALTER TABLE ... DROP COLUMN` nunca debe ir en el mismo deploy que introduce el código nuevo?",
        hint: "Piensa en qué pasa si haces rollback 10 minutos después.",
        hiddenSolution:
          "Si el deploy nuevo falla y haces rollback a la versión anterior, el código anterior intentará leer/escribir la columna eliminada y explotará en producción. Debe hacerse con Expand-Contract en deploys separados.",
        specificFeedback: "Toda versión N debe convivir limpiamente con el esquema de N-1.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña la estrategia integral de Release Engineering para la app de 2M MAU (móvil staged rollouts + kill-switches con static stability, backend ACA con rollback automático, DB rollback-safe y control de flag debt).",
        hint: "Integra las 4 piezas en un ciclo semanal coherente.",
        hiddenSolution:
          "1) Móvil: Staged Rollout `1% -> 5% -> 20% -> 50% -> 100%` vigilando Crash-Free > 99.8%, con Remote Kill-Switches y Static Stability (timeout 300ms + caché local + `compiledDefault`). 2) Backend: Canary `1% -> 5% -> 25% -> 100%` con ACA comparando 5xx/p99/conversión contra baseline y rollback automático <2 min. 3) DB: Expand-Contract en 3 releases (add+dual-write -> read new -> drop old). 4) Flag Debt: metadato `expiresAt <= 30d` validado en CI.",
        specificFeedback: "Cierra todos los modos de fallo históricos de la organización.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Diseño de Experimentación] Al subir un rollout de `10%` a `25%`, los usuarios que estaban en el `10%` inicial se quejan de que la feature nueva les desapareció. ¿Qué bug introdujo el equipo en el evaluador de flags?",
        hint: "Revisa cómo se asignó el bucket a cada usuario.",
        hiddenSolution:
          "Usaron `Math.random()` por sesión o incluyeron `rolloutPercent` dentro del input del hash (`hash(flag + userId + percent)`), reasignando usuarios aleatoriamente al cambiar el porcentaje. Debe usarse `hash(flagKey + ':' + userId) % 100 < rolloutPercent` para que sea determinista y monotónico.",
        specificFeedback: "La monotonicidad del bucketing evita regresiones de experiencia durante rollouts.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Asimetría móvil, migraciones rollback-safe y bucketing determinista.",
      masteryEvaluation: "Estrategia integral de Release Engineering Mobile + Backend (`sys-d15`).",
      certificationSimulation: "Diagnóstico de pérdida de monotonicidad al incrementar rollout.",
    },
    consolidation: {
      essentialSummary: [
        "Desacopla deploy de release: Staged Rollouts + Remote Kill-Switches con Static Stability en móvil; Canary ACA en backend.",
        "Toda migración de esquema de DB sigue Expand-Contract para garantizar rollbacks seguros.",
        "Combate el Flag Debt con fechas de expiración (`expiresAt`) y bucketing determinista monotónico.",
      ],
      activeRecallQuestions: [
        "¿Qué métricas mínimas validas antes de avanzar un Staged Rollout móvil del 1% al 20%?",
        "¿Por qué se aplica Static Stability al proveedor de Feature Flags?",
        "¿Cómo garantizas que un usuario en el 10% del rollout siga dentro al subir al 25%?",
      ],
      srsCandidates: [
        {
          front: "D15 Sistemas: ¿Cuáles son los 3 pasos de una migración SQL Expand-Contract rollback-safe?",
          back: "1) Añadir columna nullable + dual-write + backfill; 2) Leer columna nueva con fallback (rollback seguro a paso 1); 3) Retirar lecturas/escrituras viejas y ejecutar `DROP COLUMN`.",
        },
      ],
      connectionsToPrevious: [
        "Aplica los principios de resiliencia de `sys-d14` al ciclo de entregas y da paso a Arquitectura RAG en `sys-d16`.",
      ],
      suggestedNextLessonId: "sys-d16",
    },
    structuredResources: [
      {
        source: "Martin Fowler — Feature Toggles",
        author: "Pete Hodgson / Martin Fowler",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "2017",
        validatedAt: "2026-12-30",
        url: "https://martinfowler.com/articles/feature-toggles.html",
        associatedActivity: "Estudiar taxonomía de toggles (Release, Experiment, Ops, Permission) y gestión de deuda.",
        recommendationReason: "Referencia canónica sobre arquitectura y gobernanza de Feature Flags.",
      },
      {
        source: "Google Play Console — Staged Rollouts Best Practices",
        author: "Google Play",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://support.google.com/googleplay/android-developer/answer/6346149",
        associatedActivity: "Revisar progresión de porcentajes, pausa ante crashes y monitoreo de Play Vitals.",
        recommendationReason: "Guía oficial de entregas progresivas en producción Android.",
      },
    ],
  },

  "sys-d16": {
    learningObjectiveId: "SYS-D16-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Anthropic Contextual Retrieval & Google Gemini Retrieval/Grounding Architecture",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "El 'Naive RAG' (cortar cada 500 caracteres + vector search) falla en producción con códigos exactos, filtra documentos confidenciales entre departamentos (ACLs rotas) y sirve documentos borrados horas después.",
      problemItSolves:
        "Diseña pipelines RAG de grado empresarial con structure-aware chunking, Hybrid Search (BM25 + Dense + RRF) + Reranking, ACL pre-filtering, ingestión incremental y defensa contra prompt injection indirecta.",
      prerequisites: [
        "Índices de búsqueda/almacenamiento (`sys-d3`) y seguridad multi-tenant (`sys-d9`, `aiq-p6`).",
      ],
      expectedCompetencies: [
        "Diseñar chunking consciente de estructura (o parent-child) y Hybrid Search (BM25 + Dense Vectors + RRF) + Cross-Encoder Reranker.",
        "Imponer ACL **pre-filtering** obligatorio por `tenant_id` y `acl_principals` en el motor de búsqueda (nunca post-filtering ni en prompt).",
        "Garantizar freshness en segundos con ingestión incremental por eventos (CDC/webhooks + hard deletes) cumpliendo `TTFT < 1.5s`.",
      ],
    },
    foundations: {
      formalDefinition:
        "Una arquitectura RAG (Retrieval-Augmented Generation) de producción desacopla ingestión incremental segura (con metadatos ACL), recuperación híbrida multi-etapa (BM25 + vectores densos + RRF + reranking) y generación anclada con streaming SSE dentro de un presupuesto estricto de latencia (TTFT).",
      pedagogicalExplanation:
        "Buscar un código de error como `KYC-9042` usando solo embeddings semánticos es como pedirle a un bibliotecario que busque un número de factura leyendo solo el 'tema general' del libro: necesita tanto un índice alfabético exacto (BM25) como comprensión semántica (Vectores), y un revisor rápido al final (Reranker). Además, antes de abrir cualquier carpeta, el guardia debe verificar tu credencial de departamento (ACL Pre-Filtering) para que nadie de Marketing lea la nómina de RRHH.",
      analogyOrMentalModel:
        "Hybrid Search + Reranker = red amplia (BM25 + Vectores traen top-50) + filtro fino de precisión (Cross-Encoder elige los top-6 mejores).",
      corePrinciples: [
        "Structure-aware / Parent-Child chunking preserva tablas, cláusulas y contexto completo.",
        "Hybrid Search (BM25 + Dense + RRF) + Cross-Encoder Reranker resuelve la ceguera léxica y recorta tokens inútiles.",
        "ACL **Pre-Filtering** obligatorio en la query vectorial/léxica (`tenant_id` + `acl_role` desde JWT); nunca post-filtering ni 'por favor no muestres nóminas' en el prompt.",
        "Ingestión incremental dirigida por eventos (CDC/webhooks + hash de diff + hard deletes inmediatos) elimina índices obsoletos.",
      ],
      bilingualTerminology: [
        {
          en: "Hybrid Search & Reciprocal Rank Fusion (RRF)",
          es: "Búsqueda Híbrida y Fusión Recíproca de Rankings",
          definition:
            "Combinación de recuperación léxica (BM25) y semántica (vectores densos) fusionadas por rango (`1/(k + rank)`).",
        },
        {
          en: "Cross-Encoder Reranker",
          es: "Re-ordenador Cross-Encoder",
          definition:
            "Modelo ligero que evalúa conjuntamente `(query, chunk)` sobre los top-50 candidatos para seleccionar los top-5/8 más relevantes.",
        },
        {
          en: "ACL Pre-Filtering",
          es: "Pre-Filtrado de Permisos de Acceso",
          definition:
            "Aplicación obligatoria de filtros de autorización (`tenant_id`, grupos) antes del cálculo de vecinos más cercanos (ANN) para impedir fugas inter-tenant.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Ingestión: usa **structure-aware chunking** (respetando tablas, títulos y parent-child) e ingestión incremental por webhooks/CDC con content hash para re-embedear solo diffs y propagar `hard deletes` en segundos.",
        "2. Seguridad ACL: indexa `tenant_id` y `acl_principals` sincronizados desde el IdP junto a cada chunk; aplica **pre-filtering** estricto antes del top-k ANN.",
        "3. Retrieval multi-etapa: ejecuta BM25 + Dense Vector Search en paralelo, fusiona top-50 con **RRF** (`1/(60 + r_vec) + 1/(60 + r_bm25)`) y reordena a top-6 con Cross-Encoder Reranker.",
        "4. Presupuesto de latencia (`TTFT < 1.5s`): embedding (~40ms) + Hybrid Search (~60ms) + Reranker (~90ms) + streaming SSE (~500ms) + semantic/exact caching para consultas repetidas.",
        "5. Grounding y seguridad: delimita chunks en `<retrieved_context>`, exige citas verificables `[chunk_id]`, devuelve abstención si el score de reranking cae bajo el umbral y aplica mínimo privilegio en tools contra indirect prompt injection.",
      ],
      internalMechanisms:
        "El post-filtering (recuperar top-50 global y luego filtrar por permisos) falla doblemente: si los 50 mejores documentos pertenecen a otro departamento, el usuario recibe 0 resultados aunque sí existan documentos autorizados en la posición 51; el pre-filtering garantiza recall completo dentro del universo autorizado.",
      formulasOrRules: [
        "RRF_score(d) = 1 / (60 + rank_bm25(d)) + 1 / (60 + rank_dense(d))",
        "Presupuesto TTFT < 1.5s = Embed(50ms) + Hybrid(60ms) + Rerank(100ms) + LLM_TTFT_SSE(600ms) ≈ 810ms",
      ],
      conceptRelationships: [
        "Construye la arquitectura RAG cuya evaluación sistemática y CI gates se diseñan en `sys-d17`.",
      ],
      limitationsAndExceptions: [
        "Un Cross-Encoder Reranker añade 40–120ms y requiere GPU/servicio dedicado; si el presupuesto de latencia es extremo, limita el reranking a top-20 o úsalo solo cuando la dispersión de scores RRF es alta.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "ai_systems",
        scenario:
          "Asistente sobre 80,000 docs falla el 40% de consultas con códigos exactos como `KYC-9042` usando solo búsqueda vectorial.",
        reasoning:
          "Los embeddings densos comprimen semántica y pierden coincidencia exacta de identificadores alfanuméricos.",
        solution:
          "Añadir índice BM25 en paralelo + RRF (top-40) + Cross-Encoder Reranker (top-6): Recall@5 sube de 58% a 96% y reduce input tokens 55%.",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "Un empleado de Marketing pregunta por salarios de VP y el RAG recupera chunks de RRHH de la misma colección vectorial.",
        reasoning:
          "Faltó aislamiento documental por permisos antes de la búsqueda vectorial.",
        solution:
          "Indexar `tenant_id` y `acl_principals` desde el IdP y aplicar **pre-filtering** obligatorio en la query vectorial/BM25 garantizando 0 documentos no autorizados.",
      },
      {
        level: "advanced",
        domain: "ai_systems",
        scenario:
          "RAG sobre 500,000 docs (Confluence, PDFs, Jira) con `TTFT < 1.5s` sufre fallos en IDs de factura, fuga de nómina y documentos borrados visibles 24h después.",
        reasoning:
          "Tres defectos arquitectónicos clásicos de Naive RAG batch.",
        solution:
          "Structure-aware/parent-child chunking + Hybrid Search (BM25+Dense+RRF) + Reranker + ACL Pre-Filtering desde JWT + pipeline incremental CDC/webhooks con hard deletes en segundos + SSE streaming y `<retrieved_context>` anti-indirect-injection.",
      },
    ],
    misconceptions: [
      {
        mistake: "Aplicar filtros de permisos (ACL) después de recuperar top-k (post-filtering) o pedirle al prompt 'no muestres datos de otro departamento'.",
        whyItHappens:
          "Parece más fácil filtrar en código de aplicación tras llamar al vector DB.",
        incorrectExample:
          "Pedir `top_k=5` global y luego descartar 4 chunks sin permiso, dejando al usuario sin contexto o filtrando datos si falla el filtro.",
        correctedExample:
          "Aplicar siempre ACL **pre-filtering** dentro del motor de búsqueda antes del cálculo de top-k.",
      },
      {
        mistake: "Re-indexar los 500,000 documentos en un batch nocturno cada 24 horas.",
        whyItHappens:
          "Simplicidad inicial del script de ingesta.",
        incorrectExample:
          "Un documento confidencial borrado a las 9:00 AM sigue apareciendo en respuestas RAG hasta el día siguiente.",
        correctedExample:
          "Ingestión incremental dirigida por eventos (webhooks/CDC) con hash de contenido y propagación inmediata de hard deletes.",
      },
    ],
    comparisonOrVisualMarkdown: `| Problema Naive RAG | Síntoma en Producción | Solución de Producción |
| :--- | :--- | :--- |
| **Chunking fijo 500 chars** | Tablas y cláusulas cortadas a la mitad | Structure-aware / Parent-Child chunking |
| **Solo Vectores Densos** | Falla en códigos \`KYC-9042\` e IDs | Hybrid Search (BM25 + Dense + RRF) + Reranker |
| **ACL Post-Filtering / Prompt** | Fuga entre departamentos o 0 resultados | **ACL Pre-Filtering** obligatorio desde JWT/IdP |
| **Re-indexado Batch 24h** | Docs borrados siguen saliendo | Ingestión incremental por eventos + hard deletes |`,
    practicalApplication: {
      title: "Hybrid Search (pgvector + tsvector + RRF) con ACL Pre-Filtering en PostgreSQL",
      environmentSetup: "PostgreSQL 16 con extensión `pgvector` + Node.js/Python.",
      prerequisites: ["Tabla `doc_chunks (id, tenant_id, acl_role, content, tsv, embedding)`"],
      commandsOrCode: `-- Pre-filtering obligatorio antes de vector/BM25 ranking
WHERE tenant_id = $1 AND acl_role = ANY($2)
-- RRF score: 1.0 / (60 + rank_vec) + 1.0 / (60 + rank_bm25)`,
      expectedOutputs:
        "Comparativa sobre 10 consultas (5 semánticas, 5 códigos exactos, 2 cross-role) demostrando mayor Recall@5 en Hybrid RRF y 0 fugas de ACL.",
      verificationSteps: [
        "Ejecutar consulta con `acl_role = ['marketing']` buscando contenido de `'hr'` y confirmar 0 filas retornadas en ambos índices.",
      ],
      troubleshooting: [
        "En `pgvector` con índices HNSW y filtros muy selectivos, verifica que `hnsw.iterative_scan` esté habilitado (pgvector >= 0.8) para evitar resultados incompletos bajo pre-filtering estricto.",
      ],
      deliverables: [
        "Query SQL/TS de Hybrid Search RRF + ACL pre-filtering + tabla comparativa.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué la búsqueda puramente vectorial falla al buscar códigos exactos como `ERR_TLS_4021` o números de factura?",
        hint: "Piensa en cómo los embeddings representan similitud semántica vs. coincidencia léxica.",
        hiddenSolution:
          "Los embeddings densos proyectan significados generales en un espacio continuo y no preservan coincidencia exacta de tokens/códigos raros. Combinar BM25 (léxico) + Vectores (semántico) con RRF resuelve ambos casos.",
        specificFeedback: "Hybrid Search es el estándar mínimo de producción para RAG técnico/empresarial.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué el ACL post-filtering es defectuoso tanto en seguridad como en calidad (recall) comparado con ACL pre-filtering?",
        hint: "Traza qué pasa si los top-20 globales pertenecen a otro departamento.",
        hiddenSolution:
          "Si los top-20 globales pertenecen a otro departamento y los descartas después, el usuario recibe 0 chunks relevantes aunque tenía documentos autorizados en el puesto 21 (colapso de recall), y cualquier bug en el filtro posterior expone datos confidenciales. El pre-filtering restringe el espacio de búsqueda antes del ranking.",
        specificFeedback: "Seguridad y recall mejoran simultáneamente con pre-filtering.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña la arquitectura RAG de producción para los 500,000 docs (`TTFT < 1.5s`) resolviendo IDs de factura, fuga de nómina, documentos borrados por 24h e indirect prompt injection.",
        hint: "Cubre las 5 capas: chunking, Hybrid+Reranker, ACL pre-filtering, ingestión CDC/webhooks y grounding/seguridad.",
        hiddenSolution:
          "1) Chunking: structure-aware / parent-child preservando tablas PDF; 2) Retrieval: BM25 + Dense + RRF (top-50) + Cross-Encoder Reranker (top-6) + SSE streaming + cache (`TTFT < 1.2s`); 3) ACL: pre-filtering por `tenant_id` y `acl_principals` sincronizados del IdP; 4) Freshness: webhooks/CDC con content hash y hard deletes en segundos; 5) Seguridad: delimitadores `<retrieved_context>`, citas verificables, abstención bajo umbral y mínimo privilegio en tools.",
        specificFeedback: "Arquitectura RAG empresarial completa de punta a punta.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Optimización de Latencia RAG] Tu pipeline RAG tarda `TTFT = 2.6s`: Embedding 40ms, Hybrid Search 70ms, Reranker sobre top-100 tarda 950ms y el LLM sin streaming tarda 1,540ms. ¿Qué dos cambios reducen `TTFT` por debajo de `1.0s` sin perder precisión?",
        hint: "Mira los dos sumandos dominantes: 950ms y 1,540ms.",
        hiddenSolution:
          "1) Reducir los candidatos enviados al Cross-Encoder Reranker de top-100 a top-30 (baja reranking de 950ms a ~120ms manteniendo casi idéntico Recall@5); 2) Habilitar **streaming SSE** en la respuesta del LLM para que el primer token llegue en ~450ms en vez de esperar la generación completa (1,540ms). Total TTFT baja a ~680ms.",
        specificFeedback: "Atacar los dos mayores contribuyentes del presupuesto de latencia da el mayor retorno.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Hybrid Search + RRF, ACL pre-filtering e ingestión incremental.",
      masteryEvaluation: "Arquitectura RAG empresarial para 500,000 docs (`sys-d16`).",
      certificationSimulation: "Optimización numérica de presupuesto TTFT de 2.6s a < 1.0s.",
    },
    consolidation: {
      essentialSummary: [
        "Supera el Naive RAG con structure-aware chunking, Hybrid Search (BM25 + Dense + RRF) y Cross-Encoder Reranker.",
        "Exige ACL Pre-Filtering desde JWT/IdP e ingestión incremental con hard deletes inmediatos.",
        "Cumple SLO de TTFT con streaming SSE, caching y tamaño acotado de candidatos al reranker.",
      ],
      activeRecallQuestions: [
        "¿Qué fórmula usa Reciprocal Rank Fusion (RRF) para combinar BM25 y búsqueda vectorial?",
        "¿Por qué el post-filtering de ACLs puede devolver 0 resultados aunque el usuario sí tenga documentos válidos?",
        "¿Cómo garantizas que un documento eliminado desaparezca del RAG en segundos?",
      ],
      srsCandidates: [
        {
          front: "D16 Sistemas: ¿Por qué Hybrid Search (BM25 + Dense + RRF) + Reranker supera a Vector-only en RAG empresarial?",
          back: "BM25 captura códigos exactos/IDs que los embeddings densos pierden, RRF fusiona ambos rankings y el Cross-Encoder Reranker elige los top-5/8 más precisos reduciendo ruido y costo de tokens.",
        },
      ],
      connectionsToPrevious: [
        "Diseña la arquitectura RAG cuya evaluación cuantitativa y CI gates se completan en `sys-d17`.",
      ],
      suggestedNextLessonId: "sys-d17",
    },
    structuredResources: [
      {
        source: "Anthropic — Contextual Retrieval Architecture",
        author: "Anthropic Engineering",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.anthropic.com/news/contextual-retrieval",
        associatedActivity: "Estudiar combinación de Contextual Embeddings, Contextual BM25, RRF y Reranking.",
        recommendationReason: "Referencia empírica con benchmarks reales sobre reducción de fallos de retrieval.",
      },
      {
        source: "Google AI — Gemini Retrieval & Grounding Guides",
        author: "Google AI",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://ai.google.dev/gemini-api/docs",
        associatedActivity: "Revisar patrones de grounding, citas verificables y presupuestos de latencia.",
        recommendationReason: "Documentación oficial de referencia para grounding en producción.",
      },
    ],
  },

  "sys-d17": {
    learningObjectiveId: "SYS-D17-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "RAGAS Framework & OWASP Top 10 for LLM Applications",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Cuando un sistema RAG alucina el 14% de las veces, cuesta $0.08/conversación y tarda 6.2s en p95, cambiar de LLM a ciegas desperdicia presupuesto sin resolver la causa raíz. Separar Retrieval vs. Generation Evals y automatizar CI gates convierte la calidad de IA en ingeniería auditable.",
      problemItSolves:
        "Elimina pruebas manuales ad-hoc y gasto ineficiente mediante métricas separadas (Recall@k/MRR vs. Faithfulness/Abstention), LLM-as-a-Judge calibrado en CI, guardrails rápidos y Model Routing + Prompt Caching.",
      prerequisites: [
        "Arquitectura RAG de producción (`sys-d16`) y fundamentos de evals (`aiq-p3`, `aiq-p4`).",
      ],
      expectedCompetencies: [
        "Aislar cuantitativamente fallos de Retrieval (`Recall@k`, `MRR`, `NDCG@k`) de fallos de Generation (`Faithfulness`, `Answer Relevance`, `Citation Accuracy`, `Abstention`).",
        "Construir Golden Datasets (incluyendo casos sin respuesta y adversariales), calibrar LLM-as-a-Judge (`κ >= 0.75`) y bloquear regresiones en CI.",
        "Reducir costo y p95 mediante guardrails ligeros (<50ms), Model Routing, Prompt Caching y monitoreo de drift online.",
      ],
    },
    foundations: {
      formalDefinition:
        "La evaluación sistemática de sistemas RAG descompone la calidad en métricas deterministas de recuperación (Recall@k, MRR, NDCG@k) y métricas semánticas calibradas de generación (Faithfulness, Answer Relevance, Citation Accuracy, Abstention Rate), ejecutadas como Quality Gates en CI y complementadas con guardrails y optimización costo/latencia.",
      pedagogicalExplanation:
        "Si un cocinero hace una sopa salada porque le trajeron azúcar en vez de sal de la despensa, cambiar al cocinero por uno 5 veces más caro no arregla la sopa. En RAG primero mides la despensa (**Retrieval**: `Recall@5`, `MRR`) y por separado mides al cocinero (**Generation**: `Faithfulness`, `Answer Relevance`). Y antes de cambiar cualquier ingrediente en la cocina, pasas tu receta por un control automático en CI que bloquea el cambio si la calidad cae.",
      analogyOrMentalModel:
        "Recall@5 = ¿llegó la evidencia correcta a la mesa?; Faithfulness = dado que llegó, ¿el modelo respondió solo con esa evidencia sin inventar?",
      corePrinciples: [
        "Nunca iteres prompts ni cambies a un LLM 5x más caro antes de medir `Recall@k` y `Faithfulness` por separado.",
        "Golden Dataset (100–500 casos) debe incluir **preguntas sin respuesta en el corpus** (`should_abstain: true`) y casos adversariales OWASP.",
        "Calibra `LLM-as-a-Judge` contra humanos (`Cohen's Kappa >= 0.75`) y automatiza gates bloqueantes en CI (`Recall@5 >= 0.90`, `Faithfulness >= 0.95`).",
        "Baja costo y p95 con Guardrails ligeros (<50ms, no otro LLM gigante), Model Routing (Flash vs. Pro), Prompt Caching y `max_output_tokens`.",
      ],
      bilingualTerminology: [
        {
          en: "Recall@k & MRR (Mean Reciprocal Rank)",
          es: "Cobertura en Top-k y Rango Recíproco Medio",
          definition:
            "Recall@k mide si la evidencia correcta apareció entre los top-k chunks; MRR mide qué tan arriba en el ranking apareció el primer chunk relevante.",
        },
        {
          en: "Faithfulness & Abstention Rate",
          es: "Fidelidad al Contexto y Tasa de Abstención",
          definition:
            "Faithfulness mide si toda afirmación está respaldada por los chunks recuperados; Abstention Rate mide si el sistema rechaza responder cuando falta evidencia.",
        },
        {
          en: "Model Routing & Prompt Caching",
          es: "Enrutamiento de Modelos y Caché de Prompts",
          definition:
            "Derivar consultas simples a modelos rápidos/económicos y cachear prefijos repetidos del prompt para recortar costo y latencia p95.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Mide **Retrieval** de forma 100% determinista sobre tu Golden Dataset: calcula `Recall@5` y `MRR` comparando `retrieved_doc_ids` contra `expected_doc_ids`.",
        "2. Mide **Generation** sobre los casos donde el retrieval acertó: `Faithfulness`, `Answer Relevance`, `Citation Accuracy` (citas existentes) y `Abstention Accuracy` en casos sin evidencia.",
        "3. Calibra tu `LLM-as-a-Judge` con rúbrica binaria + Chain-of-Thought contra humanos expertos exigiendo `Cohen's Kappa >= 0.75`.",
        "4. Integra el suite como **CI Quality Gate** bloqueando merges si `Recall@5` cae >2%, `Faithfulness < 0.95` o `Abstention < 0.95`.",
        "5. Optimiza costo ($0.08 → <$0.04) y p95 (6.2s → <3s): guardrails input ligeros (<50ms PII/injection), Model Routing (70% consultas simples a modelo Flash/mini, 30% complejas a modelo Pro), Prompt Caching, top-k rerankeado conciso y `max_output_tokens`.",
        "6. Detecta drift online muestreando 1–5% del tráfico real + señales implícitas (reformulaciones inmediatas, thumbs down).",
      ],
      internalMechanisms:
        "Cuando `Recall@5 = 0.86` y `Faithfulness = 0.99`, el 14% de respuestas incorrectas es prácticamente 100% culpa del retriever (chunking/búsqueda híbrida), no del generador; separar las dos métricas ahorra semanas de prompt engineering inútil.",
      formulasOrRules: [
        "Recall@k = |Relevantes ∩ Top_k| / |Relevantes|",
        "MRR = (1 / |Q|) × sum_{i=1..|Q|} (1 / rank_i)",
        "CI Gate: Recall@5 >= 0.90 && Faithfulness >= 0.95 && Abstention >= 0.95",
      ],
      conceptRelationships: [
        "Cierra el bloque técnico de los 17 Dominios de Sistemas (`sys-d1` a `sys-d17`) uniendo RAG (`sys-d16`) con LLMOps y Evals (`aiq-p3`–`aiq-p7`).",
      ],
      limitationsAndExceptions: [
        "En dominios regulados (finanzas/salud), un clasificador de guardrail síncrono en salida añade latencia; usa validación determinista de citas + streaming progresivo o modelos rápidos dedicados para no romper el SLO de p95.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Asistente RAG financiero alucina cifras en 12% de consultas y el equipo quiere cambiar a un LLM 5x más caro.",
        reasoning:
          "Correr evals separados muestra `Recall@5 = 0.89` y `Faithfulness = 0.99` cuando el chunk sí llega.",
        solution:
          "Mejorar chunking de tablas + Hybrid Search sube `Recall@5` a `0.98` y baja alucinaciones a `<1.5%` sin subir el costo del LLM.",
      },
      {
        level: "intermediate",
        domain: "cicd",
        scenario:
          "Un PR reduce el tamaño de chunk de 512 a 200 tokens para ahorrar 30% de costo.",
        reasoning:
          "Sin CI gate, la regresión de contexto pasaría silenciosamente a producción.",
        solution:
          "CI corre 150 evals en 90s: detecta caída de `Recall@5` (0.94 → 0.79) y `Faithfulness` (0.96 → 0.88), bloquea el merge y sugiere *parent-child chunking*.",
      },
      {
        level: "advanced",
        domain: "performance",
        scenario:
          "RAG con 14% de alucinaciones, $0.08/conv y `p95 = 6.2s` necesita bajar costo y p95 a la mitad mejorando calidad.",
        reasoning:
          "Atacar retrieval + routing + caching optimiza los 3 ejes simultáneamente.",
        solution:
          "1) Aislar Retrieval vs. Generation en Golden Dataset (incluyendo `should_abstain`); 2) CI Gate calibrado (`κ >= 0.75`); 3) Guardrails ligeros (<50ms) + Model Routing (Flash para 70% simples, Pro para 30% complejas) + Prompt Caching + streaming SSE recortando costo a ~$0.03 y `p95 < 2.8s`.",
      },
    ],
    misconceptions: [
      {
        mistake: "Usar otro LLM gigante como guardrail de entrada/salida para cada consulta.",
        whyItHappens:
          "Parece fácil reutilizar el mismo modelo para filtrar PII o prompt injection.",
        incorrectExample:
          "Añadir 2 llamadas extra a un modelo Pro (+2.5s y +2x costo) en cada turno de chat.",
        correctedExample:
          "Usar regex/NER y clasificadores especializados ligeros (<50ms) en input y validación determinista de schema/citas en output.",
      },
      {
        mistake: "Construir un Golden Dataset solo con preguntas que sí tienen respuesta en el corpus.",
        whyItHappens:
          "Se olvida probar qué hace el modelo cuando no sabe la respuesta.",
        incorrectExample:
          "Lograr 96% de acierto en preguntas respondibles pero alucinar en el 80% de preguntas fuera del corpus.",
        correctedExample:
          "Incluir al menos 15–20% de casos `should_abstain: true` para medir y exigir alta `Abstention Accuracy`.",
      },
    ],
    comparisonOrVisualMarkdown: `| Etapa RAG | Métricas Clave | Tipo de Evaluador | Qué acción dispara si baja |
| :--- | :--- | :--- | :--- |
| **Retrieval** | \`Recall@k\`, \`MRR\`, \`NDCG@k\` | 100% Determinista | Ajustar chunking, BM25/Hybrid Search o Reranker |
| **Generation** | \`Faithfulness\`, \`Answer Relevance\`, \`Abstention\` | LLM-as-a-Judge calibrado (\`κ >= 0.75\`) | Ajustar prompt, temperatura, grounding o modelo |
| **Guardrails & FinOps** | \`ASR\`, \`TTFT\`, \`p95\`, \`$/conv\` | Determinista + clasificadores <50ms | Model Routing, Prompt Caching, límites de tokens |`,
    practicalApplication: {
      title: "Mini Harness CI de Evals RAG (`Recall@5` + `MRR` + `Faithfulness` + `Abstention`)",
      environmentSetup: "TypeScript/Vitest o Python/Pytest + `golden-dataset.json` (20 casos).",
      prerequisites: ["12 casos respondibles + 4 `should_abstain` + 4 prompt injections"],
      commandsOrCode: `const recallAt5 = expectedIds.filter((id) => retrievedTop5.includes(id)).length / expectedIds.length;
const firstHitIdx = retrievedTop5.findIndex((id) => expectedIds.includes(id));
const reciprocalRank = firstHitIdx === -1 ? 0 : 1 / (firstHitIdx + 1);`,
      expectedOutputs:
        "Script `npm run eval:ci` que retorna exit code `1` si `Recall@5 < 0.90`, `Faithfulness < 0.95` o `Abstention < 0.95`.",
      verificationSteps: [
        "Simular la pérdida de 2 documentos esperados en `retrievedTop5` y confirmar que `eval:ci` falla deterministamente.",
      ],
      troubleshooting: [
        "Si `MRR` cae aunque `Recall@5` se mantenga alto, los chunks relevantes bajaron a la posición 4–5 (riesgo Lost in the Middle); revisa tu reranker.",
      ],
      deliverables: [
        "Golden Dataset de 20 casos + script `eval:ci` con reporte JSON de Retrieval, Generation y Guardrails.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Un sistema RAG tiene `Recall@5 = 0.68` y `Faithfulness = 0.98`. ¿Debes reescribir el system prompt o mejorar el retriever? Justifica.",
        hint: "En el 32% de los casos la respuesta nunca llegó al contexto.",
        hiddenSolution:
          "Mejorar el **retriever** (chunking, búsqueda híbrida, reranking). Con `Faithfulness = 0.98`, el generador es casi perfecto cuando recibe la evidencia; el 32% de fallos ocurre porque el retriever no trajo los documentos correctos.",
        specificFeedback: "Medir antes de optimizar evita trabajar en la capa equivocada.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Calcula `MRR` para 3 consultas donde el primer documento relevante apareció en las posiciones: Q1 = puesto 1, Q2 = puesto 2, Q3 = no apareció en top-5.",
        hint: "Usa `1/1`, `1/2` y `0`, luego promedia entre 3.",
        hiddenSolution:
          "`MRR = (1/1 + 1/2 + 0) / 3 = 1.5 / 3 = 0.50`.",
        specificFeedback: "MRR premia colocar la mejor evidencia en el puesto #1.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña el plan completo para el RAG con 14% alucinaciones, $0.08/conv y `p95 = 6.2s`: (1) separación Retrieval vs. Generation, (2) Golden Dataset + calibración LLM-as-a-Judge en CI, y (3) guardrails + routing/caching para bajar costo y p95 a la mitad.",
        hint: "Cubre los 3 frentes con métricas y umbrales concretos.",
        hiddenSolution:
          "1) Separar `Recall@5`/`MRR` (determinista) de `Faithfulness`/`Citation Accuracy`/`Abstention` para aislar causa raíz del 14%. 2) Golden Dataset (200+ casos con happy, multi-hop, `should_abstain` y OWASP) + juez calibrado (`κ >= 0.75`) bloqueando PRs si `Recall@5 < 0.90` o `Faithfulness < 0.95`. 3) Guardrails ligeros <50ms en input + validación de citas en output + Model Routing (Flash para simples, Pro para complejas) + Prompt Caching + streaming SSE y `max_output_tokens`, bajando costo a ~$0.03 y `p95 < 3s`.",
        specificFeedback: "Respuesta nivel Staff Systems & AI Quality Architect.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Monitoreo de Drift] Tu CI Gate está 100% en verde, pero en producción los usuarios empiezan a reformular sus preguntas 3 veces seguidas tras un cambio de catálogo de productos. ¿Qué señal faltaba y cómo cierras el ciclo?",
        hint: "Conecta evals offline con muestreo online y señales implícitas.",
        hiddenSolution:
          "Los evals offline no reflejan temas nuevos en producción (Input/Data Drift). Solución: monitorear señales implícitas (reformulación inmediata, abandono, thumbs down) + muestreo de evals online (1–5% del tráfico), anonimizar los casos fallidos y agregarlos al Golden Dataset de CI.",
        specificFeedback: "Offline evals + online drift detection forman un circuito inseparable.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo de `Recall@5`/`MRR` y diagnóstico Retrieval vs. Generation.",
      masteryEvaluation: "Plan integral para RAG con 14% alucinaciones, $0.08/conv y `p95 = 6.2s` (`sys-d17`).",
      certificationSimulation: "Detección de drift en producción cuando CI sigue en verde.",
    },
    consolidation: {
      essentialSummary: [
        "Separa siempre métricas de Retrieval (`Recall@k`, `MRR`) de Generation (`Faithfulness`, `Answer Relevance`, `Abstention`).",
        "Automatiza Golden Datasets (con `should_abstain` y OWASP) y LLM-as-a-Judge calibrado (`κ >= 0.75`) como CI Gate.",
        "Reduce costo y p95 con guardrails ligeros (<50ms), Model Routing, Prompt Caching y monitoreo de drift online.",
      ],
      activeRecallQuestions: [
        "¿Qué mide `MRR` que `Recall@5` no captura?",
        "¿Por qué tu Golden Dataset debe incluir casos `should_abstain: true`?",
        "¿Qué 3 técnicas reducen costo y p95 en RAG sin degradar calidad?",
      ],
      srsCandidates: [
        {
          front: "D17 Sistemas: ¿Por qué separar `Recall@k` (Retrieval) de `Faithfulness` (Generation) antes de tocar el prompt?",
          back: "Si `Recall@k` es bajo, la evidencia nunca llegó al contexto y ningún cambio de prompt ni LLM más caro resolverá las alucinaciones; primero se arregla chunking/retrieval.",
        },
      ],
      connectionsToPrevious: [
        "Culmina los 17 Dominios de Sistemas (`sys-d1` a `sys-d17`) y enlaza con la estrategia de carrera en `sys-career-cloud-toolbox`.",
      ],
      suggestedNextLessonId: "sys-career-cloud-toolbox",
    },
    structuredResources: [
      {
        source: "RAGAS — Automated Evaluation of Retrieval Augmented Generation",
        author: "Exploding Gradients / RAGAS",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "v0.2",
        validatedAt: "2026-12-30",
        url: "https://docs.ragas.io/",
        associatedActivity: "Revisar definiciones matemáticas de Faithfulness, Context Recall y Answer Relevancy.",
        recommendationReason: "Framework open-source estándar de métricas RAG.",
      },
      {
        source: "OWASP Top 10 for LLM Applications",
        author: "OWASP Foundation",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://genai.owasp.org/llm-top-10/",
        associatedActivity: "Integrar probes de seguridad y guardrails en el suite de evaluación CI.",
        recommendationReason: "Estándar global de seguridad para aplicaciones LLM/RAG.",
      },
    ],
  },

  "sys-career-cloud-toolbox": {
    learningObjectiveId: "SYS-CAREER-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Cloud Certifications ROI Map, Cybersecurity Pathways (Cisco/Palo Alto) & Staff/FAANG Interview Playbook",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Dominar sistemas distribuidos y QA sirve de poco si tu CV describe tareas sin métricas, acumulas certificaciones sin ROI o no sabes comunicar arquitectura (Vault, Kubernetes, OpenAPI) con claridad ejecutiva en entrevistas Staff/FAANG.",
      problemItSolves:
        "Convierte el conocimiento técnico en empleabilidad demostrable mediante priorización de certificaciones por ROI, práctica real en sandboxes gratuitos y narrativa cuantificada de impacto (fórmula XYZ).",
      prerequisites: [
        "Panorama general de los 17 dominios de sistemas (`sys-d1` a `sys-d17`).",
      ],
      expectedCompetencies: [
        "Explicar con analogías claras y precisión técnica qué resuelven HashiCorp Vault, Kubernetes y OpenAPI/Swagger en producción.",
        "Redactar bullets de CV SWE/Staff de 1 página aplicando estrictamente la fórmula XYZ (`Logré X medido por Y haciendo Z`).",
        "Priorizar certificaciones y rutas gratuitas (AWS/Azure/GCP, Cisco 120h, Palo Alto, labs K8s/Terraform) según ROI para un perfil QA/Systems Architect.",
      ],
    },
    foundations: {
      formalDefinition:
        "La ingeniería de carrera técnica alinea tres activos verificables: dominio práctico en infraestructura/código (labs sin fricción y proyectos desde cero), credenciales estratégicas seleccionadas por ROI de mercado y comunicación de impacto cuantificado (CV XYZ + entrevistas cronometradas).",
      pedagogicalExplanation:
        "Un entrevistador de Big Tech lee cientos de CVs que dicen 'hice pruebas automatizadas y usé Kubernetes'. Eso no dice nada sobre tu nivel. Cuando escribes 'Reduje el tiempo de regresión E2E en 62% (42m → 16m) y el flakiness de 18% a <1% diseñando una arquitectura sharded en Playwright' y además explicas Kubernetes como una torre de control que reprograma vuelos automáticamente cuando una pista cae, pasas de 'ejecutor' a 'arquitecto'.",
      analogyOrMentalModel:
        "Vault = caja fuerte con llaves temporales; Kubernetes = torre de control aéreo que reprograma pods cuando un nodo cae; OpenAPI/Swagger = menú contractual que garantiza qué entra y qué sale de la cocina.",
      corePrinciples: [
        "CV SWE estilo Amazon/FAANG: 1 página, fórmula **XYZ** (`Logré X medido por Y haciendo Z`), cero relleno genérico.",
        "Prioriza certificaciones por ROI real del rol (ej. AWS DVA-C02 / AZ-204 + ciberseguridad práctica Cisco/Palo Alto antes de acumular insignias desconectadas).",
        "Aprende construyendo: sandboxes gratuitos de Git/Linux/Docker/K8s/Terraform, `drawdb.app` para modelado ER/SQL y proyectos `build-your-own-x`.",
        "Entrena bajo reloj: sesiones cronometradas en CodeSignal + Clean Code en cada repo de portafolio.",
      ],
      bilingualTerminology: [
        {
          en: "XYZ Resume Formula",
          es: "Fórmula XYZ de CV de Impacto",
          definition:
            "Estructura de logro recomendada por Google/Amazon: 'Accomplished [X] as measured by [Y], by doing [Z]'.",
        },
        {
          en: "Dynamic Secrets Management (Vault)",
          es: "Gestión Dinámica de Secretos",
          definition:
            "Emisión de credenciales efímeras con TTL corto, auditoría centralizada y revocación automática sin hardcodear secretos.",
        },
        {
          en: "Container Orchestration (Kubernetes)",
          es: "Orquestación de Contenedores",
          definition:
            "Plano de control declarativo que programa, auto-repara, escala y despliega contenedores sobre un clúster de nodos.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Selecciona 1 certificación principal alineada al cloud de tu mercado objetivo (ej. **AWS DVA-C02** o **Microsoft AZ-204**) + 1 ruta gratuita de ciberseguridad (**Cisco 120h** o **Palo Alto Networks**) para potenciar el perfil de QA Security/Systems.",
        "2. Practica infraestructura sin gastar en nube usando labs interactivos gratuitos de Git, Linux, Docker, Kubernetes y Terraform.",
        "3. Modela tus bases de datos visualmente en `drawdb.app` exportando DDL SQL limpio y usa `OverAPI.com` como cheatsheet rápido.",
        "4. Reescribe cada experiencia de tu CV de 1 página con la fórmula **XYZ**, incluyendo métricas reales (latencia, cobertura, flakiness, ahorro de costo o tiempo de CI).",
        "5. Agenda práctica semanal cronometrada en **CodeSignal** y construye al menos 1 proyecto profundo de portafolio (`build-your-own-x` o Eval Harness abierto).",
      ],
      internalMechanisms:
        "En entrevistas Staff/Big Tech, la evaluación mide alcance e impacto verificable: las analogías claras demuestran dominio conceptual y las métricas XYZ demuestran que tu trabajo movió indicadores reales de negocio o ingeniería.",
      formulasOrRules: [
        "Fórmula XYZ: [Verbo de impacto] + [X: resultado] + [Y: métrica verificable] + [Z: arquitectura/método técnico]",
        "ROI de Certificación = (Demanda de mercado del stack × Brecha real cubierta) / Horas de estudio",
      ],
      conceptRelationships: [
        "Sintetiza los 17 dominios técnicos (`sys-d1` a `sys-d17`) en un plan ejecutable de carrera Staff QA / Systems Engineer.",
      ],
      limitationsAndExceptions: [
        "Una certificación sin proyectos prácticos ni capacidad de resolver problemas en vivo pierde valor en entrevistas técnicas; combínala siempre con labs reproducibles y código público.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "cicd",
        scenario:
          "Transformar un bullet genérico ('Hice pruebas automatizadas en Playwright para la app') a estándar SWE Amazon.",
        reasoning:
          "El bullet original describe una tarea sin escala, sin métrica y sin decisión técnica.",
        solution:
          "'Reduje el tiempo de regresión E2E en 62% (42 min → 16 min) y el flakiness de 18% a <1% diseñando una arquitectura sharded en Playwright con fixtures vía API sobre 140 flujos críticos.'",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Explicar en 90 segundos durante una entrevista Staff qué resuelven Vault, Kubernetes y OpenAPI en producción.",
        reasoning:
          "Combina analogía memorable con precisión técnica de producción.",
        solution:
          "Vault: gestión dinámica de secretos con TTL corto y auditoría (elimina claves estáticas en repos). Kubernetes: orquestación declarativa con self-healing, rolling updates y autoscaling. OpenAPI/Swagger: contrato verificable máquina-a-máquina que habilita codegen, mocks y `oasdiff` contra breaking changes en CI.",
      },
      {
        level: "advanced",
        domain: "security",
        scenario:
          "Priorizar plan de 6 meses para un Senior Mobile QA buscando rol Staff QA / Systems Architect.",
        reasoning:
          "Maximizar el ROI evitando dispersión entre 7 certificaciones simultáneas.",
        solution:
          "Meses 1–3: **AWS DVA-C02** (o AZ-204 según stack objetivo) combinada con labs gratuitos de Docker/K8s/Terraform para dominar nube y CI/CD. Meses 4–6: ruta gratuita **Cisco Ciberseguridad (120h)** / **Palo Alto** alineada a OWASP MASVS + 1 kata semanal en CodeSignal + portafolio con `drawdb.app` y Eval Harness.",
      },
    ],
    misconceptions: [
      {
        mistake: "Intentar sacar 4 certificaciones a la vez sin construir proyectos ni practicar entrevistas cronometradas.",
        whyItHappens:
          "Las insignias dan sensación rápida de progreso (ilusión de competencia).",
        incorrectExample:
          "Estudiar dumps de examen para PMP, AWS, Azure y Scrum en paralelo sin tocar Terraform ni CodeSignal.",
        correctedExample:
          "Elegir 1 certificación de máximo ROI + práctica diaria en labs reales y 1–2 sesiones cronometradas semanales.",
      },
      {
        mistake: "Escribir CVs de 3 páginas enumerando responsabilidades de la descripción del puesto.",
        whyItHappens:
          "Creer que más texto demuestra más experiencia.",
        incorrectExample:
          "'Responsable de ejecutar pruebas funcionales, reportar bugs en Jira y asistir a dailies.'",
        correctedExample:
          "1 página concentrada en 3–4 bullets XYZ por rol que muestren impacto medible en latencia, calidad, seguridad o velocidad de entrega.",
      },
    ],
    comparisonOrVisualMarkdown: `| Herramienta / Recurso | Analogía / Propósito | Aplicación Práctica Inmediata |
| :--- | :--- | :--- |
| **HashiCorp Vault** | Caja fuerte con llaves temporales | Secretos dinámicos con TTL y auditoría en CI/CD |
| **Kubernetes** | Torre de control aéreo para pods | Self-healing, rolling updates y canary rollouts |
| **OpenAPI / Swagger** | Menú contractual verificable | Contract testing (\`oasdiff\`), mocks y docs vivas |
| **drawdb.app + OverAPI** | Modelado visual ER + cheatsheets | Exportar DDL SQL limpio para diseño de sistemas |
| **CodeSignal + CV XYZ** | Gimnasio cronometrado + narrativa | Pasar filtros y entrevistas técnicas Staff/FAANG |`,
    practicalApplication: {
      title: "Sprint Toolbox: Esquema ER en `drawdb.app` + 3 Bullets XYZ + 1 Kata CodeSignal",
      environmentSetup: "Navegador web (`drawdb.app`, `overapi.com`, `codesignal.com`) + tu CV actual.",
      prerequisites: ["1 proyecto real de tu experiencia para cuantificar impacto"],
      commandsOrCode: `# Plantilla verificable de Bullet XYZ
"Reduje/Aumenté [X: impacto] en [Y: % o antes -> después] mediante [Z: arquitectura/herramienta concreta]."`,
      expectedOutputs:
        "DDL SQL exportado de `drawdb.app` (4–5 tablas con índices) + 3 bullets XYZ cuantificados + 1 kata cronometrada resuelta.",
      verificationSteps: [
        "Revisar cada bullet XYZ confirmando que contiene los 3 elementos (X resultado, Y número real, Z cómo técnico) en <= 2 líneas.",
      ],
      troubleshooting: [
        "Si no recuerdas la métrica exacta de un proyecto pasado, usa rangos conservadores verificables (ej. '~40% menos tiempo de pipeline') basados en datos reales de CI/Jira sin inflar números.",
      ],
      deliverables: [
        "Esquema DDL exportado + 3 bullets XYZ listos para CV + registro de 1 brecha técnica en Notas Cornell.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Reescribe el siguiente bullet genérico en formato XYZ: 'Mantuve los pipelines de CI y revisé bugs de seguridad en la app móvil.'",
        hint: "Inventa un ejemplo realista de tu stack indicando X (qué mejoró), Y (cuánto) y Z (con qué arquitectura).",
        hiddenSolution:
          "'Eliminé 100% de fugas de tokens en logs y reduje el tiempo de validación CI en 45% (22m → 12m) implementando gates SAST/OWASP MASVS y sharding paralelo de suites en GitHub Actions.'",
        specificFeedback: "Pasa inmediatamente de tarea operativa a logro de impacto verificable.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué problema específico resuelve HashiCorp Vault que un archivo `.env` cifrado en el servidor no resuelve bien a escala?",
        hint: "Piensa en rotación automática, TTL corto y auditoría por servicio.",
        hiddenSolution:
          "Vault emite credenciales dinámicas con TTL corto (ej. usuarios temporales de DB que expiran solos), rota secretos automáticamente sin redeploys y registra un log de auditoría centralizado de qué servicio accedió a qué secreto y cuándo.",
        specificFeedback: "Exactamente el nivel de precisión esperado en entrevistas de arquitectura.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Para una entrevista Staff QA / Systems Engineer: (1) explica con analogía y rigor Vault, Kubernetes y OpenAPI; (2) redacta 2 bullets XYZ reales; (3) elige 1 certificación + 1 ruta gratuita y justifica el orden por ROI.",
        hint: "Alinea la elección de certificación y ciberseguridad con tu objetivo de arquitecto.",
        hiddenSolution:
          "1) Vault (secretos dinámicos/TTL/auditoría), Kubernetes (orquestación declarativa/self-healing/autoscaling), OpenAPI (contrato máquina-a-máquina para `oasdiff`/mocks). 2) Dos bullets XYZ <= 2 líneas con métricas antes/después (latencia, flakiness, cobertura o costo). 3) Orden ROI: primero AWS DVA-C02 (o AZ-204) + labs K8s/Terraform (base cloud inmediata en entrevistas) y luego Cisco 120h / Palo Alto para profundizar seguridad defensiva.",
        specificFeedback: "Estrategia de carrera coherente, medible y sin dispersión.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Entrevista Behavioral / System Design] Un entrevistador te pregunta: '¿Por qué debería contratarte como Staff QA Architect y no solo como Senior Automation Engineer?' Responde en 3 puntos concretos respaldados por tus dominios D1–D17.",
        hint: "Contrasta ejecución de scripts vs. diseño de sistemas, riesgo y multiplicación de equipos.",
        hiddenSolution:
          "1) Diseño calidad a nivel arquitectura (idempotencia, PACELC, load shedding, OWASP MASVS, CI contract gates) previniendo fallos antes de escribir código; 2) Evalúo sistemas probabilísticos/IA con rigor estadístico y LLMOps (`pass^k`, McNemar, Recall@k/Faithfulness); 3) Multiplico al equipo con harnesses reproducibles, observabilidad SLO Burn Rate y progressive delivery que aceleran releases reduciendo incidentes.",
        specificFeedback: "Diferencia claramente el impacto Staff del impacto puramente individual.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Analogías técnicas (Vault/K8s/OpenAPI) y transformación a formato XYZ.",
      masteryEvaluation: "Escenario integral de carrera Staff/FAANG (`sys-career-cloud-toolbox`).",
      certificationSimulation: "Posicionamiento ejecutivo de Staff QA Architect vs. Senior Automation.",
    },
    consolidation: {
      essentialSummary: [
        "Comunica arquitectura combinando analogía clara + precisión técnica de producción (Vault, Kubernetes, OpenAPI).",
        "Usa CV de 1 página con fórmula XYZ cuantificada y entrena regularmente en CodeSignal + labs gratuitos.",
        "Prioriza 1 certificación de alto ROI + 1 ruta gratuita de ciberseguridad evitando dispersión.",
      ],
      activeRecallQuestions: [
        "¿Qué significa cada letra de la fórmula XYZ para CVs SWE?",
        "¿Qué problema operativo resuelve HashiCorp Vault frente a secretos estáticos?",
        "¿Cómo decides qué certificación estudiar primero según ROI?",
      ],
      srsCandidates: [
        {
          front: "Carrera Staff/FAANG: ¿Cuál es la fórmula XYZ para redactar bullets de CV de alto impacto?",
          back: "'Logré [X: resultado de negocio/ingeniería], medido por [Y: métrica cuantificable], haciendo [Z: decisión técnica o arquitectura concreta]'.",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `systems-architecture` (18/18 módulos COMPLETE) conectando los 17 dominios técnicos con tu plan profesional.",
      ],
    },
    structuredResources: [
      {
        source: "drawDB — Diseño Visual de Esquemas SQL Open-Source",
        author: "drawDB",
        resourceType: "tool",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.drawdb.app/",
        associatedActivity: "Diseñar diagramas ER y exportar DDL SQL para proyectos de portafolio.",
        recommendationReason: "Herramienta open-source sin fricción para modelado de bases de datos.",
      },
      {
        source: "Cisco Networking Academy — Ciberseguridad (120h) & Palo Alto Beacon",
        author: "Cisco / Palo Alto Networks",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 60,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://skillsforall.com/",
        associatedActivity: "Completar fundamentos de seguridad de redes, amenazas y defensa en profundidad.",
        recommendationReason: "Rutas oficiales gratuitas de alto reconocimiento en ciberseguridad.",
      },
    ],
  },
};

export const SYSTEMS_ARCH_RUBRICS_BATCH4C_BY_ID: Record<
  string,
  RubricCriterion[]
> = {
  "sys-d13": [
    {
      id: "sys-d13-r1",
      label: "Cálculo de Fan-Out Tail Latency Amplification",
      weightPercent: 30,
      passingStandard:
        "Calcula correctamente `1 - (0.99)^16 ≈ 14.85%` explicando por qué el promedio oculta la experiencia real.",
      source: "Google Research — The Tail at Scale",
    },
    {
      id: "sys-d13-r2",
      label: "Optimización Backend (Hedged Requests, Pooling, Flamegraphs, Open-Loop)",
      weightPercent: 35,
      passingStandard:
        "Propone 2 técnicas concretas con sus trade-offs (ej. hedging idempotente con budget +5% y profiling/PgBouncer).",
      source: "Distributed Performance Engineering Standards",
    },
    {
      id: "sys-d13-r3",
      label: "Optimización Móvil (Cold Start < 1s y ANR < 0.3%)",
      weightPercent: 35,
      passingStandard:
        "Aplica Perfetto en gama media, lazy init de SDKs fuera del Main Thread, IO dispatcher y Baseline Profiles.",
      source: "Android Developers — App Performance & Play Vitals",
    },
  ],
  "sys-d14": [
    {
      id: "sys-d14-r1",
      label: "Elección justificada de topología DR por RTO/RPO y costo",
      weightPercent: 35,
      passingStandard:
        "Justifica Warm Standby frente a Pilot Light y Active-Active para `RPO <= 60s` y `RTO <= 10m` en fintech.",
      source: "AWS Well-Architected Disaster Recovery",
    },
    {
      id: "sys-d14-r2",
      label: "Aislamiento de fallos (Bulkheads, Static Stability, Graceful Degradation)",
      weightPercent: 35,
      passingStandard:
        "Desacopla notificaciones/marketing del path de transferencias con pools estancos, timeouts y fallbacks.",
      source: "Resilience Engineering Patterns",
    },
    {
      id: "sys-d14-r3",
      label: "Diseño de Game Day científico",
      weightPercent: 30,
      passingStandard:
        "Define Steady State medible, hipótesis falsable, blast radius acotado y abort switch automático.",
      source: "Principles of Chaos Engineering",
    },
  ],
  "sys-d15": [
    {
      id: "sys-d15-r1",
      label: "Staged Rollouts móviles + Remote Kill-Switches con Static Stability",
      weightPercent: 35,
      passingStandard:
        "Combina rollouts graduales vigilando Crash-Free > 99.8% con kill-switches rápidos y defaults/caché offline.",
      source: "Google Play Staged Rollouts & Martin Fowler Feature Toggles",
    },
    {
      id: "sys-d15-r2",
      label: "Canary Rollout backend con ACA y rollback automático",
      weightPercent: 30,
      passingStandard:
        "Compara canary vs. baseline en 5xx/p99/conversión con reversión automática < 2 min.",
      source: "Progressive Delivery Engineering",
    },
    {
      id: "sys-d15-r3",
      label: "Migraciones DB rollback-safe (Expand-Contract) y gobierno de Flag Debt",
      weightPercent: 35,
      passingStandard:
        "Separa add/dual-write de `DROP COLUMN` en múltiples deploys y fija expiración (`expiresAt`) en Release Toggles.",
      source: "Evolutionary Database Design & Feature Flag Governance",
    },
  ],
  "sys-d16": [
    {
      id: "sys-d16-r1",
      label: "Structure-Aware Chunking + Hybrid Search (BM25 + Dense + RRF) + Reranker",
      weightPercent: 40,
      passingStandard:
        "Resuelve códigos exactos/IDs de factura y mantiene `TTFT < 1.5s` con streaming SSE y caching.",
      source: "Anthropic Contextual Retrieval & Gemini Grounding",
    },
    {
      id: "sys-d16-r2",
      label: "Seguridad ACL Pre-Filtering y defensa contra Indirect Prompt Injection",
      weightPercent: 35,
      passingStandard:
        "Aplica pre-filtering obligatorio por `tenant_id`/`acl_principals` antes del top-k y delimita contexto no confiable.",
      source: "Enterprise RAG Security Architecture",
    },
    {
      id: "sys-d16-r3",
      label: "Freshness de índices con ingestión incremental y hard deletes",
      weightPercent: 25,
      passingStandard:
        "Reemplaza batch de 24h por webhooks/CDC con content hash propagando borrados en segundos.",
      source: "Event-Driven Indexing Practices",
    },
  ],
  "sys-d17": [
    {
      id: "sys-d17-r1",
      label: "Separación cuantitativa Retrieval vs. Generation",
      weightPercent: 35,
      passingStandard:
        "Mide `Recall@k`/`MRR` por separado de `Faithfulness`/`Answer Relevance`/`Abstention` antes de editar prompts.",
      source: "RAGAS Evaluation Framework",
    },
    {
      id: "sys-d17-r2",
      label: "Golden Dataset (con abstención/OWASP), calibración κ y CI Gate",
      weightPercent: 35,
      passingStandard:
        "Calibra LLM-as-a-Judge contra humanos (`κ >= 0.75`) y bloquea regresiones automáticamente en PR.",
      source: "OWASP LLM Top 10 & CI/CD Evals",
    },
    {
      id: "sys-d17-r3",
      label: "Guardrails ligeros, Model Routing, Prompt Caching y Drift online",
      weightPercent: 30,
      passingStandard:
        "Recorta costo y p95 a la mitad sin perder calidad usando clasificadores <50ms, routing Flash/Pro y caching.",
      source: "Production LLMOps Cost & Latency Optimization",
    },
  ],
  "sys-career-cloud-toolbox": [
    {
      id: "sys-career-r1",
      label: "Comunicación técnica clara (Vault, Kubernetes, OpenAPI)",
      weightPercent: 35,
      passingStandard:
        "Explica con analogías claras y rigor de producción qué problema resuelve cada pieza.",
      source: "Staff Systems Architecture Communication",
    },
    {
      id: "sys-career-r2",
      label: "Bullets de CV en formato XYZ con métricas verificables",
      weightPercent: 35,
      passingStandard:
        "Redacta 2 bullets concisos con resultado (X), métrica (Y) y método técnico (Z) sin relleno genérico.",
      source: "FAANG / Amazon SWE Resume Standards",
    },
    {
      id: "sys-career-r3",
      label: "Priorización por ROI de certificación + ruta gratuita",
      weightPercent: 30,
      passingStandard:
        "Justifica secuenciación realista (1 certificación cloud + 1 ruta gratuita de ciberseguridad/labs) alineada al rol.",
      source: "Engineering Career ROI Strategy",
    },
  ],
};
