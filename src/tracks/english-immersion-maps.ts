export type CefrLevel = "A2" | "B1" | "B2" | "C1";

export type MediaCategory =
  | "song"
  | "podcast"
  | "movie"
  | "series"
  | "book"
  | "news"
  | "article"
  | "app";

export interface PronunciationItem {
  phrase: string;
  ipaHint: string;
  focusTip: string;
}

export interface ImmersionResource {
  id: string;
  category: MediaCategory;
  title: string;
  creatorOrSource: string;
  targetSkill:
    | "listening"
    | "reading"
    | "speaking"
    | "vocabulary"
    | "pronunciation";
  whyItWorks: string;
  activeTask: string;
  url?: string;
}

export interface MiniDrill {
  prompt: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  explanation: string;
  srsPrompt: string;
  srsAnswer: string;
}

export interface EnglishVisualMap {
  id: string;
  level: CefrLevel;
  topic: string;
  coreFormula: string;
  whenToUse: string[];
  realExamples: PronunciationItem[];
  spanishSpeakerTraps: {
    wrong: string;
    right: string;
    why: string;
  }[];
  immersionHub: ImmersionResource[];
  miniDrill: MiniDrill;
  source: string;
}

export const MEDIA_CATEGORY_META: Record<
  MediaCategory,
  { label: string; badgeClass: string }
> = {
  song: { label: "Canción", badgeClass: "bg-pink-100 text-pink-800" },
  podcast: { label: "Podcast", badgeClass: "bg-purple-100 text-purple-800" },
  movie: { label: "Película", badgeClass: "bg-amber-100 text-amber-800" },
  series: { label: "Serie", badgeClass: "bg-orange-100 text-orange-800" },
  book: { label: "Libro", badgeClass: "bg-emerald-100 text-emerald-800" },
  news: { label: "Noticias", badgeClass: "bg-sky-100 text-sky-800" },
  article: { label: "Artículo", badgeClass: "bg-indigo-100 text-indigo-800" },
  app: { label: "Aplicación", badgeClass: "bg-teal-100 text-teal-800" },
};

