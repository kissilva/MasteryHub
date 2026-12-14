export interface HistoryGuideItem {
  title: string;
  author: string;
  format: string;
  bookExternalId?: string;
  stage: "entrada" | "agil" | "profundizacion" | "opcional";
  note: string;
}

export interface HistoryGuideSection {
  id: string;
  title: string;
  subtitle: string;
  items: HistoryGuideItem[];
}

export interface ParentingBlock {
  blockNumber: number;
  title: string;
  reading: string;
  practice: string;
}

export interface ParentingGuideResource {
  label: string;
  url: string;
  description: string;
}

export interface RescuedIdeaSection {
  id: string;
  title: string;
  context: string;
  tips: Array<{ title: string; detail: string }>;
}

export const HABITO_SOSTENIBLE_GUIDE = {
  title: "Ritmo sostenible de lectura («Entre páginas»)",
  maxActiveBooks: 2,
  defaultSessionMinutes: 15,
  weeklySuggestedMinutes: 75,
  slots: [
    {
      slot: 1,
      name: "Puesto 1 · Disfrute / Historia",
      cadence: "Lunes, miércoles y viernes · 15 min",
      rule: "Narrativa, fantasía o historia de Colombia y del mundo. Si tras 3 sesiones no apetece volver, cambia sin culpa.",
    },
    {
      slot: 2,
      name: "Puesto 2 · Aprendizaje práctico / Crianza",
      cadence: "Martes y jueves · 15 min",
      rule: "Retoma desde el último párrafo leído. Anota una sola idea útil sin convertir cada sesión en una obligación.",
    },
  ],
  principles: [
    "Máximo 2 lecturas activas a la vez: la cola avanza cuando terminas o cambias de libro, sin fechas límite.",
    "Ninguna sesión perdida genera deuda: hoy cuenta desde cero con 15 minutos reales.",
    "Antes de leer, móvil fuera de alcance; al cerrar, escribe una frase corta para retomar la próxima vez.",
    "Sábados y domingos son opcionales (base sugerida: 75 min semanales; 105 min con 7 sesiones).",
  ],
} as const;

