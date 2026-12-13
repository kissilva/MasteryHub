export interface LeadershipResourceItem {
  id: string;
  label: string;
  authorOrDetail?: string;
  url?: string;
}

export interface LeadershipCompetency {
  id: string;
  number: number;
  title: string;
  objective: string;
  accent: "emerald" | "sky" | "amber" | "violet" | "rose";
  books: LeadershipResourceItem[];
  movies: LeadershipResourceItem[];
  tedTalks: LeadershipResourceItem[];
  microActions: LeadershipResourceItem[];
}

export const LEADERSHIP_PURPOSE =
  "Plan de crecimiento personal y profesional basado en las 5 competencias emocionales, cognitivas, comunicativas, creativas y de liderazgo (deduplicado desde las Guías de Desarrollo).";

export const LEADERSHIP_INTEGRATION_HABITS: string[] = [
  "Usa estas competencias como temas mensuales para trabajar en ti y en tu entorno familiar.",
  "Vincula películas y libros como actividades compartidas.",
  "Repite frases clave de cada competencia como mantras diarios.",
  "Reflexiona cada domingo: ¿Qué competencia apliqué esta semana? ¿Cuál quiero fortalecer?",
];

export const LEADERSHIP_COMPETENCIES: LeadershipCompetency[] = [
  {
    id: "comp-eq",
    number: 1,
    title: "Inteligencia Emocional",
    objective:
      "Procesar e integrar pensamientos y emociones para tomar decisiones constructivas.",
    accent: "emerald",
    books: [
      {
        id: "eq-b1",
        label: "La práctica de la inteligencia emocional",
        authorOrDetail: "Daniel Goleman",
      },
      {
        id: "eq-b2",
        label: "Inteligencia emocional",
        authorOrDetail: "Daniel Goleman",
      },
      {
        id: "eq-b3",
        label: "Guía HBR de Inteligencia Emocional",
        authorOrDetail: "Annie McKee et al.",
      },
    ],
    movies: [
      { id: "eq-m1", label: "Del revés (Inside Out)" },
      { id: "eq-m2", label: "Steve Jobs" },
      { id: "eq-m3", label: "Mejor imposible" },
    ],
    tedTalks: [
      {
        id: "eq-t1",
        label: "6 pasos para mejorar tu inteligencia emocional (TED)",
        url: "https://www.ted.com/talks/ramona_hacker_6_steps_to_improve_your_emotional_intelligence",
      },
      {
        id: "eq-t2",
        label: "Daniel Goleman — Charla TED",
        url: "https://www.youtube.com/watch?v=6IhuTOYCg-A",
      },
    ],
    microActions: [
      { id: "eq-a1", label: "Llevar un diario breve de emociones" },
      { id: "eq-a2", label: 'Visualización guiada "Soy hogar, soy presencia"' },
      { id: "eq-a3", label: "Revisar decisiones tomadas bajo presión" },
    ],
  },
  {
    id: "comp-flex",
    number: 2,
    title: "Flexibilidad Cognitiva",
    objective: "Adaptarse a cambios y situaciones inesperadas con creatividad.",
    accent: "sky",
    books: [
      {
        id: "fl-b1",
        label: "El hombre en busca de sentido",
        authorOrDetail: "Viktor Frankl",
      },
      {
        id: "fl-b2",
        label: "Quién se ha llevado mi queso",
        authorOrDetail: "Spencer Johnson",
      },
      {
        id: "fl-b3",
        label: "Adapt",
        authorOrDetail: "Tim Harford",
      },
    ],
    movies: [
      { id: "fl-m1", label: "Las uvas de la ira" },
      { id: "fl-m2", label: "El cambio", authorOrDetail: "Wayne Dyer" },
    ],
    tedTalks: [
      {
        id: "fl-t1",
        label: "Carol Dweck — El poder de creer que se puede mejorar (TED)",
        url: "https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve",
      },
    ],
    microActions: [
      {
        id: "fl-a1",
        label: "Alterar la rutina diaria (ruta diferente, hábito distinto)",
      },
      { id: "fl-a2", label: "Enseñar un concepto nuevo a otra persona" },
      {
        id: "fl-a3",
        label: "Conversar activamente con personas con puntos de vista distintos",
      },
    ],
  },
  {
    id: "comp-comm",
    number: 3,
    title: "Comunicación",
    objective: "Escuchar activamente y expresarse con asertividad.",
    accent: "amber",
    books: [
      { id: "co-b1", label: "Just Listen", authorOrDetail: "Mark Goulston" },
      {
        id: "co-b2",
        label: "La comunicación, clave de la productividad",
        authorOrDetail: "Roger D'Aprix",
      },
      { id: "co-b3", label: "Hablar en público", authorOrDetail: "Badós" },
    ],
    movies: [
      { id: "co-m1", label: "El discurso del rey" },
      { id: "co-m2", label: "Un domingo cualquiera" },
    ],
    tedTalks: [
      {
        id: "co-t1",
        label: "Julian Treasure — Cómo hablar para que la gente quiera escucharte (TED)",
        url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
      },
    ],
    microActions: [
      {
        id: "co-a1",
        label: "Practicar escucha activa consciente con pareja, familia o colega",
      },
      {
        id: "co-a2",
        label: "Grabar audios y revisar expresividad, pausas y tono",
      },
      { id: "co-a3", label: "Hacer preguntas abiertas antes de opinar" },
    ],
  },
  {
    id: "comp-creative",
    number: 4,
    title: "Confianza Creativa",
    objective: "Diseñar nuevas ideas y atreverse a ejecutarlas.",
    accent: "violet",
    books: [
      {
        id: "cc-b1",
        label: "Creative Confidence",
        authorOrDetail: "Tom y David Kelley",
      },
      {
        id: "cc-b2",
        label: "Las diez caras de la innovación",
        authorOrDetail: "Tom Kelley",
      },
    ],
    movies: [
      { id: "cc-m1", label: "Inception" },
      { id: "cc-m2", label: "Los inventores" },
    ],
    tedTalks: [
      {
        id: "cc-t1",
        label: "David Kelley — Cómo construir confianza creativa (TED)",
        url: "https://www.ted.com/talks/david_kelley_how_to_build_your_creative_confidence",
      },
    ],
    microActions: [
      { id: "cc-a1", label: 'Mantener un diario de ideas "locas y posibles"' },
      { id: "cc-a2", label: "Probar soluciones distintas en tareas cotidianas" },
      { id: "cc-a3", label: "Compartir prototipos o ideas sin esperar perfección" },
    ],
  },
  {
    id: "comp-lead",
    number: 5,
    title: "Liderazgo en Contexto",
    objective: "Inspirar y conectar a equipos con un propósito.",
    accent: "rose",
    books: [
      { id: "ld-b1", label: "El líder resonante", authorOrDetail: "Daniel Goleman" },
      { id: "ld-b2", label: "Liderazgo conectado", authorOrDetail: "Simon Hayward" },
      {
        id: "ld-b3",
        label: "La mente del líder",
        authorOrDetail: "Rasmus Hougaard & Jacqueline Carter",
      },
    ],
    movies: [
      { id: "ld-m1", label: "El club de los poetas muertos" },
      { id: "ld-m2", label: "Mulan" },
    ],
    tedTalks: [
      {
        id: "ld-t1",
        label: "Jim Hemerling — 5 formas de liderar en una era de cambio (TED)",
        url: "https://www.ted.com/talks/jim_hemerling_5_ways_to_lead_in_an_era_of_constant_change",
      },
    ],
    microActions: [
      { id: "ld-a1", label: "Inspirar con el ejemplo en casa y en el trabajo" },
      { id: "ld-a2", label: "Dar feedback equilibrado (4 positivos, 1 mejora)" },
      { id: "ld-a3", label: "Practicar cercanía y vulnerabilidad auténtica con tu equipo" },
    ],
  },
];
