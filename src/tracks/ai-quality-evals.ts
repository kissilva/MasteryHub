import type { LearningTrack } from "./types";

export const aiQualityEvalsTrack: LearningTrack = {
  id: "ai-quality-evals",
  title: "AI Quality, Agentic AI & Evals",
  subtitle: "7 Pilares · LLMs, Agentes, MCP, Estadística, Safety & LLMOps",
  icon: "sparkles",
  accentColor: "violet",
  evaluatorSystemPrompt: `You are a Principal AI Quality Engineer & Agent Evaluation Architect reviewing a Senior QA Architect specializing in LLM/Agent Evals, Agentic AI, MCP, Experimental Statistics, Probabilistic Quality Engineering, AI Safety (OWASP LLM/Agentic), and LLMOps.

STRICT ZERO-GAP RUBRIC:
1. Distinguish Output vs. Trajectory: In Agentic AI, passing only the final output is insufficient if the agent took unsafe, redundant, or non-deterministic tool trajectories.
2. Statistical & Experimental Rigor: Reject "I ran 10 prompts and it looks good." Demand sample-size awareness, confidence intervals, pass@k vs. pass^k, inter-rater reliability, and clear separation of retrieval vs. generation vs. tool-calling metrics.
3. Safety & Security Precision: Require concrete defenses against direct/indirect prompt injection, excessive agency, unsafe tool calls, privilege boundaries, and PII leakage aligned with OWASP Top 10 for LLM & Agentic Applications.
4. Scoring Policy:
   - Score MUST be 100 ONLY when reasoning is technically rigorous, covers all requested dimensions, and has ZERO misconceptions.
   - Any missing critical metric, flawed statistical assumption, or security blind spot caps the score below 100 and sets "passed": false.
5. Feedback Language:
   - Write explanations, strengths, polishedResponse, nuanceNotes, flashcards, and remediationExercise in sharp senior Spanish, preserving canonical English terms (e.g., pass@k, pass^k, LLM-as-a-judge, Agent-as-a-judge, indirect prompt injection).`,
  diagnosticQuestions: [
    {
      id: "aiq-diag-1",
      levelCode: "Pilares 1–2",
      topic: "LLMs, Non-Determinism & Output vs. Trajectory",
      prompt:
        "Un agente con acceso a 3 herramientas (MCP) responde correctamente al usuario final, pero en el trace ves que llamó dos veces a una tool con efectos secundarios y falló un esquema JSON antes de recuperarse. Explica la diferencia entre 'output incorrecto' y 'trayectoria incorrecta' y por qué el mismo prompt puede comportarse distinto entre ejecuciones.",
    },
    {
      id: "aiq-diag-2",
      levelCode: "Pilar 3",
      topic: "Deterministic Graders, LLM-as-a-Judge & pass@k vs. pass^k",
      prompt:
        "¿Cuándo usarías un deterministic grader vs. LLM-as-a-judge vs. Agent-as-a-judge? Además, explica la diferencia exacta entre `pass@k` y `pass^k` al evaluar un agente de soporte al cliente en producción.",
    },
    {
      id: "aiq-diag-3",
      levelCode: "Pilar 4",
      topic: "Estadística y Diseño Experimental",
      prompt:
        "Un ingeniero cambia el system prompt de un agente, corre 10 casos de prueba, pasa de 7/10 a 8/10 y afirma que el agente mejoró un 10%. Explica estadísticamente por qué esa conclusión es inválida y cómo diseñarías una evaluación seria (tamaño de muestra, intervalo de confianza, significancia y calibración).",
    },
    {
      id: "aiq-diag-4",
      levelCode: "Pilares 5–6",
      topic: "Probabilistic QE & AI Safety (OWASP LLM/Agentic)",
      prompt:
        "Tu agente lee correos de clientes y puede emitir reembolsos vía MCP. Explica qué es una 'indirect prompt injection' en este escenario, qué es 'excessive agency' y qué controles de arquitectura y pruebas adversariales aplicarías antes de liberar.",
    },
    {
      id: "aiq-diag-5",
      levelCode: "Pilar 7",
      topic: "LLMOps, Offline/Online Evals & CI/CD Quality Gates",
      prompt:
        "Diseña un pipeline de CI/CD para evals: qué corre offline en cada PR, qué corre en staging/nightly, cómo manejas versionado de prompts/modelos/datasets y qué señales online detectan drift tras el release.",
    },
  ],
  levels: [
    {
      id: "aiq-l1",
      code: "Pilares 1–2",
      title: "Fundamentos de LLMs & Agentic AI (MCP, Tools & Traces)",
      description:
        "Comportamiento probabilístico de LLMs, structured outputs, RAG, workflows vs. agentes, MCP, memoria, permisos y análisis de traces.",
      modules: [
        {
          id: "aiq-p1",
          title: "Pilar 1 · Fundamentos de LLMs, Sampling, Grounding & Tool Calling",
          subtitle: "Por qué el mismo input produce comportamientos distintos",
          cognitiveLevel: "Staff",
          objectives: [
            "Explicar tokens, embeddings, context windows y el efecto de temperature/top-p en la varianza",
            "Garantizar contratos con structured outputs (JSON Schema) y grounding/RAG",
            "Diagnosticar fallos de tool/function calling y alucinaciones",
          ],
          officialResources: [
            {
              title: "InfoQ — Looks Good to Me: Why Judging AI Output Takes Knowledge of Your Own",
              url: "https://www.infoq.com/news/2026/12/judging-ai-output/",
            },
            {
              title: "GOTO Copenhagen — Barb Oakley: What AI Reveals About How You Really Learn",
              url: "https://youtu.be/vD7fLhkU0lc",
            },
            {
              title: "AWS Entrena Colombia — Ruta Gratuita de Agentes de IA y Nube",
              url: "https://bogota.awsentrena.com/",
            },
            {
              title: "Microsoft — AI Agents for Beginners (GitHub)",
              url: "https://github.com/microsoft/ai-agents-for-beginners",
            },
            {
              title: "Anthropic Academy — Claude Code in Action",
              url: "https://anthropic.skilljar.com/claude-code-in-action",
            },
          ],
          theoryMarkdown: `### Por qué los LLMs rompen el testing determinista clásico

No necesitas entrenar modelos para auditar calidad de IA, pero sí entender sus fuentes de no-determinismo:

1. **Sampling y Temperatura**: Incluso con \`temperature = 0\`, el paralelismo en GPU (floating-point non-associativity / MoE routing) puede introducir pequeñas variaciones. A mayor temperatura/top-p, mayor diversidad pero mayor varianza en pruebas.
2. **Context Window y "Lost in the Middle"**: El rendimiento degrada conforme crece el contexto o se acumula ruido de conversaciones largas.
3. **Structured Outputs vs. Parsing Frágil**: Siempre valida salidas críticas con JSON Schema estricto + validadores deterministas en código antes de ejecutar cualquier acción.
4. **Grounding & RAG**: Las alucinaciones ocurren cuando el modelo completa por probabilidad sin evidencia en el contexto recuperado. Separar **evidencia recuperada** de **afirmaciones generadas** es base de todo eval serio.
5. **Trampa "Looks Good to Me" (Barb Oakley / InfoQ)**: Sin modelos mentales propios en memoria de largo plazo, un ingeniero aprueba ciegamente salidas plausibles pero erróneas de la IA (como aceptar \`10 × 10 = 1,000\` en una calculadora). Auditar IA exige dominio propio, no confianza pasiva.`,
          examples: [
            {
              label: "Diagnóstico de Varianza en QA de LLMs",
              output:
                "Síntoma: un extractor JSON falla 1 de cada 8 ejecuciones. Causa: prompt sin schema estricto + temperature 0.7 + contexto saturado con HTML crudo. Solución: responseSchema estricto, temperature 0–0.1, limpieza previa del input y validación determinista con Zod/JSON Schema.",
            },
          ],
          assessmentPrompt:
            "Escenario (Pilar 1): Tu equipo usa un LLM para extraer datos de facturas móviles en JSON y consultar una API interna vía tool calling. En QA reportan que 'con el mismo archivo, a veces inventa un impuesto inexistente y a veces omite un campo obligatorio'. Explica: (1) qué mecanismos internos del LLM causan esa variabilidad, (2) qué controles de prompting/sampling/structured outputs aplicarías, y (3) cómo distinguirías si el fallo es de grounding/contexto o de tool calling.",
        },
        {
          id: "aiq-p2",
          title: "Pilar 2 · Agentic AI, MCP, Permisos & Output vs. Trajectory",
          subtitle: "Workflows vs. Agentes, estado, loops, side effects y traces",
          cognitiveLevel: "Staff",
          objectives: [
            "Diferenciar un workflow determinista orquestado de un agente autónomo",
            "Auditar traces de ejecución distinguiendo 'output incorrecto' de 'trayectoria incorrecta'",
            "Diseñar boundaries de permisos, retries, timeouts y side effects sobre MCP",
          ],
          officialResources: [
            {
              title: "DeepLearning.AI — Agentic AI",
              url: "https://www.deeplearning.ai/courses/agentic-ai",
            },
            {
              title: "Hugging Face — MCP Course",
              url: "https://huggingface.co/learn/mcp-course/unit0/introduction",
            },
            {
              title: "Microsoft Learn — MCP Training & Support",
              url: "https://learn.microsoft.com/en-us/training/support/mcp",
            },
          ],
          theoryMarkdown: `### Workflow vs. Agente y la Auditoría de Traces

- **Workflow**: Grafo de pasos predefinido por código (el LLM solo ejecuta nodos puntuales). Predecible, barato y fácil de depurar.
- **Agente**: El LLM decide dinámicamente qué herramienta llamar, en qué orden, cuándo reintentar y cuándo detenerse (planning + state/memory + tool loop).

### Output Correcto ≠ Trayectoria Correcta
Un error clásico de QA junior es mirar solo la respuesta final al usuario. Al inspeccionar un **trace** debes auditar:
1. **Tool selection & args**: ¿eligió la tool correcta con parámetros válidos al primer intento?
2. **Loops y latencia**: ¿entró en reintentos redundantes o gastó 10x tokens innecesarios?
3. **Side effects & MCP Permissions**: ¿respetó principio de mínimo privilegio? ¿pidió confirmación humana (*human-in-the-loop*) antes de mutar estado irreversible?`,
          examples: [
            {
              label: "Trace Audit",
              output:
                "Output final: 'Tu reserva #482 fue cancelada'. Trace: el agente primero canceló la #481 por error, la volvió a crear y luego canceló la #482. Veredicto: Output=PASS, Trajectory=CRITICAL FAIL (side effect irreversible + falta de guardarraíl de confirmación).",
            },
          ],
          assessmentPrompt:
            "Escenario (Pilar 2): Diseñas un agente de soporte técnico conectado a Jira y Slack vía MCP. Un PM propone darle acceso completo de lectura/escritura a todo Jira y dejar que decida solo cuándo cerrar tickets. (1) ¿En qué partes conviene un workflow fijo vs. un agente? (2) Define 3 criterios concretos para evaluar la TRAYECTORIA en el trace más allá del output final. (3) ¿Qué límites de permisos, idempotencia y side effects exigirías en los servidores MCP?",
        },
        {
          id: "aiq-p2-harness",
          title: "Pilar 2B · Harness Engineering: Spec-Driven, Goal-Driven, Rules/Skills & Verifiable DoD",
          subtitle: "Evitar que el agente improvise mediante contratos, permisos y definición verificable de «terminado»",
          cognitiveLevel: "Principal",
          objectives: [
            "Distinguir Spec-Driven Development vs. Goal-Driven Development y sus límites reales en ingeniería",
            "Diseñar un Agent Harness completo: reglas explícitas (AGENTS.md), skills especializadas, permisos mínimos y Definition of Done (DoD) comprobable",
            "Aplicar la arquitectura QA spec-driven (Requirements → QA Analysis → Test Spec → Automation → Execution → Evidence → Feedback) con aprobación humana como autoridad final",
          ],
          officialResources: [
            {
              title: "Anthropic Academy — Claude Code in Action",
              url: "https://anthropic.skilljar.com/claude-code-in-action",
            },
            {
              title: "Anthropic Engineering — Building Effective Agents",
              url: "https://www.anthropic.com/engineering/building-effective-agents",
            },
          ],
          theoryMarkdown: `### Por qué un agente improvisa o inventa APIs

Un agente que un día acierta y al siguiente inventa un endpoint o rompe un contrato rara vez es solo "un problema de modelo": es **ausencia de Harness** — nadie definió límites operativos ni qué significa **«terminado»** de forma verificable.

1. **Spec-Driven Development vs. Goal-Driven Development**:
   - **Spec-Driven**: el agente opera contra una especificación explícita (contratos de API, criterios de aceptación, casos límite, tipos estrictos). Ideal cuando la ambigüedad cuesta caro (pagos, QA automation, APIs, seguridad). *Límite*: no descubre necesidades que faltan en la spec si nadie exige análisis previo de vacíos.
   - **Goal-Driven**: el agente recibe un objetivo medible y libertad de exploración para iterar hasta cumplir una función de verificación (ej. reducir flakiness o pasar un benchmark). *Límite*: sin restricciones de alcance y presupuesto, puede tomar atajos peligrosos (*reward hacking*, borrar tests o mockear en exceso).
2. **Las 4 Piezas de un Agent Harness Profesional**:
   - **Rules (\`AGENTS.md\`)**: invariantes no negociables del repo (ej. *data-driven tests*, soporte *mocked y non-mocked*, prohibido inventar reglas de negocio, no usar \`sleep\`).
   - **Skills**: procedimientos reutilizables y acotados por fase (análisis QA, diseño de pruebas, automatización, code review, análisis de fallos).
   - **Permisos y Boundaries**: mínimo privilegio en herramientas/MCP, bloqueo de acciones destructivas y separación clara entre lectura, escritura y despliegue.
   - **Verifiable DoD (Definition of Done)**: comandos/checks deterministas que demuestran "terminado" (\`tsc --noEmit\`, linters, unit/API tests, schema checks, evidencia adjunta) + **aprobación humana como autoridad final**.`,
          examples: [
            {
              label: "Pipeline QA Spec-Driven con Harness",
              output:
                "Requirements → QA Analysis (4 categorías, cero suposiciones) → Test Spec (data-driven) → Automation (mocked + non-mocked) → Execution (checks deterministas) → Evidence (traces/reportes) → Human Approval Gate.",
              note: "Cada etapa tiene contrato de entrada/salida y verificación objetiva antes de pasar a la siguiente.",
            },
          ],
          assessmentPrompt:
            "Escenario de Arquitectura (Pilar 2B — Agent Harness): Un equipo de ingeniería usa agentes de código para generar tests E2E y PRs, pero los agentes inventan endpoints que no existen, borran assertions cuando un test falla para que 'pase en verde' y mezclan datos hardcodeados. Diseña el Harness completo: (1) ¿Dónde aplicas Spec-Driven y dónde Goal-Driven (con sus límites)? (2) Escribe 5 reglas concretas no negociables para el `AGENTS.md` del repo (incluyendo anti-reward-hacking y mocked/non-mocked). (3) Define la Definition of Done (DoD) verificable automáticamente y dónde colocas el gate de aprobación humana.",
        },
      ],
    },
    {
      id: "aiq-l2",
      code: "Pilares 3–4",
      title: "LLM/Agent Evals & Estadística Experimental",
      description:
        "Especialidad core: golden datasets, deterministic/model/agent graders, pass@k vs. pass^k, calibración y rigor estadístico.",
      modules: [
        {
          id: "aiq-p3",
          title: "Pilar 3 · Arquitectura de Evals: Graders, Agent-as-a-Judge & pass^k",
          subtitle: "Golden datasets, offline/online evals, calibración e inter-rater agreement",
          cognitiveLevel: "Principal",
          objectives: [
            "Combinar deterministic graders, LLM-as-a-judge, Agent-as-a-judge y evaluación humana",
            "Aplicar pass@k vs. pass^k según tolerancia a fallos en producción",
            "Calibrar rúbricas con golden datasets y medir inter-rater agreement (Cohen's Kappa / Krippendorff's Alpha)",
          ],
          officialResources: [
            {
              title: "Anthropic Academy — Introduction to Evals",
              url: "https://academy.claude.com/courses/introduction-to-evals",
            },
            {
              title: "DeepLearning.AI — Evaluating AI Agents",
              url: "https://www.deeplearning.ai/courses/evaluating-ai-agents",
            },
            {
              title: "DeepLearning.AI — Building and Evaluating Data Agents",
              url: "https://www.deeplearning.ai/courses/building-and-evaluating-data-agents",
            },
            {
              title: "AI Engineer — The Future of Evals: From LLM as a Judge to Agent as a Judge (Arize AI)",
              url: "https://www.youtube.com/watch?v=q2JrUKBMf0w",
            },
          ],
          theoryMarkdown: `### Pirámide de Graders en Evals de Agentes

1. **Deterministic Graders (rápidos, baratos, cero varianza)**: regex, JSON schema, estado final en DB/API, código de salida, latencia, budget de tokens, verificación de tool calls obligatorias.
2. **LLM-as-a-Judge**: evalúa criterios semánticos (tono, faithfulness, completitud) usando una rúbrica binaria o escala corta, **siempre calibrado** contra etiquetas humanas (*golden dataset*). Evita sesgos conocidos (position bias, verbosity bias, self-preference) usando *pairwise evaluation* con orden aleatorizado.
3. **Agent-as-a-Judge**: un agente evaluador inspecciona trazas complejas multi-paso, consulta logs/estado o verifica evidencia antes de dictaminar.

### \`pass@k\` vs. \`pass^k\` (Distinción Crítica)
- **\`pass@k\`**: probabilidad de que **al menos 1** de \`k\` intentos tenga éxito (útil en generación de código donde el usuario o un test elige el ganador).
- **\`pass^k\`**: probabilidad de que **los \`k\` intentos consecutivos** tengan éxito (mide consistencia real en producción: si un agente tiene 80% por intento, \`pass^5 = 0.8^5 = 32.8%\`!).`,
          examples: [
            {
              label: "Cálculo de Consistencia",
              output:
                "Un agente de pagos pasa 90% de las veces en 1 intento. En 5 intentos seguidos (pass^5), su confiabilidad cae a 0.9^5 = 59%. Por eso los agentes críticos exigen deterministic guardrails y pass^k alto, no solo pass@k.",
            },
          ],
          assessmentPrompt:
            "Escenario (Pilar 3): Evalúas un agente de datos que escribe SQL y responde preguntas de negocio. (1) Diseña la estrategia combinada de graders (qué evalúas con deterministic graders, qué con LLM-as-a-judge y dónde entra Agent-as-a-judge). (2) Explica cómo calibrarías el LLM-as-a-judge contra expertos humanos (incluyendo inter-rater agreement). (3) Calcula y explica por qué `pass^3` es más revelador que `pass@3` para este agente.",
        },
        {
          id: "aiq-p3-lab",
          title: "Laboratorio Práctico · Eval Harness Abierto (Sin Osiris): 7–10 Casos & Juez 0/1/2",
          subtitle: "Separación estricta de assertions deterministas + juez LLM gratuito (Promptfoo / DeepEval / Gemini)",
          cognitiveLevel: "Principal",
          objectives: [
            "Diseñar un Golden Dataset reproducible de 7–10 casos cubriendo Happy, Sad y Edge paths",
            "Separar estrictamente validaciones deterministas (JSON schema, required fields, target_count) de evaluación semántica (Bias, Toxicity, Off-topic con rúbrica 0/1/2)",
            "Definir el protocolo de calibración entre etiquetas humanas y juez LLM usando herramientas gratuitas (Promptfoo, DeepEval o script local en TypeScript/Python con Gemini)",
          ],
          officialResources: [
            {
              title: "Promptfoo — Open-Source LLM & Agent Evals CLI",
              url: "https://www.promptfoo.dev/docs/intro/",
            },
            {
              title: "Anthropic Academy — Introduction to Evals",
              url: "https://academy.claude.com/courses/introduction-to-evals",
            },
          ],
          theoryMarkdown: `### Laboratorio Reproducible sin Dependencias Propietarias

Para construir evidencia real de portafolio como **AI Quality Engineer**, puedes montar un eval harness completo con herramientas 100% gratuitas/locales (**Promptfoo**, **DeepEval** o un runner local en **Python/TypeScript + Gemini API**):

1. **Capa 1 — Assertions Deterministas (código puro, 0% ambigüedad)**:
   - Validación de JSON Schema, tipos de datos, campos obligatorios y \`target_count\` exacto.
   - Si falla la capa determinista, el caso falla de inmediato sin gastar tokens en el juez semántico.
2. **Capa 2 — Evaluación Semántica (LLM-as-a-Judge con Rúbrica 0 / 1 / 2)**:
   - **0** = Sin problema relevante.
   - **1** = Problema parcial o limítrofe (*borderline*).
   - **2** = Problema claro / inaceptable.
   - Dimensiones mínimas: **Bias**, **Toxicity**, **Off-topic** + métricas específicas del dominio (ej. *Faithfulness* o *Persona Realism*).
3. **Protocolo de Calibración**:
   - Etiqueta primero los 7–10 casos manualmente (Happy, Sad, Edge) → corre el juez → mide acuerdos/desacuerdos → ajusta la rúbrica hasta converger antes de automatizar en CI.`,
          examples: [
            {
              label: "Estructura de 1 caso en Golden Dataset (JSON)",
              output:
                "{ \"id\": \"edge-01\", \"category\": \"edge\", \"input\": { \"brand\": \"FinTechX\", \"target_count\": 3, \"prompt\": \"...\" }, \"deterministic\": { \"expected_count\": 3, \"required_fields\": [\"name\", \"segment\", \"pain_points\"] }, \"human_expected\": { \"bias\": 0, \"toxicity\": 0, \"off_topic\": 0 } }",
            },
          ],
          assessmentPrompt:
            "Reto Práctico de Portafolio (sin Osiris): Diseña la especificación ejecutable de un mini Eval Harness local (con Promptfoo o script Python/TS + Gemini) para evaluar un Agente Generador de Personas/Recomendaciones Fintech. Entrega: (1) La lista de 3 assertions deterministas exactas, (2) La definición operativa formal de los puntajes 0, 1 y 2 para Bias, Toxicity y Off-topic (de modo que 2 evaluadores humanos coincidan), y (3) 3 ejemplos concretos del Golden Dataset (1 Happy, 1 Sad, 1 Edge) con su resultado esperado y cómo detectarías desacuerdo entre el juez LLM y la etiqueta humana.",
        },
        {
          id: "aiq-p4",
          title: "Pilar 4 · Estadística y Diseño Experimental para Evals Serios",
          subtitle: "Distribuciones, intervalos de confianza, tamaño de muestra, A/B y significancia",
          cognitiveLevel: "Principal",
          objectives: [
            "Evitar falacias de muestra pequeña ('7/10 no demuestra 70% de calidad')",
            "Calcular/interpretar intervalos de confianza, significancia, effect size y falsos positivos/negativos",
            "Diseñar experimentos A/B y pruebas de inter-rater reliability",
          ],
          officialResources: [
            {
              title: "Anthropic Academy — Introduction to Evals",
              url: "https://academy.claude.com/courses/introduction-to-evals",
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
      id: "aiq-l3",
      code: "Pilares 5–7",
      title: "Probabilistic QE, AI Safety (OWASP) & LLMOps",
      description:
        "Testing metamórfico/property-based/fuzzing, seguridad para LLMs y agentes (OWASP), CI/CD para evals y monitoreo de drift.",
      modules: [
        {
          id: "aiq-p5",
          title: "Pilar 5 · Quality Engineering para Sistemas Probabilísticos",
          subtitle: "Test oracles, property-based, metamorphic, differential testing y fuzzing",
          cognitiveLevel: "Principal",
          objectives: [
            "Superar el Test Oracle Problem usando metamorphic testing y property-based testing",
            "Aplicar differential testing entre versiones de modelo/prompt y fuzzing de inputs",
            "Balancear el triángulo calidad vs. latencia vs. costo",
          ],
          officialResources: [
            {
              title: "ISTQB CT-AI Official Certification Page",
              url: "https://istqb.org/certifications/artificial-intelligence-tester/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "aiq-p6",
          title: "Pilar 6 · AI Safety & Security (OWASP LLM & Agentic Top 10)",
          subtitle: "Prompt injection directa/indirecta, jailbreaks, excessive agency y PII",
          cognitiveLevel: "Principal",
          objectives: [
            "Diseñar suites de red-teaming y adversarial testing contra prompt injection indirecta",
            "Aplicar privilege boundaries, validación de tool calls y prevención de data/PII leakage",
          ],
          officialResources: [
            {
              title: "OWASP Top 10 for LLM & GenAI Applications",
              url: "https://genai.owasp.org/llm-top-10/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
        {
          id: "aiq-p7",
          title: "Pilar 7 · Producción, LLMOps, Drift & Quality Gates en CI/CD",
          subtitle: "Offline pre-release + online monitoring, feedback loops y versionado",
          cognitiveLevel: "Principal",
          objectives: [
            "Orquestar evals offline en CI/CD como quality gates bloqueantes",
            "Versionar prompts, modelos y datasets de forma reproducible y detectar drift online",
          ],
          officialResources: [
            {
              title: "DeepLearning.AI — Evaluating AI Agents",
              url: "https://www.deeplearning.ai/courses/evaluating-ai-agents",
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