export const englishImmersionMaps: EnglishVisualMap[] = [
  {
    id: "en-b1-narrative-past",
    level: "B1",
    topic:
      "Narración natural: Past Simple vs. Past Continuous + Connected Speech",
    coreFormula: "Background (was/were + -ing) + Interruption (Past Simple)",
    whenToUse: [
      "Contar anécdotas, incidentes de trabajo o historias de viaje con fluidez.",
      "Describir el contexto de una situación antes de introducir el evento clave.",
      "Conectar acciones sin sonar robótico ni traducir palabra por palabra.",
    ],
    realExamples: [
      {
        phrase:
          "I was deploying the build when the pipeline suddenly crashed.",
        ipaHint:
          "/aɪ wəz dɪˈplɔɪɪŋ ðə bɪld wen ðə ˈpaɪplaɪn ˈsʌdənli kræʃt/",
        focusTip:
          'Pronuncia "was" débil (/wəz/), no fuerte (/wɒz/), y une "crashed" con /t/ final.',
      },
      {
        phrase:
          "We were walking around the airport while they were fixing the gate.",
        ipaHint: "/wi wər ˈwɔːkɪŋ əˈraʊnd ði ˈeərpɔːrt/",
        focusTip: 'Nota el enlace "walking_around" sin pausa entre palabras.',
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "I was work when he called me.",
        right: "I was working when he called me.",
        why: "En pasado continuo el verbo principal siempre lleva -ing.",
      },
      {
        wrong: "Yesterday I have gone to the gym.",
        right: "Yesterday I went to the gym.",
        why: "Con marcadores cerrados (yesterday, last week) siempre se usa Past Simple.",
      },
    ],
    immersionHub: [
      {
        id: "b1-song",
        category: "song",
        title: "Nothing Else Matters",
        creatorOrSource: "Metallica",
        targetSkill: "pronunciation",
        whyItWorks:
          "Tempo lento, vocalización clara y estructuras repetitivas fáciles de imitar.",
        activeTask:
          "Haz shadowing de la primera estrofa marcando las uniones de vocales y consonantes.",
      },
      {
        id: "b1-podcast",
        category: "podcast",
        title: "6 Minute English",
        creatorOrSource: "BBC Learning English",
        targetSkill: "listening",
        whyItWorks:
          "Duración exacta de 6 min, vocabulario útil en contexto y transcripción gratuita.",
        activeTask:
          "Escucha 1 episodio sin texto, anota 3 verbos en pasado y verifica con el transcript.",
      },
      {
        id: "b1-movie",
        category: "movie",
        title: "The Truman Show",
        creatorOrSource: "Peter Weir (1998)",
        targetSkill: "listening",
        whyItWorks:
          "Diálogos cotidianos claros y excelente contraste entre rutinas y eventos inesperados.",
        activeTask:
          "Mira 10 minutos con subtítulos en inglés y anota 3 frases que cuenten algo que pasó.",
      },
      {
        id: "b1-series",
        category: "series",
        title: "Friends (Temporadas 1–3)",
        creatorOrSource: "NBC / Max",
        targetSkill: "speaking",
        whyItWorks:
          "Inglés conversacional directo lleno de anécdotas cortas en pasado.",
        activeTask:
          "Elige una escena de 1 minuto y narra en voz alta qué estaba pasando y qué lo interrumpió.",
      },
      {
        id: "b1-book",
        category: "book",
        title: "The Giver",
        creatorOrSource: "Lois Lowry",
        targetSkill: "reading",
        whyItWorks:
          "Prosa limpia, narrativa en pasado constante y vocabulario accesible en Kindle.",
        activeTask:
          "Lee 1 capítulo y subraya 5 verbos irregulares en contexto para enviarlos a SRS.",
      },
      {
        id: "b1-news",
        category: "news",
        title: "News in Levels (Level 3)",
        creatorOrSource: "newsinlevels.com",
        targetSkill: "reading",
        whyItWorks: "Noticias reales adaptadas a B1–B2 con audio incluido.",
        activeTask:
          "Lee 1 noticia del día y reescribe el titular y el hecho principal en 2 frases propias.",
      },
      {
        id: "b1-article",
        category: "article",
        title: "VOA Learning English — Technology",
        creatorOrSource: "Voice of America",
        targetSkill: "vocabulary",
        whyItWorks: "Artículos breves con glosario al final y lectura pausada.",
        activeTask:
          "Identifica 4 conectores de tiempo (while, during, eventually, meanwhile) y úsalos en ejemplos propios.",
      },
      {
        id: "b1-app",
        category: "app",
        title: "ELSA Speak",
        creatorOrSource: "iOS / Android",
        targetSkill: "pronunciation",
        whyItWorks:
          "Detecta fonemas exactos donde fallan los hispanohablantes (terminaciones -ed, /ɪ/ vs /iː/).",
        activeTask:
          "Completa 1 lección de 5 minutos enfocada en terminaciones -ed (/t/, /d/, /ɪd/).",
      },
    ],
    miniDrill: {
      prompt:
        'Completa la frase: "The QA team ___ the logs when the production alert ___."',
      options: [
        "reviewed / was firing",
        "was reviewing / fired",
        "were review / fired",
      ],
      correctIndex: 1,
      explanation:
        "La acción en progreso de fondo usa Past Continuous (was reviewing) y la interrupción usa Past Simple (fired).",
      srsPrompt:
        'Traduce: "Estábamos revisando los logs cuando se disparó la alerta."',
      srsAnswer: "We were reviewing the logs when the alert fired.",
    },
    source: "CEFR B1 Descriptors — Narrative Coherence & Past Tense Control",
  },
  {
    id: "en-b2-conditionals-workplace",
    level: "B2",
    topic:
      "Condicionales Mixtos y Phrasal Verbs para Reuniones y Negociación",
    coreFormula: "If + Past Perfect (pasado), would + base verb (resultado hoy)",
    whenToUse: [
      'Analizar causa raíz en postmortems técnicos ("Si hubiéramos probado esto, hoy no fallaría").',
      "Negociar alcance, plazos y trade-offs sin sonar brusco en reuniones.",
      "Reemplazar verbos latinos rígidos por phrasal verbs naturales (figure out, narrow down, push back).",
    ],
    realExamples: [
      {
        phrase:
          "If we had automated the regression suite earlier, we would not be facing these delays now.",
        ipaHint:
          "/ɪf wi həd ˈɔːtəmeɪtɪd ... wi ˈwʊdənt bi ˈfeɪsɪŋ ðiːz dɪˈleɪz naʊ/",
        focusTip:
          'Contrae "we had" -> "we\'d" y "would not" -> "wouldn\'t" para sonar natural a ritmo B2.',
      },
      {
        phrase:
          "Let us narrow down the root cause before we push back the release.",
        ipaHint:
          "/lets ˈnæroʊ daʊn ðə ruːt kɔːz bɪˈfɔːr wi pʊʃ bæk ðə rɪˈliːs/",
        focusTip: "Acentúa la partícula del phrasal verb: narrow DOWN, push BACK.",
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "If I would have known, I would tell you.",
        right: "If I had known, I would have told you.",
        why: 'Nunca pongas "would" dentro de la cláusula con "if" en condicionales estándar.',
      },
      {
        wrong: "We need to discuss about this issue.",
        right: "We need to discuss this issue.",
        why: '"Discuss" es transitivo directo; no lleva "about" (a diferencia de "talk about").',
      },
    ],
    immersionHub: [
      {
        id: "b2-song",
        category: "song",
        title: "Wasted Years",
        creatorOrSource: "Iron Maiden",
        targetSkill: "vocabulary",
        whyItWorks:
          "Letra articulada sobre el paso del tiempo, decisiones y expresiones idiomáticas claras.",
        activeTask:
          "Extrae 3 expresiones figurativas de la letra y crea 1 oración laboral con cada una.",
      },
      {
        id: "b2-podcast",
        category: "podcast",
        title: "Syntax.fm (Web Development & Engineering)",
        creatorOrSource: "Wes Bos & Scott Tolinski",
        targetSkill: "listening",
        whyItWorks:
          "Conversación real a velocidad nativa llena de phrasal verbs técnicos y opiniones espontáneas.",
        activeTask:
          "Escucha 10 minutos y anota 4 phrasal verbs usados al debatir herramientas o arquitectura.",
      },
      {
        id: "b2-movie",
        category: "movie",
        title: "The Social Network",
        creatorOrSource: "David Fincher (2010)",
        targetSkill: "listening",
        whyItWorks:
          "Diálogo rápido, argumentación lógica, contrafactuales y vocabulario de producto/tecnología.",
        activeTask:
          "Repite una escena de 45 segundos imitando la entonación y el ritmo (shadowing).",
      },
      {
        id: "b2-series",
        category: "series",
        title: "The Simpsons (Temporadas 4–9)",
        creatorOrSource: "Fox / Disney+",
        targetSkill: "vocabulary",
        whyItWorks:
          "Densidad altísima de modismos, sarcasmo, juegos de palabras y referencias culturales reales.",
        activeTask:
          "Anota 3 expresiones idiomáticas de un episodio y verifica su uso real en YouGlish.",
      },
      {
        id: "b2-book",
        category: "book",
        title: "Atomic Habits",
        creatorOrSource: "James Clear",
        targetSkill: "reading",
        whyItWorks:
          "Prosa moderna B2 impecable: ejemplos concretos, conectores claros y vocabulario transferible.",
        activeTask:
          "Resume 1 subcapítulo en 4 frases en inglés usando al menos un condicional.",
      },
      {
        id: "b2-news",
        category: "news",
        title: "NPR Technology & World",
        creatorOrSource: "npr.org",
        targetSkill: "listening",
        whyItWorks:
          "Combina artículo escrito + audio periodístico de 3–5 minutos con dicción americana estándar.",
        activeTask:
          "Escucha el audio primero, luego lee el texto y marca 3 colocaciones (collocations) nuevas.",
      },
      {
        id: "b2-article",
        category: "article",
        title: "GitHub Blog — Engineering",
        creatorOrSource: "github.blog/engineering",
        targetSkill: "reading",
        whyItWorks:
          "Inglés técnico real sobre escalabilidad, CI/CD y calidad escrito por ingenieros.",
        activeTask:
          "Lee 1 post y escribe 3 bullet points explicando el problema y la solución como si fuera un PR.",
      },
      {
        id: "b2-app",
        category: "app",
        title: "YouGlish",
        creatorOrSource: "youglish.com (Web)",
        targetSkill: "pronunciation",
        whyItWorks:
          "Te deja escuchar cualquier frase o phrasal verb pronunciado por miles de nativos en contexto.",
        activeTask:
          'Busca "narrow down" y "push back" en acento US y repite 5 clips en voz alta.',
      },
    ],
    miniDrill: {
      prompt:
        "Elige el condicional mixto correcto (pasado -> consecuencia presente):",
      options: [
        "If we caught that bug in staging, users would not complain today.",
        "If we had caught that bug in staging, users would not be complaining today.",
        "If we would have caught that bug, users are not complaining today.",
      ],
      correctIndex: 1,
      explanation:
        "Condición irreal en el pasado (had caught) + resultado continuo en el presente (would not be complaining).",
      srsPrompt:
        "Crea un condicional mixto con: no validar el schema ayer -> fallo en producción hoy.",
      srsAnswer:
        "If we had validated the schema yesterday, production would not be failing today.",
    },
    source:
      "CEFR B2 Descriptors — Argumentation, Hypotheticals & Workplace Fluency",
  },
  {
    id: "en-b2-daily-bug-triage",
    level: "B2",
    topic: "Daily Standups, Bug Triage y Escalación de Bloqueos en QA",
    coreFormula:
      "Status (Present Perfect) + Blocker (Passive/Cause) + Next Action (Going to / Need X to unblock)",
    whenToUse: [
      "Dar actualizaciones de 60 segundos en Dailies sin divagar ni dar detalles irrelevantes.",
      "Reportar bugs intermitentes (flaky) o bloqueos de ambiente con precisión técnica.",
      "Pedir ayuda o escalar dependencias a devs/DevOps sin sonar agresivo ni pasivo.",
    ],
    realExamples: [
      {
        phrase:
          "I have wrapped up the regression suite on iOS, but I am currently blocked by an auth timeout in staging.",
        ipaHint:
          "/aɪv ræpt ʌp ðə rɪˈɡreʃən swiːt ... aɪm ˈkʌrəntli blɒkt baɪ ən ɔːθ ˈtaɪmaʊt/",
        focusTip:
          'Usa "wrapped up" en vez de "finished" y contrae "I have" -> "I\'ve" para sonar fluido.',
      },
      {
        phrase:
          "We can reproduce the crash intermittently on Android 14; could we pair for ten minutes after standup?",
        ipaHint:
          "/wi kən ˌriːprəˈduːs ðə kræʃ ˌɪntərˈmɪtəntli ... kʊd wi peər fər ten ˈmɪnɪts/",
        focusTip:
          'Acentúa "reproDUCE" (verbo) e "interMITtently" para claridad en llamadas con ruido.',
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "I am working on this ticket since Monday.",
        right: "I have been working on this ticket since Monday.",
        why: "Acciones que empezaron en el pasado y siguen activas usan Present Perfect Continuous, no Present Continuous.",
      },
      {
        wrong: "The test failed because a bug in the API.",
        right: "The test failed because of a bug in the API.",
        why: '"Because" va seguido de cláusula (sujeto + verbo); antes de un sustantivo siempre va "because of" o "due to".',
      },
    ],
    immersionHub: [
      {
        id: "qa-b2-song",
        category: "song",
        title: "The Trooper",
        creatorOrSource: "Iron Maiden",
        targetSkill: "pronunciation",
        whyItWorks:
          "Ritmo rápido que obliga a articular consonantes finales sin comerte sílabas.",
        activeTask:
          "Haz shadowing del primer verso a 0.85x y luego a 1.0x enfocándote en consonantes finales (/t/, /d/, /s/).",
      },
      {
        id: "qa-b2-podcast",
        category: "podcast",
        title: "Test Guild Automation Podcast",
        creatorOrSource: "Joe Colantonio",
        targetSkill: "listening",
        whyItWorks:
          "Vocabulario exacto de Appium, CI/CD, flakiness y estrategias de QA en inglés real.",
        activeTask:
          "Escucha 10 minutos y anota 3 expresiones que usen para describir fallos o cobertura de pruebas.",
      },
      {
        id: "qa-b2-movie",
        category: "movie",
        title: "Apollo 13",
        creatorOrSource: "Ron Howard (1995)",
        targetSkill: "listening",
        whyItWorks:
          "Referente absoluto de comunicación clara bajo presión, triage de fallos y reportes breves.",
        activeTask:
          "Mira la escena del filtro de CO2 y anota 3 frases cortas usadas para reportar estado y restricciones.",
      },
      {
        id: "qa-b2-series",
        category: "series",
        title: "Silicon Valley (Temporada 1–2)",
        creatorOrSource: "HBO / Max",
        targetSkill: "vocabulary",
        whyItWorks:
          "Jerga real de equipos de ingeniería, sprints, deploys rotos y reuniones diarias.",
        activeTask:
          "Elige una escena de reunión técnica y resume el bloqueo principal en 2 frases como si fuera tu Daily.",
      },
      {
        id: "qa-b2-book",
        category: "book",
        title: "The Phoenix Project",
        creatorOrSource: "Gene Kim",
        targetSkill: "reading",
        whyItWorks:
          "Novela técnica sobre despliegues, cuellos de botella, QA y operaciones en inglés natural.",
        activeTask:
          "Lee 1 capítulo corto y extrae 4 phrasal verbs de trabajo en equipo (roll out, track down, sign off, follow up).",
      },
      {
        id: "qa-b2-news",
        category: "news",
        title: "InfoQ — Testing & QA",
        creatorOrSource: "infoq.com",
        targetSkill: "reading",
        whyItWorks:
          "Resúmenes ejecutivos de lanzamientos y prácticas reales de ingeniería.",
        activeTask:
          "Lee 1 noticia corta y graba un audio de 45 segundos explicando el cambio a un compañero imaginario.",
      },
      {
        id: "qa-b2-article",
        category: "article",
        title: "Engineering Blogs — Postmortems & Incident Reports",
        creatorOrSource: "Cloudflare / Atlassian Engineering",
        targetSkill: "vocabulary",
        whyItWorks:
          "Modelos reales de cómo explicar causa raíz (root cause) sin culpar personas (blameless).",
        activeTask:
          'Toma 1 incidente reciente y copia 3 estructuras de causa-efecto ("triggered by", "mitigated via", "root cause").',
      },
      {
        id: "qa-b2-app",
        category: "app",
        title: "Loom / Voice Memos (Auto-Shadowing)",
        creatorOrSource: "iOS / macOS",
        targetSkill: "speaking",
        whyItWorks:
          "Escucharte dando tu Daily real revela muletillas y pausas que no notas al pensar.",
        activeTask:
          "Graba tu Daily real de hoy en 45 segundos usando la fórmula Status + Blocker + Next Action.",
      },
    ],
    miniDrill: {
      prompt:
        "Elige la actualización de Daily más natural y gramaticalmente correcta:",
      options: [
        "I am debugging this flaky test since yesterday because a timeout in CI.",
        "I have been debugging this flaky test since yesterday due to a timeout in CI.",
        "I debugged this flaky test since yesterday because of a timeout in CI.",
      ],
      correctIndex: 1,
      explanation:
        'Se usa Present Perfect Continuous ("have been debugging") con "since" y "due to / because of" antes de un sustantivo.',
      srsPrompt:
        'Di en Daily: "Llevo depurando este test inestable desde ayer por un timeout en staging."',
      srsAnswer:
        "I have been debugging this flaky test since yesterday due to a timeout in staging.",
    },
    source:
      "CEFR B2 Descriptors — Workplace Reporting, Problem Solving & Concise Updates",
  },
  {
    id: "en-c1-hedging-inversion",
    level: "C1",
    topic: "Precisión Ejecutiva: Hedging, Inversión y Matices de Criterio",
    coreFormula:
      "Negative Adverbial + Auxiliary + Subject + Verb (Not only did we...)",
    whenToUse: [
      "Dar feedback técnico crítico o discrepar con stakeholders manteniendo diplomacia (hedging).",
      "Dar énfasis retórico en presentaciones, arquitectura y documentos de decisión (RFCs).",
      'Evitar afirmaciones absolutas ("always/never") y expresar grados de certeza con precisión.',
    ],
    realExamples: [
      {
        phrase:
          "Not only did the new test strategy cut flakiness by half, but it also reduced CI costs.",
        ipaHint:
          "/nɒt ˈoʊnli dɪd ðə njuː test ˈstrætədʒi kʌt ˈfleɪkinəs baɪ hæf/",
        focusTip:
          'Sube levemente el tono en "Not only" y haz una pausa breve antes de "but it also".',
      },
      {
        phrase:
          "It might be worth reconsidering this approach, given the latency trade-offs.",
        ipaHint: "/ɪt maɪt bi wɜːrθ ˌriːkənˈsɪdərɪŋ ðɪs əˈproʊtʃ/",
        focusTip:
          'Suaviza la crítica usando "might be worth + -ing" en lugar de "we must change".',
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "Not only we improved speed, we also saved money.",
        right: "Not only did we improve speed, but we also saved money.",
        why: "Tras un adverbio negativo al inicio (Not only, Rarely, Seldom), el inglés invierte auxiliar + sujeto.",
      },
      {
        wrong: "This architecture is wrong and will fail.",
        right: "This architecture appears prone to bottlenecks under peak load.",
        why: "En nivel C1 profesional, el exceso de absolutismo suena poco matizado; el hedging proyecta autoridad.",
      },
    ],
    immersionHub: [
      {
        id: "c1-song",
        category: "song",
        title: "Symphony of Destruction",
        creatorOrSource: "Megadeth",
        targetSkill: "vocabulary",
        whyItWorks:
          "Metáforas densas, lenguaje figurativo y vocabulario abstracto poco común en cursos básicos.",
        activeTask:
          "Interpreta en 3 frases en inglés el significado metafórico del coro sin usar palabras literales.",
      },
      {
        id: "c1-podcast",
        category: "podcast",
        title: "Darknet Diaries",
        creatorOrSource: "Jack Rhysider",
        targetSkill: "listening",
        whyItWorks:
          "Narrativa C1 de altísimo nivel sobre ciberseguridad, ingeniería social e incidentes reales.",
        activeTask:
          "Escucha 15 minutos y graba un audio propio de 60 segundos resumiendo la vulnerabilidad del episodio.",
      },
      {
        id: "c1-movie",
        category: "movie",
        title: "Moneyball",
        creatorOrSource: "Bennett Miller (2011)",
        targetSkill: "speaking",
        whyItWorks:
          "Clase maestra de persuasión basada en datos, objeciones ejecutivas y subtexto.",
        activeTask:
          "Analiza la escena de la mesa de scouts y anota 3 frases usadas para discrepar con tacto.",
      },
      {
        id: "c1-series",
        category: "series",
        title: "Severance",
        creatorOrSource: "Apple TV+",
        targetSkill: "listening",
        whyItWorks:
          "Lenguaje corporativo sutil, eufemismos, ironía y matices pragmáticos típicos de C1.",
        activeTask:
          "Identifica 3 frases donde el tono corporativo dice algo distinto a la intención real.",
      },
      {
        id: "c1-book",
        category: "book",
        title: "Project Hail Mary",
        creatorOrSource: "Andy Weir",
        targetSkill: "reading",
        whyItWorks:
          "Ficción ágil que mezcla pensamiento científico, resolución de problemas y humor coloquial.",
        activeTask:
          "Lee 15 páginas en Kindle y exporta tus 5 palabras/expresiones más precisas a SRS.",
      },
      {
        id: "c1-news",
        category: "news",
        title: "MIT Technology Review",
        creatorOrSource: "technologyreview.com",
        targetSkill: "reading",
        whyItWorks:
          "Periodismo analítico C1 con estructura argumentativa compleja, hedging y matices de IA.",
        activeTask:
          'Subraya 3 formas en que el autor expresa incertidumbre o cautela (e.g., "arguably", "remains to be seen").',
      },
      {
        id: "c1-article",
        category: "article",
        title: "Google Testing Blog",
        creatorOrSource: "testing.googleblog.com",
        targetSkill: "vocabulary",
        whyItWorks:
          "Artículos concisos de Staff Engineers con vocabulario C1 exacto para calidad de software.",
        activeTask:
          "Reescribe un párrafo del artículo usando una inversión enfática (Rarely / Not only / Little did...).",
      },
      {
        id: "c1-app",
        category: "app",
        title: "DeepL Write",
        creatorOrSource: "deepl.com/write (Web)",
        targetSkill: "vocabulary",
        whyItWorks:
          'Permite comparar tu borrador con alternativas en tono "Business", "Academic" o "Diplomatic".',
        activeTask:
          "Pega un correo o comentario de PR real tuyo y analiza 3 mejoras de tono hacia C1.",
      },
    ],
    miniDrill: {
      prompt:
        'Reescribe con inversión C1 correcta: "We rarely encounter this race condition in local environments."',
      options: [
        "Rarely we encounter this race condition in local environments.",
        "Rarely do we encounter this race condition in local environments.",
        "Rarely are we encounter this race condition in local environments.",
      ],
      correctIndex: 1,
      explanation:
        'Al mover "Rarely" al inicio en presente simple, se invierte usando el auxiliar "do" + sujeto + verbo base.',
      srsPrompt:
        'Aplica inversión C1: "Not only / the agent / reduce latency / but it also cut token usage."',
      srsAnswer:
        "Not only did the agent reduce latency, but it also cut token usage.",
    },
    source:
      "CEFR C1 Descriptors — Precision, Hedging, Emphasis & Pragmatic Fluency",
  },
  {
    id: "en-c1-tech-interviews-architecture",
    level: "C1",
    topic:
      "Entrevistas Técnicas: Método STAR, Trade-offs y Defensa de Arquitectura",
    coreFormula:
      "Context (15%) + Constraint/Trade-off (25%) + Decision & Action (40%) + Quantified Impact (20%)",
    whenToUse: [
      'Responder preguntas conductuales ("Tell me about a time...") con impacto medible y sin rodeos.',
      "Defender decisiones de arquitectura (ej. Appium vs. Maestro, CI paralela, cobertura móvil) frente a leads.",
      "Explicar por qué descartaste una alternativa usando lenguaje de trade-offs y riesgo.",
    ],
    realExamples: [
      {
        phrase:
          "Rather than automating every edge case at the UI layer, we shifted validation down to API contracts, cutting execution time by 60%.",
        ipaHint:
          "/ˈræðər ðæn ˈɔːtəmeɪtɪŋ ... wi ˈʃɪftɪd ˌvælɪˈdeɪʃən daʊn tuː eɪ-pi-aɪ ˈkɒntrækts/",
        focusTip:
          'Usa "Rather than + -ing" al inicio para sonar senior y estructurado desde la primera palabra.',
      },
      {
        phrase:
          "The main trade-off was higher initial setup effort in exchange for deterministic builds and near-zero flakiness.",
        ipaHint:
          "/ðə meɪn ˈtreɪd-ɒf wəz ˈhaɪər ɪˈnɪʃəl ˈsetʌp ˈefərt ɪn ɪksˈtʃeɪndʒ fər dɪˌtɜːrmɪˈnɪstɪk bɪldz/",
        focusTip:
          'Haz una micro-pausa antes de "in exchange for" para resaltar el beneficio técnico.',
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong:
          "We made a big effort to do a better architecture and avoid problems.",
        right:
          "We redesigned the test architecture to eliminate bottlenecks and reduce flaky failures by 40%.",
        why: 'En entrevistas C1, "make an effort / avoid problems" suena vago; usa verbos de acción precisos + métricas.',
      },
      {
        wrong: "I am agree with that approach, depends of the budget.",
        right:
          "I agree with that approach, though it largely depends on the budget.",
        why: '"Agree" es verbo (no lleva "am") y "depend" siempre va con "on", nunca con "of".',
      },
    ],
    immersionHub: [
      {
        id: "int-c1-song",
        category: "song",
        title: "Hangar 18",
        creatorOrSource: "Megadeth",
        targetSkill: "listening",
        whyItWorks:
          "Vocabulario técnico-científico y frases densas cantadas con cadencia marcada.",
        activeTask:
          "Lee la letra una vez, escucha sin texto y detecta 3 palabras de registro alto o técnico.",
      },
      {
        id: "int-c1-podcast",
        category: "podcast",
        title: "Software Engineering Daily",
        creatorOrSource: "softwareengineeringdaily.com",
        targetSkill: "listening",
        whyItWorks:
          "Entrevistas reales a arquitectos y Staff Engineers explicando trade-offs y decisiones de diseño.",
        activeTask:
          'Escucha 12 minutos y anota 3 conectores que el invitado use para contrastar opciones ("whereas", "that said", "on the flip side").',
      },
      {
        id: "int-c1-movie",
        category: "movie",
        title: "Margin Call",
        creatorOrSource: "J. C. Chandor (2011)",
        targetSkill: "speaking",
        whyItWorks:
          "Diálogos magistrales sobre cómo explicar un problema técnico complejo a directivos no técnicos.",
        activeTask:
          "Mira la escena de la junta de emergencia y anota 2 formas de simplificar un riesgo técnico sin perder rigor.",
      },
      {
        id: "int-c1-series",
        category: "series",
        title: "Succession (Escenas de negociación)",
        creatorOrSource: "HBO / Max",
        targetSkill: "listening",
        whyItWorks:
          "Velocidad nativa alta, interrupciones, subtexto y reformulación rápida de argumentos.",
        activeTask:
          "Elige un diálogo de 2 minutos con subtítulos en inglés y extrae 3 frases para retomar el control de una pregunta.",
      },
      {
        id: "int-c1-book",
        category: "book",
        title: "Staff Engineer: Leadership beyond the management track",
        creatorOrSource: "Will Larson",
        targetSkill: "reading",
        whyItWorks:
          "Vocabulario exacto de influencia técnica, estrategia, RFCs y entrevistas de nivel Senior/Staff.",
        activeTask:
          "Lee 1 sección corta y prepara una respuesta STAR de 90 segundos sobre tu framework de Mobile QA.",
      },
      {
        id: "int-c1-news",
        category: "news",
        title: "The Pragmatic Engineer",
        creatorOrSource: "newsletter.pragmaticengineer.com",
        targetSkill: "reading",
        whyItWorks:
          "Análisis profundo de arquitectura, métricas de ingeniería y procesos de entrevista Big Tech.",
        activeTask:
          'Lee 1 artículo y resume el principal trade-off arquitectónico en 3 frases usando "Rather than..." y "In exchange for...".',
      },
      {
        id: "int-c1-article",
        category: "article",
        title: "Martin Fowler — Testing Guide",
        creatorOrSource: "martinfowler.com/testing",
        targetSkill: "vocabulary",
        whyItWorks:
          "Prosa C1 impecable para hablar de pirámide de pruebas, contratos y mantenibilidad.",
        activeTask:
          "Elige 1 concepto (ej. Test Pyramid) y explícalo en voz alta en 60 segundos como respuesta de entrevista.",
      },
      {
        id: "int-c1-app",
        category: "app",
        title: "Pramp / Interviewing.io (o Mock con Gemini Live)",
        creatorOrSource: "Web / App",
        targetSkill: "speaking",
        whyItWorks:
          "Simula la presión real de pensar arquitectura y hablar en inglés al mismo tiempo.",
        activeTask:
          'Responde en voz alta en 2 minutos: "Tell me about a time you reduced test flakiness or improved release quality."',
      },
    ],
    miniDrill: {
      prompt:
        "Elige la respuesta más sólida para defender un trade-off en entrevista C1:",
      options: [
        "I am agree with UI tests, but depends of the time we have to avoid problems.",
        "Rather than relying solely on UI tests, we shifted checks to the API layer, trading minor setup overhead for 60% faster feedback.",
        "We made a big effort to do API tests instead of UI tests because UI tests are always bad.",
      ],
      correctIndex: 1,
      explanation:
        'Presenta la alternativa descartada ("Rather than..."), el trade-off ("trading X for Y") y un impacto cuantificado sin errores de preposición.',
      srsPrompt:
        'Defiende un trade-off: "En lugar de automatizar todo en UI, movimos validaciones a API a cambio de 60% menos tiempo en CI."',
      srsAnswer:
        "Rather than automating everything at the UI layer, we shifted validations to the API layer in exchange for 60% faster CI runs.",
    },
    source:
      "CEFR C1 Descriptors — Structured Argumentation, Trade-off Framing & Technical Interviews",
  },
  {
    id: "en-b2-voice-tech-precision",
    level: "B2",
    topic: "Rutina ChatGPT Voice (4 Pasos), Símbolos Tech, -ough & Alternativas a 'Very'",
    coreFormula:
      "Voice CC → Roleplay 3–6m → Transcribe → Top 3 Critical Fixes · Tech Symbols (@ _ - : / *)",
    whenToUse: [
      "Practicar speaking diario con feedback quirúrgico sin depender de clases pagas.",
      "Dictar correos, URLs, endpoints y nombres de variables en pair programming o entrevistas.",
      "Elevar vocabulario B1→C1 eliminando muletillas como 'very + adjetivo' y errores 'did vs. done'.",
    ],
    realExamples: [
      {
        phrase:
          "Please hit forward slash api underscore v2 hyphen auth colon verify at staging.",
        ipaHint: "/ˈfɔːrwərd slæʃ ... ˈʌndərskɔːr ... ˈhaɪfən ... ˈkoʊlən/",
        focusTip:
          "Pronuncia claramente underscore (_), hyphen (-), colon (:) y forward slash (/) al dictar rutas.",
      },
      {
        phrase:
          "Even though the bug was tough to reproduce, we thought it through and already have it done.",
        ipaHint: "though /ðoʊ/ · tough /tʌf/ · thought /θɔːt/ · through /θruː/",
        focusTip:
          "Contrasta los 4 sonidos distintos de -ough y usa 'have it done' (participio), nunca 'have did'.",
      },
    ],
    spanishSpeakerTraps: [
      {
        wrong: "I have did a very important change in api_v1.",
        right: "I have made a critical change in api underscore v1.",
        why: "Usa participio ('done'/'made') tras 'have' y reemplaza 'very important' por un adjetivo preciso ('critical/pivotal').",
      },
      {
        wrong: "Pronunciar 'though', 'through' y 'tough' igual.",
        right: "though (/ðoʊ/), through (/θruː/), tough (/tʌf/), thought (/θɔːt/).",
        why: "La terminación -ough tiene pronunciaciones completamente distintas en inglés.",
      },
    ],
    immersionHub: [
      {
        id: "en-s4-movies",
        category: "movie",
        title: "Películas sin Subtítulos por Nivel: Finding Nemo (A1–A2), Forrest Gump (B1), The Intern (B2)",
        creatorOrSource: "Inmersión Graduada",
        targetSkill: "listening",
        whyItWorks:
          "Entrena comprensión auditiva real escalando ritmo y registro sin depender de texto.",
        activeTask:
          "Mira 15 min de Forrest Gump o The Intern sin subtítulos y resume la escena en 3 frases.",
      },
      {
        id: "en-s4-series",
        category: "series",
        title: "Series de Inmersión: Friends, Big Mouth, The Office & Sense8",
        creatorOrSource: "Streaming + Language Reactor",
        targetSkill: "listening",
        whyItWorks:
          "Diálogo cotidiano rápido, humor de oficina y variaciones naturales de 'How are you?'.",
        activeTask:
          "Extrae 3 variaciones naturales de saludo o reacción de 1 episodio de The Office.",
      },
      {
        id: "en-s4-writing",
        category: "app",
        title: "Stack de Escritura: DeepL, Reverso, WordReference, Linguee, Grammarly, ProWritingAid & Thesaurus",
        creatorOrSource: "Web Tools",
        targetSkill: "vocabulary",
        whyItWorks:
          "Elimina calcos del español y sustituye 'very + adjetivo' por léxico natural C1.",
        activeTask:
          "Revisa 1 correo real en Grammarly/Reverso reemplazando 3 usos de 'very'.",
        url: "https://www.deepl.com/",
      },
      {
        id: "en-s4-song",
        category: "song",
        title: "Inglés con Canciones + Lyricstraining (#78)",
        creatorOrSource: "Lyricstraining / Spotify",
        targetSkill: "pronunciation",
        whyItWorks:
          "Fija ritmo, enlaces (connected speech) y pronunciación de formas débiles sin esfuerzo.",
        activeTask:
          "Completa 1 canción en modo intermedio enfocándote en palabras con -ough y contracciones.",
      },
      {
        id: "en-s4-podcast",
        category: "podcast",
        title: "7 Charlas TED de Idiomas (Chris Lonsdale, Lydia Machová, Sid Efromovich, Matthew Youlden, Tim Doner)",
        creatorOrSource: "TED Talks Audio",
        targetSkill: "listening",
        whyItWorks:
          "Sistemas probados de políglotas para acelerar fluidez sin memorizar listas pasivas.",
        activeTask:
          "Escucha la charla de Lydia Machová o Chris Lonsdale y anota 1 hábito para tu semana.",
      },
      {
        id: "en-s4-book",
        category: "book",
        title: "Lectura en Inglés Graduada + 12 Tiempos Verbales (#259 / #64)",
        creatorOrSource: "Cambridge / Graded Readers",
        targetSkill: "reading",
        whyItWorks:
          "Consolida tiempos verbales y vocabulario B2 en contexto natural.",
        activeTask:
          "Lee 3 páginas en inglés marcando 2 contrastes de tiempos verbales (ej. Past Simple vs. Present Perfect).",
      },
      {
        id: "en-s4-news",
        category: "news",
        title: "BBC Learning English & Curso-Ingles.com (#120)",
        creatorOrSource: "bbc.co.uk/learningenglish",
        targetSkill: "reading",
        whyItWorks:
          "Cápsulas de noticias actuales en 6 minutos con vocabulario explicado.",
        activeTask:
          "Resume 1 cápsula de BBC Learning English en 4 frases usando ChatGPT Voice.",
        url: "https://www.bbc.co.uk/learningenglish",
      },
      {
        id: "en-s4-article",
        category: "article",
        title: "Guía 5 Webs Speaking + Rutina Intensiva 5 Habilidades (#208 / #236 / #21)",
        creatorOrSource: "Speak & Improve / Rachel's English / EngVid",
        targetSkill: "speaking",
        whyItWorks:
          "Estructura 30m fonética + vocabulario base + gramática + nativos + SRS.",
        activeTask:
          "Ejecuta 1 bloque de 15 min combinando PlayPhrase.me y Rachel's English.",
        url: "https://www.playphrase.me/",
      },
    ],
    miniDrill: {
      prompt:
        "¿Cuál frase usa correctamente 'did vs. done', símbolos tech y vocabulario B2/C1?",
      options: [
        "I have did a very fast check on user-id_01.",
        "I already got it done and verified the endpoint user hyphen id underscore 01.",
        "I done the check yesterday and it was very clear.",
      ],
      correctIndex: 1,
      explanation:
        "Usa 'done' como participio (nunca sujeto + done ni have + did) y nombra correctamente '-' (hyphen) y '_' (underscore).",
      srsPrompt:
        "Corrige y dicta los símbolos: 'I have did a very important check on /api_v2-test:ok'",
      srsAnswer:
        "I have done (or completed) a critical check on forward slash api underscore v2 hyphen test colon ok.",
    },
    source: "Sección 4.D — ChatGPT Voice 4 Pasos, 5 Webs Speaking, Pelis/Series & Precisión Tech",
  },
];
