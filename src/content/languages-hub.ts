import type { OfficialResource } from "@/types/learning";

export interface WeeklyLanguageSlot {
  dayKey: string;
  day: string;
  language: string;
  flag: string;
  focus: string;
  duration: string;
}

export interface LanguageGuide {
  id: "en" | "de" | "it" | "pt";
  name: string;
  flag: string;
  levelRange: string;
  goal: string;
  linkedTrackId?: string;
  weeklyStructure: Array<{ day: string; activity: string; resources: string }>;
  quickAccess: Array<{ title: string; purpose: string }>;
  commuteGym: string[];
  apps: Array<{ name: string; usage: string; frequency?: string }>;
  websites: OfficialResource[];
  series?: Array<{ level: string; titles: string }>;
  monthlyProgression?: Array<{ months: string; target: string; outcome: string }>;
  weeklyChecklist: Array<{ id: string; label: string }>;
}

export interface PodcastCategory {
  id: string;
  title: string;
  subtitle: string;
  items: Array<{ id: string; title: string; note: string; format: string }>;
}

export interface SelfTalkPhase {
  id: string;
  phase: string;
  objective: string;
  mantras: string[];
  breathingTip?: string;
}

export const MULTILINGUAL_WEEKLY_SCHEDULE: WeeklyLanguageSlot[] = [
  {
    dayKey: "mon",
    day: "Lunes",
    language: "Inglés",
    flag: "🇬🇧",
    focus: "Listening + Speaking",
    duration: "60–90 min",
  },
  {
    dayKey: "tue",
    day: "Martes",
    language: "Alemán",
    flag: "🇩🇪",
    focus: "Listening + Vocabulario",
    duration: "60 min",
  },
  {
    dayKey: "wed",
    day: "Miércoles",
    language: "Italiano",
    flag: "🇮🇹",
    focus: "Serie + Shadowing",
    duration: "60–90 min",
  },
  {
    dayKey: "thu",
    day: "Jueves",
    language: "Portugués",
    flag: "🇧🇷",
    focus: "Podcast + Gramática básica",
    duration: "60 min",
  },
  {
    dayKey: "fri",
    day: "Viernes",
    language: "Inglés",
    flag: "🇬🇧",
    focus: "Escritura + Revisión",
    duration: "60 min",
  },
  {
    dayKey: "sat",
    day: "Sábado",
    language: "Italiano",
    flag: "🇮🇹",
    focus: "Cultura + Vocabulario",
    duration: "60 min",
  },
  {
    dayKey: "sun",
    day: "Domingo",
    language: "Revisión",
    flag: "🌀",
    focus: "Repaso general o descanso",
    duration: "Flexible",
  },
];

export const MULTILINGUAL_TIPS: string[] = [
  "Usa la extensión Language Reactor en YouTube y Netflix.",
  "Practica shadowing con frases útiles (escucha y repite en voz alta).",
  "Aplica la rutina ChatGPT Voice en 4 pasos (Inglés y Alemán): CC activado → roleplay 3–6 min → transcribir → pedir Top 3 errores críticos.",
  "Cambia el idioma del móvil y redes sociales.",
  "Escribe diarios simples en cada idioma.",
  "Prioriza comprensión auditiva durante los primeros meses.",
  "Curiosidades multilingües: aprovecha cognados (ej. ~3.000 cognados en ruso) y canciones estructuradas (francés/italiano/portugués) para mantener la motivación.",
];

export const MULTILINGUAL_MILESTONES: Array<{ id: string; label: string }> = [
  { id: "lang-ms-1", label: "Entender el 70% de una serie sin subtítulos" },
  { id: "lang-ms-2", label: "Escribir 250 palabras sin traductor" },
  { id: "lang-ms-3", label: "Conversar 10 minutos sin trabarse" },
  { id: "lang-ms-4", label: "Resumir un artículo complejo en el idioma meta" },
];

