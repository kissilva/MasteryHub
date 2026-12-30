import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const ORATORY_DEEP_CONTENT_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "ora-m1": {
    learningObjectiveId: "ORA-M1-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Executive Voice & Rhetoric Standards (Julian Treasure HAIL / Vocal Toolbox)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En los primeros 15 segundos de una reunión ejecutiva, tu audiencia decide si proyectas control o duda. Eliminar muletillas y sustituirlas por pausas e inflexión descendente eleva tu credibilidad inmediata sin cambiar un solo dato técnico.",
      problemItSolves:
        "Erradica el habla acelerada, el uptalk (tono de pregunta en afirmaciones) y los debilitadores ('tal vez', 'un poquito', 'solo quería') que sabotean mensajes técnicamente sólidos.",
      prerequisites: [
        "Disposición a grabarse 45–60 segundos y escuchar la propia voz con criterio objetivo.",
      ],
      expectedCompetencies: [
        "Sustituir muletillas ('eh', 'o sea', 'este') por silencios deliberados de 1–2 segundos con respiración nasal.",
        "Cerrar titulares y recomendaciones con inflexión vocal descendente (autoridad) evitando uptalk.",
        "Aplicar la Regla del 1–2–3 y los drills diarios del Lápiz y Parafraseo Activo.",
      ],
    },
    foundations: {
      formalDefinition:
        "La presencia vocal ejecutiva es el control consciente de ritmo, respiración, articulación, pausas estratégicas e inflexión prosódica para proyectar claridad y autoridad sin tensión.",
      pedagogicalExplanation:
        "Cuando tu cerebro busca la siguiente idea y dejas el micrófono abierto, sale un 'ehhh' o 'o sea' que grita inseguridad. Si cierras la boca un segundo, respiras y luego dices tu frase bajando ligeramente el tono en la última palabra, tu audiencia interpreta ese silencio como dominio total del tema.",
      analogyOrMentalModel:
        "La pausa es el espacio en blanco en el diseño editorial: sin espacios en blanco el texto abruma; sin pausas la voz pierde jerarquía.",
      corePrinciples: [
        "Silencio de 1–2s vence siempre a la muletilla.",
        "Inflexión descendente al cerrar conclusiones clave; cero uptalk.",
        "Elimina debilitadores ('solo quería', 'tal vez', 'un poquito') y anuncia tu estructura ('dos motivos concretos').",
        "Entrena la mecánica vocal en frío con el Drill del Lápiz y el Loop de Lectura + Parafraseo Activo.",
      ],
      bilingualTerminology: [
        {
          en: "Downward Inflection vs. Uptalk",
          es: "Inflexión Descendente vs. Entonación Ascendente",
          definition:
            "Bajar el tono al final de una oración declarativa comunica certeza; subirlo hace sonar la afirmación como una pregunta insegura.",
        },
        {
          en: "Filler Words & Hedge Words (Weakeners)",
          es: "Muletillas y Debilitadores",
          definition:
            "Sonidos de relleno ('eh', 'um') y palabras suavizantes ('tal vez', 'un poquito') que diluyen la fuerza de una recomendación.",
        },
        {
          en: "Strategic Pause",
          es: "Pausa Estratégica",
          definition:
            "Silencio intencional de 1–2 segundos antes o después de un dato clave para generar énfasis y recuperar aire.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Antes de abrir una reunión, prepara tu titular en 1 frase sin preámbulos ni debilitadores.",
        "2. Anuncia el mapa con la Regla del 1–2–3 ('Hoy revisamos dos avances y un bloqueo').",
        "3. Cada vez que sientas venir un 'eh/este', cierra los labios 1 segundo, inhala por la nariz y retoma.",
        "4. Baja ligeramente el tono en la última palabra de cada conclusión clave y mantén velocidad estable (no aceleres al final).",
        "5. Practica 10 minutos diarios: 5 min Drill del Lápiz para nitidez consonántica + 5 min Loop de Lectura y Parafraseo en voz alta.",
      ],
      internalMechanisms:
        "La respiración clavicular rápida activa tensión laríngea y acelera el pulso de habla; la respiración diafragmática lenta baja la frecuencia fundamental hacia un registro resonante más estable y percibido como confiable.",
      formulasOrRules: [
        "Apertura Ejecutiva = Titular Directo + Mapa (Regla 1-2-3) + Pausa 1s + Inflexión Descendente",
      ],
      conceptRelationships: [
        "Base vocal obligatoria para entregar BLUF en `ora-m2` y mantener calma bajo presión en `ora-m3`.",
      ],
      limitationsAndExceptions: [
        "Bajar demasiado el volumen al aplicar inflexión descendente hace que la última palabra se pierda: mantén soporte de aire hasta el punto final.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Apertura de reunión con muletillas: 'Eh, hola, bueno, este, quería contarles un poquito cómo vamos con el release...'",
        reasoning:
          "Acumula 4 muletillas/debilitadores antes de decir algo útil.",
        solution:
          "'Buenos días. Hoy tenemos luz amarilla para el release 4.12 por dos motivos concretos: primero, el crash en iOS 18; segundo, la latencia en checkout. En dos minutos revisamos el plan.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Recomendación con uptalk y weakeners: 'Yo solo pensaba que tal vez podríamos esperar un poquito para salir... ¿verdad?'",
        reasoning:
          "Suena a pedir permiso en lugar de asesorar como especialista.",
        solution:
          "'Recomiendo pausar el release 24 horas por dos riesgos medibles en pagos. [Pausa 1s] El primero es...'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Presentación de estado de 60 segundos con 2 avances, 1 bloqueo y decisión requerida.",
        reasoning:
          "Combina estructura 1–2–3, pausas entre bloques e inflexión descendente en la pregunta de decisión.",
        solution:
          "'Estado del sprint: en verde para el 90% del alcance, con un bloqueo en pasarela. Avances: primero, login biométrico certificado; segundo, regresión API en 8 minutos. Bloqueo: sandbox del banco caído desde ayer; ya escalamos ticket P1 y proponemos activar mock contractual para no frenar QA. ¿Aprobamos avanzar con el mock hasta mañana a mediodía?'",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que hablar rápido demuestra dominio e inteligencia.",
        whyItHappens:
          "Nerviosismo o deseo de meter toda la información en poco tiempo.",
        incorrectExample:
          "Leer 220 palabras por minuto sin pausas ni respiración.",
        correctedExample:
          "Hablar a ~135–155 palabras por minuto con pausas de 1–2s antes de cada idea central.",
      },
      {
        mistake: "Pensar que eliminar debilitadores te hace sonar agresivo.",
        whyItHappens:
          "Confundir cortesía con sumisión verbal ('solo quería', 'un poquito').",
        incorrectExample:
          "'Disculpen, yo solo quería sugerir un poquito que tal vez revisemos esto.'",
        correctedExample:
          "Usar tono sereno y respetuoso con verbos firmes: 'Propongo revisar este punto por dos razones.'",
      },
    ],
    comparisonOrVisualMarkdown: `| Hábito Vocal | Señal que Proyecta | Reemplazo Ejecutivo |
| :--- | :--- | :--- |
| **Muletillas (\`eh\`, \`o sea\`)** | Duda / improvisación | Silencio deliberado de 1–2s + respiración nasal |
| **Uptalk (tono ascendente)** | Pide aprobación | Inflexión descendente firme con soporte de aire |
| **Debilitadores (\`tal vez\`, \`un poquito\`)** | Baja convicción | Verbos precisos (\`Recomiendo\`, \`Propongo\`, \`Detectamos\`) |
| **Monólogo sin mapa** | Desorden mental | Regla del 1–2–3 anunciada desde el inicio |`,
    practicalApplication: {
      title: "Drill del Lápiz + Grabación Ejecutiva de 60 Segundos sin Muletillas",
      environmentSetup: "Grabador de voz del teléfono/Mac + cronómetro 60s + 1 lápiz.",
      prerequisites: ["Guion breve de 2 avances y 1 bloqueo real"],
      commandsOrCode: `Estructura 60s:
[0-10s] Titular directo (BLUF) + pausa 1s
[10-35s] 2 avances concretos (Regla 1-2)
[35-50s] 1 bloqueo + plan de mitigación
[50-60s] Pregunta de decisión con inflexión descendente`,
      expectedOutputs:
        "Grabación de 45–60s con 0 muletillas audibles, 0 weakeners y pausas claras entre bloques.",
      verificationSteps: [
        "Escuchar la grabación contando muletillas y marcando si alguna afirmación sonó como pregunta.",
      ],
      troubleshooting: [
        "Si te quedas sin aire al final de las frases, acorta tus oraciones a un máximo de 15–18 palabras y respira en cada punto.",
      ],
      deliverables: [
        "Audio de 45–60s + autoevaluación de muletillas, ritmo e inflexión.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Reescribe eliminando todos los debilitadores y muletillas: 'Bueno, este, solo quería comentarles un poquito que tal vez deberíamos revisar el login antes de salir.'",
        hint: "Usa un verbo directivo + razón concreta.",
        hiddenSolution:
          "'Recomiendo validar el flujo de login antes del lanzamiento debido a dos hallazgos críticos de sesión.'",
        specificFeedback: "Directo, profesional y libre de ruido verbal.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Para qué sirve el Drill del Lápiz y por qué debes releer el párrafo inmediatamente después sin lápiz?",
        hint: "Piensa en memoria muscular de lengua y labios.",
        hiddenSolution:
          "El lápiz fuerza una sobre-articulación de lengua y labios para superar el obstáculo; al retirarlo y releer de inmediato, el contraste muscular produce consonantes mucho más nítidas y un ritmo más consciente.",
        specificFeedback: "Excelente calentamiento de 3 minutos antes de presentaciones clave.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Graba o redacta tu apertura de 60 segundos con titular, 2 avances, 1 bloqueo con plan y decisión final sin muletillas ni weakeners.",
        hint: "Anuncia el mapa desde el segundo 5 y termina bajando el tono.",
        hiddenSolution:
          "'Buenos días. Vamos en luz verde condicional para el release del viernes: dos avances cerrados y un bloqueo con plan activo. Primero, pagos v2 pasó el 100% de regresión en iOS y Android; segundo, bajamos el tiempo de CI de 28 a 11 minutos. El único bloqueo es la latencia en búsqueda en gama baja; Ingeniería entrega el parche hoy a las 4 PM y QA certifica a las 6 PM. ¿Confirmamos corte final hoy a las 6 PM?'",
        specificFeedback: "Claridad ejecutiva impecable en menos de 60 segundos.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Escenario en Vivo] En medio de una demo ante 30 personas olvidas el número exacto de una métrica. ¿Cómo reaccionas vocalmente sin caer en 'ehhh, este, déjame pensar...'?",
        hint: "Usa pausa limpia + puente de control.",
        hiddenSolution:
          "Hacer 1 segundo de silencio con postura tranquila y decir con inflexión descendente: 'El dato exacto se los confirmo por escrito al terminar la sesión; lo relevante para la decisión de hoy es la tendencia: el error cayó a la mitad.'",
        specificFeedback: "Reconocer un dato pendiente con serenidad proyecta más autoridad que improvisar con muletillas.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Eliminación de weakeners y mecánica del Drill del Lápiz.",
      masteryEvaluation: "Intervención grabada/escrita de 45–60s de apertura de reunión (`ora-m1`).",
      certificationSimulation: "Recuperación con serenidad al olvidar un dato en una demo en vivo.",
    },
    consolidation: {
      essentialSummary: [
        "Reemplaza muletillas por pausas silenciosas de 1–2 segundos y cierra afirmaciones con inflexión descendente.",
        "Elimina debilitadores ('un poquito', 'tal vez', 'solo quería') y anuncia tu estructura con la Regla del 1–2–3.",
        "Entrena dicción y fluidez con el Drill del Lápiz y el Loop de Lectura + Parafraseo Activo.",
      ],
      activeRecallQuestions: [
        "¿Qué es el uptalk y por qué resta autoridad a una recomendación técnica?",
        "¿Qué debes hacer físicamente en el segundo exacto en que sientes venir una muletilla?",
        "¿En qué consiste el Loop de Lectura + Parafraseo Activo?",
      ],
      srsCandidates: [
        {
          front: "Oratoria Nivel 1: ¿Cómo reemplazas una muletilla en vivo y qué tono usas al cerrar una conclusión?",
          back: "Cierra los labios, respira por la nariz 1–2 segundos en silencio y cierra la conclusión con inflexión vocal descendente (cero uptalk).",
        },
      ],
      connectionsToPrevious: [
        "Construye la base vocal para la Pirámide Invertida (BLUF) en `ora-m2`.",
      ],
      suggestedNextLessonId: "ora-m2",
    },
    structuredResources: [
      {
        source: "TED — How to Speak So That People Want to Listen",
        author: "Julian Treasure",
        resourceType: "video",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 10,
        version: "TEDGlobal",
        validatedAt: "2026-12-30",
        url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
        associatedActivity: "Identificar los 6 elementos de la caja de herramientas vocal (registro, timbre, prosodia, ritmo, silencio, tono).",
        recommendationReason: "Referencia clásica mundial sobre presencia y mecánica vocal.",
      },
      {
        source: "Sebastián Lora — Lenguaje Corporal y Oratoria Aplicada",
        author: "Sebastián Lora",
        resourceType: "video",
        authorityLevel: "supplementary_third_party",
        language: "es",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.youtube.com/@SebastianLora",
        associatedActivity: "Practicar postura abierta y coherencia entre voz y gestos.",
        recommendationReason: "Complemento práctico en español para presencia escénica y ejecutiva.",
      },
    ],
  },

  "ora-m2": {
    learningObjectiveId: "ORA-M2-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Barbara Minto Pyramid Principle & Executive BLUF Communication",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Los ingenieros suelen hablar en orden cronológico (historia → pruebas → conclusión), perdiendo a VPs y CTOs a los 20 segundos. BLUF invierte el relato para que los decisores aprueben tus propuestas en menos de 60 segundos.",
      problemItSolves:
        "Elimina preámbulos largos y jerga técnica incomprensible que bloquean decisiones de release, inversión en QA o mitigación de riesgos.",
      prerequisites: [
        "Control de pausas e inflexión descendente (`ora-m1`).",
      ],
      expectedCompetencies: [
        "Estructurar mensajes ejecutivos con BLUF (Titular → Impacto de negocio → Evidencia mínima → Plan y decisión).",
        "Traducir métricas técnicas (p99, flakiness, race conditions) a ingresos, retención o horas de equipo.",
        "Reservar la profundidad técnica como Capa 2 bajo demanda en vez de saturar el primer minuto.",
      ],
    },
    foundations: {
      formalDefinition:
        "BLUF (Bottom Line Up Front / Pirámide Invertida) es un patrón de comunicación ejecutiva que presenta primero la conclusión o recomendación accionable y luego agrupa el impacto de negocio, la evidencia clave y el plan con dueño/fecha.",
      pedagogicalExplanation:
        "Cuando un piloto habla con la torre de control en una emergencia, no empieza diciendo 'A las 8 AM desayuné y revisé el motor izquierdo...'. Dice primero 'Solicito aterrizaje prioritario por falla hidráulica, llegamos en 12 minutos'. Ante un VP ocupado, tu recomendación es el titular de emergencia: va en el segundo 0, nunca al final.",
      analogyOrMentalModel:
        "Pirámide Invertida = noticia de primera plana: Titular (qué decidimos) → Subtítulo (por qué importa en dinero/usuarios) → Cuerpo (1–2 datos) → Detalle técnico solo si preguntan.",
      corePrinciples: [
        "Titular en los primeros 10 segundos: cero calentamiento ('para dar un poco de contexto...').",
        "Traduce siempre métricas técnicas a impacto de negocio (conversión, abandono, horas perdidas).",
        "Evidencia mínima viable: 1–2 cifras verificables; guarda los detalles de arquitectura en Capa 2.",
        "Cierra siempre con plan concreto (quién/cuándo/rollback) y pregunta de decisión directa.",
      ],
      bilingualTerminology: [
        {
          en: "BLUF (Bottom Line Up Front)",
          es: "Conclusión Primero (Pirámide Invertida)",
          definition:
            "Estructura que abre con la decisión/recomendación principal antes de presentar contexto o detalles.",
        },
        {
          en: "Business Impact Translation",
          es: "Traducción a Impacto de Negocio",
          definition:
            "Conversión de métricas de ingeniería (p99, flakiness, SIGABRT) en riesgo de ingresos, retención o productividad.",
        },
        {
          en: "Layer-2 Technical Depth",
          es: "Profundidad Técnica de Capa 2",
          definition:
            "Detalle de implementación que se mantiene listo para preguntas de seguimiento sin sobrecargar el pitch inicial.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. **0–10s (Titular):** enuncia la recomendación exacta ('Recomiendo lanzamiento condicional al 10%...').",
        "2. **10–25s (Impacto de Negocio):** expresa a cuántos usuarios o cuánto ingreso afecta ('6% de usuarios en Android gama baja esperarían 3.5s, donde el abandono sube').",
        "3. **25–45s (Evidencia Mínima):** aporta 1–2 hechos medibles ('Pagos y login están al 100%; el cuello de botella está aislado en búsqueda').",
        "4. **45–60s (Plan + Rollback + Pregunta):** fija responsable, ventana y gatillo de reversión ('Salimos al 10% con alerta automática y rollback si error > 1%; optimización lista el jueves. ¿Aprobamos esta salida?').",
      ],
      internalMechanisms:
        "La memoria de trabajo de un ejecutivo multitarea se satura con detalles sin marco; dar la conclusión primero crea una 'percha cognitiva' donde los datos posteriores encajan sin esfuerzo.",
      formulasOrRules: [
        "BLUF 60s = [0-10s Conclusión] + [10-25s Impacto Negocio] + [25-45s Evidencia] + [45-60s Plan + Pregunta]",
      ],
      conceptRelationships: [
        "Aplica el control vocal de `ora-m1` a decisiones ejecutivas y prepara la defensa bajo presión en `ora-m3`.",
      ],
      limitationsAndExceptions: [
        "En noticias personales muy delicadas (ej. feedback difícil 1-a-1 o despidos), BLUF seco puede sonar frío: ahí se antepone una frase breve de empatía antes de la conclusión.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "mobile_android_ios",
        scenario:
          "Traducir 'Subió el p99 a 4.2s en catálogo y la suite Appium tiene 22% de flakiness' para un VP.",
        reasoning:
          "El VP decide sobre usuarios y velocidad del equipo, no sobre nombres de frameworks.",
        solution:
          "'1 de cada 100 clientes espera más de 4 segundos para ver productos, disparando abandono; además, las fallas falsas en pruebas nos cuestan 12 horas semanales de ingeniería y retrasan cada release.'",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Recomendar retrasar 24h un release de iOS por un SIGABRT cuando expira el JWT en background.",
        reasoning:
          "Cambia una explicación técnica en orden cronológico por una decisión de negocio de 50 segundos.",
        solution:
          "'Recomiendo mover el release de iOS 24 horas. Detectamos un cierre inesperado al 100% cuando un cliente recurrente vuelve a pagar, poniendo en riesgo ~15% de la conversión diaria. Ingeniería entrega el ajuste hoy a las 5 PM y QA certifica esta noche para salir mañana 9 AM. ¿Confirmamos esta ventana?'",
      },
      {
        level: "advanced",
        domain: "mobile_android_ios",
        scenario:
          "Recomendar lanzamiento condicional (rollout al 10%) frente a VP de Producto y CTO cuando búsqueda tarda 3.5s en Android gama baja (6% usuarios) pero pagos/login están al 100%.",
        reasoning:
          "Equilibra velocidad de negocio con contención de riesgo y plan claro de rollback.",
        solution:
          "'Recomiendo un lanzamiento condicional al 10% hoy en lugar de abrir al 100%. Pagos y login operan al 100%, pero la nueva búsqueda tarda 3.5 segundos en Android de gama baja, que representa el 6% de nuestros usuarios activos y podría elevar el abandono en ese segmento. Saliendo al 10% protegemos al 94% de la base, monitoreamos conversión en vivo con rollback automático si la latencia supera 4s, e Ingeniería entrega la optimización el jueves para escalar al 100%. ¿Aprobamos el rollout al 10%?'",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que omitir detalles técnicos en el primer minuto te hace parecer menos técnico.",
        whyItHappens:
          "Inseguridad por demostrar todo el trabajo realizado.",
        incorrectExample:
          "Explicar 3 minutos de stack traces y queries SQL antes de decir si se puede lanzar o no.",
        correctedExample:
          "Entregar BLUF en 50 segundos y demostrar dominio técnico profundo solo si el CTO pide Capa 2.",
      },
      {
        mistake: "Terminar un reporte ejecutivo sin una pregunta o decisión explícita.",
        whyItHappens:
          "Asumir que informar basta.",
        incorrectExample:
          "'...y bueno, eso era lo que quería comentarles.'",
        correctedExample:
          "Cerrar con una decisión binaria o clara: '¿Aprobamos el rollout al 10% con este umbral de rollback?'",
      },
    ],
    comparisonOrVisualMarkdown: `| Orden Cronológico (Especialista) | Pirámide Invertida / BLUF (Ejecutivo) |
| :--- | :--- |
| 1. Historia de la semana pasada | **1. Titular / Recomendación exacta (0–10s)** |
| 2. Detalles de stack traces / clases | **2. Impacto en ingresos / usuarios (10–25s)** |
| 3. Pruebas realizadas | **3. 1–2 datos clave verificables (25–45s)** |
| 4. Conclusión apresurada al final | **4. Plan con rollback + pregunta de decisión (45–60s)** |`,
    practicalApplication: {
      title: "Laboratorio BLUF de 60 Segundos en Voz Alta",
      environmentSetup: "Grabador de voz + cronómetro de 60 segundos.",
      prerequisites: ["1 riesgo o propuesta técnica real de esta semana"],
      commandsOrCode: `Plantilla BLUF (4 bloques):
1. Recomiendo [decisión concreta].
2. Esto protege/impacta [métrica de negocio / % usuarios].
3. Evidencia: [1–2 datos verificables sin jerga].
4. Plan: [dueño + fecha + rollback]. ¿Aprobamos?`,
      expectedOutputs:
        "Guion de 4 balas + audio <= 60s comprensible por un PM sin formación técnica.",
      verificationSteps: [
        "Verificar que el titular se escucha antes del segundo 10 y que no aparece ninguna frase de calentamiento.",
      ],
      troubleshooting: [
        "Si pasas de 60 segundos, recorta toda explicación de 'cómo funciona por dentro' y guárdala como notas de Capa 2.",
      ],
      deliverables: [
        "Guion BLUF + grabación de <= 60 segundos.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Traduce a impacto de negocio esta frase técnica: 'Hay una race condition en el refresh token cuando la app vuelve de background.'",
        hint: "Describe qué sufre el usuario final.",
        hiddenSolution:
          "'Los clientes que vuelven a la app después de 15 minutos pierden su sesión y su carrito en medio de la compra, elevando el abandono.'",
        specificFeedback: "Cualquier VP entiende de inmediato por qué esto es prioritario.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Reordena estos 4 fragmentos en secuencia BLUF: (A) Ingeniería entrega fix hoy 5 PM, (B) Recomiendo esperar 24h, (C) El bug afecta al 14% del checkout, (D) Se reproduce 5/5 en iOS 18.",
        hint: "Conclusión → Impacto → Evidencia → Plan.",
        hiddenSolution:
          "**B → C → D → A** (Titular → Impacto de negocio → Evidencia mínima → Plan y cierre).",
        specificFeedback: "El orden cambia por completo la atención de la sala.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Redacta o graba en <= 60s la recomendación de **Lanzamiento Condicional al 10%** frente a VP y CTO (búsqueda lenta 3.5s en 6% Android gama baja; pagos/login 100%).",
        hint: "Incluye los 4 bloques BLUF + criterio de rollback + pregunta final.",
        hiddenSolution:
          "'Recomiendo lanzar hoy en rollout condicional al 10%. Pagos y login están al 100%, pero búsqueda tarda 3.5s en Android gama baja, que representa el 6% de nuestros usuarios activos con riesgo de abandono. Saliendo al 10% protegemos la experiencia general mientras medimos conversión real con rollback automático si error > 1%; Ingeniería entrega la optimización el jueves para abrir al 100%. ¿Aprobamos esta salida condicional?'",
        specificFeedback: "Equilibrio exacto entre rigor técnico y visión de negocio.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Justificación de Presupuesto] Quieres convencer al CFO de invertir 1 sprint en estabilizar una suite de pruebas frágil. Aplica BLUF sin mencionar 'Page Objects' ni 'selectors'.",
        hint: "Convierte horas perdidas y velocidad de salida en ROI.",
        hiddenSolution:
          "'Propongo invertir un sprint en estabilizar nuestras pruebas críticas para duplicar la velocidad segura de entregas. Hoy las alertas falsas frenan lanzamientos 3 veces por semana y consumen 15 horas de ingeniería cada semana. Corrigiendo los 10 flujos de mayor tráfico recuperamos la inversión en menos de un mes y reducimos incidentes en pagos. ¿Priorizamos este sprint?'",
        specificFeedback: "Habla el idioma financiero del CFO sin perder rigor.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Traducción técnico → negocio y ordenamiento BLUF.",
      masteryEvaluation: "Pitch ejecutivo de 60s de Lanzamiento Condicional al 10% (`ora-m2`).",
      certificationSimulation: "Justificación de inversión en QA ante un CFO sin jerga.",
    },
    consolidation: {
      essentialSummary: [
        "Abre siempre con la conclusión (0–10s), sigue con impacto de negocio, evidencia mínima y plan + pregunta de decisión.",
        "Traduce métricas técnicas a dinero, usuarios o tiempo de equipo; guarda los detalles en Capa 2.",
      ],
      activeRecallQuestions: [
        "¿Cuáles son los 4 bloques exactos de BLUF en 60 segundos?",
        "¿Por qué el orden cronológico suele fallar ante un VP o CTO?",
        "¿Qué significa mantener el detalle técnico en 'Capa 2'?",
      ],
      srsCandidates: [
        {
          front: "Oratoria Nivel 2 (BLUF): ¿Cuál es la secuencia exacta de 4 bloques para una intervención ejecutiva de 60 segundos?",
          back: "1) Titular / Conclusión (0–10s) → 2) Impacto de negocio (10–25s) → 3) Evidencia mínima verificable (25–45s) → 4) Plan con dueño/rollback y pregunta de decisión (45–60s).",
        },
      ],
      connectionsToPrevious: [
        "Combina la presencia vocal de `ora-m1` con estructura ejecutiva y prepara el manejo de objeciones en `ora-m3`.",
      ],
      suggestedNextLessonId: "ora-m3",
    },
    structuredResources: [
      {
        source: "PlainLanguage.gov — Organize Information Clearly (BLUF)",
        author: "U.S. Government Plain Language",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.plainlanguage.gov/guidelines/organize/",
        associatedActivity: "Revisar principios de pirámide invertida y comunicación directa.",
        recommendationReason: "Guía pública de referencia en claridad estructural.",
      },
      {
        source: "Barbara Minto — The Pyramid Principle (Concept Overview)",
        author: "McKinsey / Barbara Minto",
        resourceType: "book",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "Classic",
        validatedAt: "2026-12-30",
        url: "https://www.mckinsey.com/featured-insights",
        associatedActivity: "Aplicar agrupación lógica MECE debajo de la idea rectora.",
        recommendationReason: "Estándar de consultoría ejecutiva para pensamiento estructurado.",
      },
    ],
  },

  "ora-m3": {
    learningObjectiveId: "ORA-M3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Executive Presence & Difficult Conversations Framework (V-R-E-P)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En un Go/No-Go tenso, una acusación como 'QA siempre frena los releases' dispara el instinto defensivo. Quien pierde la calma o se justifica emocionalmente pierde el liderazgo de la sala.",
      problemItSolves:
        "Convierte ataques personales e interrupciones en decisiones compartidas de riesgo con 2 salidas claras usando la técnica V-R-E-P.",
      prerequisites: [
        "Control vocal (`ora-m1`) y estructura BLUF (`ora-m2`).",
      ],
      expectedCompetencies: [
        "Ejecutar la pausa física de 1–2s y bajar velocidad un 15% ante ataques o interrupciones.",
        "Aplicar V-R-E-P (Validar objetivo común → Reencuadrar a riesgo compartido → Evidencia objetiva → Propuesta con 2 salidas).",
        "Eliminar palabras incendiarias ('pero', 'siempre', 'nunca', 'ustedes') y recuperar la palabra con puentes firmes.",
      ],
    },
    foundations: {
      formalDefinition:
        "V-R-E-P es un protocolo retórico de 4 pasos (Validar meta común, Reencuadrar a riesgo compartido, aportar Evidencia objetiva y presentar Propuesta con opciones) que desactiva la defensividad y devuelve la decisión al negocio.",
      pedagogicalExplanation:
        "Cuando alguien te ataca en una reunión, espera que te pongas a la defensiva para ganar la discusión emocional. Si respiras 2 segundos, validas la meta común ('ambos queremos lanzar hoy'), pones un dato frío sobre la mesa y le devuelves dos opciones claras de negocio, desarmas el ataque al instante y lideras la sala.",
      analogyOrMentalModel:
        "Aikido verbal: no chocas fuerza contra fuerza ('¡no es verdad!'); rediriges la urgencia del otro hacia una decisión compartida de riesgo.",
      corePrinciples: [
        "Pausa física de 1–2s + bajar velocidad 15% antes de responder.",
        "Valida el **objetivo común** (salir a tiempo), nunca una premisa falsa ('que QA frena').",
        "Sustituye 'pero' por 'y al mismo tiempo...'; elimina 'siempre/nunca'.",
        "Cierra con 2 opciones accionables (riesgo vs. tiempo) y pregunta de decisión en inflexión descendente.",
      ],
      bilingualTerminology: [
        {
          en: "Reframing (Blame to Shared Risk)",
          es: "Reencuadre (De Culpa a Riesgo Compartido)",
          definition:
            "Desplazar el debate de 'quién tiene la culpa' hacia 'qué riesgo acepta o mitiga el negocio hoy'.",
        },
        {
          en: "Non-Defensive Bridging",
          es: "Puente No Defensivo",
          definition:
            "Frase limpia para retomar la palabra tras una interrupción sin escalar conflicto ('Dame 15 segundos para cerrar el dato de impacto...').",
        },
        {
          en: "Executive Presence Under Pressure",
          es: "Presencia Ejecutiva Bajo Presión",
          definition:
            "Capacidad de sostener pausa física, ritmo 15% más lento e inflexión descendente frente a ataques o interrupciones.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. **Pausa (1–2s):** inhala lento y reduce tu ritmo vocal un 15%.",
        "2. **Validar:** nombra la meta compartida ('Comparto la urgencia de entregar hoy al cliente').",
        "3. **Reencuadrar:** redefine tu rol ('Mi objetivo no es frenar la salida, sino evitar un rollback de emergencia esta noche').",
        "4. **Evidencia:** da 1 dato verificable sin adjetivos ('El pago con tarjeta falló en 4 de 5 intentos en iOS 18 hace una hora').",
        "5. **Propuesta (2 salidas):** entrega la decisión al negocio ('Opción A: salimos hoy desactivando pagos v2 con feature flag; Opción B: esperamos 4 horas para certificar el fix. ¿Cuál prefieren aprobar?').",
      ],
      internalMechanisms:
        "La palabra 'pero' borra psicológicamente todo lo validado antes; sustituirla por 'y al mismo tiempo' mantiene al interlocutor en modo colaborativo mientras recibe evidencia dura.",
      formulasOrRules: [
        "V-R-E-P = Pausa(2s) + Validar(meta común) + Reencuadrar(riesgo) + Evidencia(dato) + Propuesta(2 opciones)",
      ],
      conceptRelationships: [
        "Conecta directamente con Empatía Táctica (`neg-m2-tactical-empathy`) y comunicación ejecutiva (`ora-m2`).",
      ],
      limitationsAndExceptions: [
        "Nunca ofrezcas como 'Opción A' algo ilegal o inseguro (ej. exponer PII o incumplir regulación); tus 2 opciones deben ser ambas viables y responsables.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Stakeholder dice: 'QA siempre frena los releases, esto ya debería estar en producción.'",
        reasoning:
          "Desactiva el ataque validando la urgencia y trasladando la elección a 2 opciones claras.",
        solution:
          "'Comparto la urgencia de salir hoy. Precisamente para evitar un rollback esta noche, pongo un dato sobre la mesa: pagos con tarjeta falló 4 de 5 veces en iOS 18. Podemos salir hoy manteniendo el checkout anterior vía feature flag, o esperar 4 horas para salir con el flujo nuevo validado. ¿Qué opción prefieren aprobar?'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Tech Lead minimiza un bug offline diciendo 'es un caso borde, casi nadie entra sin señal'.",
        reasoning:
          "Usa 'y al mismo tiempo' + dato de telemetría + mitigación medible.",
        solution:
          "'Entiendo que en oficina con Wi-Fi parezca poco frecuente, y al mismo tiempo telemetría muestra que el 11% de las sesiones móviles cambian entre 4G y Wi-Fi en checkout. Si decidimos salir hoy, propongo documentar el riesgo aceptado y activar rollback automático si el error supera 1% en 24h. ¿Te parece razonable?'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Un gerente te interrumpe molesto: 'Siempre encuentran algo a última hora; el cliente espera esto hoy y el riesgo es mínimo.'",
        reasoning:
          "Mantiene serenidad, evita 'pero/siempre', valida compromiso con el cliente y ofrece 2 caminos con datos.",
        solution:
          "[Pausa 2s] 'Comparto el compromiso de cumplirle hoy al cliente, y mi objetivo es que reciba una versión estable sin incidentes en vivo. Hace 30 minutos el flujo de facturación duplicó cargos en 3 de 5 pruebas con reintento de red. Tenemos dos salidas: salir hoy activando el kill-switch sobre la nueva pasarela mientras Ingeniería aplica la clave de idempotencia, o mover la ventana 3 horas para salir con la corrección verificada. ¿Qué camino prefieres aprobar?'",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que 'validar' significa darle la razón al ataque ('sí, perdón por encontrarlo tarde').",
        whyItHappens:
          "Confundir validación de la meta común con sumisión o disculpa innecesaria.",
        incorrectExample:
          "'Sí, disculpa que siempre encontremos cosas tarde, pero es que nos entregaron el build ayer.'",
        correctedExample:
          "Validar únicamente el objetivo compartido ('Comparto la prioridad de lanzar hoy con estabilidad') y pasar al dato.",
      },
      {
        mistake: "Usar 'pero' inmediatamente después de validar.",
        whyItHappens:
          "Hábito conversacional automático.",
        incorrectExample:
          "'Entiendo tu urgencia, PERO no podemos salir así.'",
        correctedExample:
          "'Comparto la urgencia, y al mismo tiempo el dato de pagos muestra... Tenemos estas dos opciones...'",
      },
    ],
    comparisonOrVisualMarkdown: `| Reacción Defensiva (Pierde Liderazgo) | Respuesta V-R-E-P (Lidera la Sala) |
| :--- | :--- |
| Acelera la voz y sube el tono | **Pausa 2s** y baja la velocidad 15% |
| "'Eso no es verdad, nosotros trabajamos...'" | **Valida meta:** "'Comparto la urgencia de salir hoy...'" |
| "'PERO ustedes entregaron tarde'" | **Reencuadra:** "'Para evitar un rollback esta noche...'" |
| Bloqueo unilateral ("No se sale") | **2 Opciones:** "'Salimos con flag o esperamos 4h. ¿Qué eligen?'" |`,
    practicalApplication: {
      title: "Simulación Bajo Presión: 3 Objeciones Grabadas con V-R-E-P",
      environmentSetup: "Grabador de voz + 3 tarjetas de objeciones reales.",
      prerequisites: ["Guion V-R-E-P sin la palabra 'pero'"],
      commandsOrCode: `Checklist V-R-E-P (<= 45s por objeción):
[ ] Pausa silenciosa de 2s antes de hablar
[ ] 0 veces la palabra "pero" / "siempre" / "nunca"
[ ] 1 dato objetivo verificable
[ ] 2 opciones viables + pregunta final en tono descendente`,
      expectedOutputs:
        "3 audios <= 45s respondiendo objeciones reales con serenidad y firmeza.",
      verificationSteps: [
        "Escuchar cada audio verificando ausencia total de tono defensivo y presencia de 2 salidas claras.",
      ],
      troubleshooting: [
        "Si te descubres justificándote por qué el bug apareció tarde, corta esa frase y vuelve de inmediato al impacto presente y a las 2 opciones.",
      ],
      deliverables: [
        "3 respuestas grabadas aplicando V-R-E-P.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué 4 palabras o expresiones debes eliminar en un debate tenso y por qué reemplazo sustituyes 'pero'?",
        hint: "Piensa en absolutos y acusaciones.",
        hiddenSolution:
          "Eliminar `'siempre'`, `'nunca'`, `'ustedes no...'` y `'pero'`. Sustituye `'pero'` por `'y al mismo tiempo...'` o un punto seguido que preserve la validación previa.",
        specificFeedback: "Pequeños cambios léxicos desactivan la defensividad del interlocutor.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Alguien te corta a mitad de un dato crítico en un comité. Redacta el puente verbal exacto para retomar la palabra sin sonar agresivo.",
        hint: "Firmeza + brevedad + promesa de turno.",
        hiddenSolution:
          "'Dame 15 segundos para cerrar el dato de impacto en pagos y enseguida escucho tu punto.'",
        specificFeedback: "Mantiene respeto, autoridad y control del tiempo.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Responde en 40–60s aplicando V-R-E-P al gerente que dice: 'Siempre encuentran algo a última hora; el cliente espera esto hoy y el riesgo es mínimo.'",
        hint: "Cero 'pero', cero defensividad, 1 dato y 2 opciones.",
        hiddenSolution:
          "'Comparto la prioridad de cumplir hoy con el cliente, y mi foco es evitar que enfrenten un fallo visible en producción. Hace una hora verificamos que el flujo de pago falla en 4 de 5 intentos en iOS 18. Podemos salir hoy manteniendo el checkout anterior con feature flag mientras Ingeniería libera el fix, o mover la ventana 4 horas para salir con el flujo nuevo certificado. ¿Cuál de los dos caminos prefieren aprobar?'",
        specificFeedback: "Demuestra presencia ejecutiva real bajo presión.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Comité Ejecutivo] Te presionan para firmar 'QA Approved' sobre un release con un bug crítico conocido 'solo para cumplir el proceso'. ¿Cómo respondes sin confrontar ni falsear tu criterio?",
        hint: "Separa tu veredicto técnico de la aceptación ejecutiva de riesgo.",
        hiddenSolution:
          "'Entiendo que el negocio necesite salir hoy por compromiso comercial, y al mismo tiempo mi responsabilidad es reflejar el estado real de calidad. Con un fallo reproducible en pagos no puedo marcar QA Approved; lo que sí puedo hacer ahora mismo es emitir un Release Condicional documentando el riesgo y el plan de rollback para que Producto apruebe formalmente la aceptación del riesgo. ¿Avanzamos así?'",
        specificFeedback: "Protege la integridad profesional y la gobernanza de riesgo.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Eliminación de 'pero', puentes de interrupción y pasos V-R-E-P.",
      masteryEvaluation: "Respuesta V-R-E-P grabada/escrita al gerente en Go/No-Go (`ora-m3`).",
      certificationSimulation: "Defensa ética y ejecutiva ante presión por firmar 'QA Approved' con bug crítico.",
    },
    consolidation: {
      essentialSummary: [
        "Ante ataques o interrupciones: pausa 2s, baja velocidad 15% y aplica V-R-E-P (Validar → Reencuadrar → Evidencia → Propuesta con 2 salidas).",
        "Elimina 'pero', 'siempre' y cualquier justificación emocional.",
      ],
      activeRecallQuestions: [
        "¿Qué significan las 4 letras de V-R-E-P?",
        "¿Qué debes validar y qué NO debes validar ante una crítica injusta?",
        "¿Por qué entregar 2 opciones viables devuelve el control de la conversación?",
      ],
      srsCandidates: [
        {
          front: "Oratoria Nivel 3: ¿Cuáles son los 4 pasos de la técnica V-R-E-P ante una objeción tensa?",
          back: "Pausa 2s + 1) Validar objetivo común, 2) Reencuadrar de culpa a riesgo compartido, 3) Evidencia objetiva, 4) Propuesta con 2 salidas claras.",
        },
      ],
      connectionsToPrevious: [
        "Consolida `ora-m1` y `ora-m2` bajo presión y enlaza con el sistema metacognitivo en `ora-m4-metacognition`.",
      ],
      suggestedNextLessonId: "ora-m4-metacognition",
    },
    structuredResources: [
      {
        source: "Harvard Business Review — Executive Presence & Difficult Conversations",
        author: "Harvard Business Review",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://hbr.org/",
        associatedActivity: "Revisar marcos de presencia ejecutiva y manejo sereno de conflictos.",
        recommendationReason: "Referencia de liderazgo ejecutivo y comunicación estratégica.",
      },
      {
        source: "TED — Constructive Conversations Under Pressure",
        author: "TED",
        resourceType: "video",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.ted.com/topics/communication",
        associatedActivity: "Observar ritmo vocal y lenguaje no defensivo en charlas seleccionadas.",
        recommendationReason: "Modelos reales de control emocional y persuasión.",
      },
    ],
  },

  "ora-m4-metacognition": {
    learningObjectiveId: "ORA-M4-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Barbara Oakley (Learning How to Learn), Active Recall / Leitner SRS & Bill Gates Active Reading",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Releer apuntes o ver videos en 1.5x genera ilusión de competencia: sientes que entendiste, pero al cerrar la pantalla no puedes explicar ni el 20%. La metacognición estructurada multiplica la retención real por cada hora invertida.",
      problemItSolves:
        "Conecta foco profundo (Pomodoro 25+2+3), recuperación activa sin apuntes (Blurting Method), Notas Cornell, Sistema Leitner y Método SAI en un flujo diario sin consumo pasivo.",
      prerequisites: [
        "Conocimiento básico de Notas Cornell y tarjetas SRS en MasteryHub.",
      ],
      expectedCompetencies: [
        "Ejecutar el Pomodoro 25+2+3 (foco + 2 min Active Recall + 3 min descanso silencioso en modo difuso).",
        "Aplicar el Blurting Method para detectar lagunas reales y convertirlas en Notas Cornell, `GapLogEntry` y tarjetas Leitner Caja 1.",
        "Integrar lectura activa (Bill Gates) y Método SAI (Segmentar, Asociar, Interaccionar) para retener conceptos complejos.",
      ],
    },
    foundations: {
      formalDefinition:
        "La metacognición aplicada es el ciclo deliberado de alternar modo enfocado y modo difuso (25+2+3), forzar recuperación activa desde memoria (Blurting / Active Recall) y espaciar la consolidación de brechas detectadas mediante repetición espaciada (Leitner `[1, 3, 7, 14, 30]` días).",
      pedagogicalExplanation:
        "Estudiar 25 minutos y luego revisar Instagram en el descanso es como sembrar una semilla y desenterrarla al minuto para ver si creció: interrumpes la consolidación neuronal (modo difuso). En cambio, si cierras el libro 2 minutos y escribes de memoria todo lo que recuerdas (Blurting), descubres exactamente qué huecos tienes; luego descansas 3 minutos en silencio mirando por la ventana para que tu cerebro fije las conexiones.",
      analogyOrMentalModel:
        "Blurting = radiografía de memoria: revela al instante qué sabes de verdad y qué solo te resultaba familiar al leerlo.",
      corePrinciples: [
        "Pomodoro 25+2+3: 25 min foco total + 2 min Active Recall sin mirar + 3 min descanso silencioso SIN pantallas (Modo Difuso).",
        "Blurting Method: hoja en blanco → volcar memoria → contrastar en otro color → enviar brechas a Notas Cornell + Caja 1 Leitner.",
        "Lectura activa (Bill Gates): dialogar en los márgenes, bloques profundos de 1h y lectura intencional.",
        "Método SAI (Segmentar, Asociar, Interaccionar) + regulación respiratoria (exhalación más larga) bajo presión.",
      ],
      bilingualTerminology: [
        {
          en: "Focused vs. Diffuse Mode",
          es: "Modo Enfocado vs. Modo Difuso",
          definition:
            "Alternancia cerebral entre concentración intensa en un problema y reposo sin estímulos digitales donde se consolidan conexiones.",
        },
        {
          en: "Blurting Method (Free Recall)",
          es: "Método de Volcado de Memoria",
          definition:
            "Técnica de recuperación activa que consiste en escribir todo lo recordado sobre un tema en una hoja en blanco y luego corregir lagunas con otro color.",
        },
        {
          en: "Illusion of Competence",
          es: "Ilusión de Competencia",
          definition:
            "Sesgo metacognitivo donde la familiaridad al releer o subrayar se confunde con dominio real en memoria de largo plazo.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. **25 min Foco:** estudia 1 concepto denso sin notificaciones tomando notas marginales (estilo Bill Gates).",
        "2. **2 min Blurting:** cierra la fuente y escribe de memoria lo esencial; compara contra la fuente y resalta en otro color lo olvidado.",
        "3. **Puente a MasteryHub:** lleva cada laguna detectada a la columna Recall de tus Notas Cornell y crea tarjetas SRS en Caja 1 (Leitner `[1, 3, 7, 14, 30]` días).",
        "4. **Aplica Método SAI** a los conceptos más rebeldes: **S**egmenta en chunks, **A**socia a una analogía vívida e **I**nteracciona explicándolo en voz alta.",
        "5. **3 min Modo Difuso:** descansa sin celular ni redes; solo respira, camina o mira a lo lejos antes del siguiente ciclo.",
      ],
      internalMechanisms:
        "El esfuerzo de recuperar información sin pistas (testing effect) fortalece las rutas sinápticas mucho más que la relectura pasiva; el descanso silencioso posterior evita la interferencia retroactiva de nuevos estímulos digitales.",
      formulasOrRules: [
        "Ciclo Oakley = 25m Foco + 2m Active Recall (Blurting) + 3m Modo Difuso (0 pantallas)",
        "Intervalos Leitner = [1, 3, 7, 14, 30] días",
      ],
      conceptRelationships: [
        "Cierra al 100% `oratory-vocal-presence` (4/4 COMPLETE) y potencia el aprendizaje en todos los demás tracks de MasteryHub.",
      ],
      limitationsAndExceptions: [
        "No uses ChatGPT para generar mapas mentales **antes** de tu primer Blurting: primero fuerza tu memoria propia y luego usa la IA solo para contrastar y detectar huecos.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Un estudiante hace Pomodoro de 25 min estudiando ISTQB y luego pasa 5 min viendo TikTok.",
        reasoning:
          "Sin los 2 min de Active Recall no mide qué retuvo, y TikTok secuestra el modo difuso impidiendo consolidación.",
        solution:
          "Cambiar a 25+2+3: 2 min escribiendo de memoria los 7 principios ISTQB + 3 min mirando por la ventana sin teléfono.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Tras estudiar CAP/PACELC, el Blurting revela que olvidaste la rama 'Else' (Latencia vs. Consistencia).",
        reasoning:
          "La laguna detectada se convierte en activo de retención permanente.",
        solution:
          "Registrar la brecha en Nota Cornell (columna Recall), crear 1 tarjeta Leitner Caja 1 y aplicar SAI: Segmentar (P vs E), Asociar (99.9% sin partición = tráfico normal), Interaccionar (explicarlo 30s en voz alta).",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Preparar una charla técnica de 10 minutos analizando 3 películas masterclass (*The King's Speech*, *12 Angry Men*, *Dead Poets Society*) y regulando estrés previo.",
        reasoning:
          "Integra metacognición, observación estructural y regulación fisiológica.",
        solution:
          "Tomar notas marginales de pausas y arcos persuasivos en las escenas clave, hacer Blurting del guion sin diapositivas y ejecutar 3 ciclos de respiración con exhalación prolongada (4s inhalar / 6s exhalar) justo antes de hablar.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que subrayar un libro con colores o releer resúmenes equivale a haberlo aprendido.",
        whyItHappens:
          "La relectura se siente fluida y cómoda (ilusión de competencia).",
        incorrectExample:
          "Subrayar 40 páginas de DDIA y nunca probar explicar un concepto con el libro cerrado.",
        correctedExample:
          "Anotar preguntas en los márgenes y hacer Blurting con el libro cerrado cada 25 minutos.",
      },
      {
        mistake: "Revisar WhatsApp o redes sociales durante los 3 minutos de descanso del Pomodoro.",
        whyItHappens:
          "Se asume que 'descansar' es cambiar a otra pantalla.",
        incorrectExample:
          "Cerrar el libro y scrollear 5 minutos de noticias.",
        correctedExample:
          "Mantener 3 minutos libres de pantallas para activar el modo difuso y consolidar lo estudiado.",
      },
    ],
    comparisonOrVisualMarkdown: `| Fase | Pomodoro Genérico (Incompleto) | Pomodoro 25+2+3 (Barbara Oakley + MasteryHub) |
| :--- | :--- | :--- |
| **Estudio (25 min)** | Subrayar/leer pasivamente | Notas marginales activas (estilo Bill Gates) |
| **Cierre (2 min)** | Ninguno | **Blurting Method** (hoja en blanco -> Cornell + Leitner) |
| **Descanso (3 min)** | Redes sociales / mensajes | **Modo Difuso silencioso** (0 pantallas, consolidación) |`,
    practicalApplication: {
      title: "Bloque Metacognitivo 25+2+3 + Blurting + Nota Cornell + Tarjeta Leitner",
      environmentSetup: "Temporizador 25/2/3 + libreta en blanco + pestaña Notas de MasteryHub.",
      prerequisites: ["1 tema técnico denso elegido para hoy"],
      commandsOrCode: `Protocolo 30 min:
00:00–25:00  Foco total + notas marginales
25:00–27:00  Blurting (fuente cerrada) -> marcar lagunas en otro color
27:00–30:00  Modo difuso (0 pantallas) -> luego pasar lagunas a Cornell + SRS Caja 1`,
      expectedOutputs:
        "1 ciclo 25+2+3 completado + 1 Nota Cornell nacida del Blurting + 1 tarjeta SRS Caja 1.",
      verificationSteps: [
        "Confirmar que la tarjeta SRS nació de una brecha real olvidada en el Blurting, no de copiar un párrafo obvio.",
      ],
      troubleshooting: [
        "Si en los 2 min de Blurting te quedas en blanco, el bloque de 25 min fue demasiado amplio: aplica la S de SAI (Segmenta en subtemas más pequeños).",
      ],
      deliverables: [
        "Hoja de Blurting corregida + Nota Cornell + tarjeta SRS Caja 1.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué hace cada bloque del Pomodoro 25+2+3 de Barbara Oakley?",
        hint: "Foco, recuperación y modo difuso.",
        hiddenSolution:
          "25 min de foco ininterrumpido, 2 min de recuperación activa (Active Recall/Blurting con la fuente cerrada) y 3 min de descanso silencioso sin pantallas para activar el modo difuso.",
        specificFeedback: "Esos 5 minutos finales cambian radicalmente la retención.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Explica cómo conectas el Blurting Method con Notas Cornell y el Sistema Leitner (`[1, 3, 7, 14, 30]` días).",
        hint: "Sigue el recorrido de una brecha olvidada.",
        hiddenSolution:
          "Tras volcar lo recordado en blanco y contrastarlo en otro color con la fuente, cada punto olvidado se registra como pregunta en la columna Recall de Notas Cornell y se convierte en tarjeta SRS en Caja 1 Leitner para repasarlo en 1, 3, 7, 14 y 30 días.",
        specificFeedback: "Convierte el olvido en un flujo sistemático de dominio.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Aplica el Método SAI (Segmentar, Asociar, Interaccionar) a un concepto técnico difícil que estés estudiando hoy y diseña su ciclo 25+2+3.",
        hint: "Muestra los 3 pasos concretos de SAI sobre ese concepto.",
        hiddenSolution:
          "Ejemplo (Fencing Tokens): Segmentar en 3 partes (lock TTL, GC pause, validación monotónica en storage); Asociar con 'un sello numérico creciente en la puerta de una bodega'; Interaccionar explicándolo en voz alta 45s y resolviendo un ejercicio de Blurting en los 2 min de cierre.",
        specificFeedback: "SAI transforma abstracciones densas en memoria duradera.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Diseño de Hábito] Un colega dice que estudia 2 horas cada noche viendo tutoriales en YouTube a 1.5x pero en entrevistas se queda en blanco. Diagnostica su fallo y rediseña su sesión de 1 hora.",
        hint: "Ataca la ilusión de competencia con 2 ciclos 25+2+3.",
        hiddenSolution:
          "Sufre ilusión de competencia por consumo 100% pasivo sin recuperación ni aplicación. Rediseño en 2 ciclos de 30 min: Ciclo 1 (25m estudio activo/notas marginales + 2m Blurting + 3m descanso sin pantalla); Ciclo 2 (25m práctica/ejercicio sin solución visible + 2m explicar en voz alta con SAI + 3m descanso), cerrando con 2 tarjetas SRS.",
        specificFeedback: "Una hora activa supera a cuatro horas pasivas.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Estructura 25+2+3 y puente Blurting → Cornell → Leitner.",
      masteryEvaluation: "Explicación aplicada de 25+2+3, Blurting y Método SAI (`ora-m4-metacognition`).",
      certificationSimulation: "Rediseño de sesión de estudio para eliminar ilusión de competencia.",
    },
    consolidation: {
      essentialSummary: [
        "Usa Pomodoro 25+2+3 (25 foco, 2 Blurting, 3 modo difuso sin pantallas).",
        "Convierte toda brecha del Blurting en Nota Cornell + tarjeta Leitner Caja 1.",
        "Aplica lectura marginal (Bill Gates) y Método SAI (Segmentar, Asociar, Interaccionar).",
      ],
      activeRecallQuestions: [
        "¿Por qué revisar el celular en los 3 minutos de descanso sabotea la memoria?",
        "¿Qué significan las siglas del Método SAI?",
        "¿Cuándo conviene usar ChatGPT al aplicar el Blurting Method (antes o después)?",
      ],
      srsCandidates: [
        {
          front: "Metacognición: ¿Qué significa cada parte del Pomodoro 25+2+3 de Barbara Oakley?",
          back: "25 min de foco profundo + 2 min de Active Recall / Blurting sin mirar la fuente + 3 min de descanso silencioso sin pantallas (Modo Difuso).",
        },
      ],
      connectionsToPrevious: [
        "Completa al 100% el track `oratory-vocal-presence` (4/4 módulos COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "Barbara Oakley — Learning How to Learn & Pomodoro 25+2+3",
        author: "Barbara Oakley",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 30,
        version: "Classic",
        validatedAt: "2026-12-30",
        url: "https://barbaraoakley.com/",
        associatedActivity: "Revisar fundamentos neurocognitivos de modo enfocado, modo difuso y recuperación activa.",
        recommendationReason: "Referencia científica y pedagógica mundial en metacognición.",
      },
      {
        source: "GatesNotes — Cómo Recordar y Conectar lo que Lees",
        author: "Bill Gates",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.gatesnotes.com/",
        associatedActivity: "Aplicar notas marginales en diálogo con el autor durante bloques de lectura.",
        recommendationReason: "Hábitos prácticos de lectura activa profunda.",
      },
    ],
  },
};

export const ORATORY_RUBRICS_BY_ID: Record<string, RubricCriterion[]> = {
  "ora-m1": [
    {
      id: "ora-m1-r1",
      label: "Cero muletillas y cero debilitadores (weakeners)",
      weightPercent: 40,
      passingStandard:
        "Sustituye rellenos verbales por pausas deliberadas y elimina 'tal vez', 'un poquito' o 'solo quería'.",
      source: "Executive Voice & Vocal Presence Standards",
    },
    {
      id: "ora-m1-r2",
      label: "Estructura 1–2–3 clara (titular, 2 avances, 1 bloqueo + plan)",
      weightPercent: 35,
      passingStandard:
        "Cumple exactamente la estructura pedida en 45–60s con dirección clara.",
      source: "Executive Rhetoric & BLUF",
    },
    {
      id: "ora-m1-r3",
      label: "Cierre decisivo con inflexión descendente",
      weightPercent: 25,
      passingStandard:
        "Termina con una pregunta o decisión concreta evitando tono de duda (uptalk).",
      source: "Julian Treasure Vocal Toolbox",
    },
  ],
  "ora-m2": [
    {
      id: "ora-m2-r1",
      label: "Aplicación estricta de BLUF desde los primeros 10s",
      weightPercent: 40,
      passingStandard:
        "Abre directamente con la recomendación (Lanzamiento Condicional al 10%) sin preámbulos cronológicos.",
      source: "Barbara Minto Pyramid Principle",
    },
    {
      id: "ora-m2-r2",
      label: "Traducción de riesgo técnico a impacto de negocio",
      weightPercent: 35,
      passingStandard:
        "Expresa el impacto sobre el 6% de usuarios Android gama baja y conversión sin jerga innecesaria.",
      source: "PlainLanguage.gov & Executive Framing",
    },
    {
      id: "ora-m2-r3",
      label: "Plan con criterio de rollback y pregunta de cierre",
      weightPercent: 25,
      passingStandard:
        "Incluye umbral de reversión, fecha de optimización y pregunta directa de aprobación en <= 60s.",
      source: "Executive Decision Communication",
    },
  ],
  "ora-m3": [
    {
      id: "ora-m3-r1",
      label: "Control no defensivo y validación del objetivo común",
      weightPercent: 35,
      passingStandard:
        "Responde con serenidad, cero defensividad, cero 'pero' y valida la meta compartida.",
      source: "HBR Difficult Conversations",
    },
    {
      id: "ora-m3-r2",
      label: "Reencuadre a riesgo compartido + evidencia objetiva",
      weightPercent: 35,
      passingStandard:
        "Desplaza el conflicto personal hacia riesgo medible con al menos 1 dato verificable.",
      source: "V-R-E-P Rhetoric Framework",
    },
    {
      id: "ora-m3-r3",
      label: "Propuesta con 2 salidas claras y cierre decisivo",
      weightPercent: 30,
      passingStandard:
        "Entrega 2 opciones viables (riesgo vs. tiempo/flag) y pregunta de decisión directa.",
      source: "Executive Presence Under Pressure",
    },
  ],
  "ora-m4-metacognition": [
    {
      id: "ora-m4-r1",
      label: "Contraste de Pomodoro 25+2+3 (Active Recall + Modo Difuso)",
      weightPercent: 35,
      passingStandard:
        "Explica por qué 2 min de recuperación y 3 min sin pantallas superan al descanso con redes.",
      source: "Barbara Oakley — Learning How to Learn",
    },
    {
      id: "ora-m4-r2",
      label: "Integración Blurting → Notas Cornell → Leitner SRS",
      weightPercent: 35,
      passingStandard:
        "Describe cómo las brechas olvidadas en Blurting alimentan Cornell y tarjetas Caja 1.",
      source: "Cognitive Science Active Recall & Leitner",
    },
    {
      id: "ora-m4-r3",
      label: "Aplicación concreta del Método SAI",
      weightPercent: 30,
      passingStandard:
        "Ejemplifica Segmentar, Asociar e Interaccionar sobre un tema técnico real.",
      source: "Metacognition & SABED/SAI",
    },
  ],
};
