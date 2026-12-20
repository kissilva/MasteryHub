import type { LearningTrack } from "./types";

export const pmbokScrumMasterTrack: LearningTrack = {
  id: "pmbok-scrum-master",
  title: "PMBOK 7 & Scrum Master",
  subtitle: "Entrega de Valor, Gestión de Riesgos, Flujo Ágil y Facilitación",
  icon: "layers",
  accentColor: "sky",
  evaluatorSystemPrompt:
    "Evalúa criterio de gestión de proyectos (PMBOK 7ª ed.) y Scrum (Scrum Guide 2020) con foco en entrega de valor, gestión de riesgos, métricas de flujo (Cycle Time, WIP) y liderazgo servicial en equipos de ingeniería.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "pmbok-l1",
      code: "Scrum · Flujo",
      title: "Scrum Guide 2020 y Métricas de Flujo",
      description:
        "Empirismo, eventos sin burocracia, Definition of Done y gestión de impedimentos.",
      modules: [
        {
          id: "pmbok-scrum-empirismo",
          title: "Empirismo, Roles, Artefactos y DoD Real",
          subtitle: "Transparencia, inspección y adaptación sin teatro ágil",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Diferenciar responsabilidades de Product Owner, Scrum Master y Developers.",
            "Usar Sprint Goal y Definition of Done como contratos reales de calidad.",
            "Detectar anti-patrones (Daily de estatus, Story Points como métrica de rendimiento).",
          ],
          officialResources: [
            { title: "The Scrum Guide (2020)", url: "https://scrumguides.org/" },
          ],
          theoryMarkdown:
            "Scrum no es un proceso de microgestión: es un marco empírico ligero basado en transparencia, inspección y adaptación para problemas complejos.",
          examples: [],
          actionableLab: {
            title: "Auditoría de DoD y Sprint Goal de tu equipo actual",
            durationMinutes: 25,
            stack: ["Scrum Guide", "Jira / Linear", "QA Strategy"],
            steps: [
              "Revisa tu Definition of Done actual y añade criterios objetivos de accesibilidad, pruebas y observabilidad.",
              "Reescribe los últimos 2 Sprints en 1 sola frase de Sprint Goal orientada a valor de usuario.",
            ],
            deliverable: "DoD actualizado + plantilla de Sprint Goal reutilizable.",
          },
          assessmentPrompt:
            "Tu equipo convierte la Daily en un reporte de 30 minutos al líder y arrastra historias sin terminar cada sprint. ¿Qué 3 cambios concretos aplicas como Scrum Master?",
        },
        {
          id: "pmbok-7-value-risk",
          title: "PMBOK 7ª Ed.: 12 Principios, 8 Dominios y Gestión de Riesgos",
          subtitle: "De procesos rígidos a sistemas de entrega de valor",
          cognitiveLevel: "Estratégico",
          objectives: [
            "Mapear stakeholders, incertidumbre y riesgos (probabilidad × impacto) antes de ejecutar.",
            "Combinar enfoques predictivos, híbridos y adaptativos según el nivel de incertidumbre.",
            "Medir outcomes de negocio en lugar de solo output (tareas cerradas).",
          ],
          officialResources: [
            { title: "PMI — PMBOK Guide 7th Edition", url: "https://www.pmi.org/" },
          ],
          theoryMarkdown:
            "PMBOK 7 reemplaza los procesos rígidos por 12 principios y 8 dominios de desempeño centrados en entregar valor sostenible.",
          examples: [],
          actionableLab: {
            title: "Matriz de Riesgos y Stakeholders para un lanzamiento móvil",
            durationMinutes: 25,
            stack: ["PMBOK 7", "Risk Matrix", "Release Management"],
            steps: [
              "Identifica 5 riesgos técnicos/negocio de un release próximo y clasifícalos por probabilidad × impacto.",
              "Define dueño, disparador temprano y plan de mitigación para los 2 riesgos críticos.",
            ],
            deliverable: "Registro de riesgos accionable de 1 página.",
          },
          assessmentPrompt:
            "¿Cuándo conviene un enfoque híbrido (predictivo + ágil) según PMBOK 7 y cómo controlas el riesgo sin frenar el flujo?",
        },
      ],
    },
  ],
};

