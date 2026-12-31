import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const JP_MUSIC_RUBRICS_BY_ID: Record<string, RubricCriterion[]> = {
  "jp-m1-kana-sov": [
    {
      id: "jp-m1-kana-roles",
      label: "Distinción funcional precisa entre Hiragana, Katakana y Kanji sin dependencia de romaji",
      weightPercent: 30,
      passingStandard:
        "Explica con claridad cuándo usar Hiragana (gramática/nativo) frente a Katakana (préstamos/nombres extranjeros) sin depender de romaji.",
      source: "JF Standard A1 / JLPT N5",
    },
    {
      id: "jp-m1-mora-contrast",
      label: "Dominio de moras, vocales largas (ー / vocal doble) y sokuon (っ/ッ) con pares mínimos reales",
      weightPercent: 35,
      passingStandard:
        "Aporta pares mínimos exactos en kana (ej. ビル/ビール, きて/きって) indicando su conteo de moras y cambio de significado.",
      source: "NHK World Japanese & Phonetics N5",
    },
    {
      id: "jp-m1-phonetics-traps",
      label: "Identificación y prevención de trampas fonéticas y visuales (し/つ/ふ, シ/ツ, ソ/ン)",
      weightPercent: 35,
      passingStandard:
        "Aplica reglas claras para evitar confusión visual y pronunciación incorrecta de vocales/consonantes japonesas.",
      source: "Tofugu & JLPT N5 Foundations",
    },
  ],
  "jp-m2-sov-particles": [
    {
      id: "jp-m2-sov-order",
      label: "Orden sintáctico SOV estricto con verbo o です al final y preguntas con か",
      weightPercent: 30,
      passingStandard:
        "Construye las 3 oraciones en orden SOV estricto en Hiragana/Katakana cerrando siempre con el verbo conjugado.",
      source: "JLPT N5 Grammar Core",
    },
    {
      id: "jp-m2-particles-accuracy",
      label: "Selección exacta de partículas (は, が, を, に, で, へ, の) y omisión de に en tiempo relativo",
      weightPercent: 40,
      passingStandard:
        "Elige correctamente で (acción en lugar), に (hora puntual/destino) y omite に con まいにち/きのう/あした.",
      source: "Tae Kim's Guide & NHK World N5",
    },
    {
      id: "jp-m2-polite-conjugation",
      label: "Conjugación correcta de forma cortés です / ます en afirmativo, negativo y pasado",
      weightPercent: 30,
      passingStandard:
        "Conjuga sin error presente/futuro (ます) y pasado (ました/ませんでした) justificando cada elección.",
      source: "JF Standard A1 Polite Forms",
    },
  ],
  "jp-m3-survival-kanji": [
    {
      id: "jp-m3-etiquette-intro",
      label: "Autopresentación cortés completa y frases de aula/supervivencia con registro apropiado",
      weightPercent: 35,
      passingStandard:
        "Incluye はじめまして, presentación con です, よろしくおねがいします y frase exacta para pedir más despacio.",
      source: "NHK World & Japanese Classroom Etiquette",
    },
    {
      id: "jp-m3-numbers-time",
      label: "Manejo exacto de números 1–100 y excepciones horarias obligatorias (よじ, しちじ, くじ)",
      weightPercent: 30,
      passingStandard:
        "Escribe correctamente 四時 = よじ (nunca よんじ) y maneja horas/minutos sin errores de lectura.",
      source: "JLPT N5 Time & Counters",
    },
    {
      id: "jp-m3-kanji-25",
      label: "Lectura en Hiragana y significado contextual correcto de los kanji N5 clave",
      weightPercent: 35,
      passingStandard:
        "Identifica lectura y significado exactos de 日本人, 水, 食べます, 四時 y 今日.",
      source: "JLPT N5 Kanji Core",
    },
  ],
  "mus-guitar-m1": [
    {
      id: "mus-g1-ergonomics",
      label: "Ergonomía anti-lesión (pulgar centrado, pisada justo detrás del traste, presión mínima)",
      weightPercent: 30,
      passingStandard:
        "Explica con precisión la pisada inmediatamente detrás de la varilla metálica del traste con presión mínima y dedos arqueados.",
      source: "JustinGuitar Grade 1 Ergonomics",
    },
    {
      id: "mus-g1-chords-omc",
      label: "Ejecución limpia de 5 acordes abiertos (Em, G, C, D, A) y protocolo One-Minute Changes",
      weightPercent: 35,
      passingStandard:
        "Detalla el protocolo cronometrado de 60 segundos, metas (30→60/min) y auditoría cuerda por cuerda.",
      source: "JustinGuitar One-Minute Changes",
    },
    {
      id: "mus-g1-rhythm-pendulum",
      label: "Continuidad del péndulo de mano derecha con metrónomo a 60 BPM sin frenar en cambios",
      weightPercent: 35,
      passingStandard:
        "Justifica por qué la mano derecha nunca se detiene y cómo anticipar el cambio dentro del pulso en 4/4.",
      source: "Metronome & Rhythm Foundations",
    },
  ],
  "mus-piano-m1": [
    {
      id: "mus-p1-posture-geo",
      label: "Orientación del teclado (grupos de 2 y 3 negras) y postura en cúpula con muñeca nivelada",
      weightPercent: 30,
      passingStandard:
        "Ubica C/F por grupos de teclas negras y describe antebrazos horizontales y mano en cúpula sin colapsar falanges.",
      source: "ABRSM & Pianote Posture Standards",
    },
    {
      id: "mus-p1-scale-thumb",
      label: "Digitación estándar de Do mayor (1-2-3-1-2-3-4-5) y paso limpio del pulgar sin elevar codo",
      weightPercent: 35,
      passingStandard:
        "Indica 1-2-3-1-2-3-4-5 ascendente y señala el error de levantar el codo o girar bruscamente la muñeca al pasar el pulgar.",
      source: "ABRSM Preparatory Piano Technique",
    },
    {
      id: "mus-p1-triads-layers",
      label: "Construcción de tríadas I–V–vi–IV (C–G–Am–F) y método progresivo de 3 capas para independencia",
      weightPercent: 35,
      passingStandard:
        "Explica cómo estudiar manos separadas reduce carga cognitiva antes de unir a 55–60 BPM sobre C–G–Am–F.",
      source: "Musictheory.net & Piano Pedagogy",
    },
  ],
  "mus-canto-m1": [
    {
      id: "mus-c1-vocal-safety",
      label: "Aplicación del semáforo de salud vocal, hidratación sistémica y regla de parada inmediata",
      weightPercent: 35,
      passingStandard:
        "Identifica señales rojas (ardor, picazón, ronquera), prohíbe carraspear fuerte y exige reposo vocal + hidratación previa.",
      source: "NIDCD (NIH) Voice Health Guidelines",
    },
    {
      id: "mus-c1-breath-sovt",
      label: "Respiración costo-diafragmática dosificada y calentamiento SOVT (lip trills / pajilla)",
      weightPercent: 35,
      passingStandard:
        "Explica la contrapresión benigna de SOVT y la expansión costal baja sin elevar hombros.",
      source: "Ingo Titze SOVT Vocal Pedagogy",
    },
    {
      id: "mus-c1-pitch-protocol",
      label: "Protocolo de pitch matching (oído → imaginación → voz) en rango medio cómodo sin tensión",
      weightPercent: 30,
      passingStandard:
        "Aplica el protocolo de 3 pasos (SOVT → 'nu' → letra) en rango medio vigilando barbilla nivelada al espejo.",
      source: "Vocal Pitch & Ear Training Foundations",
    },
  ],
};