export const LANGUAGE_GUIDES: LanguageGuide[] = [
  {
    id: "en",
    name: "Inglés",
    flag: "🇬🇧",
    levelRange: "A2 → C1",
    goal: "Pasar de nivel A2 a C1 en 8–12 meses trabajando progresivamente listening, speaking, reading, writing y vocabulario avanzado.",
    linkedTrackId: "english-progressive",
    weeklyStructure: [
      { day: "Lunes", activity: "Listening + Vocabulario", resources: "Podcast, YouTube, Anki" },
      { day: "Martes", activity: "Gramática", resources: "Test-English, Duolingo" },
      { day: "Miércoles", activity: "Speaking + Pronunciación", resources: "Shadowing, Elsa Speak, Shorts" },
      { day: "Jueves", activity: "Lectura crítica", resources: "Breaking News English" },
      { day: "Viernes", activity: "Writing estructurado", resources: "ChatGPT, Grammarly" },
      { day: "Sábado", activity: "Refuerzo libre", resources: "Wordwall, EngVid" },
      { day: "Domingo", activity: "Test semanal + revisión", resources: "Test-English, Notas Cornell" },
    ],
    quickAccess: [
      { title: "Podcast EnglishClass101 (A2–B1)", purpose: "Listening" },
      { title: "Podcast BBC 6 Minute English", purpose: "Listening" },
      { title: "Friends (con Language Reactor)", purpose: "Video/Series" },
    ],
    commuteGym: [
      "A2–B1: The English We Speak, Voice of America (Learning English)",
      "B1–B2: 6 Minute English, Luke's English Podcast",
      "B2–C1: TED Talks Daily, The Daily (NYT), Hardcore History",
      "Shadowing ligero con YouTube Shorts subtitulados en inglés",
      "Música con intención en Lyricstraining",
    ],
    apps: [
      { name: "Duolingo", usage: "Gramática y frases básicas", frequency: "10–15 min/día" },
      { name: "Anki / Quizlet", usage: "Vocabulario y phrasal verbs", frequency: "Diario" },
      { name: "Elsa Speak", usage: "Pronunciación y acento", frequency: "2–3x/semana" },
      { name: "HelloTalk", usage: "Chat con nativos", frequency: "2–3x/semana" },
      { name: "BBC Learning English App", usage: "Lecciones breves y noticias", frequency: "2x/semana" },
    ],
    websites: [
      { title: "Test-English", url: "https://www.test-english.com/" },
      { title: "Breaking News English", url: "https://breakingnewsenglish.com/" },
      { title: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish" },
      { title: "EngVid", url: "https://www.engvid.com/" },
      { title: "Curso-Ingles.com", url: "https://www.curso-ingles.com/" },
      { title: "PlayPhrase.me (Frases en cine)", url: "https://www.playphrase.me/" },
      { title: "Cambridge Speak & Improve (Speaking gratis)", url: "https://speakandimprove.com/" },
      { title: "Speechace (Pronunciación)", url: "https://www.speechace.com/" },
      { title: "SmallTalk2Me (Speaking IA)", url: "https://smalltalk2.me/" },
      { title: "Rachel's English (Fonética US)", url: "https://rachelsenglish.com/" },
      { title: "DeepL / Reverso / WordReference / Linguee", url: "https://www.deepl.com/" },
      { title: "Grammarly / ProWritingAid / Thesaurus", url: "https://www.grammarly.com/" },
      { title: "Wordwall", url: "https://wordwall.net/" },
      { title: "Lyricstraining", url: "https://lyricstraining.com/" },
    ],
    series: [
      { level: "A1–A2 (Pelis sin subs)", titles: "Finding Nemo · Friends, Modern Family" },
      { level: "B1 (Pelis & Series)", titles: "Forrest Gump · Brooklyn 99, The Office, Big Mouth" },
      { level: "B2–C1 (Pelis & Series)", titles: "The Intern · Sense8, Suits, The Crown, Sherlock" },
    ],
    monthlyProgression: [
      { months: "Mes 1–2", target: "A2 → B1", outcome: "Conversaciones básicas + vocabulario útil" },
      { months: "Mes 3–4", target: "Consolidar B1", outcome: "Entender series con subtítulos" },
      { months: "Mes 5–6", target: "Llegar a B2", outcome: "Emails formales y noticias complejas" },
      { months: "Mes 7–9", target: "B2+ → Pre-C1", outcome: "Discusiones profundas + fluidez oral" },
      { months: "Mes 10–12", target: "C1 afianzado", outcome: "Entender humor, matices y slang" },
    ],
    weeklyChecklist: [
      { id: "en-wk-1", label: "Redactar 1 texto (email, ensayo u opinión)" },
      { id: "en-wk-2", label: "Escuchar 3 audios o episodios de podcast" },
      { id: "en-wk-3", label: "Hacer 1 test de gramática / listening" },
      { id: "en-wk-4", label: "Completar 1 sesión de shadowing" },
      { id: "en-wk-5", label: "Practicar 10 nuevas expresiones con uso real" },
      { id: "en-wk-6", label: "Revisar el vocabulario aprendido de la semana" },
    ],
  },
  {
    id: "de",
    name: "Alemán",
    flag: "🇩🇪",
    levelRange: "A1 → B1",
    goal: "Construir base auditiva, vocabulario de alta frecuencia y estructuras fundamentales en paralelo a la ruta Mastery de Alemán.",
    linkedTrackId: "german-progressive",
    weeklyStructure: [
      { day: "Martes (Bloque principal)", activity: "Listening + Vocabulario", resources: "Coffee Break German, Slow German, Anki" },
      { day: "Domingo (Repaso)", activity: "Consolidación + SRS", resources: "Easy German Podcast, Track Alemán Mastery" },
    ],
    quickAccess: [
      { title: "Slow German Podcast for Beginners (A1–B1)", purpose: "Listening" },
      { title: "Coffee Break German (A1–B1)", purpose: "Listening" },
      { title: "Easy German Podcast / News in Slow German (Intermedio)", purpose: "Listening" },
    ],
    commuteGym: [
      "Coffee Break German en trayectos cortos (15–20 min)",
      "Slow German Podcast for Beginners para ritmo pausado",
      "Easy German para exposición a alemán cotidiano",
      "Creadores/podcasts: Radi Alemán, Alemán con Antonia, Crónicas Germánicas y Ger_dasc",
    ],
    apps: [
      { name: "Anki", usage: "Sustantivos siempre con artículo (der/die/das) y plural", frequency: "Diario" },
      { name: "DW Learn German (Nicos Weg A1–B1)", usage: "Curso estructurado gratuito A1–B1", frequency: "2x/semana" },
      { name: "App VHS Deutsch (VHS Lernportal)", usage: "Cursos oficiales certificados del gobierno alemán", frequency: "2–3x/semana" },
      { name: "ChatGPT Voice (Rutina 4 pasos)", usage: "Roleplay oral 3–5 min + Top 3 errores de casos/V2", frequency: "2x/semana" },
    ],
    websites: [
      { title: "DW Deutsch Lernen (A1–B1 Gratis)", url: "https://learngerman.dw.com/" },
      { title: "VHS Lernportal — Cursos Gobierno Alemán", url: "https://www.vhs-lernportal.de/" },
      { title: "Alemán con Chris", url: "https://alemanconchris.com/" },
      { title: "Vida en Alemania (Guías & Recursos)", url: "https://vidaenalemania.com/" },
      { title: "Easy German", url: "https://www.easygerman.org/" },
    ],
    series: [
      { level: "Libros indispensables (A1–B1)", titles: "Programm Gramática Alemana · Programm Ejercicios · Diccionario visual PONS · Alemán palabra por palabra" },
    ],
    weeklyChecklist: [
      { id: "de-wk-1", label: "Escuchar 2 episodios (Coffee Break / Slow German)" },
      { id: "de-wk-2", label: "Memorizar 15 palabras nuevas con género y plural" },
      { id: "de-wk-3", label: "Completar 1 sesión en la Ruta Alemán de Mastery Hub" },
    ],
  },
  {
    id: "it",
    name: "Italiano",
    flag: "🇮🇹",
    levelRange: "A0 → B1",
    goal: "Aprender italiano desde cero y alcanzar nivel B1 funcional en 6–8 meses mediante series, shadowing y escucha diaria.",
    linkedTrackId: "italian-progressive",
    weeklyStructure: [
      { day: "Lunes", activity: "Vocabulario + frases clave", resources: "Duolingo, Memrise, Anki" },
      { day: "Martes", activity: "Gramática ligera", resources: "Italiano Automatico, One World Italiano" },
      { day: "Miércoles", activity: "Listening + repetición", resources: "Podcast Italiano, Slow Italian" },
      { day: "Jueves", activity: "Lectura simple", resources: "Easy Italian, Rai News Facile" },
      { day: "Viernes", activity: "Speaking improvisado", resources: "Repetir frente al espejo, grabarte" },
      { day: "Sábado", activity: "Serie corta / juego", resources: "RaiPlay series, Wordwall" },
      { day: "Domingo", activity: "Mini test de repaso", resources: "One World Italiano ejercicios" },
    ],
    quickAccess: [
      { title: "IG @parla_con_tutti (Italiano REAL / LECCIONES)", purpose: "Micro-lecciones" },
      { title: "Un medico in famiglia & I Cesaroni (A2–B1)", purpose: "Video/Series" },
      { title: "Il Commissario Montalbano, Mare Fuori & Suburra (B1–B2)", purpose: "Video/Series" },
      { title: "Serie Incastrati & Summertime (Netflix)", purpose: "Video/Series" },
    ],
    commuteGym: [
      "Podcasts: Podcast Italiano (principianti), Con Parole Nostre",
      "Música: Måneskin, Eros Ramazzotti, Laura Pausini",
      "Shorts de YouTube: Italiano Automatico Shorts",
    ],
    apps: [
      { name: "Duolingo", usage: "Vocabulario y práctica diaria" },
      { name: "Anki (mazo A1)", usage: "Repaso espaciado" },
      { name: "Tandem", usage: "Chat con nativos" },
      { name: "One World Italiano App", usage: "Gramática y ejercicios" },
    ],
    websites: [
      { title: "Italiano Automatico", url: "https://www.italianoautomatico.com/" },
      { title: "One World Italiano", url: "https://www.oneworlditaliano.com/" },
      { title: "Easy Italian", url: "https://www.easyitalian.org/" },
      { title: "RaiPlay", url: "https://www.raiplay.it/" },
      { title: "@parla_con_tutti — Italiano REAL & Series", url: "https://www.instagram.com/p/C2-kZ3OL1Mh/" },
    ],
    series: [
      { level: "A1–A2 (Cotidiano)", titles: "Un medico in famiglia · I Cesaroni · Summertime" },
      { level: "B1–B2 (Inmersión real)", titles: "Il Commissario Montalbano · Mare Fuori · Suburra · Incastrati" },
    ],
    weeklyChecklist: [
      { id: "it-wk-1", label: "Aprender 15–20 palabras nuevas" },
      { id: "it-wk-2", label: "Escuchar 2 podcasts en italiano" },
      { id: "it-wk-3", label: "Leer 2 noticias o textos simples" },
      { id: "it-wk-4", label: "1 día de práctica oral (hablar solo / shadowing)" },
      { id: "it-wk-5", label: "Mini test en One World o Easy Italian" },
    ],
  },
  {
    id: "pt",
    name: "Portugués",
    flag: "🇧🇷",
    levelRange: "A0 → B1",
    goal: "Alcanzar nivel B1 en portugués en 6–8 meses con énfasis en comprensión oral y conversación básica.",
    weeklyStructure: [
      { day: "Lunes", activity: "Vocabulario inicial", resources: "Duolingo, Anki, Quizlet" },
      { day: "Martes", activity: "Gramática + frases útiles", resources: "Practice Portuguese, Falando Nisso" },
      { day: "Miércoles", activity: "Podcast + Shadowing", resources: "PortuguesePod101, Falar Português" },
      { day: "Jueves", activity: "Lectura ligera", resources: "Nível Fácil (g1.globo), histórias curtas" },
      { day: "Viernes", activity: "Speaking en voz alta", resources: "Grabar frases y diálogos simulados" },
      { day: "Sábado", activity: "Video + repetición", resources: "YouTube: Português com Letícia, Wordwall" },
      { day: "Domingo", activity: "Revisión + prueba rápida", resources: "PracticePortuguese — Quick Quiz" },
    ],
    quickAccess: [
      { title: "Podcasts de PracticePortuguese (A1–A2)", purpose: "Listening" },
      { title: "Fala Gringo Podcast", purpose: "Listening" },
    ],
    commuteGym: [
      "Podcasts: Practice Portuguese (beginners mode), Fala Gringo",
      "Música: Anitta, Tribalistas, Gilberto Gil, Bossa Nova",
      "Shadowing de 1–2 frases escuchadas en repetición",
    ],
    apps: [
      { name: "Duolingo", usage: "Vocabulario y frases base" },
      { name: "Anki (mazo PT-BR)", usage: "Vocabulario esencial" },
      { name: "Elsa Speak (PT-BR)", usage: "Pronunciación" },
      { name: "Italki / Tandem", usage: "Conversación con nativos" },
    ],
    websites: [
      { title: "Practice Portuguese", url: "https://www.practiceportuguese.com/" },
      { title: "Falando Nisso", url: "https://falandonisso.com.br/" },
      { title: "PortuguesePod101", url: "https://www.portuguesepod101.com/" },
      { title: "G1 Globo", url: "https://g1.globo.com/" },
    ],
    weeklyChecklist: [
      { id: "pt-wk-1", label: "Memorizar 20 palabras nuevas" },
      { id: "pt-wk-2", label: "Escuchar 2 podcasts en portugués" },
      { id: "pt-wk-3", label: "Leer 2 textos o noticias" },
      { id: "pt-wk-4", label: "Repetir en voz alta durante 15 minutos" },
      { id: "pt-wk-5", label: "Tomar mini test en PracticePortuguese" },
    ],
  },
];

export const PODCAST_LIBRARY: PodcastCategory[] = [
  {
    id: "pod-learn",
    title: "Cuando quieras aprender algo útil",
    subtitle: "Episodios de 10–30 min ideales para trayectos",
    items: [
      {
        id: "pod-cafe-java",
        title: "Café con Java",
        note: "Podcast latino sobre programación y QA, ligero pero técnico.",
        format: "Podcast",
      },
      {
        id: "pod-aprende-qa",
        title: "Aprende Automatización QA",
        note: "Episodios cortos en Spotify y YouTube sobre automatización.",
        format: "Spotify / YouTube",
      },
      {
        id: "pod-datafuturology",
        title: "DataFuturology",
        note: "IA, datos y automatización aplicada.",
        format: "Podcast",
      },
      {
        id: "pod-kaizen",
        title: "Kaizen con Jaime Rodríguez",
        note: "Desarrollo personal práctico, sin humo.",
        format: "Podcast",
      },
    ],
  },
  {
    id: "pod-disconnect",
    title: "Cuando quieras desconectar y reírte",
    subtitle: "Descanso mental y humor cotidiano",
    items: [
      {
        id: "pod-dudas",
        title: "Se Regalan Dudas",
        note: "Charlas cotidianas con humor y reflexión.",
        format: "Podcast",
      },
      {
        id: "pod-leyendas",
        title: "Leyendas Legendarias",
        note: "Humor negro e historias insólitas.",
        format: "Podcast",
      },
      {
        id: "pod-notienenombre",
        title: "No Tiene Nombre",
        note: "Stand-up y conversaciones divertidas.",
        format: "Podcast",
      },
    ],
  },
  {
    id: "pod-calm",
    title: "Para gestionar ansiedad o rabia",
    subtitle: "Regulación emocional y foco sereno",
    items: [
      {
        id: "pod-calm-app",
        title: "Calm App",
        note: "Meditaciones guiadas cortas.",
        format: "App",
      },
      {
        id: "pod-mindfulness-es",
        title: "Meditación para gente ocupada — Mindfulness en español",
        note: "Sesiones gratuitas en Spotify.",
        format: "Spotify",
      },
      {
        id: "pod-lofi",
        title: "LoFi Chill Beats",
        note: "Playlist en Spotify para despeje mental.",
        format: "Playlist",
      },
      {
        id: "pod-paz-interior",
        title: "Paz Interior",
        note: "Playlist de relajación para respirar profundo en medio del caos.",
        format: "Playlist",
      },
    ],
  },
  {
    id: "pod-motivate",
    title: "Para motivarte antes del trabajo",
    subtitle: "Enfoque, mentalidad y audiolibros cortos",
    items: [
      {
        id: "pod-mindset-mentor",
        title: "The Mindset Mentor",
        note: "En inglés claro y accesible — doble beneficio (mentalidad + listening).",
        format: "Podcast (EN)",
      },
      {
        id: "pod-mentores",
        title: "Mentores en Línea",
        note: "Motivación y negocios en español.",
        format: "Podcast",
      },
      {
        id: "pod-atomic-habits",
        title: "Hábitos Atómicos (Audiolibro)",
        note: "Capítulos de 10–15 min altamente aplicables.",
        format: "Audiolibro",
      },
      {
        id: "pod-subtle-art",
        title: "El Sutil Arte de que (casi todo) te Importe un Carajo",
        note: "Para soltar frustraciones y enfocar la energía.",
        format: "Audiolibro",
      },
    ],
  },
];

export const SELF_TALK_PHASES: SelfTalkPhase[] = [
  {
    id: "st-before",
    phase: "Antes de la oficina",
    objective: "Bajar la anticipación negativa.",
    mantras: [
      "“Voy a cumplir, no a demostrar nada.”",
      "“Este día no define mi carrera.”",
      "“Tengo un plan B y estoy avanzando en él.”",
      "“Esto es temporal, lo importante es lo que estoy construyendo afuera.”",
    ],
  },
  {
    id: "st-during",
    phase: "Durante la oficina",
    objective: "No engancharse con pensamientos intrusivos.",
    mantras: [
      "“Respiro, respondo, y sigo.”",
      "“Cumplo el requisito y regreso a mi camino.”",
      "“Lo que digan otros no cambia lo que yo valgo.”",
      "“Esto es solo una reunión más, nada más.”",
    ],
    breathingTip:
      "Cuando sientas que la ansiedad sube: respira 4-2-6 (inhala 4s, sostén 2s, exhala 6s) y repite en silencio una de estas frases.",
  },
  {
    id: "st-after",
    phase: "Después de la oficina",
    objective: "Cerrar el ciclo de estrés y recuperar energía.",
    mantras: [
      "“Ya terminó, ahora recupero mi energía.”",
      "“Hoy avancé, aunque sea un poco, en mi plan mayor.”",
      "“Cada día que pasa estoy más cerca de estar donde quiero.”",
      "“No me define un lugar físico, me define lo que estoy construyendo.”",
    ],
  },
];