export const finanzasImpuestosCoTrack: LearningTrack = {
  id: "finanzas-impuestos-co",
  title: "Finanzas e Impuestos (Tech CO)",
  subtitle: "Flujo de Caja, ETFs, Renta Colombia, Ingresos USD y Criterio Fiscal",
  icon: "sparkles",
  accentColor: "emerald",
  evaluatorSystemPrompt:
    "Evalúa criterio de finanzas personales e impuestos en Colombia para profesionales tech (ingresos locales o USD). Aclara siempre que la declaración tributaria final debe validarse con un contador público.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "fin-l1",
      code: "Base Patrimonial",
      title: "Presupuesto, Fondo de Emergencia e Inversión Indexada",
      description:
        "Control de flujo de caja, tasa de ahorro, interés compuesto y diversificación.",
      modules: [
        {
          id: "fin-flujo-fondo",
          title: "Flujo de Caja, Fondo de Emergencia (6 meses) y Deuda",
          subtitle: "Arquitectura financiera anti-estrés",
          cognitiveLevel: "Práctico",
          objectives: [
            "Calcular tu costo de vida real mensual (fijos vs. variables) y tasa de ahorro neta.",
            "Construir un fondo de emergencia líquido de 6 meses en cuentas remuneradas / FICs de bajo riesgo.",
            "Priorizar pago de deuda cara (tarjetas/consumo) antes de invertir en renta variable.",
          ],
          officialResources: [
            { title: "Bogleheads Getting Started", url: "https://www.bogleheads.org/wiki/Getting_started" },
          ],
          theoryMarkdown:
            "Las finanzas personales son ingeniería de sistemas: antes de optimizar retornos, elimina fugas de alto interés y garantiza liquidez ante imprevistos.",
          examples: [],
          actionableLab: {
            title: "Auditoría de flujo de caja y meta de fondo de emergencia",
            durationMinutes: 25,
            stack: ["Hoja de cálculo", "Presupuesto 50/30/20"],
            steps: [
              "Lista ingresos netos, gastos fijos, deudas (con tasa EA) y ahorro mensual actual.",
              "Calcula exactamente cuántos meses de gastos cubre tu liquidez actual y define transferencia automática.",
            ],
            deliverable: "Tablero personal de flujo de caja + regla de ahorro automático.",
          },
          assessmentPrompt:
            "Tienes ahorro disponible y una tarjeta de crédito al 28% EA. ¿Conviene invertir primero en ETFs o pagar la tarjeta? Justifica con matemáticas simples.",
        },
        {
          id: "fin-impuestos-co-usd",
          title: "Impuestos Colombia (Persona Natural, USD y Régimen Simple vs. Ordinario)",
          subtitle: "Criterio fiscal para conversar con tu contador sin ir a ciegas",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Entender topes de declaración de renta, retenciones, aportes a seguridad social (IBC) y deducciones legales (AFC, medicina prepagada, dependientes).",
            "Distinguir contrato laboral vs. prestación de servicios / exportación de servicios en USD (IVA exento si aplica).",
            "Mantener soportes mensuales ordenados (facturas electrónicas, extractos, certificados) para evitar sorpresas ante la DIAN.",
          ],
          officialResources: [
            { title: "DIAN Colombia — Portal Oficial", url: "https://www.dian.gov.co/" },
          ],
          theoryMarkdown:
            "Nota: esta ruta desarrolla criterio financiero y fiscal; toda declaración y planeación tributaria debe validarse anualmente con un contador público en Colombia.",
          examples: [],
          actionableLab: {
            title: "Carpeta fiscal anual y checklist para reunión con contador",
            durationMinutes: 25,
            stack: ["DIAN", "Planeación Fiscal", "Checklist"],
            steps: [
              "Crea estructura de carpetas del año fiscal (Ingresos/Certificados, Seguridad Social, Deducciones, Extractos).",
              "Prepara 5 preguntas concretas para tu contador (topes, deducciones AFC/prepagada, conveniencia RST vs. Ordinario).",
            ],
            deliverable: "Carpeta fiscal organizada + lista de preguntas para planeación tributaria.",
          },
          assessmentPrompt:
            "¿Qué documentos y decisiones clave debes revisar antes de que cierre el año fiscal (31 de diciembre) para optimizar legalmente tu renta en Colombia?",
        },
      ],
    },
  ],
};