export const HISTORIA_COLOMBIA_MUNDO_GUIDE: HistoryGuideSection[] = [
  {
    id: "colombia",
    title: "Ruta de Historia de Colombia",
    subtitle:
      "Investigación periodística, microhistoria y síntesis académicas ya catalogadas en tu biblioteca.",
    items: [
      {
        title: "Guerras recicladas",
        author: "María Teresa Ronderos",
        format: "PDF",
        bookExternalId:
          "2f7e19f9c3711a5fed56ed64fb6148c6a9ad664731fa851d1bfc377e3ac7e3a8",
        stage: "entrada",
        note: "Punto de entrada inmediato (retomar): investigación periodística e histórica rigurosa en bloques de 15 min sin volver al inicio.",
      },
      {
        title: "Colombia: preguntas y respuestas sobre su pasado y su presente",
        author: "Diana Bonnett, Michael J. LaRosa y Mauricio Nieto",
        format: "PDF",
        bookExternalId:
          "72de6aade95ce52bf77a1c056928176d60cf9f557ab685df0e364d4122db7132",
        stage: "agil",
        note: "Capítulos breves en formato pregunta-respuesta; cada pregunta encaja en una sesión de 15 minutos.",
      },
      {
        title:
          "Historia de Colombia y sus oligarquías (Cap. V: La desgraciada Patria Boba)",
        author: "Antonio Caballero",
        format: "PDF",
        bookExternalId:
          "58295b68c43977cf1ec653ae7fea9a836cb7b45abfd73b89ffad56d27486f3b4",
        stage: "agil",
        note: "Ensayo histórico ilustrado e irónico (23 págs.) ideal para terminar en 1 o 2 sesiones.",
      },
      {
        title: "Los bolcheviques del Líbano",
        author: "Gonzalo Sánchez G.",
        format: "PDF",
        bookExternalId:
          "59c35e3e465bb729d0e2dddd312fb516f8c919cec6bb461360ccb2d4c7cd4a6f",
        stage: "agil",
        note: "Microhistoria clásica sobre la insurrección de 1929 en el Tolima y violencia temprana del siglo XX.",
      },
      {
        title: "Colombia: una nación a pesar de sí misma",
        author: "David Bushnell",
        format: "PDF",
        bookExternalId:
          "3c8ce98db8703c90febc81a2aae425dd18bdac837d3c1483e81b3a9a1a7cef40",
        stage: "profundizacion",
        note: "Síntesis académica de referencia para consultar por etapas históricas.",
      },
      {
        title:
          "Las guerrillas de Colombia: una historia desde los orígenes hasta los confines",
        author: "Darío Villamizar",
        format: "PDF",
        bookExternalId:
          "b8cc270afbcdee0264a6fadac3cbf23181f893d7e6c50cd965d88200f8368837",
        stage: "profundizacion",
        note: "Obra de referencia (Debate, 2017) para consulta por periodos.",
      },
      {
        title: "A las puertas del Ubérrimo",
        author: "Iván Cepeda y Jorge Rojas",
        format: "PDF",
        bookExternalId:
          "5ddb41132217f8f1e78ef006a35fc6696059c12b635f35f80ce31d2c53cd41a2",
        stage: "profundizacion",
        note: "Periodismo investigativo documentado que dialoga con Guerras recicladas.",
      },
      {
        title: "Los años del tropel / El olvido que seremos / La bruja",
        author: "Alfredo Molano · Héctor Abad Faciolince · Germán Castro Caycedo",
        format: "Por conseguir",
        bookExternalId: "guardado-50",
        stage: "opcional",
        note: "Guardados de redes de alta afinidad; candidatos para más adelante sin compra obligatoria.",
      },
    ],
  },
  {
    id: "mundo",
    title: "Ruta de Historia Mundial y Memoria del Siglo XX",
    subtitle:
      "Historia narrativa, testimonios primarios y ensayos de contraste para ampliar el mapa global.",
    items: [
      {
        title: "Atrapados en la Revolución rusa, 1917",
        author: "Helen Rappaport",
        format: "PDF",
        bookExternalId:
          "e80a5025377525ed5112717ea5c6b0135d1bdcf41e3d259051d70ea8b84e4a98",
        stage: "entrada",
        note: "Punto de entrada narrativo: diarios, cartas y crónicas de testigos extranjeros en Petrogrado.",
      },
      {
        title: "Si esto es un hombre",
        author: "Primo Levi",
        format: "EPUB",
        bookExternalId:
          "9bdb3520b8acb36485a1db729f78d47c49754a829e28c2d5f0dc358708768910",
        stage: "entrada",
        note: "Testimonio primario fundamental conectado con tu disfrute previo de El tatuador de Auschwitz (ya lo tienes en EPUB).",
      },
      {
        title: "Auschwitz: última parada",
        author: "Eddy de Wind",
        format: "EPUB",
        bookExternalId:
          "d4242ad2bf343f7e07e85084b3cd090f98fdbd57ecc7c0b71b7a001fdd42b718",
        stage: "agil",
        note: "Testimonio directo de superviviente en formato EPUB ideal para Kindle.",
      },
      {
        title: "Así fue Auschwitz",
        author: "Primo Levi & Leonardo De Benedetti",
        format: "EPUB",
        bookExternalId:
          "33c705ac9faa0aac6bb78f22d2fa0a76c0a4783dd5689d8bda7609bae7592120",
        stage: "agil",
        note: "Informes históricos y médicos (1945–1986) adecuados para lectura modular.",
      },
      {
        title: "Las venas abiertas de América Latina",
        author: "Eduardo Galeano",
        format: "PDF",
        bookExternalId:
          "f272a7797f71b86a229e8c25595e5ba45cb6378903c2d945f4a258e1901a1df3",
        stage: "profundizacion",
        note: "Ensayo político-histórico clásico (ya está en tu biblioteca digital, no comprar).",
      },
      {
        title: "Diario del Che en Bolivia",
        author: "Ernesto Guevara",
        format: "PDF",
        bookExternalId:
          "ee335bb74a0d3dd22be8eb752e3651378706278b2e82c5799e4b7bdf7ded98be",
        stage: "profundizacion",
        note: "Fuente primaria renombrada y verificada en disco el 2026-12-01.",
      },
      {
        title: "Breve historia del mundo (ampliación opcional)",
        author: "Ernst H. Gombrich",
        format: "Por conseguir",
        stage: "opcional",
        note: "Mapa global accesible fuera del siglo XX europeo; opcional en español o inglés.",
      },
      {
        title: "Goražde (Joe Sacco) y Hierba (Keum Suk Gendry-Kim)",
        author: "Joe Sacco · Keum Suk Gendry-Kim",
        format: "Por conseguir",
        bookExternalId: "guardado-21",
        stage: "opcional",
        note: "Puentes entre narración gráfica y memoria histórica mundial en tus guardados.",
      },
    ],
  },
];