export const JP_MUSIC_DEEP_CONTENT_BY_ID: Record<string, DeepEducationalContent> = {
  "jp-m1-kana-sov": {
    learningObjectiveId: "JP-N5-M1-KANA-MORAS",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "JF Standard for Japanese-Language Education (A1) · Japan Foundation / JLPT N5 Can-Do & NHK World Japanese",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Depender del romaji es el mayor cuello de botella del estudiante principiante de japonés: deforma la pronunciación real, oculta el ritmo por moras e impide leer material nativo, aplicaciones o manuales básicos. Soltar el romaji en 2 semanas multiplica la velocidad de todo tu aprendizaje posterior.",
      problemItSolves:
        "Elimina la interferencia fonética del alfabeto latino (leer 'u' redondeada o ignorar vocales largas y consonantes dobles) y construye decodificación directa de los dos silabarios fonéticos del japonés.",
      prerequisites: [
        "Ningún conocimiento previo de japonés requerido (nivel absoluto A0 → N5).",
        "Disposición a practicar 15–20 minutos diarios de reconocimiento activo sin subtítulos en romaji.",
      ],
      expectedCompetencies: [
        "Leer los 46 signos básicos de Hiragana y 46 de Katakana, incluyendo dakuten (゛), handakuten (゜) y yōon (きゃ, しゅ, ちょ).",
        "Pronunciar y distinguir auditivamente vocales largas (長音) y pausas de consonante doble (促音 っ/ッ) con pulso isócrono por moras.",
        "Decidir con precisión qué palabras se escriben en Hiragana y cuáles en Katakana.",
      ],
    },
    foundations: {
      formalDefinition:
        "El sistema de escritura japonés integra dos silabarios fonéticos completos —Hiragana (ひらがな) para morfología gramatical y léxico nativo, y Katakana (カタカナ) para préstamos extranjeros, nombres foráneos y onomatopeyas— organizados sobre una unidad rítmica isócrona llamada mora (拍, haku).",
      pedagogicalExplanation:
        "A diferencia del español, donde cada letra representa un sonido suelto y las sílabas tónicas suenan más fuertes, cada carácter kana representa un pulso rítmico fijo (1 mora). Si alargas una vocal (ビル → ビール) o añades una pausa de consonante doble con っ pequeño (きて → きって), sumas una mora completa y cambias totalmente la palabra. Además, tanto Hiragana como Katakana representan exactamente los mismos 46 sonidos base: lo único que cambia es el traje visual y su función dentro de la frase.",
      analogyOrMentalModel:
        "Piensa en las moras como un metrónomo perfecto de cocina: cada carácter kana normal = 1 clic. La vocal larga (ー) y la っ pequeña también valen 1 clic completo cada una. Si te saltas un clic, en lugar de pedir cerveza (ビール, 3 clics) estás pidiendo un edificio (ビル, 2 clics).",
      corePrinciples: [
        "Regla de los 3 roles: Hiragana = pegamento gramatical y palabras nativas; Katakana = préstamos extranjeros (コーヒー, アプリ) y énfasis; Kanji = raíces de significado.",
        "Principio de isocronía moraica: cada mora dura lo mismo; no exageres el acento de intensidad como en español.",
        "Vocal う (u) sin labios redondeados y R japonesa (ら・り・る・れ・ろ) como toque suave alveolar (entre R suave española y L).",
        "Abandono total del romaji tras la semana 2: las tarjetas SRS siempre muestran kana puro.",
      ],
      bilingualTerminology: [
        {
          en: "Mora (拍 / Haku)",
          es: "Mora (unidad rítmica isócrona)",
          definition:
            "Unidad temporal mínima del japonés; cada kana normal, cada alargamiento vocal (ー), cada っ pequeño y la ん final ocupan 1 pulso igual.",
        },
        {
          en: "Sokuon (促音 / Small っ・ッ)",
          es: "Consonante geminada o pausa oclusiva",
          definition:
            "Marca de 1 mora de silencio/tensión justo antes de la consonante siguiente (ej. きって ki-[pausa]-te = sello postal).",
        },
        {
          en: "Chōon (長音 / Long Vowel)",
          es: "Vocal larga (2 moras)",
          definition:
            "Extensión de una vocal al doble de duración; escrita con vocal adicional en Hiragana (おばあさん) o con guion ー en Katakana (ビール).",
        },
        {
          en: "Dakuten & Handakuten (濁点 ゛ / 半濁点 ゜)",
          es: "Marcas de sonorización y bilabialización",
          definition:
            "Dos comillas (゛) que transforman k→g, s→z, t→d, h→b, y círculo (゜) que transforma h→p (ej. は ha → ば ba → ぱ pa).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "Paso 1 — Domina las 5 vocales y el cuadro Gojūon de Hiragana (あ→ん) en bloques de 2 filas por día usando mnemotecnias visuales (Tofugu) + escritura manual para fijar dirección de trazos.",
        "Paso 2 — Aplica dakuten (゛), handakuten (゜) y combinaciones yōon (き+ゃ = きゃ kya, 1 sola mora, no dos) evitando confundir や grande con ゃ pequeño.",
        "Paso 3 — Entrena el metrónomo moraico: golpea la mesa con el dedo leyendo pares mínimos de vocal larga (おばさん 4 vs. おばあさん 5) y sokuon (きて 2 vs. きって 3).",
        "Paso 4 — Repite la misma secuencia de 5 días para Katakana, aislando conscientemente las 4 parejas visualmente confusas (シ/ツ y ソ/ン) y decodificando 20 préstamos tech/cotidianos reales.",
      ],
      internalMechanisms:
        "El japonés moderno tiene 46 kana básicos que se expanden a ~104 sonidos mediante reglas sistemáticas (20 dakuten, 5 handakuten y 33 combinaciones yōon). En el habla natural, las vocales cerradas い (i) y う (u) frecuentemente se ensordecen (devocalization) entre consonantes sordas o al final de formas corteses: です suena cercano a 'des' y ます a 'mas'.",
      formulasOrRules: [
        "Conteo de moras: 1 kana normal = 1 mora | 1 yōon (きゃ/しゅ/ちょ) = 1 mora | ー (vocal larga) = +1 mora | っ/ッ (sokuon) = +1 mora | ん/ン = 1 mora.",
        "Regla visual Katakana: シ (shi) y ン (n) tienen trazos cortos horizontales y trazo largo ascendente desde abajo-izquierda; ツ (tsu) y ソ (so) tienen trazos verticales y trazo largo descendente desde arriba-derecha.",
        "Alargamiento en Hiragana: fila-a + あ, fila-i + い, fila-u + う, fila-e + い (ej. せんせい), fila-o + う (ej. ありがとう).",
      ],
      conceptRelationships: [
        "El dominio de Hiragana y Katakana sin romaji es el prerrequisito obligatorio para M2 (partículas は/を/へ y conjugación ます) y para leer la lectura furigana de los 25 kanji de M3.",
      ],
      limitationsAndExceptions: [
        "Excepciones históricas de lectura de partículas en Hiragana: は se lee 'wa' como partícula de tema, へ se lee 'e' como partícula de dirección y を se lee 'o' como objeto directo.",
        "Algunas palabras nativas alargan el sonido 'o' con お en lugar de う (ej. おおきい grande, とおい lejos, おおい mucho) y deben memorizarse por exposición.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Un viajero en Tokio quiere pedir una cerveza en un izakaya pero acorta la vocal larga de ビール.",
        reasoning:
          "En Katakana, el símbolo ー extiende la vocal anterior 1 mora completa. ビル tiene 2 moras (bi-ru = edificio), mientras que ビール tiene 3 moras (bi-i-ru = cerveza). Contar los pulsos evita malentendidos inmediatos.",
        solution:
          "Pronuncia ビール en 3 pulsos iguales: bi – i – ru (ビール を ください = Una cerveza, por favor).",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Leer sin titubear en voz alta las parejas: きて vs. きって, おと vs. おっと y びょういん vs. びよういん.",
        reasoning:
          "En きって hay 1 mora de pausa oclusiva antes de 'te' (3 moras = sello postal vs. きて = ven). En びょういん (byō-in, 4 moras = hospital) ょ es pequeño y forma yōon con び; en びよういん (bi-yō-in, 5 moras = salón de belleza) よ es grande.",
        solution:
          "きって (ki-[pausa]-te, 3 moras = sello) | おっと (o-[pausa]-to, 3 moras = esposo) | びょういん (byo-u-i-n, 4 moras = hospital) vs. びよういん (bi-yo-u-i-n, 5 moras = peluquería).",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Decodificar palabras de un tablero técnico japonés: テスト, バグ, ログ, アプリ, パソコン y データベース sin usar romaji.",
        reasoning:
          "El japonés adapta consonantes finales extranjeras añadiendo vocales de apoyo (usualmente u o o) y usa ー para vocales largas del inglés. Al leer las moras en voz alta, el oído reconoce el préstamo inglés al instante.",
        solution:
          "テスト (te-su-to = test) · バグ (ba-gu = bug) · ログ (ro-gu = log) · アプリ (a-pu-ri = app) · パソコン (pa-so-ko-n = PC) · データベース (dē-ta-bē-su = database).",
      },
    ],
    misconceptions: [
      {
        mistake:
          "Seguir usando romaji 'mientras aprendo gramática' durante los primeros 3 meses.",
        whyItHappens:
          "El romaji ofrece una ilusión de avance rápido en la semana 1 porque usa letras conocidas.",
        incorrectExample:
          "Estudiar tarjetas que dicen 'Watashi wa gakusei desu' y pronunciar 'desú' con acento español.",
        correctedExample:
          "Estudiar desde la semana 2 solo en kana: わたし は がくせい です (leyendo は='wa' y ensordeciendo la u final de です).",
      },
      {
        mistake:
          "Confundir シ (shi) con ツ (tsu) y ソ (so) con ン (n) en Katakana, leyendo mal palabras muy frecuentes.",
        whyItHappens:
          "Sus trazos son casi idénticos si no se observa la alineación de los puntos y la dirección del trazo largo.",
        incorrectExample:
          "Leer テスト (tesuto) o ラーメン (rāmen) confundiendo ン con ソ ('rāmeso').",
        correctedExample:
          "Aplicar la regla direccional: シ/ン trazos horizontales + barrido de abajo hacia arriba; ツ/ソ trazos verticales + barrido de arriba hacia abajo.",
      },
    ],
    comparisonOrVisualMarkdown: `| Símbolo / Rasgo | Rol en el sistema | Ejemplo | Conteo de Moras |
| :--- | :--- | :--- | :---: |
| **Hiragana base** | Gramática y palabras nativas | \`にほん\` (Japón) | 3 (に-ほ-ん) |
| **Katakana base** | Préstamos extranjeros y tech | \`アプリ\` (app) | 3 (ア-プ-リ) |
| **Vocal larga (ー / う)** | Extiende 1 pulso completo | \`ビール\` (cerveza) | 3 (ビ-ー-ル) |
| **Sokuon (っ / ッ)** | Pausa oclusiva de 1 pulso | \`きって\` (sello) | 3 (き-っ-て) |
| **Yōon (ゃ・ゅ・ょ)** | Fusión en 1 sola mora | \`きょう\` (hoy) | 2 (きょ-う) |`,
    practicalApplication: {
      title: "Sprint Kana sin Romaji: 2 Filas + Auditoría de Moras y Katakana Tech",
      environmentSetup:
        "Cuaderno cuadriculado, navegador con Tofugu Hiragana/Katakana Quiz y audio de NHK World.",
      prerequisites: ["Ninguno; 20–25 minutos libres sin distracciones."],
      commandsOrCode: `# Rutina de verificación diaria (14 días sin romaji)
1. Trazado (7 min): 2 filas nuevas (10 signos) x 5 repeticiones en voz alta.
2. Quiz Tofugu (6 min): activar solo filas estudiadas hasta 100% sin pausas >2s.
3. Metrónomo moraico (6 min): leer 6 pares mínimos marcando 1 golpe por mora.
   - おばさん (4) vs. おばあさん (5)
   - ビル (2) vs. ビール (3)
   - きて (2) vs. きって (3)
4. Katakana real (6 min): leer y escribir テスト, バグ, アプリ, コーヒー, ホテル.`,
      expectedOutputs:
        "Lectura limpia de 10 signos nuevos al 100% en quiz + distinción audible de vocales largas y sokuon + 5 palabras Katakana escritas sin consultar romaji.",
      verificationSteps: [
        "Cierra la guía visual y escribe de memoria las 2 filas practicadas.",
        "Graba tu voz leyendo ビル/ビール y きて/きって y comprueba si se escucha claramente la mora extra.",
        "Identifica sin error シ vs. ツ y ソ vs. ン en una mezcla de 10 tarjetas.",
      ],
      troubleshooting: [
        "Si confundes さ/ち o ぬ/め, crea una historia visual exagerada (método Tofugu) y aísla esa pareja en 3 repeticiones seguidas.",
        "Si pronuncias la っ como una vocal extra, retén el aire en la consonante siguiente durante 1 clic completo antes de soltarla.",
      ],
      deliverables: [
        "Hoja de trazos de 2 filas de kana sin romaji.",
        "Nota de voz de 30 s leyendo 3 pares mínimos de moras y 5 préstamos en Katakana.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt:
          "Cuenta el número exacto de moras de estas 4 palabras: (a) にほん, (b) コーヒー, (c) きって, (d) びょういん.",
        hiddenSolution:
          "(a) にほん = 3 moras (に-ほ-ん). (b) コーヒー = 4 moras (コ-ー-ヒ-ー). (c) きって = 3 moras (き-っ-て). (d) びょういん = 4 moras (びょ-う-い-ん; びょ es yōon = 1 mora).",
        hint: "Recuerda: ー, っ y ん valen 1 mora cada uno; una combinación yōon (びょ) vale 1 sola mora.",
        specificFeedback:
          "Si contaste 5 en びょういん, separa yōon (ょ pequeño = 1 mora) de よ grande (2 moras).",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt:
          "Clasifica qué sistema (Hiragana o Katakana) corresponde a cada término y explica por qué: (1) la partícula de objeto directo, (2) la palabra 'smartphone', (3) la terminación verbal cortés '-masu', (4) tu propio nombre extranjero.",
        hiddenSolution:
          "(1) Hiragana (を, gramática). (2) Katakana (スマホ, préstamo extranjero). (3) Hiragana (ます, morfología verbal). (4) Katakana (nombres propios extranjeros siempre van en Katakana).",
        hint: "Pregúntate si es pegamento gramatical/nativo (Hiragana) o préstamo/nombre extranjero (Katakana).",
        specificFeedback:
          "Dominar esta frontera evita escribir partículas en Katakana o préstamos ingleses en Hiragana.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt:
          "Corrige los 3 errores en esta explicación de un principiante: 'En japonés びょういん y びよういん suenan igual; el guion ー en ビール solo decora la palabra; y la u de です siempre se pronuncia fuerte como en español'.",
        hiddenSolution:
          "1) びょういん (4 moras, hospital) y びよういん (5 moras, peluquería) son palabras distintas por yōon vs. よ grande. 2) El guion ー en ビール alarga la vocal 1 mora (cerveza vs. ビル edificio). 3) La u final de です suele ensordecerse en habla natural ('des').",
        hint: "Revisa yōon (ょ pequeño vs. よ grande), el valor fonémico de ー y el ensordecimiento de u final.",
        specificFeedback:
          "Detectar estos 3 errores demuestra oído moraico real y elimina el acento de romaji.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt:
          "Ves en un menú japonés las palabras ラーメン, カレー, コーヒー y オレンジジュース. Sin diccionario, decodifica las 4 palabras aplicando lectura de moras y vocales largas, e indica cuántas moras tiene カレー.",
        hiddenSolution:
          "ラーメン (ramen, 4 moras), カレー (curry, 3 moras: カ-レ-ー), コーヒー (café, 4 moras), オレンジジュース (jugo de naranja: o-re-n-ji jū-su).",
        hint: "Lee en voz alta cada carácter sin traducir mentalmente al español y alarga cada guion ー 1 pulso.",
        specificFeedback:
          "Decodificar menús reales en Katakana confirma que ya no dependes del romaji.",
      },
    ],
    assessmentSeparation: {
      formativeCheck:
        "Quiz diario de Tofugu (2 filas nuevas al 100%) y conteo de moras en 6 pares mínimos.",
      masteryEvaluation:
        "Respuesta escrita sin dependencia de romaji explicando roles de Hiragana/Katakana, función de ー y っ pequeño, con pares mínimos correctos (>= 80% en rúbrica).",
      certificationSimulation:
        "Lectura fluida de 15 palabras frecuentes del vocabulario JLPT N5 en Hiragana/Katakana puro sin ayuda de transcripción latina.",
    },
    consolidation: {
      essentialSummary: [
        "Hiragana cubre gramática y léxico nativo; Katakana cubre préstamos y nombres extranjeros; cada mora vale 1 pulso exacto.",
        "Dominar vocales largas (ー) y sokuon (っ/ッ) y soltar el romaji en 2 semanas desbloquea todo el japonés real.",
      ],
      activeRecallQuestions: [
        "¿Por qué ビル y ビール significan cosas completamente distintas y cuántas moras tiene cada uno?",
        "¿Qué función temporal cumple la っ pequeña (sokuon) y en qué se diferencia de つ grande?",
        "¿Cómo distingues visualmente シ/ン de ツ/ソ en Katakana sin adivinar?",
        "¿Por qué las combinaciones yōon como きゃ o びょ cuentan como 1 mora y no como 2?",
      ],
      srsCandidates: [
        {
          front: "Contraste de moras: ビル vs. ビール y おばさん vs. おばあさん",
          back: "ビル (2 moras = edificio) vs. ビール (3 moras = cerveza) | おばさん (4 moras = tía) vs. おばあさん (5 moras = abuela).",
        },
        {
          front: "Sokuon (っ): きて vs. きって",
          back: "きて (2 moras = ven) vs. きって (3 moras con pausa oclusiva = sello postal).",
        },
      ],
      connectionsToPrevious: [
        "Primer módulo del track Japonés desde 0 (JLPT N5): establece el código escrito necesario para toda la gramática posterior.",
      ],
      suggestedNextLessonId: "jp-m2-sov-particles",
    },
    structuredResources: [
      {
        source: "Learn Hiragana: The Ultimate Guide",
        author: "Tofugu",
        resourceType: "course",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 45,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.tofugu.com/japanese/learn-hiragana/",
        associatedActivity: "Estudiar 2 filas diarias y superar el quiz interactivo sin romaji.",
        recommendationReason:
          "Método mnemotécnico más efectivo para memorizar los 46 Hiragana en menos de una semana.",
      },
      {
        source: "NHK World — Hablemos en Japonés (Audio y Kana oficial)",
        author: "NHK (Japan Broadcasting Corporation)",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.nhk.or.jp/lesson/es/",
        associatedActivity: "Escuchar y repetir pronunciación nativa de vocales largas y ritmo por moras.",
        recommendationReason:
          "Fuente pública oficial japonesa en español con audio nativo claro de estándar de Tokio.",
      },
    ],
  },

  "jp-m2-sov-particles": {
    learningObjectiveId: "JP-N5-M2-SOV-PARTICLES-MASU",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "JF Standard for Japanese-Language Education (A1) · JLPT N5 Grammar Core (SOV, Particles & Polite Forms)",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Las 7 partículas esenciales y la conjugación cortés です/ます constituyen el esqueleto del 80% de las oraciones en JLPT N5. Sin precisión en partículas, el orden de palabras puede volverse ambiguo o cambiar por completo quién hace la acción.",
      problemItSolves:
        "Supera la traducción palabra por palabra desde el español (SVO y preposiciones antes del sustantivo) hacia la lógica japonesa de postposiciones y verbo siempre al final (SOV).",
      prerequisites: [
        "Lectura funcional de Hiragana y Katakana sin romaji (M1: jp-m1-kana-sov).",
      ],
      expectedCompetencies: [
        "Construir oraciones completas en orden SOV: [Tema]は [Tiempo]に [Lugar]で [Objeto]を [Verboます]。",
        "Diferenciar sin error は vs. が, に vs. で, を, へ y の, respetando la omisión de に en tiempos relativos.",
        "Conjugar です y verbos en forma cortés ます en los 4 cuadrantes (presente/futuro y pasado, afirmativo y negativo) y formular preguntas con か.",
      ],
    },
    foundations: {
      formalDefinition:
        "El japonés es una lengua de núcleo final (SOV) marcada mediante partículas postposicionales (助詞, joshi) que etiquetan la función sintáctica de cada sintagma, y codifica el registro cortés estándar mediante la cópula です y el sufijo verbal ます.",
      pedagogicalExplanation:
        "En español la preposición va ANTES del sustantivo ('en casa', 'a las 7') y el verbo va en el medio. En japonés la etiqueta (partícula) se pega DETRÁS de la palabra ('casa-で', '7 horas-に') y el verbo espera pacientemente al final para definir si la acción es afirmativa, negativa o pasada. Si quieres convertir cualquier afirmación en pregunta, no mueves nada: simplemente pegas か al final.",
      analogyOrMentalModel:
        "Imagina cada bloque de la frase como una maleta con etiqueta de aeropuerto pegada detrás (は = protagonista del tema, に = reloj/destino, で = escenario de acción, を = objeto afectado). El verbo al final es el avión que despega con todas las maletas; si añades か, pones el signo de interrogación al vuelo.",
      corePrinciples: [
        "Verbo o です SIEMPRE cierra la cláusula (nunca en medio como en español).",
        "に = existencia estática, destino o tiempo numérico puntual (7じに); で = lugar donde ocurre una acción activa (カフェでべんきょうします) o herramienta.",
        "Tiempo relativo (きょう, あした, きのう, まいにち) JAMÁS lleva partícula に.",
        "Posesión/modificador con の sigue orden inverso al español: [Dueño/Modificador] の [Cosa] (わたしのほん = mi libro).",
      ],
      bilingualTerminology: [
        {
          en: "Topic Particle は (wa) vs. Subject Particle が (ga)",
          es: "Partícula de tema は vs. sujeto específico が",
          definition:
            "は introduce el marco general ('en cuanto a X...'), mientras が identifica un sujeto específico, existencia o preferencia (ねこがすきです).",
        },
        {
          en: "Direct Object Particle を (o)",
          es: "Partícula de objeto directo を",
          definition:
            "Se escribe を pero se pronuncia 'o'; marca exactamente qué recibe la acción de un verbo transitivo (コーヒーをのみます).",
        },
        {
          en: "Polite Form (丁寧語 / です・ます)",
          es: "Registro cortés estándar (Teineigo)",
          definition:
            "Sistema de terminaciones seguras para desconocidos, trabajo y aula: ます (presente/futuro), ません (negativo), ました (pasado), ませんでした (pasado negativo).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "Paso 1 — Ensambla la plantilla maestra SOV: [Tema]は + [Tiempo] (con に solo si es hora/día/fecha) + [Lugar]で + [Objeto]を + [Verboます]。",
        "Paso 2 — Aplica la prueba de decisión に vs. で: pregunta '¿hay una actividad dinámica ocurriendo dentro del lugar?' → Sí = で (カフェで食べます); No, es destino o ubicación estática = に (東京に行きます / 家にいます).",
        "Paso 3 — Conjuga la tabla de 4 cuadrantes para です (です / ではありません / でした / ではありませんでした) y para ます (ます / ません / ました / ませんでした).",
        "Paso 4 — Convierte afirmaciones en preguntas agregando か al final (sin invertir sujeto y verbo) y responde confirmando o negando en forma cortés.",
      ],
      internalMechanisms:
        "Dado que las partículas etiquetan el rol gramatical de cada palabra, el japonés permite omitir el sujeto/tema (わたしは) cuando ya está claro por contexto sin perder precisión. Asimismo, no existe un tiempo futuro separado: la forma ます cubre tanto presente habitual como futuro cercano, desambiguado por palabras temporales como まいにち (todos los días) o あした (mañana).",
      formulasOrRules: [
        "Plantilla SOV: [Tema]は [Tiempo puntual]に [Lugar acción]で [Objeto]を [Verbo-ます/ました/ません/ませんでした]。",
        "Pregunta cortés: [Oración afirmativa en です/ます] + か。",
        "Regla temporal de に: Hora (７じに) / Día semana (げつようびに) / Fecha → SÍ lleva に; きょう / あした / きのう / まいにち → NO lleva に.",
      ],
      conceptRelationships: [
        "Esta estructura SOV + partículas alimenta directamente las conversaciones de supervivencia, horarios y presentaciones de M3 (jp-m3-survival-kanji) y toda la conjugación futura de N4.",
      ],
      limitationsAndExceptions: [
        "Con verbos de gusto/habilidad (すきです, わかります) el objeto lógico en español toma la partícula が en japonés (にほんごがわかります), no を.",
        "En registro conversacional cortés cotidiano, ではありません suele suavizarse a じゃないです, aunque en escritura formal y JLPT N5 debes reconocer ambas.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Expresar: 'Todos los días trabajo en casa' sin añadir partículas erróneas al tiempo relativo.",
        reasoning:
          "まいにち (todos los días) es tiempo relativo → sin に. 'En casa' es lugar de acción activa (trabajar) → うちで. El verbo はたらきます cierra la frase.",
        solution:
          "まいにち うち で はたらきます。",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Decir: 'Ayer no bebí café; bebí té verde en la cafetería.'",
        reasoning:
          "きのう (ayer) no lleva に. Pasado negativo de のみます es のみませんでした; pasado afirmativo es のみました. 'En la cafetería' lleva で porque beber es acción activa.",
        solution:
          "きのう コーヒー を のみませんでした。カフェ で おちゃ を のみました。",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Formular: 'Mañana a las 9 voy a Tokio. ¿Este es el libro de tu profesor?'",
        reasoning:
          "あした (sin に) + ９じに (hora puntual CON に) + とうきょうに/へ (destino de いきます). En la segunda frase, 'el libro de tu profesor' invierte el orden con の: あなた の せんせい の ほん + です + か.",
        solution:
          "あした ９じ に とうきょう に いきます。これは あなた の せんせい の ほん です か。",
      },
    ],
    misconceptions: [
      {
        mistake:
          "Poner partícula に después de きょう (hoy), あした (mañana) o きのう (ayer).",
        whyItHappens:
          "Por hipergeneralizar la regla 'に marca tiempo' sin distinguir tiempo numérico puntual de adverbios relativos.",
        incorrectExample:
          "あした に とうきょう に いきます。",
        correctedExample:
          "あした とうきょう に いきます。(Sin に después de あした).",
      },
      {
        mistake:
          "Usar に en lugar de で para indicar el lugar donde comes, estudias o trabajas.",
        whyItHappens:
          "En español 'en' traduce tanto ubicación estática como lugar de acción.",
        incorrectExample:
          "レストラン に すし を たべました。",
        correctedExample:
          "レストラン で すし を たべました。(Comer es acción activa → で).",
      },
    ],
    comparisonOrVisualMarkdown: `| Partícula | Lectura | Cuándo usarla | Trampa a evitar |
| :--- | :---: | :--- | :--- |
| **は** | *wa* | Tema de la frase | No leerla como "ha" |
| **が** | *ga* | Sujeto específico / gustos (すき) | No sustituirla por を con すき |
| **を** | *o* | Objeto directo de verbo transitivo | No usarla con いきます |
| **に** | *ni* | Hora puntual, destino, existencia | **Nunca** con きょう/あした/きのう |
| **で** | *de* | Lugar de acción activa o medio | No usarla para existencia estática |
| **へ** | *e* | Dirección hacia un destino | Se pronuncia "e", no "he" |
| **の** | *no* | Posesión / relación (B の A) | Orden inverso al español |`,
    practicalApplication: {
      title: "Taller SOV: 8 Oraciones Reales en Kana con Verificación de Partículas",
      environmentSetup:
        "Cuaderno o editor con teclado IME japonés (Hiragana/Katakana) + Jisho.org.",
      prerequisites: ["Lectura de Hiragana/Katakana (M1)."],
      commandsOrCode: `# Checklist de producción (8 oraciones en kana puro)
1. Elige 5 verbos ます: たべます, のみます, べんきょうします, はたらきます, いきます.
2. Escribe 4 frases de tu rutina usando:
   [Tema]は [Tiempo] [Lugar]で [Objeto]を [Verboます]。
3. Convierte 2 a pasado afirmativo (ました) y 2 a pasado negativo (ませんでした).
4. Audita cada frase:
   - ¿Verbo al final? (SOV)
   - ¿Sin に en きょう/あした/きのう/まいにち?
   - ¿で en lugar de acción y に en destino/hora?`,
      expectedOutputs:
        "8 oraciones escritas en Hiragana/Katakana con 0 errores de partículas ni conjugación cortés.",
      verificationSteps: [
        "Lee las 8 oraciones en voz alta verificando は='wa', を='o', へ='e'.",
        "Subraya todas las partículas y justifica oralmente cada una en español en <5 segundos.",
      ],
      troubleshooting: [
        "Si dudas entre に y で, sustituye mentalmente el verbo: si la acción 'ocurre dentro del lugar' es で; si 'vas hacia' o 'estás en' es に.",
        "Si el orden de の te confunde, recuerda: el sustantivo PRINCIPAL siempre va al final (にほんご の ほん = libro de japonés).",
      ],
      deliverables: [
        "Lista de 8 oraciones SOV en kana con su auditoría de partículas.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt:
          "Completa con la partícula correcta (は, を, に, で): わたし (1) ７じ (2) うち (3) コーヒー (4) のみます。",
        hiddenSolution:
          "(1) は (tema), (2) に (hora puntual), (3) で (lugar de acción), (4) を (objeto directo) → わたし は ７じ に うち で コーヒー を のみます。",
        hint: "Usa la plantilla maestra: [Tema]は [Hora]に [Lugar acción]で [Objeto]を [Verboます]。",
        specificFeedback:
          "Si pusiste に en うち, recuerda que beber café es una acción activa dentro del lugar → で.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt:
          "Pasa a pasado negativo cortés y luego a pregunta en pasado afirmativo: きのう レストラン で すし を たべます。",
        hiddenSolution:
          "Pasado negativo: きのう レストラン で すし を たべませんでした。 Pregunta pasado afirmativo: きのう レストラン で すし を たべました か。",
        hint: "Solo cambia el sufijo verbal al final (-ませんでした / -ました か); no muevas el resto de la frase.",
        specificFeedback:
          "En japonés el tiempo y la polaridad viven exclusivamente en la terminación del verbo final.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt:
          "Detecta y corrige los 3 errores en esta oración: きょう に カフェ に にほんご を べんきょうします でした。",
        hiddenSolution:
          "1) Eliminar に tras きょう (tiempo relativo). 2) Cambiar カフェ に por カフェ で (estudiar es acción en lugar). 3) No mezclar ます + でした; el pasado cortés de べんきょうします es べんきょうしました → きょう カフェ で にほんご を べんきょうしました。",
        hint: "Audita: (1) ¿きょう lleva に?, (2) ¿estudiar es acción activa?, (3) ¿se puede pegar でした a ます?",
        specificFeedback:
          "Corregir estas 3 trampas evita los fallos más penalizados en JLPT N5.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt:
          "Escribe en kana: 'Ayer no trabajé en la oficina; estudié japonés en casa y a las 8 bebí té con mi amigo (ともだち と)'.",
        hiddenSolution:
          "きのう かいしゃ で はたらきませんでした。うち で にほんご を べんきょうしました。８じ に ともだち と おちゃ を のみました。",
        hint: "Separa en 3 oraciones cortas SOV; omite に en きのう pero úsalo en ８じ に.",
        specificFeedback:
          "Combinar pasado negativo, pasado afirmativo, で y hora con に demuestra dominio operativo de M2.",
      },
    ],
    assessmentSeparation: {
      formativeCheck:
        "Ejercicios de relleno de partículas (は/が/を/に/で/へ/の) y transformación de 4 cuadrantes です/ます.",
      masteryEvaluation:
        "Producción en kana de 3 oraciones SOV (presente habitual, pasado en lugar de acción, futuro con hora y destino) con justificación explícita de cada partícula (>= 80%).",
      certificationSimulation:
        "Bloque de gramática JLPT N5 de selección y ordenamiento de partículas sin diccionario.",
    },
    consolidation: {
      essentialSummary: [
        "El japonés ordena la oración con el verbo al final (SOV) y etiqueta cada elemento con una partícula posterior.",
        "Dominar に vs. で, omitir に en tiempos relativos y conjugar です/ます en 4 cuadrantes cubre casi toda tu vida cotidiana en N5.",
      ],
      activeRecallQuestions: [
        "¿Cuál es la regla exacta para decidir entre に y で al hablar de un lugar?",
        "¿Por qué あした y まいにち no llevan に pero ８じ sí lo lleva?",
        "¿Cómo se forman los 4 cuadrantes (presente/pasado, +/-) de un verbo en forma ます?",
        "¿Qué cambia en el orden de palabras cuando conviertes una frase japonesa en pregunta con か?",
      ],
      srsCandidates: [
        {
          front: "Regla de oro: に vs. で para lugares",
          back: "で = lugar donde ocurre una acción activa (カフェでべんきょうします); に = destino de movimiento (とうきょうにいきます) o existencia estática.",
        },
        {
          front: "4 cuadrantes de たべます (comer)",
          back: "たべます (como/comeré) | たべません (no como) | たべました (comí) | たべませんでした (no comí).",
        },
      ],
      connectionsToPrevious: [
        "Aplica directamente el Hiragana y Katakana sin romaji dominados en jp-m1-kana-sov.",
      ],
      suggestedNextLessonId: "jp-m3-survival-kanji",
    },
    structuredResources: [
      {
        source: "NHK World — Hablemos en Japonés (Gramática y Partículas N5)",
        author: "NHK World-Japan",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 25,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.nhk.or.jp/lesson/es/",
        associatedActivity: "Practicar diálogos oficiales con partículas は, を, に, で y forma cortés です/ます.",
        recommendationReason:
          "Curso público oficial japonés en español con explicaciones progresivas de estructura SOV y audio nativo.",
      },
      {
        source: "Tae Kim's Guide to Learning Japanese — Basic Grammar",
        author: "Tae Kim",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 35,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://guidetojapanese.org/learn/",
        associatedActivity: "Repasar la lógica de partículas は, が, を, に y で con ejemplos contrastivos.",
        recommendationReason:
          "Explica la gramática desde la lógica interna japonesa en lugar de forzar equivalencias del inglés/español.",
      },
      {
        source: "Jisho.org — Diccionario Japonés-Inglés de Partículas y Verbos",
        author: "Jisho.org",
        resourceType: "tool",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 15,
        version: "live",
        validatedAt: "2026-12-30",
        url: "https://jisho.org/",
        associatedActivity: "Verificar verbos transitivos/intransitivos y etiquetas #jlpt-n5 al armar tus 8 oraciones.",
        recommendationReason:
          "Referencia rápida imprescindible basada en JMdict para validar lecturas en kana y transitividad.",
      },
    ],
  },

  "jp-m3-survival-kanji": {
    learningObjectiveId: "JP-N5-M3-SURVIVAL-TIME-KANJI25",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "JF Standard (A1) & JLPT N5 Kanji/Can-Do Core · Japan Foundation / NHK World",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Pagar clases 1-a-1 con un profesor nativo sin saber presentarte, decir horas ni pedir que repitan en japonés desperdicia el 50% de las primeras sesiones en español/inglés. Este módulo te entrega el kit completo para llegar listo a tu primera clase real.",
      problemItSolves:
        "Resuelve el bloqueo inicial al hablar con nativos (etiqueta, frases de aula, excepciones de horas) y desmitifica el estudio de Kanji anclando tus primeros 25 caracteres en palabras reales en lugar de listas aisladas.",
      prerequisites: [
        "Lectura de Hiragana/Katakana sin romaji (jp-m1-kana-sov).",
        "Orden SOV, partículas base y forma cortés です/ます (jp-m2-sov-particles).",
      ],
      expectedCompetencies: [
        "Realizar una autopresentación cortés completa (はじめまして ... よろしくおねがいします) y gestionar el aula en japonés.",
        "Usar números del 1 al 100 y decir cualquier hora respetando las 3 excepciones obligatorias (よじ, しちじ, くじ).",
        "Reconocer significado y lectura en contexto de los primeros 25 kanji JLPT N5 (números, tiempo, personas y acciones).",
      ],
    },
    foundations: {
      formalDefinition:
        "La competencia funcional N5 combina fórmulas pragmáticas de cortesía (aisatsu y lenguaje de aula), el sistema numérico y horario con alomorfos regulares/irregulares, y el reconocimiento léxico de kanji fundamentales aprendidos dentro de palabras completas.",
      pedagogicalExplanation:
        "En japonés la cortesía no es un adorno: abrir con はじめまして y cerrar con よろしくおねがいします establece el marco social correcto con profesores y colegas. En horas, solo necesitas recordar 3 excepciones de memoria (4=よじ, 7=しちじ, 9=くじ) porque el resto sigue la regla número + じ. Y para los kanji, la clave cognitiva es aprender 'palabra + contexto' (今日 = きょう hoy, 水 = みず agua) en vez de memorizar tablas abstractas de lecturas.",
      analogyOrMentalModel:
        "Piensa en tus primeros 25 kanji como iconos universales de una app (💧=水, 👤=人, 📅=日): una vez que los reconoces dentro de 1 palabra real, tu cerebro deja de 'deletrear' y lee por significado al instante.",
      corePrinciples: [
        "Protocolo de aula en japonés: もういちどおねがいします (otra vez), もうすこしゆっくりおねがいします (más despacio), すみません、わかりません (no entiendo).",
        "3 excepciones horarias innegociables: 四時 = よじ, 七時 = しちじ, 九時 = くじ.",
        "Aprender Kanji siempre en vocabulario real (ej. 日本人, 先生, 食べます), nunca como lecturas On/Kun sueltas.",
        "Regla de registro: usar よろしくおねがいします (formal) con profesores/colegas y reservar よろしくね para amigos cercanos.",
      ],
      bilingualTerminology: [
        {
          en: "Aisatsu (挨拶 / Social Greetings & Etiquette)",
          es: "Fórmulas sociales de saludo y etiqueta",
          definition:
            "Expresiones ritualizadas indispensables en la interacción japonesa como はじめまして (mucho gusto al conocerse) y よろしくおねがいします.",
        },
        {
          en: "Kanji in Context (語彙ベース学習)",
          es: "Aprendizaje de kanji basado en vocabulario",
          definition:
            "Estrategia cognitiva que asocia cada kanji con una palabra frecuente y su lectura real en Hiragana en lugar de memorizar listas abstractas.",
        },
        {
          en: "Irregular Hour Readings (時間の例外読み)",
          es: "Lecturas irregulares de la hora",
          definition:
            "Cambios fonéticos obligatorios al unir 4, 7 y 9 con 時 (じ): よじ (4:00), しちじ (7:00) y くじ (9:00).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "Paso 1 — Memoriza y ensaya en voz alta el guion de autopresentación de 5 bloques: はじめまして → [Nombre]です → [País]からきました → [Profesión]です → よろしくおねがいします。",
        "Paso 2 — Automatiza las 5 frases de supervivencia en clase y restaurantes (もういちど, ゆっくり, わかりません, [X]をください, すみません).",
        "Paso 3 — Domina números 1–100 (十=10, 百=100) y entrena en voz alta las horas con énfasis en 四時 (よじ), 七時 (しちじ), 九時 (くじ) y 半 (はん = y media).",
        "Paso 4 — Agrupa los 25 kanji N5 en 4 familias semánticas (10 números, 5 tiempo, 5 personas/país, 5 acciones/mundo) y crea tarjetas SRS con palabra completa.",
      ],
      internalMechanisms:
        "Muchos kanji poseen lectura nativa japonesa (Kun'yomi, frecuente en palabras sueltas y verbos como 水 みず o 食べます たべます) y lectura sino-japonesa (On'yomi, frecuente en compuestos de dos kanji como 日本人 にほんじん o 時間 じかん). Aprenderlos dentro de palabras reales permite absorber ambas lecturas sin sobrecarga de memoria.",
      formulasOrRules: [
        "Autopresentación formal: はじめまして。[Nombre]です。[País]からきました。[Profesión]です。よろしくおねがいします。",
        "Pedido cortés universal: すみません、[Objeto] を ください (o おねがいします)。",
        "Excepciones horarias: 4:00 = よじ (❌ よんじ) | 7:00 = しちじ | 9:00 = くじ (❌ きゅうじ) | :30 = はん.",
      ],
      conceptRelationships: [
        "Integra Katakana (tu nombre y país), SOV/partículas (からきました, をください) y tus primeros 25 kanji para cerrar el nivel base JLPT N5 listo para conversación real con profesor.",
      ],
      limitationsAndExceptions: [
        "今日 (hoy) tiene una lectura irregular de compuesto (きょう, jukujikun) que no se deduce sumando las lecturas sueltas de 今 y 日.",
        "No uses よろしくね ni だよ con un profesor nuevo o en entrevistas: mantén siempre です y よろしくおねがいします hasta que exista confianza explícita.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Pedir agua y ramen, y confirmar que la reunión es a las 4:30 y la cena a las 9:00.",
        reasoning:
          "Usa を ください para pedir; aplica las excepciones 四時 = よじ (con はん para :30) y 九時 = くじ.",
        solution:
          "すみません、水 (みず) と ラーメン を ください。かいぎ は 四時 (よじ) はん です。ばんごはん は 九時 (くじ) です。",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Presentarte profesionalmente y pedirle al profesor que hable un poco más despacio cuando no entiendes.",
        reasoning:
          "Combina apertura formal, Katakana para nombre/país/rol, rutina diaria SOV y frase exacta de regulación del aula.",
        solution:
          "はじめまして。アレックス です。コロンビア から きました。エンジニア です。まいにち にほんご を べんきょうします。よろしく おねがいします。すみません、もう すこし ゆっくり おねがいします。",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Leer y traducir una nota corta con kanji N5 sin furigana: 今日、七時半に日本人の先生と水とラーメンを食べます。",
        reasoning:
          "Descompone cada compuesto por familia: 今日 (きょう hoy), 七時半 (しちじはん 7:30), 日本人 (にほんじん japonés), 先生 (せんせい profesor), 水 (みず agua), 食べます (たべます comer).",
        solution:
          "Lectura: きょう、しちじはん に にほんじん の せんせい と みず と ラーメン を たべます。 Significado: 'Hoy a las 7:30 comeré ramen (y tomaré agua) con mi profesor japonés.'",
      },
    ],
    misconceptions: [
      {
        mistake:
          "Decir 'よんじ' (4:00) o 'きゅうじ' (9:00) aplicando la regla regular de números.",
        whyItHappens:
          "El estudiante aprende 4=よん y 9=きゅう y concatena mecánicamente con じ.",
        incorrectExample:
          "かいぎ は よんじ と きゅうじ です。",
        correctedExample:
          "かいぎ は よじ と くじ です。(Siempre よじ y くじ para horas).",
      },
      {
        mistake:
          "Intentar memorizar todas las lecturas On'yomi y Kun'yomi de un kanji antes de saber 1 sola palabra útil con él.",
        whyItHappens:
          "Muchos listados antiguos presentan 5 lecturas aisladas sin contexto comunicativo.",
        incorrectExample:
          "Memorizar '日 = ニチ, ジツ, ひ, -び, -か' sin saber leer 今日 ni 日本.",
        correctedExample:
          "Aprender primero las palabras de alta frecuencia: 日本 (にほん), 今日 (きょう), 毎日 (まいにち).",
      },
    ],
    comparisonOrVisualMarkdown: `| Familia (25 Kanji) | Caracteres | Palabras de Anclaje + Lectura |
| :--- | :--- | :--- |
| **Números (10)** | 一 二 三 四 五 六 七 八 九 十 | 四時 (\`よじ\`), 七時半 (\`しちじはん\`), 九時 (\`くじ\`) |
| **Tiempo (5)** | 日 月 年 今 時 | 今日 (\`きょう\`), 今月 (\`こんげつ\`), 時間 (\`じかん\`) |
| **Personas / País (5)** | 人 私 先 生 本 | 日本人 (\`にほんじん\`), 先生 (\`せんせい\`), 本 (\`ほん\`) |
| **Acciones / Mundo (5)** | 水 食 飲 行 見 | 水 (\`みず\`), 食べます (\`たべます\`), 行きます (\`いきます\`) |`,
    practicalApplication: {
      title: "Simulacro de Primera Clase (15 min) + Mazos de 25 Kanji N5",
      environmentSetup:
        "Grabadora de voz, flashcards SRS y Jisho.org (#jlpt-n5 #kanji).",
      prerequisites: ["Hiragana, Katakana y plantilla SOV (M1 y M2)."],
      commandsOrCode: `# Protocolo de validación pre-profesor (25 min)
1. Tarjetas SRS (10 min): crea 10 cartas con palabra real en el frente:
   日(日本), 月(今月), 今(今日), 時(四時), 人(日本人), 本(本), 水(水), 食(食べます), 行(行きます), 見(見ます).
2. Drill de horas (5 min): pronuncia en voz alta 1:00, 4:00(よじ), 7:30(しちじはん), 9:00(くじ), 10:30.
3. Grabación en vivo (10 min):
   - Autopresentación formal de 5 frases sin leer.
   - 3 frases de aula: もういちど / もうすこしゆっくり / すみません、わかりません.`,
      expectedOutputs:
        "10 tarjetas SRS activas de kanji N5 + grabación fluida de 45–60 s con autopresentación, horas irregulares y frases de aula.",
      verificationSteps: [
        "Escucha tu grabación y verifica que dijiste よじ, しちじ y くじ sin caer en よんじ/きゅうじ.",
        "Tapa las lecturas de 日本人, 水, 食べます, 四時 y 今日 y léelas en <10 segundos.",
      ],
      troubleshooting: [
        "Si te trabas al decir よろしくおねがいします, divídelo en 2 bloques rítmicos: よ-ろ-し-く + お-ね-が-い-し-ま-す a velocidad lenta.",
        "Si olvidas la lectura de 今日 (きょう), asóciala siempre a su pareja きのう (ayer) / きょう (hoy) / あした (mañana).",
      ],
      deliverables: [
        "Mazo inicial de 10 tarjetas SRS de kanji N5 en contexto.",
        "Audio de simulacro de primera clase listo para profesor nativo.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt:
          "Escribe en Hiragana la lectura correcta de estas 4 horas: 4:00, 7:00, 7:30 y 9:00.",
        hiddenSolution:
          "4:00 = よじ | 7:00 = しちじ | 7:30 = しちじはん | 9:00 = くじ.",
        hint: "Las 3 excepciones de la tabla horaria son precisamente 4, 7 y 9; ':30' se añade con はん.",
        specificFeedback:
          "Evitar よんじ y きゅうじ hace que tu japonés suene natural desde la primera clase.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt:
          "Traduce al japonés cortés estas 3 situaciones de aula: (1) 'Una vez más, por favor', (2) 'Un poco más despacio, por favor', (3) 'Disculpe, no entiendo'.",
        hiddenSolution:
          "(1) もう いちど おねがいします。 (2) もう すこし ゆっくり おねがいします。 (3) すみません、わかりません。",
        hint: "Usa おねがいします para peticiones corteses y すみません antes de admitir que no entiendes.",
        specificFeedback:
          "Estas 3 frases te permiten sostener toda tu primera clase 100% en japonés sin cambiar a español.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt:
          "Escribe la lectura en Hiragana y el significado de estos 5 términos con kanji N5: 日本人, 水, 食べます, 四時, 今日.",
        hiddenSolution:
          "日本人 (にほんじん = persona japonesa) | 水 (みず = agua) | 食べます (たべます = comer/comeré) | 四時 (よじ = 4:00) | 今日 (きょう = hoy).",
        hint: "Recuerda que 今日 tiene lectura especial de compuesto (きょう) y 四時 es excepción horaria (よじ).",
        specificFeedback:
          "Leer estos 5 kanji en contexto sin furigana confirma tu base léxica de los primeros 25 kanji N5.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt:
          "Redacta el guion completo de tus primeros 45 segundos en una clase de prueba en italki: saludo, nombre, país, profesión, qué hora es en tu país (usa 4:30 o 9:00), cierre cortés y cómo pedirías al profesor repetir una frase.",
        hiddenSolution:
          "はじめまして。[Nombre] です。コロンビア から きました。エンジニア です。いま 九時 (くじ) です。よろしく おねがいします。もし わからなかったら: すみません、もう いちど ゆっくり おねがいします。",
        hint: "Sigue la secuencia: saludo → nombre/país/rol → hora actual con excepción → cierre formal → frase de aula.",
        specificFeedback:
          "Con este guion automatizado en voz alta estás 100% listo para tu primera sesión con profesor nativo.",
      },
    ],
    assessmentSeparation: {
      formativeCheck:
        "Quiz rápido de excepciones horarias (4/7/9) y tarjetas de reconocimiento de los 25 kanji N5.",
      masteryEvaluation:
        "Simulacro escrito/oral de primera clase: autopresentación formal de 4 frases, frase de regulación de velocidad y lectura/significado de 5 kanji N5 clave (>= 80%).",
      certificationSimulation:
        "Sección de lectura de kanji y diálogos cortos de supervivencia nivel JLPT N5.",
    },
    consolidation: {
      essentialSummary: [
        "Con kana limpio (M1), SOV + partículas (M2), cortesía de aula, excepciones horarias (よじ/しちじ/くじ) y 25 kanji en contexto (M3), quedas listo para un profesor nativo.",
      ],
      activeRecallQuestions: [
        "¿Cuáles son las 3 excepciones obligatorias al decir la hora en japonés?",
        "¿Cómo pides educadamente a un profesor japonés que hable más despacio?",
        "¿Por qué conviene aprender Kanji dentro de palabras reales (como 日本人 o 食べます) en vez de listas de lecturas sueltas?",
        "¿Qué 4 condiciones confirman que estás listo para iniciar clases 1-a-1 con profesor?",
      ],
      srsCandidates: [
        {
          front: "Las 3 excepciones horarias de JLPT N5",
          back: "4:00 = 四時 (よじ) | 7:00 = 七時 (しちじ) | 9:00 = 九時 (くじ).",
        },
        {
          front: "Frase de aula: 'Un poco más despacio, por favor'",
          back: "もう すこし ゆっくり おねがいします。",
        },
      ],
      connectionsToPrevious: [
        "Cierra el bloque base JLPT N5 integrando la lectura sin romaji (jp-m1-kana-sov) y la sintaxis SOV (jp-m2-sov-particles).",
      ],
    },
    structuredResources: [
      {
        source: "Jisho.org — Lista Filtrada de Kanji JLPT N5",
        author: "Jisho.org",
        resourceType: "tool",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 20,
        version: "live",
        validatedAt: "2026-12-30",
        url: "https://jisho.org/search/%23jlpt-n5%20%23kanji",
        associatedActivity: "Consultar orden de trazos y 1 palabra de anclaje por cada kanji de los 25 iniciales.",
        recommendationReason:
          "Permite verificar radicales, trazos y vocabulario oficial N5 de cada carácter.",
      },
      {
        source: "NHK World — Frases Útiles y Diálogos de Supervivencia",
        author: "NHK World-Japan",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.nhk.or.jp/lesson/es/",
        associatedActivity: "Hacer shadowing de la autopresentación y frases de cortesía en audio nativo.",
        recommendationReason:
          "Referencia oficial en español con pronunciación estándar clara y notas culturales.",
      },
    ],
  },

  "mus-guitar-m1": {
    learningObjectiveId: "MUS-GUITAR-01-ERGONOMICS-CHORDS-RHYTHM",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "JustinGuitar Beginner Course Grade 1 Curriculum · Ergonomics, Open Chords & Metronome Timing",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "El 90% de quienes abandonan la guitarra en el primer mes no fallan por 'falta de talento', sino por dolor innecesario (mala pisada y exceso de fuerza) y por intentar tocar canciones antes de automatizar cambios de acordes con un pulso continuo.",
      problemItSolves:
        "Elimina el trasteo (buzz), las cuerdas muteadas accidentalmente y el vicio de frenar el rasgueo en cada cambio de acorde, construyendo memoria muscular limpia en 15–20 minutos diarios.",
      prerequisites: [
        "Guitarra (acústica, clásica o eléctrica) y acceso a un afinador + metrónomo (app gratuita o web).",
        "Uñas cortas en la mano izquierda (mano del mástil) para poder pisar de punta.",
      ],
      expectedCompetencies: [
        "Afinar en estándar (E–A–D–G–B–e) y aplicar la biomecánica de presión mínima justo detrás del traste.",
        "Ejecutar limpios los 5 acordes abiertos esenciales (Em, G, C, D, A) auditando cuerda por cuerda.",
        "Superar 30 cambios limpios por minuto (One-Minute Changes) y mantener un péndulo constante de rasgueo en 4/4 a 60 BPM.",
      ],
    },
    foundations: {
      formalDefinition:
        "La técnica inicial de guitarra integra afinación estándar (E2–A2–D3–G3–B3–E4), biomecánica de mínima tensión (palanca con pulgar opuesto y punto de contacto inmediatamente detrás de la varilla metálica del traste), automatización motora de cambios de acordes abiertos y continuidad rítmica subordinada a un pulso externo (metrónomo).",
      pedagogicalExplanation:
        "Una cuerda suena limpia cuando vibra libremente desde la barrita metálica del traste hacia el puente. Si pisas en medio del casillero o lejos del metal, la cuerda vibra contra la varilla y produce 'trasteo' (buzz), lo que te hace apretar más fuerte y cansar la muñeca. Acercar la yema justo detrás del metal reduce la fuerza necesaria a la mitad. Paralelamente, la mano derecha lleva el ritmo como un péndulo de reloj: aunque la izquierda tarde una fracción de segundo en armar el acorde, el reloj nunca se detiene.",
      analogyOrMentalModel:
        "Tu mano derecha es un tren que jamás frena en la estación (el metrónomo); tu mano izquierda son los pasajeros (los acordes) que deben aprender a subir a tiempo mediante repetición corta (One-Minute Changes). Si detienes el tren cada vez que un pasajero tarda, arruinas el viaje completo (el groove de la canción).",
      corePrinciples: [
        "Afina siempre antes de tocar (E–A–D–G–B–e) para calibrar tu oído desde el día 1.",
        "Pisa con la punta del dedo en arco justo detrás del traste metálico (nunca encima ni en el extremo izquierdo).",
        "Prueba de presión mínima: afloja hasta que la cuerda suene apagada y añade solo el 10% de presión para que suene limpia.",
        "Consistencia > maratones: 15 minutos diarios superan ampliamente a 2 horas un solo día a la semana.",
      ],
      bilingualTerminology: [
        {
          en: "Fret Buzz",
          es: "Trasteo (zumbido metálico de cuerda)",
          definition:
            "Vibración sucia causada por pisar demasiado lejos de la varilla metálica del traste o con presión insuficiente.",
        },
        {
          en: "One-Minute Changes (OMC)",
          es: "Cambios en un minuto (drill motor)",
          definition:
            "Ejercicio cronometrado de 60 segundos alternando un par de acordes (ej. G↔C) para medir objetivamente la automatización motora (meta inicial: 30/min, meta fluida: 60/min).",
        },
        {
          en: "Strumming Pendulum",
          es: "Péndulo constante de rasgueo",
          definition:
            "Movimiento continuo arriba-abajo de la mano derecha sincronizado al pulso (abajo en 1-2-3-4, arriba en '&') que no se detiene durante los cambios de acorde.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "Paso 1 — Afinación y postura: afina 6ª→1ª (E–A–D–G–B–e), relaja hombros, apoya el pulgar izquierdo detrás del centro del mástil y arquea las falanges.",
        "Paso 2 — Auditoría cuerda por cuerda: arma cada acorde (Em, A, D, G, C) y toca las cuerdas una por una; si alguna suena 'thud' apagada, arquea el dedo vecino que la está rozando.",
        "Paso 3 — Entrenamiento motor con One-Minute Changes: cronometra 60 s en 3 pares clave (Em↔D, G↔C, D↔A), priorizando dedos guía que se mueven lo mínimo posible y anotando tu puntaje diario.",
        "Paso 4 — Ritmo con metrónomo a 60 BPM: toca | G | Em | C | D | con 4 rasgueos abajo por compás sin detener jamás el péndulo derecho; luego introduce el patrón ↓  ↓ ↑  ↑ ↓ ↑ y 3 min de independencia fingerstyle (p-i-m-a).",
      ],
      internalMechanisms:
        "La mielinización motora en los dedos de la mano izquierda ocurre durante el descanso nocturno tras estímulos cortos y frecuentes. Practicar 15 minutos diarios con pausas de micro-corrección genera redes motoras más limpias y callos saludables sin tendinitis, mientras que apretar el mástil en exceso activa músculos flexores antagonistas que frenan la velocidad de cambio.",
      formulasOrRules: [
        "Afinación estándar (6ª→1ª): E – A – D – G – B – e (Elephants And Donkeys Grow Big Ears).",
        "Acordes abiertos base (6-5-4-3-2-1): Em (022000) · A (x02220) · D (xx0232) · G (320003) · C (x32010).",
        "Umbrales One-Minute Changes: >= 30 cambios/min = listo para canciones lentas | >= 60 cambios/min = cambio fluido en tiempo real.",
      ],
      conceptRelationships: [
        "Los 5 acordes abiertos y la disciplina de metrónomo de este módulo comparten base armónica y rítmica con las tríadas de Piano (mus-piano-m1) y te permiten acompañarte al cantar en rango cómodo (mus-canto-m1).",
      ],
      limitationsAndExceptions: [
        "Las guitarras acústicas con cuerdas de acero nuevas requieren más tensión que una guitarra clásica de nailon; si sientes dolor agudo en muñeca o tendones (distinto a la molestia normal en las yemas), detén la práctica y corrige el ángulo de la muñeca.",
        "El dedo guía (anchor finger) no existe en todos los pares (ej. G→C requiere recolocación completa), pero sí acelera drásticamente cambios como G→D o Em→C.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Al arpegiar el acorde C cuerda por cuerda, la 1ª cuerda (e aguda al aire) suena apagada ('thud').",
        reasoning:
          "La parte carnosa del dedo 1 (que pisa el traste 1 de la 2ª cuerda) está inclinada hacia abajo y roza la 1ª cuerda. Apretar más fuerte empeora el colapso.",
        solution:
          "Adelanta ligeramente la muñeca hacia afuera, baja el pulgar 1 cm detrás del mástil y arquea la punta del dedo 1 casi perpendicular al diapasón hasta que la 1ª cuerda suene cristalina.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "El estudiante domina los 4 acordes por separado pero frena 1 segundo cada vez que pasa de C a D.",
        reasoning:
          "El cerebro está esperando a que la mano izquierda termine para mover la derecha, rompiendo el compás de 4/4.",
        solution:
          "Mantén el péndulo derecho en ↓ ↓ ↓ ↓ a 60 BPM sin parar jamás; en el pulso 4 de C, empieza a levantar los dedos ligeramente antes (anticipo de 1/8 de pulso) para aterrizar en D justo en el pulso 1 del siguiente compás.",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Pasar de 4 rasgueos abajo básicos al patrón universal ↓  ↓ ↑  ↑ ↓ ↑ y añadir 3 min de independencia p-i-m-a.",
        reasoning:
          "El truco del patrón folk/pop es que la mano derecha sigue subiendo y bajando en TODOS los tiempos (1-&-2-&-3-&-4-&), simplemente 'pasa al aire' sin tocar cuerdas en el 1-&, 2 y 3.",
        solution:
          "Cuenta en voz alta '1 (↓), 2 (↓) & (↑), [3 al aire ↓] & (↑), 4 (↓) & (↑)' a 60 BPM y complementa con arpegio lento p(6ª)-i(3ª)-m(2ª)-a(1ª) en Em a 55 BPM.",
      },
    ],
    misconceptions: [
      {
        mistake:
          "Creer que el trasteo se arregla apretando el mástil con toda la fuerza de la mano.",
        whyItHappens:
          "Intuitivamente se asocia 'cuerda que suena mal' con 'falta fuerza', ignorando la posición respecto al traste.",
        incorrectExample:
          "Pisar en el borde izquierdo del casillero haciendo palanca con el pulgar tenso hasta que duele la muñeca.",
        correctedExample:
          "Deslizar la yema justo detrás de la barrita metálica derecha del traste y usar la prueba de presión mínima.",
      },
      {
        mistake:
          "Detener el rasgueo de la mano derecha hasta que la mano izquierda coloque perfectamente el acorde.",
        whyItHappens:
          "El principiante prioriza la perfección armónica de un acorde aislado sobre la continuidad rítmica de la canción.",
        incorrectExample:
          "Tocar G (1-2-3-4) ... pausa de 2 segundos ... C (1-2-3-4).",
        correctedExample:
          "Mantener el metrónomo y el péndulo derecho en movimiento continuo; el ritmo manda siempre en música en vivo.",
      },
    ],
    comparisonOrVisualMarkdown: `| Acorde | Diagrama (6-5-4-3-2-1) | Cuerda de inicio | Foco técnico de limpieza |
| :--- | :---: | :---: | :--- |
| **Em** | \`0-2-2-0-0-0\` | 6ª (E) | Dejar sonar libre la 3ª cuerda (\`G\`) |
| **A** | \`x-0-2-2-2-0\` | 5ª (A) | Agrupar dedos 1-2-3 cerca del traste 2 |
| **D** | \`x-x-0-2-3-2\` | 4ª (D) | Arquear dedo 3 para no mutear la 1ª cuerda |
| **G** | \`3-2-0-0-0-3\` | 6ª (E) | Muñeca relajada; pulgar centrado atrás |
| **C** | \`x-3-2-0-1-0\` | 5ª (A) | Arquear dedo 1 para liberar 1ª cuerda |`,
    practicalApplication: {
      title: "Rutina Diaria de 20 Min: Afinación + One-Minute Changes + Metrónomo 60 BPM",
      environmentSetup:
        "Guitarra, silla sin apoyabrazos, afinador online (Fender) y metrónomo a 60 BPM.",
      prerequisites: ["Uñas cortas en mano izquierda."],
      commandsOrCode: `# Bloque diario de 20 minutos (registrar puntajes)
[Min 00-03] Afinar E-A-D-G-B-e y revisar postura (hombros sueltos, pulgar centrado).
[Min 03-08] Auditoría cuerda por cuerda: Em, A, D, G, C (0 cuerdas muteadas).
[Min 08-14] One-Minute Changes (60s cada par, anotar número exacto):
            - Par 1: Em <-> D
            - Par 2: G  <-> C
            - Par 3: D  <-> A
[Min 14-20] Metrónomo 60 BPM: | G | Em | C | D | (2 minutos continuos sin frenar).`,
      expectedOutputs:
        "Registro cuantitativo de 3 pares de One-Minute Changes + 2 minutos ininterrumpidos de progresión en 4/4 a 60 BPM.",
      verificationSteps: [
        "Arpegia lentamente los 5 acordes y confirma que ninguna cuerda al aire suena apagada.",
        "Graba 30 s del bloque con metrónomo y escucha si el rasgueo cae exactamente sobre cada clic.",
      ],
      troubleshooting: [
        "Si el cambio G↔C queda por debajo de 15/min, practica primero 'air changes' (colocar C en el aire y aterrizar los 3 dedos a la vez).",
        "Si duelen las yemas, limita la sesión a 12–15 min los primeros 10 días hasta que se formen callos finos.",
      ],
      deliverables: [
        "Tabla semanal de puntajes One-Minute Changes (Em↔D, G↔C, D↔A).",
        "Audio/video de 2 minutos continuos de | G | Em | C | D | a 60 BPM.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt:
          "Escribe de memoria la afinación estándar de la 6ª a la 1ª cuerda y di desde qué cuerda se rasguean los acordes D y C.",
        hiddenSolution:
          "Afinación estándar: E–A–D–G–B–e (Mi–La–Re–Sol–Si–mi). El acorde D se rasguea desde la 4ª cuerda (D) y el acorde C desde la 5ª cuerda (A).",
        hint: "Usa la mnemotecnia Elephants And Donkeys Grow Big Ears y revisa las 'x' del diagrama.",
        specificFeedback:
          "Respetar la cuerda de bajo raíz hace que cada acorde suene claro y profesional.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt:
          "Al tocar D (x-x-0-2-3-2), la 1ª cuerda suena apagada y la 3ª trastea. ¿Qué dos micro-ajustes exactos lo corrigen?",
        hiddenSolution:
          "1) Arquear el dedo 3 (2ª cuerda, traste 3) para que su yema no roce la 1ª cuerda. 2) Acercar el dedo 1 (3ª cuerda, traste 2) justo detrás de la varilla metálica del traste 2.",
        hint: "Distingue entre cuerda muteada (roce de dedo vecino) y trasteo (distancia al metal del traste).",
        specificFeedback:
          "Saber diagnosticar cuerda por cuerda te evita reforzar posiciones sucias.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt:
          "Explica la mecánica de One-Minute Changes y por qué mantener el péndulo derecho en movimiento constante corrige mejor los cambios que detenerse a perfeccionar cada acorde.",
        hiddenSolution:
          "One-Minute Changes mide cambios limpios en 60 s para forzar memoria muscular rápida (meta 30→60/min). Mantener el péndulo derecho obliga al cerebro a anticipar el acorde dentro del pulso real, preservando el groove musical en vez de memorizar pausas arrítmicas.",
        hint: "Conecta la métrica de velocidad de mano izquierda con la regla del tren/péndulo en mano derecha.",
        specificFeedback:
          "Priorizar el pulso continuo es la diferencia clave entre sonar como ejercicio y sonar como música real.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt:
          "Diseña un plan de 15 minutos diarios durante 7 días para dominar los cambios de *Knockin' on Heaven's Door* (| G | D | Am/C |) a 65 BPM sin sobrecargar la muñeca.",
        hiddenSolution:
          "Min 0–2: afinación y prueba de presión mínima. Min 2–5: auditoría cuerda por cuerda de G, D y C. Min 5–9: One-Minute Changes en G↔D y D↔C (anotando récord diario). Min 9–15: metrónomo a 55 BPM (días 1–3) subiendo a 65 BPM (días 4–7) tocando la progresión con péndulo continuo sin frenar.",
        hint: "Estructura los 15 minutos en: afinación → limpieza → OMC → metrónomo progresivo.",
        specificFeedback:
          "Este formato de micro-práctica deliberada es transferible a cualquier canción nueva que aprendas.",
      },
    ],
    assessmentSeparation: {
      formativeCheck:
        "Auditoría diaria cuerda por cuerda de Em, A, D, G, C y registro de puntajes One-Minute Changes.",
      masteryEvaluation:
        "Evaluación conceptual y técnica sobre pisada detrás del traste, protocolo One-Minute Changes y principio del péndulo constante (>= 80%).",
      certificationSimulation:
        "Ejecución grabada de 2 minutos continuos de | G | Em | C | D | a 60 BPM con sonido limpio y >= 30 cambios/min.",
    },
    consolidation: {
      essentialSummary: [
        "Pisar justo detrás del traste con presión mínima elimina el trasteo y previene lesiones.",
        "One-Minute Changes automatiza los 5 acordes abiertos (Em, A, D, G, C) y el péndulo continuo con metrónomo construye ritmo real en 15 min/día.",
      ],
      activeRecallQuestions: [
        "¿En qué punto exacto del casillero debe apoyarse la yema del dedo y por qué?",
        "¿Cuál es la meta inicial y la meta fluida en One-Minute Changes?",
        "¿Qué debe hacer tu mano derecha si la izquierda llega tarde a un cambio de acorde?",
        "¿Por qué 15 minutos diarios producen mejores resultados que 2 horas un domingo?",
      ],
      srsCandidates: [
        {
          front: "Regla anti-trasteo en guitarra",
          back: "Pisar con la punta del dedo en arco justo detrás de la barrita metálica del traste con la presión mínima necesaria.",
        },
        {
          front: "5 acordes abiertos esenciales (6-5-4-3-2-1)",
          back: "Em (022000) · A (x02220) · D (xx0232) · G (320003) · C (x32010).",
        },
      ],
      connectionsToPrevious: [
        "Primer módulo del track Música desde 0: establece hábitos de práctica deliberada con metrónomo reutilizados en Piano y Canto.",
      ],
      suggestedNextLessonId: "mus-piano-m1",
    },
    structuredResources: [
      {
        source: "JustinGuitar — Beginner Guitar Course Grade 1",
        author: "Justin Sandercoe",
        resourceType: "course",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 30,
        version: "Grade 1",
        validatedAt: "2026-12-30",
        url: "https://www.justinguitar.com/classes/beginner-guitar-course-grade-one",
        associatedActivity: "Seguir el protocolo oficial de One-Minute Changes y postura de Grade 1.",
        recommendationReason:
          "Referencia pedagógica gratuita más reconocida mundialmente para guitarra desde cero sin vicios.",
      },
      {
        source: "Fender Online Guitar Tuner",
        author: "Fender",
        resourceType: "tool",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 5,
        version: "live",
        validatedAt: "2026-12-30",
        url: "https://www.fender.com/online-guitar-tuner",
        associatedActivity: "Afinar E–A–D–G–B–e antes de cada sesión diaria.",
        recommendationReason:
          "Afinador gratuito confiable para calibrar el instrumento y entrenar el oído desde el día 1.",
      },
    ],
  },

  "mus-piano-m1": {
    learningObjectiveId: "MUS-PIANO-01-POSTURE-SCALE-TRIADS",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "ABRSM / Royal Conservatory Preparatory Piano Technique & Musictheory.net Fundamentals",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "El piano es el instrumento más visual para entender la música moderna (armonía, acordes y acompañamiento), pero intentar juntar ambas manos el primer día con dedos planos genera frustración, tensión de muñeca y bloqueos de coordinación.",
      problemItSolves:
        "Construye orientación táctil instantánea del teclado, ergonomía en cúpula, fluidez en el paso del pulgar (escala de Do mayor) e independencia real de manos mediante el método de 3 capas.",
      prerequisites: [
        "Teclado o piano (idealmente 61+ teclas) y metrónomo a 55–60 BPM.",
      ],
      expectedCompetencies: [
        "Ubicar instantáneamente cualquier Do (C) y Fa (F) usando los grupos de 2 y 3 teclas negras.",
        "Ejecutar la escala de Do mayor con digitación estándar (MD: 1-2-3-1-2-3-4-5) y paso suave del pulgar sin levantar el codo.",
        "Tocar la progresión universal I–V–vi–IV (C–G–Am–F) aplicando el método de 3 capas hasta coordinar ambas manos a 55–60 BPM.",
      ],
    },
    foundations: {
      formalDefinition:
        "La técnica pianística inicial articula la topografía periódica de 12 semitonos (grupos de 2 y 3 teclas negras), la alineación biomecánica en cúpula con muñeca nivelada, la digitación estándar de escalas mayores con paso del pulgar y la construcción de tríadas diatónicas (1ª–3ª–5ª) coordinadas por capas independientes.",
      pedagogicalExplanation:
        "El teclado no son 88 teclas caóticas: es un bloque de 12 teclas repetido varias veces. Do siempre está a la izquierda de 2 negras y Fa a la izquierda de 3 negras. Para tocar 8 notas con 5 dedos sin dar saltos, el pulgar (1) pasa suavemente por debajo del dedo 3 al llegar a Fa (1-2-3-1-2-3-4-5). Y para acompañar cientos de canciones pop, basta con formar tríadas ('una tecla sí, una tecla no' con dedos 1-3-5) sobre C, G, Am y F, estudiando primero cada mano por separado antes de unirlas.",
      analogyOrMentalModel:
        "Imagina el método de 3 capas como aprender a conducir un auto manual: primero automatizas el volante (solo mano derecha), luego los pedales (solo mano izquierda) y solo cuando cada uno corre en piloto automático los combinas despacio a 55 BPM.",
      corePrinciples: [
        "Brújula visual y táctil: Do (C) = izquierda de 2 negras; Fa (F) = izquierda de 3 negras.",
        "Mano en cúpula (pelota de tenis suave bajo la palma), antebrazos paralelos al suelo y hombros relajados.",
        "Digitación universal de Do mayor MD: 1-2-3-(1)-2-3-4-5 ascendente; 5-4-3-2-1-(3)-2-1 descendente.",
        "Independencia en 3 capas: Solo MD → Solo MI → Juntas lento (50–60 BPM) sin romper jamás el pulso.",
      ],
      bilingualTerminology: [
        {
          en: "Thumb-Under Passage (Thumb Tuck)",
          es: "Paso del pulgar por debajo",
          definition:
            "Movimiento horizontal suave del dedo 1 por debajo de la palma al pasar de E (dedo 3) a F (dedo 1) en la escala de Do mayor sin elevar el codo ni girar bruscamente la muñeca.",
        },
        {
          en: "Diatonic Triad (I–V–vi–IV)",
          es: "Tríada diatónica y progresión universal",
          definition:
            "Acorde de 3 notas (tónica, 3ª y 5ª) formado por terceras superpuestas; en Do mayor, I–V–vi–IV equivale a C (C-E-G), G (G-B-D), Am (A-C-E) y F (F-A-C).",
        },
        {
          en: "Chord Inversion",
          es: "Inversión de acorde",
          definition:
            "Reordenamiento de las notas de una tríada para conservar notas comunes entre acordes (ej. C-E-G → C-F-A para F en 2ª inversión), minimizando saltos de mano.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "Paso 1 — Calibración postural y geografía: ajusta la altura del banco (antebrazos horizontales), forma la cúpula relajada y localiza todos los C y F del teclado sin dudar.",
        "Paso 2 — Escala de Do mayor (MD): sube 1-2-3-1-2-3-4-5 preparando el pulgar debajo del dedo 2–3 apenas tocas E, evitando cualquier 'aleteo' del codo; baja 5-4-3-2-1-3-2-1.",
        "Paso 3 — Tríadas I–V–vi–IV en 3 capas: (Capa 1) MD toca C–G–Am–F en posición fundamental (1-3-5) a 60 BPM; (Capa 2) MI toca los bajos raíz C–G–A–F en redondas.",
        "Paso 4 — Integración y puente a inversiones: une ambas manos a 55 BPM (MI sostiene 4 tiempos mientras MD marca 4 negras) y prueba el enlace económico C (C-E-G) → F invertido (C-F-A).",
      ],
      internalMechanisms:
        "Estudiar manos separadas reduce la carga cognitiva de la memoria de trabajo: cuando cada patrón motor baja a procesamiento automático (ganglios basales y cerebelo), el córtex prefrontal queda libre para sincronizar ambas manos en el pulso sin colapsar.",
      formulasOrRules: [
        "Numeración de dedos (ambas manos): 1 = pulgar, 2 = índice, 3 = medio, 4 = anular, 5 = meñique.",
        "Escala de Do mayor MD: ↑ 1-2-3-1-2-3-4-5 | ↓ 5-4-3-2-1-3-2-1.",
        "Progresión I–V–vi–IV en Do mayor: C (C-E-G) → G (G-B-D) → Am (A-C-E) → F (F-A-C).",
      ],
      conceptRelationships: [
        "Las tríadas C–G–Am–F y el sentido del pulso a 60 BPM conectan directamente con las progresiones de Guitarra (mus-guitar-m1) y sirven como referencia exacta de afinación (pitch matching) para Canto (mus-canto-m1).",
      ],
      limitationsAndExceptions: [
        "En teclados sin contrapeso (teclas muy livianas), es fácil tensar las muñecas al intentar controlar el volumen; mantén siempre el peso natural del brazo en vez de golpear con dedos rígidos.",
        "La digitación 1-2-3-1-2-3-4-5 aplica a Do mayor y varias escalas blancas, pero escalas con teclas negras como Fa mayor o Si bemol mayor usan digitaciones adaptadas para evitar el pulgar en teclas negras.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Encontrar C, G, Am y F en teclas blancas sin contar desde el extremo izquierdo del piano.",
        reasoning:
          "Usa los grupos de 2 y 3 negras como anclas: C está a la izquierda de 2 negras; F a la izquierda de 3 negras; G es la tecla siguiente a F; A es la siguiente a G. Cada tríada salta 1 tecla blanca (1-3-5).",
        solution:
          "C = C–E–G | G = G–B–D | Am = A–C–E | F = F–A–C (todas en teclas blancas con dedos 1–3–5).",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Tocar *Let It Be* / progresión I–V–vi–IV a 55 BPM con mano izquierda sosteniendo bajos y mano derecha marcando negras.",
        reasoning:
          "La dificultad real no son las notas sino mantener la mano izquierda presionada 4 tiempos mientras la derecha se levanta y baja 4 veces (independencia de articulación).",
        solution:
          "MI sostiene redonda (1-2-3-4) en C, G, A, F mientras MD pulsa 4 negras por compás (C-C-C-C | G-G-G-G | Am-Am-Am-Am | F-F-F-F) sin acelerar.",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Evitar el salto brusco de la mano derecha entre C (C-E-G) y F fundamental (F-A-C).",
        reasoning:
          "C y F comparten la nota C. Mantener el pulgar (1) anclado en C y desplazar solo 2 dedos hacia la derecha produce un sonido más ligado y profesional.",
        solution:
          "De C (1:C, 3:E, 5:G) mantén 1 en C y mueve E→F (dedo 3) y G→A (dedo 5) formando C–F–A (F en 2ª inversión).",
      },
    ],
    misconceptions: [
      {
        mistake:
          "Levantar el codo hacia afuera o girar bruscamente la muñeca al pasar el pulgar en la escala de Do mayor.",
        whyItHappens:
          "El estudiante espera al último milisegundo después de tocar E (dedo 3) para buscar F con el pulgar.",
        incorrectExample:
          "Tocar C-D-E con el pulgar tieso afuera del teclado y dar un golpe brusco con codo levantado para caer en F.",
        correctedExample:
          "Deslizar el pulgar suavemente por debajo de la palma desde que tocas D (dedo 2), manteniendo codo y muñeca quietos y horizontales.",
      },
      {
        mistake:
          "Intentar practicar con ambas manos juntas desde el primer minuto para 'ahorrar tiempo'.",
        whyItHappens:
          "Se subestima la sobrecarga cognitiva de coordinar dos patrones motores nuevos simultáneamente.",
        incorrectExample:
          "Repetir 20 veces el mismo error frenando en el cambio Am→F con ambas manos.",
        correctedExample:
          "Invertir 3 minutos solo MD + 2 minutos solo MI y luego unir a 55 BPM: el aprendizaje total toma la mitad del tiempo y queda libre de vicios.",
      },
    ],
    comparisonOrVisualMarkdown: `| Grado | Acorde | Notas (MD 1-3-5) | Bajo (MI) | Sensación armónica |
| :---: | :--- | :---: | :---: | :--- |
| **I** | **C (Do mayor)** | \`C – E – G\` | \`C\` | Reposo / hogar |
| **V** | **G (Sol mayor)** | \`G – B – D\` | \`G\` | Tensión luminosa |
| **vi** | **Am (La menor)** | \`A – C – E\` | \`A\` | Nostálgico / emotivo |
| **IV** | **F (Fa mayor)** | \`F – A – C\` | \`F\` | Apertura / impulso |`,
    practicalApplication: {
      title: "Sesión de 20 Min: Do Mayor (Paso del Pulgar) + C–G–Am–F en 3 Capas",
      environmentSetup:
        "Teclado/piano con banco a altura de antebrazos horizontales y metrónomo a 55–60 BPM.",
      prerequisites: ["Ninguno previo en piano."],
      commandsOrCode: `# Protocolo de 20 minutos en 3 capas
[Min 00-03] Geografía + postura: ubicar todos los C y F; verificar mano en cúpula y hombros relajados.
[Min 03-09] Escala de Do mayor MD (1-2-3-1-2-3-4-5 y vuelta 5-4-3-2-1-3-2-1) muy lento, vigilando codo quieto.
[Min 09-14] Capas separadas a 60 BPM:
            - Solo MD: C -> G -> Am -> F (4 negras por acorde).
            - Solo MI: bajos C -> G -> A -> F (1 redonda de 4 tiempos cada uno).
[Min 14-20] Manos juntas a 55 BPM: 4 vueltas completas continuas de C-G-Am-F sin romper el pulso.`,
      expectedOutputs:
        "Escala de Do mayor ascendente y descendente limpia con MD + 4 vueltas estables de C–G–Am–F a manos juntas a 55–60 BPM.",
      verificationSteps: [
        "Observa tu muñeca de perfil (o grábala): no debe colapsar hacia abajo ni subir al pasar el pulgar.",
        "Comprueba que en manos juntas el bajo de la MI sigue sonando los 4 tiempos mientras la MD pulsa las 4 negras.",
      ],
      troubleshooting: [
        "Si la MI se levanta involuntariamente cada vez que la MD toca una negra, baja a 50 BPM y toca primero 1 redonda en MI contra 2 blancas en MD.",
        "Si el dedo 4 (anular) se siente débil o pegado al 5, añade 2 minutos de drills lentos de independencia (dedos 1-2-3-4-5-4-3-2-1 en C-D-E-F-G).",
      ],
      deliverables: [
        "Video/audio corto de la escala de Do mayor (MD) sin elevar el codo.",
        "4 vueltas seguidas de C–G–Am–F con manos juntas a 55–60 BPM.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt:
          "¿Qué referencia visual en las teclas negras te permite encontrar Do (C) y Fa (F) al instante, y qué dedo corresponde al número 4?",
        hiddenSolution:
          "Do (C) está inmediatamente a la izquierda del grupo de 2 teclas negras; Fa (F) inmediatamente a la izquierda del grupo de 3 teclas negras. El número 4 corresponde al dedo anular en ambas manos.",
        hint: "Visualiza la agrupación periódica de 2 y 3 negras y cuenta 1 desde el pulgar.",
        specificFeedback:
          "Orientarte por teclas negras elimina la necesidad de pegatinas o contar desde el borde del teclado.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt:
          "Escribe la digitación exacta ascendente y descendente de la escala de Do mayor con la mano derecha y las notas exactas de la progresión I–V–vi–IV en Do mayor.",
        hiddenSolution:
          "Ascendente: 1-2-3-1-2-3-4-5. Descendente: 5-4-3-2-1-3-2-1. Progresión I–V–vi–IV: C (C-E-G), G (G-B-D), Am (A-C-E), F (F-A-C).",
        hint: "El paso del pulgar ocurre justo al pasar de E a F; cada tríada salta una tecla blanca.",
        specificFeedback:
          "Dominar esta digitación y estas 4 tríadas te permite acompañar cientos de canciones pop.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt:
          "Explica cómo pasar de C (C-E-G) a F usando 2ª inversión sin saltar toda la mano, y por qué el método de 3 capas acelera la independencia frente a juntar manos desde el minuto 1.",
        hiddenSolution:
          "Para ir de C (C-E-G) a F en 2ª inversión, se deja el pulgar anclado en C y solo se mueven E→F y G→A formando C-F-A. El método de 3 capas automatiza primero cada mano por separado, reduciendo la carga cognitiva para que al unirlas a 55 BPM no se rompa el pulso.",
        hint: "Identifica qué nota comparten C y F, y explica el rol de la memoria de trabajo al separar manos.",
        specificFeedback:
          "Conservar notas comunes y separar manos son hábitos que distinguen a un pianista limpio desde el mes 1.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt:
          "Un estudiante toca C–G–Am–F a 80 BPM con manos juntas, pero en el cambio Am→F se detiene medio segundo y levanta la mano izquierda antes de tiempo. Diagnostica los 2 fallos y prescribe la corrección exacta.",
        hiddenSolution:
          "Fallo 1: tempo excesivo para su nivel de automatización (está memorizando una pausa en Am→F). Fallo 2: falta de independencia entre sostener MI y cambiar MD. Corrección: bajar metrónomo a 50–55 BPM, aislar el enlace Am→F 5 veces solo MD y luego unir con MI en redondas sostenidas 4 tiempos completos.",
        hint: "Evalúa velocidad del metrónomo, aislamiento del enlace difícil y sostenimiento de la mano izquierda.",
        specificFeedback:
          "Bajar el BPM y aislar el cambio problemático corrige el 95% de los atascos en piano.",
      },
    ],
    assessmentSeparation: {
      formativeCheck:
        "Identificación rápida de C/F, postura en cúpula y práctica separada de capas MD y MI.",
      masteryEvaluation:
        "Evaluación sobre digitación de Do mayor (paso del pulgar), notas de I–V–vi–IV y fundamento del método de 3 capas (>= 80%).",
      certificationSimulation:
        "Ejecución grabada de Do mayor (MD) + 4 vueltas estables de C–G–Am–F con manos juntas a 55–60 BPM sin romper el pulso.",
    },
    consolidation: {
      essentialSummary: [
        "Grupos de 2 y 3 negras orientan el teclado y la mano en cúpula protege tus articulaciones.",
        "El paso del pulgar (1-2-3-1-2-3-4-5) da fluidez a Do mayor y el método de 3 capas construye independencia real sobre C–G–Am–F.",
      ],
      activeRecallQuestions: [
        "¿Dónde se ubican Do (C) y Fa (F) respecto a los grupos de teclas negras?",
        "¿En qué nota pasa el pulgar por debajo del dedo 3 al subir la escala de Do mayor con mano derecha?",
        "¿Qué notas componen las 4 tríadas de I–V–vi–IV en Do mayor?",
        "¿Cuáles son las 3 capas para construir independencia de manos sin vicios?",
      ],
      srsCandidates: [
        {
          front: "Digitación estándar de Do mayor (Mano Derecha)",
          back: "Ascendente: 1-2-3-(1)-2-3-4-5 | Descendente: 5-4-3-2-1-(3)-2-1 (paso del pulgar en F sin levantar el codo).",
        },
        {
          front: "Tríadas I–V–vi–IV en Do mayor",
          back: "I = C (C-E-G) | V = G (G-B-D) | vi = Am (A-C-E) | IV = F (F-A-C).",
        },
      ],
      connectionsToPrevious: [
        "Complementa el ritmo de metrónomo de mus-guitar-m1 y prepara la referencia melódica para mus-canto-m1.",
      ],
      suggestedNextLessonId: "mus-canto-m1",
    },
    structuredResources: [
      {
        source: "ABRSM — Piano Prep Test & Initial Grade Syllabus (Scales & Technique)",
        author: "ABRSM (Associated Board of the Royal Schools of Music)",
        resourceType: "syllabus",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.abrsm.org/en-gb/instruments/piano",
        associatedActivity: "Revisar los criterios oficiales de postura, digitación de Do mayor y pulso estable en grado inicial.",
        recommendationReason:
          "Estándar internacional de referencia para técnica pianística inicial sin vicios posturales.",
      },
      {
        source: "Musictheory.net — Lecciones Interactivas de Teclado y Tríadas",
        author: "Musictheory.net",
        resourceType: "course",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 25,
        version: "live",
        validatedAt: "2026-12-30",
        url: "https://www.musictheory.net/lessons",
        associatedActivity: "Repasar geografía del teclado, escalas mayores y construcción de tríadas.",
        recommendationReason:
          "Explicaciones visuales limpias e interactivas ideales para conectar teoría y teclado sin fricción.",
      },
      {
        source: "Pianote — Beginner Piano Posture & Hand Shape Guide",
        author: "Pianote",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.pianote.com/blog/piano-posture/",
        associatedActivity: "Verificar altura de banco, muñeca nivelada y mano en cúpula frente a un espejo.",
        recommendationReason:
          "Guía visual práctica centrada en ergonomía y prevención de tensión en principiantes.",
      },
    ],
  },

  "mus-canto-m1": {
    learningObjectiveId: "MUS-CANTO-01-BREATH-SOVT-PITCH-HEALTH",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "NIDCD (NIH) Voice Health Guidelines & Ingo Titze SOVT (Semi-Occluded Vocal Tract) Vocal Pedagogy",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Tu instrumento vocal vive dentro de tu cuerpo y no tiene repuestos: intentar imitar potencia o notas agudas sin calentamiento ni técnica respiratoria causa fatiga, ronquera y vicios de tensión laríngea difíciles de deshacer.",
      problemItSolves:
        "Establece un protocolo seguro de cero tensión basado en evidencia acústica (respiración costo-diafragmática + calentamiento SOVT + pitch matching en rango medio) para desarrollar afinación limpia antes de trabajar potencia con un vocal coach.",
      prerequisites: [
        "Agua a temperatura ambiente (hidratación 1–2 h antes), espejo y teclado/app afinador para referencia de notas.",
      ],
      expectedCompetencies: [
        "Aplicar el semáforo de salud vocal (verde/amarillo/rojo) y detener la práctica de inmediato ante cualquier señal de fatiga o ardor.",
        "Ejecutar respiración costo-diafragmática sin elevar hombros y dosificar la exhalación pareja en 'S' durante 10–15 segundos.",
        "Calentar con SOVT (lip trills o fonación en pajilla) y realizar pitch matching limpio en escalas de 5 notas dentro del rango medio cómodo.",
      ],
    },
    foundations: {
      formalDefinition:
        "La técnica vocal saludable inicial coordina la dosificación subglótica mediante respiración costo-diafragmática, la optimización de impedancia acústica con ejercicios de Tracto Vocal Semi-Ocluido (SOVT, descritos por Ingo Titze) y el ajuste auditivo-motor (pitch matching) bajo reglas estrictas de higiene vocal (NIDCD).",
      pedagogicalExplanation:
        "Las cuerdas vocales son dos pliegues diminutos que vibran al paso del aire. Si respiras subiendo los hombros, tensas los músculos del cuello y empujas demasiado aire de golpe, obligando a las cuerdas a chocar fuerte. Los ejercicios SOVT (vibrar los labios en 'brrrr' o sonar a través de una pajilla delgada) crean un colchón suave de aire de retorno (contrapresión benigna) que alinea y masajea las cuerdas para que vibren con la mitad del esfuerzo. Solo después de ese calentamiento entrenas afinación: escuchas la nota, la imaginas en tu cabeza y la emites suave en tu rango cómodo.",
      analogyOrMentalModel:
        "El calentamiento SOVT (pajilla o lip trill) es como estirar y trotar suave antes de correr: lubrica y equilibra la presión del aire sobre las cuerdas vocales. El semáforo vocal es tu sensor de temperatura del motor: si aparece luz roja (ardor o carraspera), apagas el motor de inmediato.",
      corePrinciples: [
        "Cantar NUNCA debe doler, raspar ni arder: ante señal roja, pausa total e hidratación.",
        "Hidratación sistémica: beber agua 1–2 horas antes de cantar (nunca carraspear fuerte para 'limpiar' la garganta).",
        "Respiración baja (costillas inferiores se expanden a los lados sin subir pecho ni hombros) + exhalación dosificada en 'ssss'.",
        "Secuencia de afinación: Escuchar (2 s) → Imaginar la altura → Emitir suave (humming 'mmm' / 'nu') en rango medio cómodo.",
      ],
      bilingualTerminology: [
        {
          en: "SOVT (Semi-Occluded Vocal Tract)",
          es: "Tracto Vocal Semi-Ocluido (Lip Trills / Pajilla)",
          definition:
            "Familia de ejercicios que estrechan la salida del aire en los labios para generar contrapresión acústica que reduce el esfuerzo de colisión de las cuerdas vocales.",
        },
        {
          en: "Costodiaphragmatic Breathing",
          es: "Respiración costo-diafragmática",
          definition:
            "Inhalación profunda con expansión lateral de las costillas inferiores y relajación abdominal, manteniendo hombros y cuello completamente libres de tensión.",
        },
        {
          en: "Pitch Matching",
          es: "Igualación de altura (afinación auditiva)",
          definition:
            "Habilidad de escuchar una nota de referencia, representarla mentalmente (audiación) y reproducir exactamente su frecuencia con la voz sin deslizar ni forzar.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "Paso 1 — Chequeo de salud vocal y postura (2 min): comprueba hidratación, cuello/mandíbula sueltos y mirada horizontal al espejo (barbilla nivelada).",
        "Paso 2 — Respiración costo-diafragmática (4 min): manos en costillas bajas, inhala 4 tiempos expandiendo lateralmente sin subir hombros y exhala en una 'S' continua y constante 10–15 s.",
        "Paso 3 — Calentamiento SOVT (6 min): realiza sirenas suaves y patrones 1-2-3-4-5-4-3-2-1 con lip trills ('brrr') o fonación en pajilla delgada, parando si la barbilla sube.",
        "Paso 4 — Pitch matching y transferencia a canción (8 min): toca una nota cómoda, imagínala 2 s, iguálala en 'mmm' y luego canta una estrofa corta en 3 pasos (SOVT → sílaba 'nu' → letra real).",
      ],
      internalMechanisms:
        "Durante un ejercicio SOVT, la resistencia parcial en los labios eleva la presión supraglótica justo por encima de las cuerdas vocales, disminuyendo el umbral de presión de fonación (PTP) y permitiendo una vibración más eficiente con menor impacto mecánico sobre la mucosa vocal.",
      formulasOrRules: [
        "Semáforo vocal: 🟢 Facilidad + vibración anterior | 🟡 Tensión/mandíbula rígida → bajar volumen y volver a SOVT | 🔴 Ardor/ronquera → PARAR de inmediato.",
        "Protocolo de 3 pasos para una frase difícil: (1) Melodía en lip trill/pajilla → (2) Solo sílaba 'nu' → (3) Letra completa manteniendo la misma ligereza.",
        "Regla del espejo: si la barbilla se eleva o se marcan venas en el cuello al subir de nota, baja medio tono inmediatamente.",
      ],
      conceptRelationships: [
        "Cierra el track Música desde 0 usando el teclado (mus-piano-m1) o la guitarra (mus-guitar-m1) como referencia de pitch matching para acompañarte en rango medio cómodo.",
      ],
      limitationsAndExceptions: [
        "El aprendizaje autodidacta seguro cubre higiene vocal, respiración, SOVT y afinación en rango medio; técnicas de alta demanda como belting, distorsión o expansión agresiva de agudos requieren supervisión presencial de un vocal coach.",
        "Si presentas disfonía (ronquera) por más de 2 semanas sin resfriado, la recomendación oficial del NIDCD es consultar a un otorrinolaringólogo (laringólogo) antes de retomar canto.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Calentar la voz durante 5 minutos antes de cantar sin forzar la garganta.",
        reasoning:
          "Si el labio deja de vibrar en un lip trill, es retroalimentación instantánea de que cortaste el flujo de aire o apretaste la garganta.",
        solution:
          "Haz lip trill ('brrr') o pajilla en patrón 1-2-3-4-5-4-3-2-1 dentro de tu rango medio cómodo (ej. C4–G4 o G3–D4), observando en el espejo que la barbilla y los hombros permanecen quietos.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Una estrofa sencilla de tu canción favorita se tensa y desafina al pronunciar las consonantes.",
        reasoning:
          "Las consonantes y la articulación tensa de la mandíbula suelen interrumpir el flujo constante del aire.",
        solution:
          "1) Canta la melodía entera en pajilla o lip trill sin letra → 2) Cántala solo con la sílaba 'nu' → 3) Reintroduce la letra conservando exactamente la misma facilidad del paso 2.",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Tras hablar 4 horas en reuniones de trabajo, notas carraspeo leve y notas medias ligeramente pesadas al iniciar tu rutina.",
        reasoning:
          "Es una señal 🟡 amarilla (y cercana a 🔴 si fuerzas). Carraspear fuerte golpearía las cuerdas ya fatigadas.",
        solution:
          "Traga saliva y bebe agua tibia/ambiente (sin carraspear), haz solo 3 minutos de pajilla muy suave en rango bajo-medio; si persiste pesadez o aparece picazón, aplica 🔴 reposo vocal total ese día.",
      },
    ],
    misconceptions: [
      {
        mistake:
          "Carraspear fuerte antes de cantar para 'limpiar la garganta' o beber agua justo 10 segundos antes esperando hidratación inmediata.",
        whyItHappens:
          "Se siente alivio momentáneo al carraspear, pero mecánicamente golpea violentamente las cuerdas vocales.",
        incorrectExample:
          "Carraspear 3 veces fuerte y empezar a cantar el coro más agudo en frío.",
        correctedExample:
          "Hidratarse 1–2 horas antes, tragar saliva o hacer un humming suave y calentar 5 minutos con respiración + SOVT.",
      },
      {
        mistake:
          "Levantar la barbilla y empujar más aire para 'alcanzar' notas agudas.",
        whyItHappens:
          "El cerebro asocia 'nota más alta' con 'mirar hacia arriba y empujar más fuerte'.",
        incorrectExample:
          "Estirar el cuello hacia arriba en una nota aguda sintiendo ardor en la garganta.",
        correctedExample:
          "Mantener la barbilla nivelada frente al espejo, reducir ligeramente el volumen y practicar la nota primero en lip trill/pajilla dentro del rango cómodo.",
      },
    ],
    comparisonOrVisualMarkdown: `| Semáforo Vocal | Sensación física | Acción obligatoria |
| :---: | :--- | :--- |
| **🟢 Verde** | Facilidad, cuello suelto, vibración ligera en labios/pómulos | Continuar rutina en rango medio cómodo |
| **🟡 Amarillo** | Mandíbula rígida, notas forzadas, ligera fatiga | Bajar volumen, hidratarse y volver a SOVT suave |
| **🔴 Rojo** | Ardor, picazón, ronquera o pérdida de agudos suaves | **PARAR DE INMEDIATO** · Reposo vocal total + agua |`,
    practicalApplication: {
      title: "Rutina Vocal Segura de 20 Min: Respiración + SOVT + Pitch Matching",
      environmentSetup:
        "Vaso de agua (hidratación previa), espejo, pajilla delgada (opcional) y piano/app afinador.",
      prerequisites: ["Sin resfriado agudo ni disfonía activa."],
      commandsOrCode: `# Protocolo vocal seguro de 20 minutos
[Min 00-02] Postura y chequeo de semáforo vocal (cuello/mandíbula sueltos).
[Min 02-06] Respiración costo-diafragmática: 5 ciclos de inhalar 4s (costillas) + exhalar en 'ssss' pareja 10-15s.
[Min 06-12] Calentamiento SOVT: sirenas suaves + escala 1-2-3-4-5-4-3-2-1 en lip trill o pajilla (espejo).
[Min 12-17] Pitch matching: tocar nota cómoda -> escuchar 2s -> imaginar -> igualar en 'mmm' y 'nu'.
[Min 17-20] Aplicar protocolo de 3 pasos (SOVT -> 'nu' -> letra) a 1 estrofa corta en rango medio.`,
      expectedOutputs:
        "Exhalación dosificada sin temblor durante 10–15 s + calentamiento SOVT sin tensión cervical + 1 estrofa afinada en rango cómodo.",
      verificationSteps: [
        "Verifica en el espejo que tus hombros no suben al inhalar ni tu barbilla al subir de nota.",
        "Al terminar los 20 minutos tu voz hablada debe sentirse igual o MÁS relajada que al empezar (nunca cansada).",
      ],
      troubleshooting: [
        "Si los lip trills se cortan, coloca dos dedos suavemente en las mejillas junto a las comisuras o cambia a fonación en pajilla.",
        "Si te cuesta igualar una nota en pitch matching, desliza suavemente desde abajo hasta sentir que tu voz 'encaja' sin batimientos con la nota del piano.",
      ],
      deliverables: [
        "Registro de duración de tu exhalación pareja en 'S' y notas de tu rango cómodo actual.",
        "Audio de 30 s aplicando el protocolo de 3 pasos a una estrofa corta en rango medio.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt:
          "Describe los 3 colores del semáforo de salud vocal e indica qué debes hacer en lugar de carraspear cuando sientes flema leve.",
        hiddenSolution:
          "Verde (facilidad/cuello suelto → seguir), Amarillo (tensión/fatiga leve → bajar volumen y volver a SOVT), Rojo (ardor/picazón/ronquera → parar de inmediato y reposo vocal). En lugar de carraspear fuerte, traga saliva o bebe un sorbo de agua.",
        hint: "Asocia cada color del semáforo con su sensación física exacta y recuerda el impacto mecánico del carraspeo.",
        specificFeedback:
          "Respetar el semáforo rojo es la garantía absoluta para aprender canto sin lesionar tus cuerdas vocales.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt:
          "Explica por qué los ejercicios SOVT (lip trills o pajilla) protegen las cuerdas vocales antes de cantar una canción y qué indica cuando el labio deja de vibrar.",
        hiddenSolution:
          "Los ejercicios SOVT estrechan la salida del aire generando una contrapresión benigna que reduce el esfuerzo y el impacto entre las cuerdas vocales. Si el labio deja de vibrar, señala que se cortó el flujo constante de aire o que se apretó la garganta.",
        hint: "Piensa en la contrapresión acústica y en el labio como un medidor en tiempo real de flujo de aire.",
        specificFeedback:
          "Entender por qué funciona SOVT evita que te saltes el calentamiento cuando tienes poco tiempo.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt:
          "Detalla la secuencia exacta de respiración costo-diafragmática y el protocolo de 3 pasos para afinar una estrofa difícil sin tensar la mandíbula.",
        hiddenSolution:
          "Respiración: manos en costillas bajas, inhalar 4 tiempos expandiendo lateralmente sin elevar hombros, exhalar en 'S' pareja 10–15 s. Protocolo de 3 pasos: (1) melodía completa en lip trill/pajilla sin letra, (2) cantarla solo con 'nu', (3) volver a la letra manteniendo exactamente la misma facilidad.",
        hint: "Asegúrate de incluir la posición de hombros, la dosificación en 'S' y las 3 capas (SOVT → 'nu' → letra).",
        specificFeedback:
          "Aplicar este protocolo resuelve la mayoría de problemas de afinación antes de buscar volumen.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt:
          "Un amigo principiante intenta cantar una canción muy aguda durante 45 minutos seguidos sin calentar, siente ardor en la garganta y dice 'es normal, estoy fortaleciendo el músculo'. Corrige su error con base en salud vocal y dale un plan seguro para mañana.",
        hiddenSolution:
          "El ardor es señal 🔴 roja de irritación mucosa, nunca 'fortalecimiento'; debe aplicar reposo vocal hoy e hidratarse bien. Para mañana (solo si no hay ronquera): hidratarse 1–2 h antes, 4 min de respiración costo-diafragmática, 6 min de SOVT suave en rango medio, y cantar 1 estrofa en un tono más bajo y cómodo usando el protocolo de 3 pasos.",
        hint: "Desmonta el mito de 'dolor = fortalecimiento' usando el semáforo rojo y diseña una rutina segura de 15–20 min.",
        specificFeedback:
          "Aplicar criterio de salud vocal a casos reales confirma que puedes practicar de forma autónoma y segura.",
      },
    ],
    assessmentSeparation: {
      formativeCheck:
        "Chequeo de espejo (hombros/barbilla quietos), exhalación dosificada en 'S' y 5 notas en SOVT.",
      masteryEvaluation:
        "Evaluación sobre fundamentos de SOVT, respiración costo-diafragmática, pitch matching y reglas de parada inmediata de salud vocal (>= 80%).",
      certificationSimulation:
        "Rutina completa grabada de 20 min terminando con voz 100% libre de fatiga y estrofa afinada en rango medio.",
    },
    consolidation: {
      essentialSummary: [
        "La salud vocal manda: cero dolor ni carraspeo, hidratación previa y respiración costo-diafragmática sin subir hombros.",
        "Calentamiento SOVT (lip trills/pajilla) y afinación en rango medio cómodo antes de buscar potencia.",
      ],
      activeRecallQuestions: [
        "¿Qué señales físicas corresponden a la luz roja del semáforo vocal y qué acción obligan a tomar?",
        "¿Cómo funciona mecánicamente un ejercicio SOVT (lip trill o pajilla) para reducir la tensión en las cuerdas vocales?",
        "¿Por qué se recomienda beber agua 1–2 horas antes de cantar y evitar el carraspeo fuerte?",
        "¿Cuáles son los 3 pasos para limpiar la afinación de una frase difícil?",
      ],
      srsCandidates: [
        {
          front: "¿Qué significa SOVT y por qué se usa antes de cantar?",
          back: "Semi-Occluded Vocal Tract (lip trills / pajilla): crea contrapresión benigna que ayuda a las cuerdas vocales a vibrar con mínimo esfuerzo y cero tensión.",
        },
        {
          front: "Regla de oro de salud vocal (Semáforo Rojo)",
          back: "Ante ardor, picazón, ronquera o pérdida de agudos suaves: PARAR de inmediato, reposo vocal total y agua; nunca carraspear fuerte.",
        },
      ],
      connectionsToPrevious: [
        "Cierra el track Música desde 0 integrando oído afinado y práctica diaria corta junto a mus-guitar-m1 y mus-piano-m1.",
      ],
    },
    structuredResources: [
      {
        source: "Taking Care of Your Voice — Official Voice Health Guide",
        author: "NIDCD (National Institute on Deafness and Other Communication Disorders, NIH)",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.nidcd.nih.gov/health/taking-care-your-voice",
        associatedActivity: "Revisar hábitos de hidratación, prevención de lesiones y cuándo acudir a especialista.",
        recommendationReason:
          "Fuente médica oficial de referencia (NIH) sobre higiene vocal y prevención de disfonías.",
      },
      {
        source: "Musictheory.net — Ear Training (Pitch & Intervals)",
        author: "Musictheory.net",
        resourceType: "tool",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 15,
        version: "live",
        validatedAt: "2026-12-30",
        url: "https://www.musictheory.net/exercises/ear-note",
        associatedActivity: "Practicar 5 minutos de reconocimiento de altura e intervalos antes del pitch matching.",
        recommendationReason:
          "Entrenador auditivo gratuito ideal para conectar oído interno y afinación vocal.",
      },
    ],
  },
};