export const derechoTechPracticoTrack: LearningTrack = {
  id: "derecho-tech-practico",
  title: "Derecho Práctico para Tech",
  subtitle: "Contratos Laborales vs. B2B/USD, Propiedad Intelectual, NDA y Datos",
  icon: "shield-check",
  accentColor: "amber",
  evaluatorSystemPrompt:
    "Evalúa alfabetización legal práctica para profesionales de tecnología (contratos laborales vs. contractor B2B, cláusulas de IP, NDA, non-compete, protección de datos Ley 1581/GDPR). Aclara que no sustituye asesoría de un abogado.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "der-l1",
      code: "Contratos · IP",
      title: "Contratos Tech, Propiedad Intelectual y Datos",
      description:
        "Cómo leer un contrato antes de firmar sin caer en cláusulas abusivas.",
      modules: [
        {
          id: "der-contratos-b2b",
          title: "Contrato Laboral vs. Contractor B2B (USD): Cláusulas Críticas",
          subtitle: "Pagos, terminación, jurisdicción, NDA y Non-Compete",
          cognitiveLevel: "Práctico",
          objectives: [
            "Identificar las 6 cláusulas críticas antes de firmar: pagos/net-30, terminación/preaviso, jurisdicción, NDA, non-solicitation y non-compete.",
            "Diferenciar subordinación laboral (prestaciones en Colombia) frente a prestación de servicios / contractor internacional.",
            "Negociar por escrito excepciones para proyectos personales/open-source (Prior Inventions).",
          ],
          officialResources: [
            { title: "Código Sustantivo del Trabajo (CO)", url: "https://www.funcionpublica.gov.co/" },
          ],
          theoryMarkdown:
            "Nota: guía educativa de criterio preventivo; ante contratos complejos o disputas consulta siempre a un abogado laboral/comercial.",
          examples: [],
          actionableLab: {
            title: "Checklist de auditoría rápida de contratos tech (10 puntos)",
            durationMinutes: 20,
            stack: ["Contratos B2B", "Propiedad Intelectual", "Checklist"],
            steps: [
              "Revisa un contrato laboral o de servicios anterior subrayando cláusulas de IP, confidencialidad y terminación.",
              "Redacta una cláusula modelo de exclusión de proyectos personales (side projects como Mastery Hub).",
            ],
            deliverable: "Checklist personal de 10 puntos para revisar cualquier oferta antes de firmar.",
          },
          assessmentPrompt:
            "Recibes un contrato remoto B2B que cede a la empresa TODO código que escribas 'incluso en tu tiempo libre'. ¿Qué riesgo tiene y cómo lo negocias profesionalmente?",
        },
        {
          id: "der-datos-consumidor",
          title: "Protección de Datos (Ley 1581 / GDPR) y Derechos en Vida Diaria",
          subtitle: "Privacidad en software, QA y protección al consumidor",
          cognitiveLevel: "Práctico",
          objectives: [
            "Aplicar minimización de datos y anonimización en entornos de pruebas QA (nunca usar PII real en staging).",
            "Conocer derechos básicos de Habeas Data (conocer, actualizar, rectificar y suprimir) y Estatuto del Consumidor.",
          ],
          officialResources: [
            { title: "SIC Colombia — Protección de Datos", url: "https://www.sic.gov.co/" },
          ],
          theoryMarkdown:
            "Entender protección de datos te protege como ciudadano y te eleva como Senior QA al auditar privacidad y logs en aplicaciones móviles.",
          examples: [],
          actionableLab: {
            title: "Auditoría de privacidad en datos de prueba QA",
            durationMinutes: 20,
            stack: ["Ley 1581", "GDPR", "QA Privacy"],
            steps: [
              "Verifica que tus entornos de staging y logs de crash no almacenen cédulas, tarjetas ni correos reales de clientes.",
              "Documenta 3 reglas de anonimización para tu equipo de QA.",
            ],
            deliverable: "Política breve de datos sintéticos para pruebas.",
          },
          assessmentPrompt:
            "¿Por qué copiar una base de datos de producción sin anonimizar hacia QA viola principios de Ley 1581 y GDPR?",
        },
      ],
    },
  ],
};

