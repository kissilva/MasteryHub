export type FullCefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface MethodologicalGuide {
  id: string;
  titulo: string;
  regla: string;
  detalle: string;
}

export interface RelatedSong {
  titulo: string;
  artista: string;
  porQueSirve: string;
}

export interface CefrTopicDetail {
  id: string;
  tema: string;
  explicacion: string;
  estructura: string;
  ejemplo: string;
  cancionRelacionada: RelatedSong;
}

export interface CefrResource {
  nombre: string;
  tipo: string;
  url: string;
}

export interface CefrEvaluationCriteria {
  listening: string;
  reading: string;
  speaking: string;
  writing: string;
}

export interface CefrLevelPlan {
  nivel: FullCefrLevel;
  nombre: string;
  horasEstimadas: string;
  temasDetallados: CefrTopicDetail[];
  recursos: CefrResource[];
  criteriosEvaluacion: CefrEvaluationCriteria;
}

export interface EnglishCefrCurriculum {
  version: string;
  marcoReferencia: string;
  descripcion: string;
  guiasMetodologicas: MethodologicalGuide[];
  niveles: CefrLevelPlan[];
}

export const ENGLISH_CEFR_CURRICULUM: EnglishCefrCurriculum = {
  version: "2.0",
  marcoReferencia: "MCER (CEFR)",
  descripcion:
    "Estructura curricular completa A1→C2 con explicaciones gramaticales claras, canciones relacionadas por tema, recursos externos verificados y rúbricas de evaluación por nivel.",
  guiasMetodologicas: [
    {
      id: "guide-input",
      titulo: "Inmersión e Input",
      regla: "Input Comprensible (i+1)",
      detalle:
        "Consumir material donde entiendas el 80% y deduzcas el 20% restante por contexto. Evitar traducciones literales palabra por palabra.",
    },
    {
      id: "guide-phonetics",
      titulo: "Fonética y Pronunciación",
      regla: "Connected Speech & IPA",
      detalle:
        "Estudiar los sonidos vocálicos que no existen en español (ej. /ɪ/ vs /iː/, /æ/, /ə/ schwa) y practicar el encadenamiento de palabras (linking).",
    },
    {
      id: "guide-srs",
      titulo: "Retención Activa",
      regla: "Spaced Repetition System (SRS)",
      detalle:
        "Guardar frases completas (sentence mining) en lugar de palabras sueltas para interiorizar preposiciones y colocaciones naturales.",
    },
  ],
  niveles: [
    {
      nivel: "A1",
      nombre: "Principiante (Beginner)",
      horasEstimadas: "70 - 100",
      temasDetallados: [
        {
          id: "cefr-a1-to-be",
          tema: "Verbo 'To Be' (Ser / Estar)",
          explicacion:
            "Se conjuga en tres formas en presente: 'am' (I), 'is' (he, she, it) y 'are' (you, we, they). No usa auxiliares para negar o preguntar.",
          estructura:
            "Afirmación: Sujeto + am/is/are + complemento | Pregunta: Am/Is/Are + sujeto + complemento?",
          ejemplo: "She is a software engineer. / Are they ready?",
          cancionRelacionada: {
            titulo: "Imagine",
            artista: "John Lennon",
            porQueSirve:
              "Tempo lento con repetición clara de 'you may say I'm a dreamer' y contracciones naturales de To Be.",
          },
        },
        {
          id: "cefr-a1-present-simple",
          tema: "Presente Simple (Simple Present)",
          explicacion:
            "Expresa hábitos, rutinas y verdades universales. En tercera persona singular (he, she, it) se añade '-s' o '-es' al verbo. Usa 'do/does' para preguntas y negaciones.",
          estructura:
            "Afirmación: Sujeto + verbo (+s/es) | Negación: Sujeto + don't/doesn't + verbo base",
          ejemplo: "He works from home. / They don't drink coffee.",
          cancionRelacionada: {
            titulo: "Here Comes the Sun",
            artista: "The Beatles",
            porQueSirve:
              "Fija la '-s' de tercera persona ('comes', 'feels', 'returns') con dicción limpia y melódica.",
          },
        },
        {
          id: "cefr-a1-articles",
          tema: "Artículos (A, An, The) y Sustantivos",
          explicacion:
            "'A' se usa antes de sonido consonántico, 'An' antes de sonido vocálico (ambos solo para singular contable). 'The' se usa para objetos específicos ya conocidos.",
          estructura:
            "a/an + singular contable | the + singular/plural específico",
          ejemplo: "I need an umbrella and a jacket. The jacket is black.",
          cancionRelacionada: {
            titulo: "What a Wonderful World",
            artista: "Louis Armstrong",
            porQueSirve:
              "Contrasta artículos indefinidos ('a wonderful world') con definidos ('the bright blessed day') a ritmo pausado.",
          },
        },
        {
          id: "cefr-a1-prepositions",
          tema: "Preposiciones básicas (In, On, At)",
          explicacion:
            "Tiempo: 'at' (horas exactas), 'on' (días y fechas), 'in' (meses, años, partes del día). Lugar: 'at' (puntos exactos), 'on' (superficies), 'in' (espacios cerrados).",
          estructura: "at 8:00 AM | on Monday | in December / in Bogotá",
          ejemplo:
            "The meeting is on Friday at 10 AM in the main office.",
          cancionRelacionada: {
            titulo: "Friday I'm in Love",
            artista: "The Cure",
            porQueSirve:
              "Repasa todos los días de la semana con 'on' y expresiones con 'in' de forma memorable.",
          },
        },
      ],
      recursos: [
        {
          nombre: "BBC Learning English — Basic Grammar",
          tipo: "Curso interactivo y video",
          url: "https://www.bbc.co.uk/learningenglish/",
        },
        {
          nombre: "British Council — A1 Reading & Listening",
          tipo: "Ejercicios de comprensión",
          url: "https://learnenglish.britishcouncil.org/",
        },
        {
          nombre: "Cambridge Dictionary (Pronunciación US/UK)",
          tipo: "Diccionario y fonética",
          url: "https://dictionary.cambridge.org/",
        },
      ],
      criteriosEvaluacion: {
        listening:
          "Comprende instrucciones lentas, números, precios y preguntas personales básicas si el interlocutor habla despacio.",
        reading:
          "Entiende carteles, menús sencillos, formularios de registro y mensajes de texto muy cortos.",
        speaking:
          "Puede deletrear su nombre, dar información personal básica y hacer preguntas simples sobre necesidades inmediatas.",
        writing:
          "Escribe postales cortas, notas sencillas y rellena formularios con datos personales sin errores críticos de ortografía básica.",
      },
    },
    {
      nivel: "A2",
      nombre: "Elemental (Elementary)",
      horasEstimadas: "150 - 200",
      temasDetallados: [
        {
          id: "cefr-a2-past-simple",
          tema: "Pasado Simple (Simple Past)",
          explicacion:
            "Acciones que comenzaron y terminaron en un momento específico del pasado. Los verbos regulares terminan en '-ed'; los irregulares cambian su raíz. Usa 'did' para negar y preguntar (el verbo vuelve a su forma base).",
          estructura:
            "Afirmación: Sujeto + verbo pasado | Negación: Sujeto + didn't + verbo base",
          ejemplo:
            "We went to the cinema yesterday, but we didn't like the movie.",
          cancionRelacionada: {
            titulo: "Yesterday",
            artista: "The Beatles",
            porQueSirve:
              "Clásico para practicar verbos regulares e irregulares en pasado ('seemed', 'came', 'said', 'had to go').",
          },
        },
        {
          id: "cefr-a2-present-continuous",
          tema: "Presente Continuo (Present Continuous)",
          explicacion:
            "Describe acciones ocurriendo en este instante o planes futuros ya confirmados con fecha/hora.",
          estructura: "Sujeto + am/is/are + verbo(-ing)",
          ejemplo:
            "I am studying right now. / We are flying to Madrid tomorrow.",
          cancionRelacionada: {
            titulo: "Lemon Tree",
            artista: "Fools Garden",
            porQueSirve:
              "Llena de acciones en progreso ('I'm sitting here', 'I'm driving around', 'I'm waiting for you').",
          },
        },
        {
          id: "cefr-a2-comparatives",
          tema: "Comparativos y Superlativos",
          explicacion:
            "Comparan dos elementos (adjetivo + -er + than / more + adjetivo + than) o destacan uno sobre un grupo (the + adjetivo + -est / the most + adjetivo).",
          estructura:
            "Cortos: fast -> faster than / the fastest | Largos: expensive -> more expensive than / the most expensive",
          ejemplo:
            "This laptop is faster than my old one, but it's the most expensive in the store.",
          cancionRelacionada: {
            titulo: "Stronger",
            artista: "Kelly Clarkson",
            porQueSirve:
              "Fija comparativos en -er ('stronger', 'taller', 'lighter') con acento americano claro.",
          },
        },
        {
          id: "cefr-a2-quantifiers",
          tema: "Contables e Incontables (Quantifiers)",
          explicacion:
            "Diferencia sustantivos que se pueden contar (apples) de masas o conceptos (water, money, information). 'Some' para afirmaciones, 'any' para preguntas y negaciones.",
          estructura:
            "How many + contable plural | How much + incontable",
          ejemplo:
            "There isn't much milk left, so we need to buy some apples.",
          cancionRelacionada: {
            titulo: "Blowin' in the Wind",
            artista: "Bob Dylan",
            porQueSirve:
              "Repite 'How many + sustantivo contable plural' ('How many roads', 'How many seas') de principio a fin.",
          },
        },
      ],
      recursos: [
        {
          nombre: "Elllo.org — Beginner / Elementary",
          tipo: "Audios con transcripción de hablantes reales",
          url: "https://www.elllo.org/",
        },
        {
          nombre: "Perfect English Grammar — Tenses",
          tipo: "Explicaciones y hojas de práctica",
          url: "https://www.perfect-english-grammar.com/",
        },
      ],
      criteriosEvaluacion: {
        listening:
          "Capta la idea principal de anuncios breves, mensajes telefónicos claros y conversaciones cotidianas sobre compras o trabajo.",
        reading:
          "Lee correos electrónicos personales cortos, folletos turísticos y artículos breves con vocabulario de alta frecuencia.",
        speaking:
          "Describe su pasado, su entorno y asuntos inmediatos usando conectores simples (and, but, because).",
        writing:
          "Redacta textos breves enlazados sobre experiencias pasadas, biografías cortas y descripciones de lugares.",
      },
    },
    {
      nivel: "B1",
      nombre: "Intermedio (Intermediate)",
      horasEstimadas: "300 - 400",
      temasDetallados: [
        {
          id: "cefr-b1-present-perfect",
          tema: "Presente Perfecto (Present Perfect)",
          explicacion:
            "Conecta el pasado con el presente. Se usa para experiencias de vida (sin decir cuándo), acciones que empezaron en el pasado y continúan (for/since), o eventos recientes con impacto actual (just, already, yet).",
          estructura: "Sujeto + have/has + participio pasado (3ra columna)",
          ejemplo:
            "I have lived here for five years. / Have you finished the report yet?",
          cancionRelacionada: {
            titulo: "I Still Haven't Found What I'm Looking For",
            artista: "U2",
            porQueSirve:
              "Ejemplo perfecto de Present Perfect de experiencias ('I have climbed', 'I have run', 'haven't found').",
          },
        },
        {
          id: "cefr-b1-conditionals",
          tema: "Condicionales (Zero, First, Second)",
          explicacion:
            "Zero: hechos científicos (If + presente, presente). First: situaciones reales/probables en el futuro (If + presente, will + verbo). Second: situaciones hipotéticas o improbables (If + pasado simple, would + verbo).",
          estructura:
            "2nd Cond: If + sujeto + past simple, sujeto + would + verbo base",
          ejemplo:
            "If I had more free time, I would learn another language.",
          cancionRelacionada: {
            titulo: "Count on Me / If I Were a Boy",
            artista: "Bruno Mars (1st) · Beyoncé (2nd)",
            porQueSirve:
              "Contrasta First Conditional ('If you ever find yourself...') con Second Conditional ('If I were... I would').",
          },
        },
        {
          id: "cefr-b1-passive-voice",
          tema: "Voz Pasiva Básica (Passive Voice)",
          explicacion:
            "Se usa cuando el foco está en la acción o el objeto que la recibe, y no en quien la realiza (o el agente es desconocido).",
          estructura:
            "Objeto + verbo 'to be' (en el tiempo adecuado) + participio pasado (+ by agente)",
          ejemplo:
            "The system was updated last night. / English is spoken worldwide.",
          cancionRelacionada: {
            titulo: "She Will Be Loved",
            artista: "Maroon 5",
            porQueSirve:
              "Refuerza la estructura de voz pasiva en futuro ('will be loved') con vocalización muy clara.",
          },
        },
      ],
      recursos: [
        {
          nombre: "BBC 6 Minute English",
          tipo: "Podcast con vocabulario y PDF",
          url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
        },
        {
          nombre: "News in Levels (Nivel 2 y 3)",
          tipo: "Noticias adaptadas por nivel",
          url: "https://www.newsinlevels.com/",
        },
      ],
      criteriosEvaluacion: {
        listening:
          "Comprende los puntos principales de programas de radio/TV sobre temas actuales o laborales cuando el discurso es relativamente claro.",
        reading:
          "Entiende textos redactados en lengua habitual, descripciones de acontecimientos, sentimientos y deseos en cartas personales.",
        speaking:
          "Puede enlazar frases de forma sencilla para describir experiencias, sueños, esperanzas y justificar brevemente sus opiniones.",
        writing:
          "Escribe textos sencillos y bien enlazados sobre temas conocidos o de interés personal, estructurando párrafos con introducción y cierre.",
      },
    },
    {
      nivel: "B2",
      nombre: "Intermedio Alto (Upper-Intermediate)",
      horasEstimadas: "500 - 600",
      temasDetallados: [
        {
          id: "cefr-b2-third-mixed-cond",
          tema: "Tercer Condicional y Mixtos",
          explicacion:
            "El tercer condicional expresa arrepentimientos o situaciones imposibles del pasado (lo que habría pasado si algo hubiera sido distinto). Los mixtos conectan una condición pasada con un resultado hoy.",
          estructura:
            "If + sujeto + had + participio, sujeto + would have + participio (o would + verbo base hoy)",
          ejemplo:
            "If we had tested the code earlier, we wouldn't have missed the deadline.",
          cancionRelacionada: {
            titulo: "If It Hadn't Been for Love",
            artista: "Adele",
            porQueSirve:
              "Repite la contracción natural de 3rd Conditional ('If it hadn't been... I would've...').",
          },
        },
        {
          id: "cefr-b2-reported-speech",
          tema: "Estilo Indirecto (Reported Speech)",
          explicacion:
            "Sirve para contar lo que otra persona dijo sin citarla textualmente. Implica retroceder un tiempo verbal (backshift) y ajustar pronombres y referencias temporales.",
          estructura:
            "Sujeto + said/told + (that) + cláusula en tiempo pasado",
          ejemplo:
            "Directo: 'I am working on it.' -> Indirecto: He told me he was working on it.",
          cancionRelacionada: {
            titulo: "Somebody Told Me",
            artista: "The Killers",
            porQueSirve:
              "Fija el backshift natural de 'told me (that) you had...' a ritmo nativo rápido.",
          },
        },
        {
          id: "cefr-b2-used-to",
          tema: "Used to / Be used to / Get used to",
          explicacion:
            "'Used to + verbo' (hábito pasado que ya no ocurre). 'Be used to + sustantivo/gerundio' (estar acostumbrado a algo). 'Get used to + sustantivo/gerundio' (el proceso de acostumbrarse).",
          estructura: "be/get used to + verbo(-ing)",
          ejemplo: "I am getting used to waking up at 6 AM every day.",
          cancionRelacionada: {
            titulo: "Somebody That I Used to Know",
            artista: "Gotye",
            porQueSirve:
              "Graba la pronunciación real de 'used to' (/juːst tə/) enlazada sin pronunciar la 'd'.",
          },
        },
      ],
      recursos: [
        {
          nombre: "TED Talks (con transcripciones interactivas)",
          tipo: "Conferencias y vocabulario avanzado",
          url: "https://www.ted.com/",
        },
        {
          nombre: "YouGlish",
          tipo: "Buscador de pronunciación en contexto real (YouTube)",
          url: "https://youglish.com/",
        },
      ],
      criteriosEvaluacion: {
        listening:
          "Comprende discursos extensos, conferencias y la mayoría de películas o series en dialecto estándar sin necesidad de subtítulos.",
        reading:
          "Lee artículos e informes relativos a problemas contemporáneos en los que los autores adoptan posturas concretas.",
        speaking:
          "Participa en conversaciones con fluidez y espontaneidad, defendiendo puntos de vista con ventajas y desventajas.",
        writing:
          "Redacta ensayos o informes claros y detallados transmitiendo información o proponiendo motivos que apoyen o refuten una idea.",
      },
    },
    {
      nivel: "C1",
      nombre: "Avanzado (Advanced)",
      horasEstimadas: "700 - 800",
      temasDetallados: [
        {
          id: "cefr-c1-inversion",
          tema: "Inversión Gramatical (Inversion)",
          explicacion:
            "Alteración del orden habitual (sujeto + verbo) colocando un adverbio negativo o restrictivo al inicio para dar énfasis formal o retórico en presentaciones y RFCs.",
          estructura:
            "Adverbio negativo (Never, Rarely, Not only, Hardly) + verbo auxiliar + sujeto + verbo principal",
          ejemplo:
            "Not only did they finish the project on time, but they also reduced costs.",
          cancionRelacionada: {
            titulo: "Never Have I Ever / Little Did I Know",
            artista: "Repertorio Rock/Indie (ej. Iron Maiden — Wasted Years)",
            porQueSirve:
              "Ayuda a interiorizar énfasis retórico y colocaciones de registro elevado en contexto.",
          },
        },
        {
          id: "cefr-c1-cleft-sentences",
          tema: "Oraciones Hendidas (Cleft Sentences)",
          explicacion:
            "Estructuras usadas para focalizar la atención en una parte específica de la oración, muy comunes en el habla nativa enfática y entrevistas senior.",
          estructura:
            "What + sujeto + verbo + is/was + elemento enfatizado | It is/was + elemento + who/that...",
          ejemplo:
            "What really frustrates me is the lack of clear documentation.",
          cancionRelacionada: {
            titulo: "All I Want Is You",
            artista: "U2",
            porQueSirve:
              "Ejemplifica cleft sentences ('All I want is...', 'What I need is...') con entonación enfática natural.",
          },
        },
        {
          id: "cefr-c1-past-modals",
          tema: "Modales de Deducción y Crítica en Pasado",
          explicacion:
            "Expresan grados de certeza sobre eventos pasados (must have / might have / can't have) o críticas constructivas sobre acciones no realizadas (should have).",
          estructura: "must/might/can't/should + have + participio pasado",
          ejemplo:
            "You should have backed up the database before running the script.",
          cancionRelacionada: {
            titulo: "It Must Have Been Love",
            artista: "Roxette",
            porQueSirve:
              "Fija la reducción real de 'must have been' (/mʌst əv bɪn/) en habla fluida.",
          },
        },
      ],
      recursos: [
        {
          nombre: "The Guardian / The Economist",
          tipo: "Prensa analítica y registro formal",
          url: "https://www.theguardian.com/",
        },
        {
          nombre: "Cambridge Write & Improve",
          tipo: "Herramienta de evaluación automática de ensayos",
          url: "https://writeandimprove.com/",
        },
      ],
      criteriosEvaluacion: {
        listening:
          "Comprende sin esfuerzo discursos largos incluso cuando no están claramente estructurados, captando humor, ironía e implícitos.",
        reading:
          "Comprende textos largos y complejos de carácter literario o técnico, apreciando distinciones de estilo y matices.",
        speaking:
          "Se expresa con fluidez y espontaneidad, usando marcadores discursivos complejos y adaptando el registro al contexto social o profesional.",
        writing:
          "Produce textos claros, bien estructurados y detallados sobre temas complejos, demostrando uso controlado de mecanismos de cohesión.",
      },
    },
    {
      nivel: "C2",
      nombre: "Maestría (Proficiency)",
      horasEstimadas: "1000+",
      temasDetallados: [
        {
          id: "cefr-c2-subjunctive",
          tema: "Subjuntivo Mandativo y Fórmulas Fijas",
          explicacion:
            "Uso de la forma base del verbo (sin '-s' en tercera persona y sin 'to') tras verbos o adjetivos que expresan urgencia, demanda o sugerencia en inglés formal y ejecutivo.",
          estructura:
            "It is imperative/vital that + sujeto + verbo base (incluso con he/she/it)",
          ejemplo: "The board insisted that the CEO resign immediately.",
          cancionRelacionada: {
            titulo: "If I Were a Rich Man / Master of Puppets (registro literario)",
            artista: "Clásicos teatrales & Rock progresivo",
            porQueSirve:
              "Expone formas subjuntivas y vocabulario culto poco frecuente en el pop comercial.",
          },
        },
        {
          id: "cefr-c2-nuance-idioms",
          tema: "Matices Léxicos, Colocaciones e Idioms Culturales",
          explicacion:
            "Dominio de la connotación (positiva/negativa/neutra) entre sinónimos cercanos y uso natural de expresiones idiomáticas sin forzarlas.",
          estructura:
            "Diferenciación contextual (ej. 'frugal' vs 'stingy', 'assertive' vs 'aggressive')",
          ejemplo:
            "His remarks were a thinly veiled attempt to undermine the proposal.",
          cancionRelacionada: {
            titulo: "Symphony of Destruction / Bohemian Rhapsody",
            artista: "Megadeth · Queen",
            porQueSirve:
              "Rica densidad metafórica, ironía y cambios de registro para entrenar matices léxicos C2.",
          },
        },
      ],
      recursos: [
        {
          nombre: "Merriam-Webster — Word of the Day & Etymology",
          tipo: "Etimología y matices avanzados",
          url: "https://www.merriam-webster.com/",
        },
        {
          nombre: "NPR Podcasts (Planet Money, Radiolab)",
          tipo: "Audio nativo a velocidad real y jerga cultural",
          url: "https://www.npr.org/podcasts/",
        },
      ],
      criteriosEvaluacion: {
        listening:
          "No tiene ninguna dificultad para comprender cualquier tipo de lengua hablada, tanto en conversaciones en vivo como en medios de comunicación, incluso a velocidad nativa rápida.",
        reading:
          "Lee con facilidad prácticamente todas las formas de lengua escrita, incluyendo textos abstractos estructural o lingüísticamente complejos.",
        speaking:
          "Toma parte sin esfuerzo en cualquier conversación o debate, transmitiendo matices sutiles de sentido con precisión y sorteando dificultades con naturalidad.",
        writing:
          "Escribe textos complejos con un estilo apropiado y eficaz, con una estructura lógica que ayuda al lector a encontrar las ideas significativas.",
      },
    },
  ],
};