export const CRIANZA_GUIDE = {
  title: "Crianza y familia: ruta en seis bloques",
  subtitle:
    "Etapa de referencia: 21 meses (desarrollo, emociones, límites, comunicación, juego, autonomía, alimentación y sueño). Sincronizada con Núcleo Familiar vía mastery.parenting_reading_view.",
  disclaimer:
    "Este recorrido organiza tu lectura: no es un calendario de hitos obligatorios ni sustituye orientación pediátrica. Dos ratos de 15–20 min por semana y un solo cambio familiar a la vez son suficientes.",
  blocks: [
    {
      blockNumber: 1,
      title: "Comprender la etapa",
      reading:
        "Introducción y cap. 1 de El cerebro del niño; referencias CDC de 18 meses y 2 años.",
      practice:
        "Anotar qué disfruta, cómo se comunica y cuándo necesita más ayuda. Usar las listas como orientación, no como examen.",
    },
    {
      blockNumber: 2,
      title: "Emociones y rabietas",
      reading:
        "Caps. 2–3 de El cerebro del niño y cap. 3 de Disciplina sin lágrimas.",
      practice:
        "Observar cansancio y hambre. Durante la frustración, priorizar seguridad, presencia y pocas palabras; dejar explicaciones extensas para después.",
    },
    {
      blockNumber: 3,
      title: "Límites y convivencia",
      reading:
        "Caps. 1 y 4 de Disciplina sin lágrimas; orientación de disciplina de la AAP.",
      practice:
        "Acordar pocas reglas claras entre cuidadores. Mostrar la alternativa permitida y reconocerla cuando ocurra; evitar gritos, golpes y humillaciones.",
    },
    {
      blockNumber: 4,
      title: "Comunicación y juego",
      reading: "Caps. 4–6 de El cerebro del niño; actividades CDC.",
      practice:
        "Mirar cuentos juntos, nombrar imágenes, ampliar lo que dice y jugar por turnos siguiendo su interés.",
    },
    {
      blockNumber: 5,
      title: "Autonomía y comidas",
      reading:
        "Actividades CDC de 18 meses y 2 años; nota para cuidadores de Disciplina sin lágrimas.",
      practice:
        "Dar oportunidades supervisadas para usar cuchara, colaborar al vestirse o guardar juguetes. Ofrecer dos opciones sencillas y comidas predecibles sin presionar.",
    },
    {
      blockNumber: 6,
      title: "Sueño y rutinas familiares",
      reading:
        "Guía NHS sobre sueño; Duérmete, niño solo como contraste opcional.",
      practice:
        "Registrar siestas y horarios varios días. Elegir una rutina tranquila y consistente; no cambiar varias cosas a la vez.",
    },
  ] satisfies ParentingBlock[],
  dailyTools: [
    {
      label: "Para una transición",
      tip: "Ofrecer dos opciones posibles y seguras (por ejemplo, escoger entre dos camisetas).",
    },
    {
      label: "Para comunicar",
      tip: "Si dice una palabra, responder ampliándola en una frase corta sin exigir que la repita.",
    },
    {
      label: "Para un límite",
      tip: "Decir brevemente qué sí se puede hacer y mostrar una alternativa segura («La pelota se lanza aquí»).",
    },
  ],
  externalReferences: [
    {
      label: "CDC · Hitos y actividades 18 meses",
      url: "https://www.cdc.gov/act-early/milestones/18-months.html",
      description: "Referencia gratuita de comunicación, juego y desarrollo.",
    },
    {
      label: "CDC · Hitos y actividades 2 años",
      url: "https://www.cdc.gov/act-early/milestones/2-years.html",
      description: "Mirada hacia la siguiente etapa (sin exigencias adelantadas).",
    },
    {
      label: "AAP · Orientación de disciplina positiva",
      url: "https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/Disciplining-Your-Child.aspx",
      description: "Límites respetuosos basados en evidencia pediátrica.",
    },
    {
      label: "NHS · Sueño en niños pequeños",
      url: "https://www.nhs.uk/baby/health/sleep-and-young-children/",
      description: "Guía sanitaria gratuita para contrastar rutinas de sueño.",
    },
  ] satisfies ParentingGuideResource[],
} as const;