export const portugueseProgressiveTrack: LearningTrack = {
  id: "portuguese-progressive",
  title: "Portugués Progresivo",
  subtitle: "A1 → B2 · Adiós Portuñol, Falsos Amigos, Pronunciación BR y Tech",
  icon: "languages",
  accentColor: "emerald",
  evaluatorSystemPrompt:
    "Evalúa portugués brasileño natural para hispanohablantes: elimina el portuñol, corrige falsos amigos (exquisito, propina, oficina, acordar), nasalización (ão/õe), contracciones (no, na, pelo, do) y tiempos verbales.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "pt-l1",
      code: "A1–B2",
      title: "Desmontar el Portuñol y Fluidez Profesional BR",
      description:
        "Falsos amigos críticos, contracciones obligatorias y conversación natural.",
      modules: [
        {
          id: "pt-m1-portunol",
          title: "Falsos Amigos, Contracciones (no/na/do/pelo) y Nasalización",
          subtitle: "Base sólida para sonar auténtico desde el día 1",
          cognitiveLevel: "A2–B1",
          objectives: [
            "Dominar contracciones obligatorias: em+o=no, em+a=na, de+o=do, por+o=pelo.",
            "Evitar 15 falsos amigos críticos (exquisito=raro, oficina=taller, acordar=despertar, escritório=oficina).",
            "Pronunciar vocales abiertas/cerradas, 'r' inicial (/h/) y terminaciones nasales (-ão, -ões).",
          ],
          officialResources: [
            { title: "Forvo Portuguese Pronunciation", url: "https://forvo.com/languages/pt/" },
          ],
          theoryMarkdown:
            "La cercanía con el español es ventaja en comprensión y trampa en producción: dominar contracciones y falsos amigos separa al hablante real del portuñol.",
          examples: [],
          actionableLab: {
            title: "Shadowing de 15 min + 10 frases sin portuñol",
            durationMinutes: 20,
            stack: ["Audio pt-BR", "Shadowing", "SRS"],
            steps: [
              "Graba 5 frases sobre tu rutina laboral usando no/na/do/pelo y 'escritório' (no 'oficina').",
              "Escucha un clip de 3 minutos en portugués brasileño y repite enfatizando nasalización (-ão).",
            ],
            deliverable: "Audio de 60 segundos presentándote en portugués natural.",
          },
          assessmentPrompt:
            "Traduce al portugués natural (sin portuñol): 'Hoy me desperté temprano, fui a la oficina en metro y tuve una reunión con el equipo de calidad.'",
        },
      ],
    },
  ],
};

export const japaneseProgressiveTrack: LearningTrack = {
  id: "japanese-progressive",
  title: "Japonés desde 0 (JLPT N5)",
  subtitle: "Hiragana, Katakana, Partículas Esenciales y Cortesía (Base para Profe)",
  icon: "languages",
  accentColor: "rose",
  evaluatorSystemPrompt:
    "Evalúa japonés nivel N5 para principiantes desde cero: lectura de Hiragana/Katakana, orden SOV, partículas básicas (は, が, を, に, で) y forma cortés です/ます.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "jp-l1",
      code: "JLPT N5",
      title: "Kana (Hiragana/Katakana) y Estructura SOV",
      description:
        "Base autodidacta sólida antes de tomar clases conversacionales con profesor.",
      modules: [
        {
          id: "jp-m1-kana-sov",
          title: "Hiragana, Katakana y Oraciones Básicas (SOV + です/ます)",
          subtitle: "Aprender a leer sin romaji en 3 semanas",
          cognitiveLevel: "N5",
          objectives: [
            "Leer los 46 caracteres de Hiragana y 46 de Katakana sin depender de romaji.",
            "Construir oraciones con orden Sujeto-Objeto-Verbo (SOV) y partículas は (tema), を (objeto) y に/で (lugar).",
            "Presentarte con cortesía natural (はじめまして / よろしくお願いします).",
          ],
          officialResources: [
            { title: "Tofugu — Learn Hiragana Guide", url: "https://www.tofugu.com/japanese/learn-hiragana/" },
          ],
          theoryMarkdown:
            "Abandonar el romaji rápido es la mayor aceleración en japonés. Con Hiragana + Katakana + partículas básicas llegarás mucho mejor aprovechado cuando tomes profesor.",
          examples: [],
          actionableLab: {
            title: "Bloque de 10 caracteres Hiragana + autopresentación hablada",
            durationMinutes: 20,
            stack: ["Hiragana", "Audio ja-JP", "SRS"],
            steps: [
              "Practica reconocimiento activo de 2 filas de Hiragana (あ-お y か-こ) escribiendo a mano.",
              "Pronuncia en voz alta tu autopresentación en 3 frases usando です.",
            ],
            deliverable: "10 caracteres dominados + autopresentación grabada.",
          },
          assessmentPrompt:
            "Explica la diferencia básica entre las partículas は (wa) y を (o) con 1 ejemplo sencillo en forma cortés ます.",
        },
      ],
    },
  ],
};

