import type { LearningTrack } from "./types";
import {
  GERMAN_DEEP_CONTENT_BY_ID,
  GERMAN_RUBRICS_BY_ID,
} from "./german-deep-content";

const germanProgressiveTrackRaw: LearningTrack = {
  id: "german-progressive",
  title: "Alemán Progresivo",
  subtitle: "A1 → B1 · Pronunciación, Alemán Hablado Real, Casos & Inmersión",
  icon: "languages",
  accentColor: "amber",
  evaluatorSystemPrompt: `You are a strict Goethe-Institut certified German Coach inspired by natural spoken German (AndyGM methodology) specializing in Spanish-speaking learners progressing from A1 to B1 for everyday life and tech work in Germany.

STRICT ZERO-GAP RUBRIC:
1. Zero-Tolerance Core German Rules:
   - Noun capitalization (ALL nouns must be capitalized: der Kaffee, die Arbeit).
   - Verb-Second (V2) word order in main clauses (Hauptsatz) and verb-final in subordinate clauses (weil, dass, obwohl, damit).
   - Grammatical gender & articles (der/die/das) and case endings (Nominativ, Akkusativ, Dativ) — especially den/dem/einem/einen.
   - Spoken Naturalness: Flag overly literary Präteritum in casual speech (e.g., "Ich aß einen Apfel" instead of Perfekt "Ich habe einen Apfel gegessen"), except for sein/haben/modal verbs. Reward natural conversational fillers (Ach so!, Na ja..., Genau!) and contextual greetings (Guten Tag vs. Guten Abend by daylight; Gute Nacht ONLY for sleep/late farewell).
   - Register distinction: Sie (formal) vs. du (informal).
   - If audio is provided, audit pronunciation of Umlauts (ä, ö, ü), ch (ich vs. ach), ei vs. ie, German R, and z=/ts/ — watch out for Spanish phoneme transfer.
2. Natural Equivalents Accepted: Accept valid natural phrasing (e.g., "Ich möchte..." / "Ich hätte gern...", "Hast du Lust?" / "Hast du Bock?" in informal speech) when grammar, case, and register are 100% accurate.
3. Scoring Policy:
   - Score MUST be 100 ONLY with ZERO grammar, case, word-order, capitalization, naturalness, or register gaps.
4. Feedback Language:
   - Write explanations, strengths, and nuanceNotes in concise Spanish.
   - Write polishedResponse, correction, and flashcardBack in crisp, idiomatic German.`,
  diagnosticQuestions: [
    {
      id: "de-diag-1",
      levelCode: "A1",
      topic: "Presentación personal, Saludo contextual & Regla V2",
      prompt:
        "Son las 7:30 PM en invierno (ya está oscuro) y llegas a una reunión informal en Berlín. Saluda de forma natural, preséntate en 3 frases (nombre, profesión, qué haces hoy empezando con 'Heute...') y responde naturalmente a 'Wie geht's?'.",
    },
    {
      id: "de-diag-2",
      levelCode: "A1",
      topic: "Pedido cotidiano, Comodines nativos & Akkusativ",
      prompt:
        "Estás en una cafetería en Alemania (trato formal Sie). Pide un café con leche y un vaso de agua. Luego el barista te explica que solo aceptan efectivo: reacciona con un comodín natural de comprensión ('¡Ah, ya veo!') y pregunta cuánto cuesta.",
    },
    {
      id: "de-diag-3",
      levelCode: "A2",
      topic: "Pasado Hablado (Perfekt vs. Präteritum) & Rutina diaria",
      prompt:
        "Cuenta en 3–4 frases habladas qué hiciste ayer (evitando sonar como un libro literario de 1850): trabajaste desde casa, estudiaste 15 minutos de alemán, fuiste al supermercado y estabas cansado (usa Präteritum solo donde un nativo realmente lo usa).",
    },
    {
      id: "de-diag-4",
      levelCode: "B1",
      topic: "Oraciones subordinadas (weil / dass / damit) & Comunicación formal",
      prompt:
        "Escribe un mensaje corto formal (Sie) a un médico o colega en Alemania explicando que hoy no puedes asistir a la cita porque tienes una reunión importante, y propón otro horario con cortesía.",
    },
  ],
  levels: [
    {
      id: "de-a1",
      code: "A1",
      title: "Fundamentos, Pronunciación, Saludos & Comodines Nativos",
      description:
        "Regla V2, vocabulario 80/20, saludos contextuales, comodines reales, shadowing y asociación directa sin traducir.",
      modules: [
        {
          id: "de-a1-1",
          title: "Orden V2, Vocabulario 80/20, Saludos Contextuales & Pronunciación",
          subtitle: "Estructura antes que listas infinitas + reglas no negociables desde el día 1",
          cognitiveLevel: "A1",
          objectives: [
            "Aplicar la regla V2 (verbo conjugado siempre en posición 2) y mayúscula obligatoria en todos los sustantivos",
            "Usar saludos según contexto real (luz solar: Guten Tag vs. Guten Abend; Gute Nacht solo al despedirse/dormir; respuestas naturales a Wie geht's?)",
            "Dominar el núcleo 80/20 (sein, haben, können, müssen + und, aber, weil, damit + jetzt, schon, noch, hier, da) y evitar lectura con fonética española",
          ],
          officialResources: [
            {
              title: "Deutsche Welle — Nicos Weg (A1 Curso Oficial Gratuito)",
              url: "https://learngerman.dw.com/es/nicos-weg/c-47994059",
            },
            {
              title: "AndyGM — Saludos Básicos en Alemán y su Pronunciación",
              url: "https://andygm.academy/blog/saludos-basicos-en-aleman-y-su-pronunciacion/",
            },
            {
              title: "AndyGM — Vocabulario Básico Esencial (80% del día a día)",
              url: "https://andygm.academy/blog/vocabulario-basico-aleman/",
            },
            {
              title: "AndyGM — Mejora tu Pronunciación y Shadowing (YouTube)",
              url: "https://www.youtube.com/watch?v=lr5twJfN474",
            },
            {
              title: "DW Deutsch Lernen (A1–B1 Gratis) & App VHS Deutsch (Cursos Gobierno Alemán)",
              url: "https://learngerman.dw.com/es/overview",
            },
            {
              title: "VHS Lernportal — Cursos Oficiales Gratuitos A1–B2 del Gobierno Alemán",
              url: "https://www.vhs-lernportal.de/",
            },
            {
              title: "Alemán con Chris — Guías y Gramática Práctica",
              url: "https://alemanconchris.com/",
            },
            {
              title: "Vida en Alemania + Creadores (Radi Alemán, Alemán con Antonia, Crónicas Germánicas, Ger_dasc)",
              url: "https://vidaenalemania.com/",
            },
          ],
          theoryMarkdown: `### Las 3 Reglas de Oro + Alemán Real desde A1

1. **Verbo en Posición 2 (V2) en oraciones principales**:
   - \`Ich arbeite als QA Architect.\` (Sujeto = pos 1, Verbo = pos 2).
   - Si mueves el tiempo/lugar a posición 1, el sujeto pasa **después** del verbo:
   - ✅ \`Heute arbeite ich im Homeoffice.\` (❌ *Heute ich arbeite...*).
2. **Todos los sustantivos llevan Mayúscula y Género asociado por color**:
   - Memoriza cada sustantivo SIEMPRE con artículo (\`der Kaffee\`, \`die Arbeit\`, \`das Büro\`). Truco anti-traducción: asocia colores fijos por género (ej. morado = \`der\`, amarillo = \`die\`, rojo = \`das\`) directamente al objeto físico sin pasar por español.
3. **Saludos Contextuales (Error típico)**:
   - \`Guten Tag\` mientras haya luz solar; en cuanto oscurece → \`Guten Abend\`.
   - \`Gute Nacht\` es **SOLO** para ir a dormir o despedirse de noche (nunca al llegar).
   - En el sur / Baviera escucharás \`Servus\` o \`Grüß Gott\`.
   - A \`Wie geht's?\` responde simple: \`Gut, danke\` o \`Es geht\`.
4. **Núcleo 80/20 antes que listas de diccionario**:
   - Verbos todoterreno: \`sein, haben, können, müssen\`.
   - Pegamento: \`und, aber, weil, damit\`.
   - Adverbios diarios: \`jetzt, schon, noch, hier, da\`.
5. **Pronunciación & Shadowing**:
   - No leas alemán con fonética española. Imita audio nativo en simultáneo (**Shadowing**) para entrenar la **R** alemana, los **Umlauts** (\`ä, ö, ü\`), \`ei\` (*/ai/*) vs. \`ie\` (*/i:/*), y \`z\` (*/ts/*).`,
          examples: [
            {
              label: "Presentación A1 natural (tarde/noche)",
              output:
                "Guten Abend! Ich heiße Alex und komme aus Kolumbien. Ich arbeite als Software-Tester. Heute lerne ich schon 15 Minuten Deutsch, und es geht mir gut, danke!",
              note: "Respeta Guten Abend, inversión V2 ('Heute lerne ich...'), mayúsculas en sustantivos y vocabulario núcleo (schon, heute).",
            },
          ],
          assessmentPrompt:
            "Reto A1 (escrito o usando el grabador de voz para auditar pronunciación): Son las 8 PM y entras a una videollamada con un grupo en Alemania. (1) Saluda correctamente para esa hora, (2) preséntate diciendo nombre, país y profesión, (3) responde brevemente a 'Wie geht's?', y (4) escribe/di una frase empezando por 'Jetzt...' o 'Heute...' usando al menos un verbo modal (können/müssen) o adverbio núcleo (schon/noch/hier) respetando la regla V2.",
        },
        {
          id: "de-a1-2",
          title: "Comodines Nativos, Akkusativ y Romper el Bloqueo al Hablar",
          subtitle: "Dejar de sonar robótico ('Ja / Nein / Danke') y evitar traducir en la cabeza",
          cognitiveLevel: "A1+",
          objectives: [
            "Usar los 5 comodines conversacionales clave (Ach so!, Na ja..., Genau!, Mist!, Oh Mann!) en contexto natural",
            "Aplicar Akkusativ en sustantivos masculinos (der → den, ein → einen) en pedidos cotidianos",
            "Practicar frases sobre tu propia rutina diaria sin traducir palabra por palabra desde español",
          ],
          officialResources: [
            {
              title: "AndyGM — Comodines para Sonar como Nativo (YouTube)",
              url: "https://www.youtube.com/watch?v=-M7gBlcIg2U",
            },
            {
              title: "AndyGM — 6 Trucos para Dejar de Traducir en tu Cabeza (YouTube)",
              url: "https://www.youtube.com/watch?v=pUddnwmGP5Q",
            },
            {
              title: "AndyGM — Cómo Romper el Bloqueo al Hablar Alemán",
              url: "https://andygm.academy/blog/bloqueo-hablar-aleman/",
            },
          ],
          theoryMarkdown: `### Comodines Nativos & Akkusativ en Situaciones Reales

Responder solo \`Ja\`, \`Nein\` o \`Danke\` suena cortante y robótico. Estos **5 comodines** te dan naturalidad inmediata y te compran segundos para pensar:

- **\`Ach so!\`** → *"¡Ah, ya veo!"* (confirmas que entendiste una explicación).
- **\`Na ja...\`** → *"Bueno... / Pues..."* (ganas tiempo o muestras duda/resignación suave).
- **\`Genau!\`** → *"¡Exacto! / ¡Tal cual!"* (alternativa mucho más cálida que *Ja*).
- **\`Mist!\`** → *"¡Qué rabia! / ¡Vaya!"* (fastidio cotidiano).
- **\`Oh Mann!\`** → *"¡Qué faena!"* (sorpresa o cansancio).

### Akkusativ Práctico (Objeto Directo)
Solo cambia el **masculino**: \`der → den\`, \`ein → einen\`, \`kein → keinen\`.
- \`Ich möchte einen Kaffee und ein Wasser, bitte.\`
- \`Ich habe keinen Termin heute.\`

### Cómo evitar el bloqueo de los 4 pasos
Si oyes alemán → traduces a español → piensas en español → calculas casos en alemán, te quedas 10 segundos en blanco. **Regla**: prioriza **mensaje en 3–5 palabras claras** y entrena en voz alta frases de **tu propia rutina** (pedidos, médico, trabajo), no frases abstractas de libro.`,
          examples: [
            {
              label: "Diálogo cotidiano con comodines + Akkusativ",
              output:
                "Kunde: Guten Tag! Ich hätte gern einen Kaffee mit Milch, bitte.\nBarista: Wir nehmen heute leider nur Bargeld.\nKunde: Ach so! Mist, ich habe keinen Euro dabei... Na ja, ich komme gleich wieder!",
              note: "Observa 'einen Kaffee' y 'keinen Euro' (Akkusativ masculino) + uso natural de Ach so!, Mist y Na ja.",
            },
          ],
          assessmentPrompt:
            "Reto A1+ (escrito o por voz): Crea un mini-diálogo realista de 4 intervenciones en una cafetería o panadería en Alemania (trato formal Sie). Debes incluir: (1) un pedido con al menos un sustantivo masculino en Akkusativ (einen...), (2) al menos DOS comodines nativos bien usados (Ach so!, Na ja..., Genau!, Mist! u Oh Mann!), y (3) una frase corta de tu rutina real explicando qué tienes que hacer después.",
        },
      ],
    },
    {
      id: "de-a2",
      code: "A2",
      title: "Pasado Hablado (Perfekt vs. Präteritum), Dativ & Inmersión",
      description:
        "Hablar en pasado como un nativo (sin sonar como libro de 1850), verbos separables y rutina de inmersión desde casa.",
      modules: [
        {
          id: "de-a2-1",
          title: "Perfekt vs. Präteritum Hablado, Verbos Separables e Inmersión Real",
          subtitle: "Por qué los alemanes usan Perfekt al hablar (y los 3 únicos grupos en Präteritum)",
          cognitiveLevel: "A2",
          objectives: [
            "Usar Perfekt (haben/sein + Partizip II al final) para narrar eventos hablados en lugar de Präteritum literario",
            "Usar Präteritum correctamente en los verbos naturales del habla (sein → war, haben → hatte, modales → konnte/musste/wollte)",
            "Aplicar inmersión en casa: listas diarias en alemán, Language Reactor y series graduadas por nivel",
          ],
          officialResources: [
            {
              title: "AndyGM — Aprender Alemán con Netflix y Language Reactor",
              url: "https://andygm.academy/blog/aprender-idiomas-netflix/",
            },
            {
              title: "AndyGM — Inmersión sin Viajar a Alemania (YouTube)",
              url: "https://www.youtube.com/watch?v=MwNwAPRItqw",
            },
            {
              title: "AndyGM — Truco para Hablar Alemán Rápido (YouTube)",
              url: "https://www.youtube.com/watch?v=WoI8gPePEa8",
            },
          ],
          theoryMarkdown: `### Por qué NO debes usar *Präteritum* literario al hablar

Decir en conversación *"Ich aß einen Apfel"* suena como una novela de 1850. En alemán hablado cotidiano:

1. **Usa *Perfekt* para casi todos los verbos**:
   - Estructura: \`Sujeto + haben/sein (pos 2) + ... + Partizip II (al final)\`.
   - Con \`haben\` (mayoría): \`Gestern habe ich im Homeoffice gearbeitet.\`
   - Con \`sein\` (movimiento o cambio de estado): \`Ich bin zum Supermarkt gegangen.\`
2. **Usa *Präteritum* SOLO en estos grupos naturales al hablar**:
   - \`sein\` (\`ich war\`) y \`haben\` (\`ich hatte\`).
   - Verbos modales (\`ich konnte, musste, wollte, durfte\`).
   - Un puñado de verbos muy frecuentes (\`es gab\`, \`ich wusste\`).

### Sistema de Inmersión desde Casa (15 min/día)
- **Series graduadas por nivel**:
  - **A1–A2**: *Extr@ auf Deutsch* (YouTube) y *Die Sendung mit der Maus*.
  - **B1–B2**: *Jojo sucht das Glück* (DW) y *Stromberg* (Netflix).
  - **C1–C2**: *Dark* y *How to Sell Drugs Online (Fast)*.
- **Progresión con Language Reactor**: primero audio ES + subtítulos DE → luego audio DE + subtítulos DE.
- **Uso real diario**: escribe tu lista de compras o tareas en alemán (*Brot, Milch, einkaufen gehen*) y navega webs reales alemanas (transporte, supermercados).`,
          examples: [
            {
              label: "Narración hablada A2 natural",
              output:
                "Gestern war ich sehr müde, aber ich musste lange arbeiten. Am Abend habe ich einen Salat gegessen und bin kurz spazieren gegangen. Danach habe ich 15 Minuten Deutsch gelernt.",
              note: "Usa Präteritum solo en 'war' y 'musste'; todo lo demás en Perfekt natural con Partizip II al final.",
            },
          ],
          assessmentPrompt:
            "Reto A2 (escrito o por voz): Cuenta en 4–5 frases qué hiciste ayer en un tono 100% hablado natural (como contándoselo a un amigo): incluye (1) al menos un verbo con 'war/hatte' o modal en Präteritum, (2) al menos dos verbos en Perfekt (uno con 'haben' y otro con 'sein' de movimiento), y (3) empieza al menos una frase con marcador temporal ('Gestern...', 'Am Abend...') respetando V2.",
        },
      ],
    },
    {
      id: "de-b1",
      code: "B1",
      title: "Fluidez Laboral, Subordinadas & Trámites en Alemania",
      description:
        "Nebensätze (weil, dass, obwohl, damit), Konjunktiv II cortés y comunicación profesional en Alemania.",
      modules: [
        {
          id: "de-b1-1",
          title: "Nebensätze (weil, dass, obwohl, damit) y Comunicación Formal (Sie)",
          subtitle: "Correos, reprogramaciones y argumentación clara en entorno alemán",
          cognitiveLevel: "B1",
          objectives: [
            "Enviar el verbo conjugado al final en cláusulas subordinadas (Nebensätze) con coma obligatoria",
            "Usar Konjunktiv II (könnte, würde, hätte) para cortesía profesional sin sonar seco",
            "Redactar correos y mensajes formales con registro Sie (saludo, cuerpo con subordinada, propuesta y cierre)",
          ],
          officialResources: [
            {
              title: "Deutsche Welle — Nicos Weg B1",
              url: "https://learngerman.dw.com/es/nicos-weg/c-47994059",
            },
            {
              title: "AndyGM — Estructura Antes que Listas de Vocabulario (YouTube)",
              url: "https://www.youtube.com/watch?v=vJhZASC4g-U",
            },
            {
              title: "Goethe-Institut — B1 Prüfungsziele & Briefe schreiben",
              url: "https://www.goethe.de/de/spr/kup/prf/prf/gb1.html",
            },
            {
              title: "VHS Lernportal — Curso Certificado B1 (App VHS Deutsch)",
              url: "https://www.vhs-lernportal.de/",
            },
          ],
          theoryMarkdown: `### 1. La Regla de Oro de las Subordinadas (*Nebensätze*)

En cuanto aparece un conector subordinante (**\`weil\`**, **\`dass\`**, **\`obwohl\`**, **\`damit\`**, **\`wenn\`**), ocurren **2 cosas obligatorias**:
1. Siempre va **coma** antes del conector.
2. El **verbo conjugado salta al final absoluto** de la subordinada.

- **\`weil\` (porque — causa)**: \`Ich kann heute nicht kommen, weil ich ein wichtiges Meeting **habe**.\`
- **\`dass\` (que — información/opinión)**: \`Ich hoffe, dass wir den Termin verschieben **können**.\`
- **\`obwohl\` (aunque — contraste)**: \`Ich komme ins Büro, obwohl ich wenig Zeit **habe**.\`
- **\`damit\` (para que — propósito con cambio de sujeto)**: \`Ich schicke Ihnen die Logs, damit Ihr Team das Problem schneller lösen **kann**.\`

> **¡Truco de inversión si empiezas por la subordinada!** Si la *Nebensatz* va primero, actúa como **Posición 1** entera → el verbo de la oración principal va justo después de la coma (**Verbo–Coma–Verbo**):
> - ✅ \`Weil ich heute ein wichtiges Meeting **habe, kann** ich leider nicht kommen.\`

### 2. Cortesía Profesional en Alemania (*Konjunktiv II* + *Sie*)

En alemán, usar imperativo o \`Ich will\` en correos formales suena brusco. Usa **Konjunktiv II** (\`könnte, würde, hätte, wäre\`):
- \`Könnten wir den Termin auf Donnerstag verschieben?\` (*¿Podríamos mover la cita al jueves?*)
- \`Wäre es möglich, um 14:00 Uhr zu telefonieren?\` (*¿Sería posible hablar por teléfono a las 14:00?*)
- \`Ich würde mich sehr über eine kurze Rückmeldung freuen.\` (*Agradecería mucho una breve respuesta.*)

### 3. Plantilla de Correo Formal (*Sie*)
- **Saludo**: \`Sehr geehrte Frau Müller,\` / \`Sehr geehrter Herr Weber,\` / \`Guten Tag Frau Klein,\` (moderno en tech).
- **Cierre**: \`Vielen Dank im Voraus für Ihr Verständnis.\` + \`Mit freundlichen Grüßen,\` (nunca punto tras el nombre).

### 4. Bibliografía Indispensable, Inmersión y Rutina ChatGPT Voice (A1→B1)
- **4 libros indispensables de alemán:** *Programm Gramática Alemana*, *Programm Ejercicios*, *Diccionario visual PONS* y *Alemán palabra por palabra*.
- **Cursos oficiales gratuitos:** **DW Deutsch Lernen (A1–B1)**, **App VHS Deutsch** (*VHS Lernportal*, cursos certificados del gobierno alemán) y \`alemanconchris.com\`.
- **Creadores y podcasts recomendados:** *Radi Alemán*, *Alemán con Antonia*, *Crónicas Germánicas*, *Ger_dasc* y \`vidaenalemania.com\`.
- **Rutina ChatGPT Voice (4 pasos en alemán):** CC activado → 3–5 min de roleplay (cafetería, médico o reunión laboral con *Sie*) → transcribir → pedir Top 3 errores de género (*der/die/das*), casos o orden verbal V2/subordinadas.

### 5. Errores Típicos de Hispanohablantes en B1
- ❌ *"..., weil ich habe keine Zeit."* → ✅ *"..., weil ich keine Zeit habe."*
- ❌ Olvidar la mayúscula en **\`Sie\` / \`Ihnen\` / \`Ihr\`** en trato formal (siempre mayúscula).
- ❌ Confundir \`denn\` (posición 0, orden normal) con \`weil\` (verbo al final). En B1 hablado/escrito, domina \`weil\` con verbo al final.`,
          examples: [
            {
              label: "Correo Formal · Reprogramar Cita Médica (Sie + weil + Konjunktiv II)",
              input: "Avisar a la Dra. Weber que hoy no puedes ir porque tienes una reunión urgente, y proponer jueves o viernes.",
              output:
                "Guten Tag Frau Dr. Weber,\n\nleider muss ich meinen heutigen Termin um 15:00 Uhr absagen, weil ich kurzfristig ein wichtiges Meeting bei der Arbeit habe. Könnten wir den Termin auf Donnerstagvormittag oder Freitagnachmittag verschieben? Es wäre super, wenn das klappen würde.\n\nVielen Dank im Voraus für Ihr Verständnis!\nMit freundlichen Grüßen\nAlex Silva",
              note: "Usa coma + 'weil ... habe', Konjunktiv II ('Könnten wir...', 'Es wäre...'), mayúsculas en 'Ihr' y cierre formal limpio.",
            },
            {
              label: "Entorno Laboral · Explicar Dependencia con obwohl y damit",
              input: "Explicar a un colega formal (Herr Klein) que aunque el fix está listo, envías los detalles para que su equipo valide staging.",
              output:
                "Hallo Herr Klein,\n\nobwohl der Fix für das Login-Problem schon fertig ist, können wir noch nicht releasen, weil die Staging-Umgebung heute instabil war. Ich schicke Ihnen hier die Logs, damit Ihr Team den Fehler schneller prüfen kann. Ich würde mich freuen, wenn wir morgen um 10:00 Uhr kurz sprechen könnten.\n\nViele Grüße\nAlex",
              note: "Muestra 'Obwohl ... ist, können wir...' (Verbo–Coma–Verbo), 'damit ... kann' y Konjunktiv II cortés.",
            },
          ],
          actionableLab: {
            title: "Taller de 2 Correos Formales B1 (Médico + Trabajo en Alemania)",
            durationMinutes: 25,
            stack: ["Editor de texto", "Grabador de voz (lectura en voz alta)"],
            steps: [
              "Redacta un correo formal (Sie) a una oficina o clínica en Alemania reprogramando una cita usando obligatoriamente 'weil' y 'Könnten wir...'.",
              "Redacta un segundo mensaje formal a un colega (Herr/Frau...) usando una subordinada al inicio ('Obwohl...' o 'Weil...') aplicando la regla Verbo–Coma–Verbo y una cláusula con 'damit'.",
              "Revisa en ambos textos: (1) mayúscula en TODOS los sustantivos y en Sie/Ihnen/Ihr, (2) coma antes de cada conector subordinante, y (3) verbo conjugado al final de cada Nebensatz.",
              "Lee ambos correos en voz alta para automatizar el ritmo de esperar al verbo final.",
            ],
            deliverable: "2 correos formales B1 verificados (0 errores de verbo final, 0 errores de mayúsculas, tono Sie natural).",
          },
          assessmentPrompt:
            "Reto B1 (escrito o por voz): Escribe un mensaje formal (trato Sie) a 'Frau Schneider' (tu contacto en una empresa alemana) explicando que: (1) lamentablemente no puedes asistir a la entrevista técnica de hoy a las 16:00 porque surgió un incidente urgente en tu trabajo (usa 'weil'), (2) aunque hoy estás bloqueado, tienes disponibilidad mañana por la mañana o el jueves a las 11:00 (usa 'obwohl' iniciando la frase con Verbo–Coma–Verbo), (3) preguntas con Konjunktiv II si sería posible mover la reunión, y (4) cierras profesionalmente agradeciendo su comprensión.",
        },
      ],
    },
  ],
};

export const germanProgressiveTrack: LearningTrack = {
  ...germanProgressiveTrackRaw,
  levels: germanProgressiveTrackRaw.levels.map((level) => ({
    ...level,
    modules: level.modules.map((mod) => ({
      ...mod,
      deepContent: GERMAN_DEEP_CONTENT_BY_ID[mod.id] ?? mod.deepContent,
      rubricCriteria: GERMAN_RUBRICS_BY_ID[mod.id] ?? mod.rubricCriteria,
    })),
  })),
};