export const IDEAS_RESCATADAS_GUIDE = {
  updatedAt: "2026-12-01",
  summary:
    "Antes de depurar 52 archivos de baja afinidad o pseudociencia en /Volumes/Libros (conservando intacto Hitler en Colombia), se condensaron las pocas ideas prácticas y sensatas — limpias de relleno, PNL o fórmulas manipuladoras.",
  sections: [
    {
      id: "oratoria",
      title: "1. Comunicación, presentaciones y oratoria",
      context:
        "Principios prácticos rescatados sin el envoltorio comercial de «neuro-ventas».",
      tips: [
        {
          title: "Regla del mensaje único",
          detail:
            "Antes de preparar diapositivas, define en una sola frase qué quieres que la audiencia recuerde o decida al terminar.",
        },
        {
          title: "Diapositivas como apoyo visual, no teleprompter",
          detail:
            "Una idea por lámina, poco texto y contraste claro para que la atención esté en tu explicación.",
        },
        {
          title: "Ritmo de voz y pausas",
          detail:
            "Variar el tono y hacer pausas breves tras una idea importante da tiempo para procesarla y transmite seguridad.",
        },
        {
          title: "Control del tiempo",
          detail:
            "Respeta el bloque pactado; terminar 2 minutos antes deja mejor impresión que extenderse 10 minutos.",
        },
        {
          title: "Interacción real",
          detail:
            "Una pregunta concreta conectada con un problema real mantiene la atención mejor que un monólogo técnico.",
        },
      ],
    },
    {
      id: "escucha",
      title: "2. Lenguaje no verbal y escucha cotidiana",
      context:
        "Filtrando todo enfoque manipulador, lo útil para conversaciones laborales y personales:",
      tips: [
        {
          title: "Coherencia entre postura y escucha",
          detail:
            "Orientar el cuerpo hacia quien habla, mantener contacto visual natural y asentir brevemente transmite interés genuino.",
        },
        {
          title: "Preguntas abiertas en lugar de interrogatorio",
          detail:
            "Cambiar «¿Te gustó?» por «¿Qué fue lo que más te llamó la atención?» genera diálogo fluido sin esfuerzo.",
        },
        {
          title: "Humor ligero y autocrítico",
          detail:
            "No tomarse demasiado en serio relaja tensiones mucho mejor que intentar impresionar.",
        },
      ],
    },
    {
      id: "habitos",
      title: "3. Hábitos, autodisciplina y diálogo interno",
      context:
        "Ideas alineadas con la psicología cognitivo-conductual seria, descartando pensamiento mágico y PNL:",
      tips: [
        {
          title: "Autodisciplina por diseño del entorno",
          detail:
            "Reduce la fricción de lo que quieres hacer (Kindle a mano) y aumenta la fricción de lo que quieres evitar (celular lejos).",
        },
        {
          title: "Reencuadre realista del monólogo interior",
          detail:
            "Cambia etiquetas absolutas («siempre abandono los libros») por hechos específicos («hoy leí 10 minutos y ya cuenta»).",
        },
        {
          title: "Dividir metas grandes en acciones mínimas",
          detail:
            "El progreso sostenible nace de pasos repetibles de 15 minutos, no de maratones esporádicos.",
        },
        {
          title: "Autoevaluación honesta sin compararse",
          detail:
            "Mide tu avance contra tu propia semana anterior, no contra estándares inflados de redes sociales.",
        },
      ],
    },
  ] satisfies RescuedIdeaSection[],
  excludedSummary: [
    "34 manuales de seducción/levante, redes sociales y multinivel (guiones manipuladores o copias repetidas).",
    "9 libros de PNL, metafísica y neuromarketing sin evidencia clínica (excluyendo Hitler en Colombia, que se conservó).",
    "8 archivos inservibles o duplicados (señuelos de spam de 1–5 páginas, dossier de 3 páginas, copia cifrada ilegible).",
  ],
} as const;