export const musicFoundationsTrack: LearningTrack = {
  id: "music-foundations",
  title: "Música desde 0: Guitarra, Piano & Canto",
  subtitle: "Base Autodidacta de 15 min/día (Teoría, Acordes, Técnica) antes de Profe",
  icon: "sparkles",
  accentColor: "violet",
  evaluatorSystemPrompt:
    "Guía práctica de iniciación musical (guitarra, piano y canto) centrada en ergonomía, ritmo con metrónomo y prevención de malos hábitos técnicos antes de iniciar clases con profesor.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "mus-guitar",
      code: "Guitarra 0",
      title: "Guitarra desde 0 (Acordes Abiertos y Ritmo)",
      description:
        "Postura, cambios limpios de acordes (Em, G, C, D, A) y rasgueo con metrónomo.",
      modules: [
        {
          id: "mus-guitar-m1",
          title: "Postura, Afinación, 5 Acordes Abiertos y Cambio en 1 Minuto",
          subtitle: "Base limpia sin tensión en muñeca (método JustinGuitar)",
          cognitiveLevel: "Inicial",
          objectives: [
            "Afinar en estándar (E-A-D-G-B-e) y mantener pulgar relajado detrás del mástil.",
            "Lograr >30 cambios limpios por minuto entre Em, G, C, D y A con metrónomo a 60 BPM.",
          ],
          officialResources: [
            { title: "JustinGuitar — Beginner Grade 1", url: "https://www.justinguitar.com/" },
          ],
          theoryMarkdown:
            "Nota: 15 minutos diarios superan a 2 horas el domingo. Cuando busques profesor, llegar con cambios limpios y ritmo en metrónomo ahorrará meses.",
          examples: [],
          actionableLab: {
            title: "Rutina de 15 min: One-Minute Changes + metrónomo 60 BPM",
            durationMinutes: 20,
            stack: ["Guitarra", "Metrónomo", "JustinGuitar"],
            steps: [
              "5 min: afinación + calentamiento cromático 1-2-3-4 lento sin ruido de trasteo.",
              "10 min: cronometra cambios Em↔D y G↔C por 1 minuto anotando tu marca.",
            ],
            deliverable: "Registro de cambios/minuto en 2 pares de acordes.",
          },
          assessmentPrompt:
            "¿Qué señales indican exceso de tensión en la mano izquierda y por qué practicar lento con metrónomo acelera más que tocar rápido?",
        },
      ],
    },
    {
      id: "mus-piano",
      code: "Piano 0",
      title: "Piano desde 0 (Orientación, Tríadas e Independencia)",
      description:
        "Ubicación de notas, mano relajada en cúpula, escala de Do mayor y acordes I-V-vi-IV.",
      modules: [
        {
          id: "mus-piano-m1",
          title: "Postura en Cúpula, Escala de Do Mayor y Progresión I–V–vi–IV",
          subtitle: "Tocar acompañamientos reales desde las primeras semanas",
          cognitiveLevel: "Inicial",
          objectives: [
            "Mantener muñeca alineada y dedos curvos sin colapsar las falanges.",
            "Tocar escala de Do mayor con digitación estándar (1-2-3-1-2-3-4-5) y tríadas C, G, Am, F.",
          ],
          officialResources: [
            { title: "Musictheory.net — Interactive Exercises", url: "https://www.musictheory.net/" },
          ],
          theoryMarkdown:
            "El piano hace visible toda la teoría musical: dominar tríadas e inversiones abre la puerta a acompañar canciones y componer.",
          examples: [],
          actionableLab: {
            title: "Práctica de 20 min: C–G–Am–F con metrónomo y manos separadas",
            durationMinutes: 20,
            stack: ["Piano / Teclado", "Metrónomo"],
            steps: [
              "Practica primero mano derecha (tríadas) y luego mano izquierda (tónicas en blancas) a 60 BPM.",
              "Une ambas manos en compás 4/4 sin acelerar en los cambios.",
            ],
            deliverable: "Progresión C–G–Am–F estable durante 4 compases seguidos.",
          },
          assessmentPrompt:
            "¿Por qué conviene estudiar manos separadas antes de juntarlas en piano?",
        },
      ],
    },
    {
      id: "mus-canto",
      code: "Canto 0",
      title: "Canto desde 0 (Respiración, Apoyo y Salud Vocal)",
      description:
        "Cero esfuerzo de garganta: respiración costo-diafragmática, lip trills y afinación básica.",
      modules: [
        {
          id: "mus-canto-m1",
          title: "Respiración Diafragmática, Lip Trills y Calentamiento Seguro",
          subtitle: "Proteger las cuerdas vocales antes de buscar potencia",
          cognitiveLevel: "Inicial",
          objectives: [
            "Activar respiración baja sin levantar hombros y dosificar el aire con 'sss' sostenido.",
            "Calentar 5 minutos con lip trills (vibración de labios) antes de cantar cualquier canción.",
            "Detectar señales de fatiga vocal (ardor, picazón, tensión en cuello) y detenerse de inmediato.",
          ],
          officialResources: [
            { title: "Vocal Warm-Up Basics (Healthy Voice)", url: "https://www.musictheory.net/" },
          ],
          theoryMarkdown:
            "Importante: en canto, forzar notas agudas desde la garganta puede lesionar las cuerdas vocales. Usa esta base para calentamiento y oído, y toma sesiones con un vocal coach para técnica avanzada.",
          examples: [],
          actionableLab: {
            title: "Calentamiento vocal seguro de 10 min + afinación en 5 notas",
            durationMinutes: 20,
            stack: ["Voz", "Piano/App afinador"],
            steps: [
              "3 min de respiración costo-diafragmática + exhalación controlada en 'sss'.",
              "5 min de lip trills suaves subiendo y bajando en intervalos de 5 notas sin apretar el cuello.",
            ],
            deliverable: "Rutina de calentamiento completada sin tensión de garganta.",
          },
          assessmentPrompt:
            "¿Cuál es la regla de seguridad #1 al practicar canto por tu cuenta?",
        },
      ],
    },
  ],
};

export const negotiationInfluenceTrack: LearningTrack = {
  id: "negotiation-influence",
  title: "Negociación, Influencia & Decisiones",
  subtitle: "Alto ROI · Ofertas Salariales USD, BATNA, Anclaje y Criterio Ejecutivo",
  icon: "sparkles",
  accentColor: "amber",
  evaluatorSystemPrompt:
    "Evalúa estrategia de negociación salarial/ejecutiva y toma de decisiones (BATNA, anclaje, tactical empathy, calibración de preguntas, sesgos cognitivos).",
  diagnosticQuestions: [],
  levels: [
    {
      id: "neg-l1",
      code: "Alto ROI",
      title: "Negociación Salarial y Conversaciones Difíciles",
      description:
        "Preparación con datos de mercado, empatía táctica y acuerdos ganar-ganar.",
      modules: [
        {
          id: "neg-m1-salary-batna",
          title: "BATNA, Anclaje, Preguntas Calibradas y Negociación de Ofertas",
          subtitle: "Una sola buena negociación paga años de estudio",
          cognitiveLevel: "Senior",
          objectives: [
            "Definir tu BATNA, precio de reserva y rango anclado con datos reales (Levels.fyi, bandas LATAM/US).",
            "Usar mirroring, labeling y preguntas calibradas ('¿Cómo podríamos cerrar esta brecha?') en vez de ultimátums.",
            "Negociar compensación total: base, bono, PTO, presupuesto de formación y revisión a 6 meses.",
          ],
          officialResources: [
            { title: "Levels.fyi Compensation Data", url: "https://www.levels.fyi/" },
          ],
          theoryMarkdown:
            "Negociar no es pelear: es resolver un problema conjunto con información, calma y alternativas claras (BATNA).",
          examples: [],
          actionableLab: {
            title: "Guion de contraoferta salarial y hoja BATNA personal",
            durationMinutes: 25,
            stack: ["BATNA", "Negotiation Script", "Market Data"],
            steps: [
              "Define tu rango objetivo, tu mínimo aceptable y 3 palancas no salariales (PTO, equipo, revisión a 6 meses).",
              "Redacta un correo breve de contraoferta agradeciendo la oferta y anclando tu impacto medible.",
            ],
            deliverable: "Plantilla de contraoferta + hoja de preparación BATNA.",
          },
          assessmentPrompt:
            "Un reclutador te pregunta en la primera llamada: '¿Cuál es tu expectativa salarial?'. ¿Cómo respondes sin regalarte ni cerrarte puertas?",
        },
      ],
    },
  ],
};

export const healthSleepEnergyTrack: LearningTrack = {
  id: "health-sleep-energy",
  title: "Salud, Sueño & Gestión de Energía",
  subtitle: "Alto ROI Diario · Sueño, Fuerza, Nutrición Sostenible y Ergonomía Remota",
  icon: "sparkles",
  accentColor: "emerald",
  evaluatorSystemPrompt:
    "Evalúa hábitos sostenibles de sueño, fuerza física, nutrición y ergonomía para trabajadores de conocimiento. Aclara que no sustituye diagnóstico médico.",
  diagnosticQuestions: [],
  levels: [
    {
      id: "health-l1",
      code: "Energía Base",
      title: "Arquitectura del Sueño, Fuerza y Trabajo en Escritorio",
      description:
        "Sin sueño y energía física no hay foco cognitivo ni consistencia a largo plazo.",
      modules: [
        {
          id: "health-m1-sleep-strength",
          title: "Higiene del Sueño, Entrenamiento de Fuerza y Pausas Activas",
          subtitle: "Multiplicador diario de memoria, aprendizaje y longevidad",
          cognitiveLevel: "Práctico",
          objectives: [
            "Proteger 7–8h de sueño con luz solar matutina, corte de cafeína 8–10h antes y horario estable.",
            "Sostener 2–3 sesiones semanales de fuerza básica + 7.000–8.000 pasos diarios.",
            "Prevenir dolor cervical/lumbar en trabajo remoto (altura de monitor, regla 20-20-20, movilidad 5 min).",
          ],
          officialResources: [
            { title: "WHO Physical Activity Guidelines", url: "https://www.who.int/" },
          ],
          theoryMarkdown:
            "La consolidación de memoria (incluyendo inglés y SRS) ocurre durante el sueño profundo y REM. Cuidar energía física es la base de todo Mastery Hub.",
          examples: [],
          actionableLab: {
            title: "Auditoría de escritorio + protocolo nocturno de 3 pasos",
            durationMinutes: 20,
            stack: ["Ergonomía", "Sueño", "Rutina"],
            steps: [
              "Ajusta pantalla a altura de ojos, silla y alarma de corte de cafeína / pantallas.",
              "Define tus 3 bloques fijos semanales de movimiento/fuerza en calendario.",
            ],
            deliverable: "Protocolo personal de sueño y 3 bloques semanales de ejercicio.",
          },
          assessmentPrompt:
            "¿Qué 3 ajustes concretos tienen mayor impacto inmediato en la calidad de sueño y energía mental de un ingeniero remoto?",
        },
      ],
    },
  ],
};

export const BACKLOG_LEARNING_TRACKS: LearningTrack[] = [
  pmbokScrumMasterTrack,
  finanzasImpuestosCoTrack,
  derechoTechPracticoTrack,
  portugueseProgressiveTrack,
  japaneseProgressiveTrack,
  musicFoundationsTrack,
  negotiationInfluenceTrack,
  healthSleepEnergyTrack,
];
