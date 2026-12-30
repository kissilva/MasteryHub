import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const GERMAN_DEEP_CONTENT_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "de-a1-1": {
    learningObjectiveId: "DE-A1-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Goethe-Institut A1 / DW Nicos Weg & VHS Lernportal (Alemán Oficial A1)",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Aprender listas sueltas de vocabulario sin dominar la regla V2, la mayúscula obligatoria en sustantivos y la pronunciación real fosiliza errores difíciles de corregir en B1.",
      problemItSolves:
        "Instala las 3 reglas estructurales no negociables del alemán desde el día 1 junto con el núcleo 80/20 y saludos contextuales reales.",
      prerequisites: [
        "Cero experiencia previa requerida (inicio desde A1).",
      ],
      expectedCompetencies: [
        "Construir oraciones principales respetando estrictamente la regla V2 (verbo conjugado en posición 2) y mayúscula en todos los sustantivos.",
        "Elegir saludos reales según luz solar (`Guten Tag` vs. `Guten Abend`; `Gute Nacht` solo para despedirse/dormir).",
        "Combinar el núcleo 80/20 (`sein, haben, können, müssen` + `jetzt, schon, noch`) con shadowing fonético (Umlauts, `ei/ie`, `z=/ts/`, R alemana).",
      ],
    },
    foundations: {
      formalDefinition:
        "En alemán estándar (Hauptsatz), el verbo conjugado ocupa invariablemente la segunda posición sintáctica (regla V2), todos los sustantivos se escriben con mayúscula inicial y llevan género gramatical fijo (`der`/`die`/`das`).",
      pedagogicalExplanation:
        "Piensa en la posición 2 de una frase alemana como un trono reservado exclusivamente para el verbo conjugado. Si pones 'Hoy' (`Heute`) en el asiento 1, el sujeto ('yo', `ich`) NO puede quedarse en el asiento 2: debe pasar al asiento 3 (`Heute arbeite ich`, jamás *Heute ich arbeite*). Y recuerda que `Gute Nacht` solo se dice para ir a dormir, nunca al saludar de noche.",
      analogyOrMentalModel:
        "Regla V2 = el verbo conjugado está atornillado en la columna 2; cualquier elemento que muevas al inicio empuja al sujeto detrás del verbo.",
      corePrinciples: [
        "Verbo conjugado siempre en Posición 2 (`Heute lerne ich Deutsch`, no *Heute ich lerne*).",
        "100% de sustantivos en Mayúscula y memorizados con artículo/color (`der Kaffee`, `die Arbeit`, `das Büro`).",
        "Saludos por luz solar: con luz `Guten Tag`, al oscurecer `Guten Abend`; `Gute Nacht` SOLO despedida/dormir.",
        "Pronunciación real (shadowing): `ei` = /ai/ (*mein*), `ie` = /i:/ (*wie*), `z` = /ts/ (*jetzt*), Umlauts `ä, ö, ü`.",
      ],
      bilingualTerminology: [
        {
          en: "Verb-Second (V2) Word Order",
          es: "Orden Verbal en Segunda Posición (V2)",
          definition:
            "Regla sintáctica obligatoria en oraciones principales alemanas donde el verbo conjugado siempre ocupa el segundo constituyente.",
        },
        {
          en: "Grammatical Gender & Capitalization",
          es: "Género Gramatical y Mayúscula en Sustantivos",
          definition:
            "Todo sustantivo alemán inicia en mayúscula y pertenece a uno de 3 géneros (`der` masc., `die` fem., `das` neutro).",
        },
        {
          en: "Umlauts & Diphthongs (ei vs. ie)",
          es: "Diéresis Alemanas y Diptongos",
          definition:
            "Vocales modificadas (`ä, ö, ü`) y contraste obligatorio entre `ei` (/ai/) e `ie` (/i:/ larga).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Saluda según la hora y luz solar: 8 PM en invierno/noche → `Guten Abend!` (jamás `Gute Nacht!` al llegar).",
        "2. Preséntate con estructura simple: `Ich heiße [Nombre] und komme aus Kolumbien. Ich arbeite als [Profesión].`",
        "3. Responde natural a `Wie geht's?`: `Mir geht es gut, danke!` o `Gut, danke!`.",
        "4. Practica inversión V2 poniendo un marcador temporal en posición 1: `Heute muss ich noch arbeiten` / `Jetzt lerne ich schon Deutsch`.",
        "5. Haz 5 min diarios de Shadowing con DW *Nicos Weg* imitando `ei/ie`, `z=/ts/` y `ä/ö/ü` sin leer con fonética española.",
      ],
      internalMechanisms:
        "En alemán, 'Posición 1' no equivale a una sola palabra sino a un constituyente completo (`Am Abend um acht Uhr` = Posición 1 → el verbo conjugado va inmediatamente después).",
      formulasOrRules: [
        "Hauptsatz normal: [Sujeto] + [Verbo pos.2] + [Resto]",
        "Hauptsatz invertida: [Tiempo/Lugar] + [Verbo pos.2] + [Sujeto] + [Resto]",
      ],
      conceptRelationships: [
        "Base sintáctica y fonética para Akkusativ y comodines en `de-a1-2`.",
      ],
      limitationsAndExceptions: [
        "En preguntas sí/no el verbo pasa a posición 1 (`Arbeitest du heute?`), y en subordinadas (`weil`, `dass`) salta al final (ver `de-b1-1`).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Llegar a las 8 PM a una videollamada y presentarse usando `Heute...`.",
        reasoning:
          "Evita el error clásico de decir *Gute Nacht* al saludar y *Heute ich arbeite*.",
        solution:
          "'Guten Abend! Ich heiße Alex und komme aus Kolumbien. Ich arbeite als QA-Ingenieur. Mir geht es gut, danke! Heute lerne ich schon 15 Minuten Deutsch.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Usar un verbo modal (`müssen` / `können`) con inversión V2.",
        reasoning:
          "El modal conjugado queda en posición 2 y el infinitivo salta al final absoluto (Satzklammer).",
        solution:
          "'Jetzt muss ich leider noch eine E-Mail schreiben, aber morgen kann ich länger sprechen.'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Auditoría de 4 errores típicos hispanohablantes en una frase A1: *Gute Nacht! Heute ich trinke kaffee und ich bin arbeiten.*",
        reasoning:
          "Corrige saludo nocturno, inversión V2, mayúscula de sustantivo y calco del gerundio inglés/español.",
        solution:
          "'Guten Abend! Heute trinke ich Kaffee und ich arbeite jetzt.' (En alemán NO existe 'ich bin arbeiten': se usa el presente simple + `jetzt`/`gerade`).",
      },
    ],
    misconceptions: [
      {
        mistake: "Saludar diciendo `Gute Nacht!` al entrar a un restaurante o videollamada a las 8 PM.",
        whyItHappens:
          "Traducción literal del español '¡Buenas noches!'.",
        incorrectExample:
          "'Gute Nacht! Ich heiße Carlos.' (al llegar).",
        correctedExample:
          "'Guten Abend! Ich heiße Carlos.' (`Gute Nacht` solo al irse a dormir).",
      },
      {
        mistake: "Mantener orden español tras un adverbio temporal (*Heute ich arbeite*).",
        whyItHappens:
          "Transferencia directa del español e inglés (*Today I work*).",
        incorrectExample:
          "'Jetzt ich muss arbeiten.'",
        correctedExample:
          "'Jetzt muss ich arbeiten.' (Verbo siempre en posición 2).",
      },
    ],
    comparisonOrVisualMarkdown: `| Regla A1 | Error Típico Hispano | Forma Correcta Alemana |
| :--- | :--- | :--- |
| **Saludo 8 PM** | *Gute Nacht!* (al llegar) | **Guten Abend!** |
| **Orden V2** | *Heute ich lerne Deutsch.* | **Heute lerne ich Deutsch.** |
| **Sustantivos** | *der kaffee, die arbeit* | **der Kaffee, die Arbeit** |
| **Pronunciación** | *wie* leído /wie/, *zeit* /seit/ | **wie** /vi:/, **Zeit** /tsait/ |`,
    practicalApplication: {
      title: "Grabación A1 de 45s (Videollamada 8 PM + Regla V2 + Shadowing)",
      environmentSetup: "DW *Nicos Weg* A1 + grabador de voz.",
      prerequisites: ["Núcleo 80/20: `sein, haben, können, müssen, heute, jetzt, schon`"],
      commandsOrCode: `Guion A1 verificable:
1. Guten Abend!
2. Ich heiße ___, komme aus ___ und arbeite als ___.
3. Mir geht es gut, danke!
4. Jetzt/Heute [Verbo pos.2] ich [adverbio núcleo] [Sustantivo con Mayúscula] [infinitivo].`,
      expectedOutputs:
        "Audio de 45s respetando `Guten Abend`, inversión V2, mayúsculas y pronunciación de `ei/ie/z`.",
      verificationSteps: [
        "Verificar que TODOS los sustantivos escritos inician con mayúscula y que el verbo conjugado está en posición 2.",
      ],
      troubleshooting: [
        "Para pronunciar `ü`, pon los labios en posición de decir 'u' mientras intentas decir 'i' (ej. `müde`, `Büro`).",
      ],
      deliverables: [
        "Texto + audio A1 auditado de presentación nocturna con inversión V2.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Corrige los 3 errores de esta frase A1: *Gute Nacht! Heute ich trinke kaffee.*",
        hint: "Revisa saludo, posición del verbo y mayúscula.",
        hiddenSolution:
          "`Guten Abend! Heute trinke ich Kaffee.` (1: `Guten Abend` al llegar; 2: verbo `trinke` en posición 2; 3: `Kaffee` con mayúscula).",
        specificFeedback: "Esas 3 correcciones son la base de todo A1.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Reescribe empezando por `Jetzt` respetando V2 y la posición del infinitivo: `Ich muss jetzt im Büro arbeiten.`",
        hint: "`Jetzt` ocupa posición 1 → el modal `muss` queda en posición 2.",
        hiddenSolution:
          "`Jetzt muss ich im Büro arbeiten.`",
        specificFeedback: "El infinitivo `arbeiten` permanece siempre al final.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Son las 8 PM y entras a una videollamada en Alemania. Escribe/graba: saludo contextual, presentación (nombre, país, profesión), respuesta a `Wie geht's?` y 1 frase empezando por `Heute` o `Jetzt` con verbo modal y adverbio núcleo.",
        hint: "Revisa mayúsculas en sustantivos, V2 e infinitivo final.",
        hiddenSolution:
          "`Guten Abend! Ich heiße Alex, ich komme aus Kolumbien und ich arbeite als Software-Tester. Gut, danke! Jetzt muss ich noch ein bisschen arbeiten, aber heute lerne ich schon 15 Minuten Deutsch.`",
        specificFeedback: "Natural, correcto y 100% fiel a las reglas A1.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Pronunciación] ¿Cómo se pronuncian en alemán las palabras `Zeit`, `wie`, `mein` y `Büro` sin caer en fonética española?",
        hint: "`z=/ts/`, `ie=/i:/`, `ei=/ai/`, `ü` redondeada.",
        hiddenSolution:
          "`Zeit` = /tsait/ (z como ts + ei como ai); `wie` = /vi:/ (w como v labiodental + ie como i larga); `mein` = /main/; `Büro` = /by-ro:/ (labios en u pronunciando i).",
        specificFeedback: "Dominar estos 4 contrastes mejora tu inteligibilidad al instante.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Regla V2, mayúsculas en sustantivos y saludos por luz solar.",
      masteryEvaluation: "Presentación A1 a las 8 PM con inversión V2 y modal (`de-a1-1`).",
      certificationSimulation: "Contraste fonético de `Zeit`, `wie`, `mein`, `Büro`.",
    },
    consolidation: {
      essentialSummary: [
        "Verbo conjugado siempre en posición 2 (V2), mayúscula en todos los sustantivos y `Guten Abend` al llegar de noche.",
        "Entrena `ei/ie`, `z=/ts/` y `ä/ö/ü` con shadowing diario desde la semana 1.",
      ],
      activeRecallQuestions: [
        "¿Qué pasa con el sujeto cuando colocas `Heute` al inicio de la oración?",
        "¿Cuándo se usa `Gute Nacht` y cuándo `Guten Abend`?",
        "¿Cuál es la diferencia de pronunciación entre `ei` e `ie`?",
      ],
      srsCandidates: [
        {
          front: "Alemán A1: ¿Por qué está mal decir 'Heute ich arbeite'?",
          back: "Viola la regla V2: el verbo conjugado siempre ocupa la posición 2 (`Heute arbeite ich`).",
        },
      ],
      connectionsToPrevious: [
        "Inicia `german-progressive` y da paso a comodines nativos y Akkusativ en `de-a1-2`.",
      ],
      suggestedNextLessonId: "de-a1-2",
    },
    structuredResources: [
      {
        source: "Deutsche Welle — Nicos Weg (A1 Curso Oficial Gratuito)",
        author: "Deutsche Welle",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 30,
        version: "A1",
        validatedAt: "2026-12-30",
        url: "https://learngerman.dw.com/es/nicos-weg/c-47994059",
        associatedActivity: "Completar episodios iniciales con shadowing de saludos y regla V2.",
        recommendationReason: "Curso oficial gratuito de referencia del radiodifusor alemán.",
      },
      {
        source: "VHS Lernportal — Cursos Oficiales A1–B2 del Gobierno Alemán",
        author: "Deutscher Volkshochschul-Verband",
        resourceType: "course",
        authorityLevel: "official_syllabus",
        language: "en/es",
        estimatedMinutes: 30,
        version: "A1",
        validatedAt: "2026-12-30",
        url: "https://www.vhs-lernportal.de/",
        associatedActivity: "Practicar ejercicios interactivos certificados de nivel A1.",
        recommendationReason: "Plataforma oficial gratuita respaldada por el gobierno alemán.",
      },
    ],
  },

  "de-a1-2": {
    learningObjectiveId: "DE-A1-LO2",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Goethe-Institut A1 (Akkusativ) & Spoken German Conversational Fillers",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Responder solo `Ja / Nein / Danke` hace que suenes robótico, y olvidar el Akkusativ masculino (`einen Kaffee`) es el error más notorio en situaciones cotidianas reales en Alemania.",
      problemItSolves:
        "Rompe el bloqueo mental de traducir en 4 pasos usando 5 comodines nativos y dominio automático del Akkusativ masculino.",
      prerequisites: [
        "Regla V2 y géneros `der/die/das` (`de-a1-1`).",
      ],
      expectedCompetencies: [
        "Usar con naturalidad los 5 comodines clave (`Ach so!`, `Na ja...`, `Genau!`, `Mist!`, `Oh Mann!`).",
        "Declinar correctamente el Akkusativ en sustantivos masculinos (`der → den`, `ein → einen`, `kein → keinen`).",
        "Formular pedidos formales (`Sie`) y respuestas rápidas sin pasar por traducción literal desde español.",
      ],
    },
    foundations: {
      formalDefinition:
        "El caso Akkusativ marca el objeto directo de la mayoría de verbos transitivos (`haben, möchten, nehmen, kaufen`); en alemán únicamente el género masculino cambia de forma (`der → den`, `ein → einen`, `kein → keinen`).",
      pedagogicalExplanation:
        "Buenas noticias: en el objeto directo (Akkusativ), femenino (`die/eine`), neutro (`das/ein`) y plural (`die`) NO cambian nada. Solo cambia el masculino: `der Kaffee` pasa a `den Kaffee`, `ein Kaffee` a `einen Kaffee` y `kein Euro` a `keinen Euro`. Y si metes comodines como `Ach so!` o `Genau!`, compras segundos para pensar sonando natural.",
      analogyOrMentalModel:
        "Akkusativ = regla del '+n' exclusivo para masculino (`den`, `einen`, `keinen`); los comodines son tus 'amortiguadores' conversacionales.",
      corePrinciples: [
        "Akkusativ solo cambia en masculino singular: `der → den`, `ein → einen`, `kein → keinen`.",
        "5 comodines que te quitan el sonido robótico: `Ach so!`, `Na ja...`, `Genau!`, `Mist!`, `Oh Mann!`.",
        "Para pedir en cafetería/panadería usa `Ich hätte gern...` o `Ich möchte...` con trato `Sie`.",
        "Rompe el bloqueo priorizando mensajes de 3–5 palabras sobre tu rutina real sin traducir mentalmente.",
      ],
      bilingualTerminology: [
        {
          en: "Accusative Case (Akkusativ)",
          es: "Caso Acusativo (Objeto Directo)",
          definition:
            "Caso gramatical del complemento directo; altera únicamente los determinantes masculinos (`der→den`, `ein→einen`, `kein→keinen`).",
        },
        {
          en: "Conversational Fillers (Comodines)",
          es: "Comodines Conversacionales Nativos",
          definition:
            "Expresiones breves (`Ach so!`, `Genau!`, `Na ja...`) que aportan naturalidad y tiempo de procesamiento al hablar.",
        },
        {
          en: "Polite Request (`Ich hätte gern`)",
          es: "Pedido Cortés en Alemán",
          definition:
            "Fórmula cotidiana idiomática ('Me gustaría...') preferida en cafeterías y tiendas frente a `Ich will` (brusco).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Identifica el objeto directo tras `haben`, `möchten`, `hätte gern`, `nehmen`, `brauchen`.",
        "2. Pregúntate si el sustantivo es masculino (`der`): `der Kaffee`, `der Tee`, `der Termin`, `der Euro` → añade `-en` (`einen Kaffee`, `keinen Termin`).",
        "3. Deja intactos femenino (`eine Milch`), neutro (`ein Wasser`, `ein Brötchen`) y plural (`zwei Brötchen`).",
        "4. Integra al menos 2 comodines reales en tu diálogo (`Ach so!` al recibir información, `Mist!` ante contratiempo, `Genau!` al confirmar).",
        "5. Practica en voz alta 3 escenarios de tu propia vida (cafetería, supermercado, agenda de trabajo).",
      ],
      internalMechanisms:
        "Entrenar chunks completos (`einen Kaffee bitte`, `keinen Termin`) elimina el cálculo gramatical consciente en medio de la conversación y rompe el bloqueo de los 4 pasos.",
      formulasOrRules: [
        "Akkusativ: Masc der->den / ein->einen / kein->keinen | Fem die/eine | Neu das/ein | Pl die/keine",
      ],
      conceptRelationships: [
        "Amplía `de-a1-1` y prepara la narración en pasado Perfekt en `de-a2-1`.",
      ],
      limitationsAndExceptions: [
        "El verbo `sein` (ser/estar) SIEMPRE lleva Nominativ, nunca Akkusativ (`Das ist ein Kaffee`, jamás *Das ist einen Kaffee*).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Pedir un café con leche (masc.) y un agua (neutro) en una cafetería.",
        reasoning:
          "`der Kaffee` → `einen Kaffee`; `das Wasser` → `ein Wasser` (sin cambio).",
        solution:
          "'Guten Tag! Ich hätte gern einen Kaffee mit Milch und ein Wasser, bitte.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "El barista dice que solo aceptan efectivo y no traes dinero encima.",
        reasoning:
          "Aplica `Ach so!`, `Mist!`, `keinen Euro` (Akkusativ masc.) y `Na ja...`.",
        solution:
          "'Ach so! Mist, ich habe keinen Euro dabei... Na ja, ich komme gleich wieder!'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Mini-diálogo de 4 turnos en panadería (`Sie`) + frase sobre tu rutina posterior.",
        reasoning:
          "Combina cortesía `Sie`, Akkusativ, 2 comodines y regla V2 en rutina real.",
        solution:
          "Kunde: 'Guten Tag! Ich möchte einen Kaffee und ein Brötchen, bitte.' Verkäuferin: 'Gern, das macht 4,50 Euro. Leider nur Barzahlung.' Kunde: 'Ach so! Genau, ich habe fünf Euro hier. Danke schön!' Verkäuferin: 'Vielen Dank, schönen Tag noch!' Kunde: 'Danke, gleichfalls! Jetzt muss ich schnell einen Termin vorbereiten.'",
      },
    ],
    misconceptions: [
      {
        mistake: "Decir `Ich möchte ein Kaffee` omitiendo `-en` en masculino.",
        whyItHappens:
          "En español el artículo 'un' no cambia si es sujeto u objeto.",
        incorrectExample:
          "'Ich habe kein Termin heute.'",
        correctedExample:
          "'Ich habe keinen Termin heute.' (`der Termin` → `keinen Termin`).",
      },
      {
        mistake: "Usar `Ich will einen Kaffee` en una cafetería.",
        whyItHappens:
          "Traducción directa del español 'Quiero un café'.",
        incorrectExample:
          "'Hallo, ich will einen Kaffee.' (suena exigente/infantil).",
        correctedExample:
          "'Hallo, ich hätte gern einen Kaffee, bitte.' / 'Ich möchte einen Kaffee, bitte.'",
      },
    ],
    comparisonOrVisualMarkdown: `| Comodín Alemán | Significado Natural | Cuándo Usarlo |
| :--- | :--- | :--- |
| **Ach so!** | ¡Ah, ya veo! / ¡Claro! | Cuando entiendes una explicación nueva |
| **Genau!** | ¡Exacto! / ¡Tal cual! | Confirmar con calidez (mejor que solo *Ja*) |
| **Na ja...** | Bueno... / Pues... | Comprar tiempo o expresar resignación suave |
| **Mist! / Oh Mann!** | ¡Qué rabia! / ¡Vaya! | Pequeños contratiempos cotidianos |`,
    practicalApplication: {
      title: "Roleplay de Cafetería (Sie) + 10 Chunks de Akkusativ en Voz Alta",
      environmentSetup: "Grabador de voz + lista de 5 sustantivos masculinos frecuentes.",
      prerequisites: ["`der Kaffee`, `der Tee`, `der Termin`, `der Salat`, `der Euro`"],
      commandsOrCode: `Drill oral 3 minutos:
Ich hätte gern einen Kaffee / einen Tee / einen Salat.
Ich habe heute keinen Termin / keinen Euro dabei.`,
      expectedOutputs:
        "Diálogo de 4 intervenciones con Akkusativ perfecto, >=2 comodines y 1 frase de rutina.",
      verificationSteps: [
        "Auditar cada objeto directo masculino verificando `-en` (`den/einen/keinen`) y mayúsculas.",
      ],
      troubleshooting: [
        "Si dudas el género de un sustantivo al hablar, recuerda que los sustantivos terminados en `-ung, -heit, -keit, -schaft, -tät` son SIEMPRE femeninos (`die`).",
      ],
      deliverables: [
        "Diálogo escrito + audio de 45s sin traducción mental.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Completa con `ein`, `eine`, `einen` o `keinen`: (1) `Ich trinke ___ Kaffee.` (der Kaffee), (2) `Ich nehme ___ Wasser.` (das Wasser), (3) `Ich habe ___ Termin.` (der Termin).",
        hint: "Solo cambia el masculino.",
        hiddenSolution:
          "(1) `einen Kaffee`, (2) `ein Wasser`, (3) `keinen Termin`.",
        specificFeedback: "Automatizar esta regla evita el 80% de errores A1+.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué la frase `Das ist einen Kaffee` es incorrecta aunque `Kaffee` es masculino?",
        hint: "¿Qué caso exige siempre el verbo `sein`?",
        hiddenSolution:
          "Porque `sein` (ser/estar) no toma objeto directo sino Nominativ: debe decirse `Das ist ein Kaffee`.",
        specificFeedback: "`sein` siempre equivale a `=` (Nominativ a ambos lados).",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Crea un diálogo de 4 turnos en cafetería/panadería (`Sie`) con al menos 1 masculino en Akkusativ (`einen...`), 2 comodines nativos y 1 frase sobre tu rutina posterior.",
        hint: "Usa `Ich hätte gern`, `Ach so!`, `Genau!`/`Mist!` y V2.",
        hiddenSolution:
          "Kunde: 'Guten Tag! Ich hätte gern einen Kaffee und ein Croissant, bitte.' Barista: 'Gern, möchten Sie den Kaffee zum Mitnehmen?' Kunde: 'Genau! Und zahlen wir mit Karte?' Barista: 'Leider nur bar.' Kunde: 'Ach so! Na ja, ich habe zum Glück Bargeld. Danach muss ich direkt einen Bericht schreiben.'",
        specificFeedback: "Fluido, natural y gramaticalmente limpio.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Romper el Bloqueo] Un alemán te habla rápido en una tienda y no entiendes todo. ¿Qué frase corta y natural usas para pedir que repita más despacio sin congelarte?",
        hint: "Cortesía `Sie` + `bitte` + `langsamer`.",
        hiddenSolution:
          "'Entschuldigung, könnten Sie das bitte noch einmal langsamer wiederholen?' (o más corto en A1: 'Entschuldigung, bitte etwas langsamer!').",
        specificFeedback: "Tener frases de rescate automatizadas elimina el pánico en vivo.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Declinación Akkusativ masculino y uso de `sein` + Nominativ.",
      masteryEvaluation: "Mini-diálogo de 4 turnos en cafetería/panadería (`de-a1-2`).",
      certificationSimulation: "Frase de rescate natural para pedir repetición lenta.",
    },
    consolidation: {
      essentialSummary: [
        "En Akkusativ solo cambia el masculino (`der→den`, `ein→einen`, `kein→keinen`); tras `sein` siempre va Nominativ.",
        "Usa `Ach so!`, `Genau!`, `Na ja...`, `Mist!` y `Ich hätte gern...` para sonar natural.",
      ],
      activeRecallQuestions: [
        "¿Qué géneros cambian de artículo en Akkusativ?",
        "¿Qué diferencia hay entre `Ich will` e `Ich hätte gern` al pedir algo?",
        "¿Qué significa `Ach so!` en una conversación?",
      ],
      srsCandidates: [
        {
          front: "Alemán A1+: ¿Cómo cambian `der / ein / kein` en Akkusativ y qué verbo NUNCA lleva Akkusativ?",
          back: "Solo cambia masculino: `den / einen / keinen`. El verbo `sein` siempre lleva Nominativ (`Das ist ein Kaffee`).",
        },
      ],
      connectionsToPrevious: [
        "Suma fluidez conversacional sobre `de-a1-1` y prepara el pasado hablado en `de-a2-1`.",
      ],
      suggestedNextLessonId: "de-a2-1",
    },
    structuredResources: [
      {
        source: "AndyGM — Comodines para Sonar como Nativo",
        author: "AndyGM",
        resourceType: "video",
        authorityLevel: "supplementary_third_party",
        language: "es",
        estimatedMinutes: 12,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.youtube.com/watch?v=-M7gBlcIg2U",
        associatedActivity: "Repetir en voz alta entonación real de `Ach so!`, `Na ja...`, `Genau!` y `Mist!`.",
        recommendationReason: "Enfoque directo en alemán hablado real para hispanohablantes.",
      },
      {
        source: "Deutsche Welle — Nicos Weg A1 (Einkaufen & Akkusativ)",
        author: "Deutsche Welle",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 25,
        version: "A1",
        validatedAt: "2026-12-30",
        url: "https://learngerman.dw.com/es/nicos-weg/c-47994059",
        associatedActivity: "Ejercitar diálogos de compras y declinación Akkusativ.",
        recommendationReason: "Ejercicios oficiales interactivos con audio nativo.",
      },
    ],
  },

  "de-a2-1": {
    learningObjectiveId: "DE-A2-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Goethe-Institut A2 (Perfekt vs. Präteritum) & DW Nicos Weg A2",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Usar *Präteritum* literario al hablar ('Ich aß einen Apfel') hace que suenes como una novela de 1850; los alemanes narran su día en *Perfekt*, reservando *Präteritum* para `sein`, `haben` y verbos modales.",
      problemItSolves:
        "Automatiza el pasado hablado natural (Satzklammer con `haben/sein` + Partizip II al final) e instala un sistema de inmersión diaria de 15 min desde casa.",
      prerequisites: [
        "Regla V2 y Akkusativ (`de-a1-1`, `de-a1-2`).",
      ],
      expectedCompetencies: [
        "Construir *Perfekt* correctamente eligiendo auxiliar `haben` vs. `sein` (movimiento/cambio de estado) con Partizip II al final.",
        "Usar *Präteritum* exclusivamente donde es natural al hablar (`war`, `hatte`, `konnte`, `musste`, `wollte`, `es gab`).",
        "Mantener una rutina diaria de inmersión con series graduadas y Language Reactor.",
      ],
    },
    foundations: {
      formalDefinition:
        "En alemán hablado contemporáneo, el pasado se expresa mediante el *Perfekt* (`haben/sein` conjugado en posición 2 + `Partizip II` al final de la oración), mientras el *Präteritum* hablado se restringe a `sein`, `haben`, verbos modales y formas de altísima frecuencia.",
      pedagogicalExplanation:
        "Imagina el *Perfekt* como un paréntesis gigante (Satzklammer): abres el paréntesis en la posición 2 con `habe` o `bin`, metes todo el contenido en el medio y cierras el paréntesis al final absoluto con el participio (`Gestern **habe** ich im Homeoffice **gearbeitet**`). Solo usa `sein` cuando haya desplazamiento de A hacia B (`gegangen, gefahren, geflogen`) o cambio de estado (`aufgestanden, eingeschlafen`).",
      analogyOrMentalModel:
        "Satzklammer (paréntesis verbal) = el auxiliar abre la frase en pos. 2 y el Partizip II la cierra como candado al final.",
      corePrinciples: [
        "Perfekt = `haben/sein` (pos. 2) + ... + `Partizip II` (al final).",
        "Auxiliar `sein`: movimiento hacia un destino (`gegangen`, `gefahren`) o cambio de estado (`aufgestanden`); resto → `haben`.",
        "Präteritum hablado natural: `war`, `hatte`, `konnte`, `musste`, `wollte`, `es gab`.",
        "Inmersión graduada 15m/día: *Extr@ auf Deutsch* (A1–A2) → *Jojo sucht das Glück* (B1) → *Dark* (C1) con Language Reactor.",
      ],
      bilingualTerminology: [
        {
          en: "Perfekt & Satzklammer (Sentence Bracket)",
          es: "Pasado Hablado Perfekt y Paréntesis Verbal",
          definition:
            "Estructura de pasado hablado que coloca `haben/sein` en posición 2 y el `Partizip II` al final de la cláusula.",
        },
        {
          en: "Spoken Präteritum Exceptions",
          es: "Excepciones Habladas en Präteritum",
          definition:
            "Grupo reducido (`sein`, `haben`, modales, `es gab`) que los nativos prefieren en Präteritum incluso al hablar.",
        },
        {
          en: "Graded Immersion (Language Reactor)",
          es: "Inmersión Graduada",
          definition:
            "Progresión auditiva de series accesibles a nativas pasando de subtítulos duales a subtítulos 100% en alemán.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Para estados/obligaciones pasadas, usa Präteritum natural: `Gestern war ich müde`, `Ich hatte viel Arbeit`, `Ich musste lange arbeiten`.",
        "2. Para acciones pasadas regulares/irregulares, usa Perfekt con `haben`: `Ich habe einen Salat gegessen`, `Ich habe 15 Minuten Deutsch gelernt`.",
        "3. Para desplazamiento/cambio de estado, usa Perfekt con `sein`: `Ich bin zum Supermarkt gegangen`, `Ich bin früh aufgestanden`.",
        "4. Mantén siempre la regla V2 al abrir con marcadores temporales: `Am Abend habe ich...`, `Danach bin ich...`.",
        "5. Dedica 15 min/día a inmersión activa (listas de compras en alemán + 1 escena con subtítulos en alemán).",
      ],
      internalMechanisms:
        "En verbos separables (`einkaufen`, `aufstehen`), el prefijo `ge-` se inserta **entre** el prefijo separable y la raíz: `ein-ge-kauft`, `auf-ge-standen`.",
      formulasOrRules: [
        "Perfekt (haben): Gestern habe ich einen Film gesehen.",
        "Perfekt (sein): Am Nachmittag bin ich ins Büro gefahren.",
        "Verbo separable: aufstehen -> aufgestanden | einkaufen -> eingekauft",
      ],
      conceptRelationships: [
        "Conecta el orden V2 de `de-a1-1` con las subordinadas en pasado y presente de `de-b1-1`.",
      ],
      limitationsAndExceptions: [
        "Los verbos terminados en `-ieren` (`studieren`, `telefonieren`) y los de prefijo inseparable (`be-, ver-, er-`) NO llevan `ge-` en el Partizip II (`studiert`, `verstanden`, jamás *gestudiert*).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Transformar frases literarias a alemán hablado natural: *Ich aß einen Salat und ging nach Hause.*",
        reasoning:
          "`essen` y `gehen` en conversación usan Perfekt (`haben` + `gegessen`; `sein` + `gegangen`).",
        solution:
          "'Ich habe einen Salat gegessen und bin nach Hause gegangen.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Combinar Präteritum natural (`war`, `musste`) + Perfekt (`habe`, `bin`) narrando ayer.",
        reasoning:
          "Respeta V2 tras marcadores temporales y paréntesis verbal completo.",
        solution:
          "'Gestern war ich sehr müde, aber ich musste lange arbeiten. Am Abend habe ich gekocht und bin kurz spazieren gegangen. Danach habe ich 15 Minuten Deutsch gelernt.'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Corregir errores clásicos de Partizip II: *Gestern ich habe eingekaufen und habe gestudiert.*",
        reasoning:
          "Corrige inversión V2, `ge-` en verbo separable (`eingekauft`) y omisión de `ge-` en verbo `-ieren` (`studiert`).",
        solution:
          "'Gestern habe ich eingekauft und habe Deutsch studiert.'",
      },
    ],
    misconceptions: [
      {
        mistake: "Añadir `ge-` a verbos terminados en `-ieren` (*gestudiert*, *getelefoniert*).",
        whyItHappens:
          "Sobregeneralización de la regla regular `ge-...-t`.",
        incorrectExample:
          "'Ich habe mit meinem Chef getelefoniert.'",
        correctedExample:
          "'Ich habe mit meinem Chef telefoniert.' (0 `ge-` en verbos `-ieren`).",
      },
      {
        mistake: "Usar `haben` con verbos de movimiento como `gehen` o `fahren` (*Ich habe gegangen*).",
        whyItHappens:
          "Calco del español ('He ido' siempre usa 'haber').",
        incorrectExample:
          "'Ich habe zum Supermarkt gegangen.'",
        correctedExample:
          "'Ich bin zum Supermarkt gegangen.' (Movimiento A→B exige `sein`).",
      },
    ],
    comparisonOrVisualMarkdown: `| Caso de Pasado Hablado | Tiempo Correcto | Ejemplo Natural |
| :--- | :--- | :--- |
| **Acción general** | Perfekt con \`haben\` | \`Ich habe im Homeoffice gearbeitet.\` |
| **Movimiento / cambio estado** | Perfekt con \`sein\` | \`Ich bin zum Supermarkt gegangen.\` |
| **\`sein\`, \`haben\`, modales** | Präteritum hablado | \`Ich war müde und musste arbeiten.\` |
| **Verbos \`-ieren\` / inseparables** | Perfekt sin \`ge-\` | \`Ich habe telefoniert / verstanden.\` |`,
    practicalApplication: {
      title: "Diario Hablado de Ayer (A2) + 15 Min Inmersión Language Reactor",
      environmentSetup: "Grabador de voz + *Extr@ auf Deutsch* / *Jojo sucht das Glück*.",
      prerequisites: ["Lista de 8 participios clave (`gearbeitet, gegessen, gelernt, gegangen, gefahren, eingekauft, telefoniert, aufgestanden`)"],
      commandsOrCode: `Estructura 4–5 frases de ayer:
1. Gestern war ich ___ / hatte ich ___. (Präteritum)
2. Am Morgen habe ich ___ [Partizip II]. (haben)
3. Am Nachmittag bin ich ___ [Partizip II]. (sein)
4. Am Abend musste ich ___ / habe ich ___.`,
      expectedOutputs:
        "Narración hablada natural de 4–5 frases sin Präteritum literario ni errores de `ge-`.",
      verificationSteps: [
        "Verificar que cada frase con marcador temporal inicial invierte Sujeto/Verbo (V2) y cierra con el Partizip II.",
      ],
      troubleshooting: [
        "Si un verbo separable como `aufstehen` te confunde, sepáralo mentalmente en 3 piezas: `auf` + `ge` + `standen`.",
      ],
      deliverables: [
        "Narración escrita + audio A2 + 3 frases extraídas de episodio con subtítulos DE.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Elige `habe` o `bin` y forma el Partizip II: (1) `Gestern ___ ich lange ___ (arbeiten).` (2) `Dann ___ ich ins Büro ___ (fahren).` (3) `Ich ___ mit Anna ___ (telefonieren).`",
        hint: "Revisa movimiento y regla `-ieren`.",
        hiddenSolution:
          "(1) `habe ... gearbeitet`, (2) `bin ... gefahren`, (3) `habe ... telefoniert` (sin `ge-`).",
        specificFeedback: "Cubre las 3 reglas clave del Perfekt hablado.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué un nativo dice `Ich war müde` y `Ich musste arbeiten` en Präteritum pero `Ich habe gegessen` en Perfekt?",
        hint: "Recuerda los grupos de excepción del alemán hablado.",
        hiddenSolution:
          "En conversación cotidiana, los alemanes usan Perfekt para casi todos los verbos de acción (`gegessen`, `gearbeitet`), pero prefieren Präteritum por fluidez en `sein` (`war`), `haben` (`hatte`), verbos modales (`musste, konnte, wollte`) y `es gab`.",
        specificFeedback: "Eso marca la diferencia entre alemán de libro y alemán real.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Cuenta en 4–5 frases habladas naturales qué hiciste ayer incluyendo: 1 `war/hatte`/modal en Präteritum, 2 Perfekt (uno con `haben` y otro con `sein`) y 1 frase iniciada con marcador temporal respetando V2.",
        hint: "Verifica mayúsculas en sustantivos, V2 y Partizip II al final.",
        hiddenSolution:
          "`Gestern war ich den ganzen Tag im Homeoffice, weil ich viel Arbeit hatte. Am Vormittag habe ich drei Meetings gehabt und lange gearbeitet. Am Nachmittag bin ich zum Supermarkt gegangen und habe frisches Brot eingekauft. Danach habe ich 15 Minuten Deutsch gelernt.`",
        specificFeedback: "Narración A2 natural, estructurada y libre de calcos.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Inmersión Inteligente] Al ver *Dark* en alemán con subtítulos en español no entiendes el audio y terminas leyendo español todo el tiempo. ¿Qué ajuste haces según la progresión de inmersión graduada?",
        hint: "Nivel de serie + idioma de subtítulos.",
        hiddenSolution:
          "Cambiar a una serie de nivel acorde (*Extr@ auf Deutsch* en A2 o *Jojo sucht das Glück* en B1) usando Language Reactor con **audio en alemán + subtítulos en alemán** (pasando por pausas cortas y shadowing de 60s), reservando *Dark* para C1.",
        specificFeedback: "El input comprensible (`i+1`) acelera la escucha 5x frente a contenido C1 incomprensible.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Auxiliar `haben` vs. `sein`, verbos `-ieren` y excepciones Präteritum.",
      masteryEvaluation: "Narración de 4–5 frases sobre ayer en tono hablado natural (`de-a2-1`).",
      certificationSimulation: "Selección correcta de serie y subtítulos para inmersión efectiva.",
    },
    consolidation: {
      essentialSummary: [
        "Al hablar en pasado usa Perfekt (`haben/sein` en pos. 2 + Partizip II al final) y Präteritum solo en `sein`, `haben` y modales.",
        "Sostén 15 min/día de inmersión graduada con subtítulos en alemán y shadowing.",
      ],
      activeRecallQuestions: [
        "¿Cuándo se usa `sein` como auxiliar del Perfekt?",
        "¿Qué verbos NO llevan `ge-` en el Partizip II?",
        "¿Dónde se coloca `ge-` en verbos separables como `einkaufen` o `aufstehen`?",
      ],
      srsCandidates: [
        {
          front: "Alemán A2: ¿Qué 3 grupos de verbos usan Präteritum en alemán hablado cotidiano?",
          back: "`sein` (`war`), `haben` (`hatte`) y verbos modales (`konnte, musste, wollte, durfte`) + `es gab`; el resto usa Perfekt.",
        },
      ],
      connectionsToPrevious: [
        "Consolida A2 sobre `de-a1-2` y prepara las subordinadas formales B1 en `de-b1-1`.",
      ],
      suggestedNextLessonId: "de-b1-1",
    },
    structuredResources: [
      {
        source: "Deutsche Welle — Nicos Weg A2 & Jojo sucht das Glück",
        author: "Deutsche Welle",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 30,
        version: "A2",
        validatedAt: "2026-12-30",
        url: "https://learngerman.dw.com/es/overview",
        associatedActivity: "Practicar Perfekt en episodios reales con ejercicios de comprensión.",
        recommendationReason: "Recurso oficial gratuito con progresión auditiva limpia.",
      },
      {
        source: "AndyGM — Aprender Alemán con Netflix y Language Reactor",
        author: "AndyGM",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "es",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://andygm.academy/blog/aprender-idiomas-netflix/",
        associatedActivity: "Configurar subtítulos en alemán y lista de series por nivel.",
        recommendationReason: "Protocolo práctico de inmersión diaria desde casa.",
      },
    ],
  },

  "de-b1-1": {
    learningObjectiveId: "DE-B1-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Goethe-Institut B1 Prüfungsziele (Nebensätze, Konjunktiv II & Formelle Briefe)",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "En Alemania, correos médicos, trámites (Bürgeramt) y mensajes laborales exigen dominar el registro formal (`Sie/Ihnen/Ihr` siempre con mayúscula), subordinadas (`weil/dass/obwohl/damit`) y cortesía en Konjunktiv II (`könnte/würde/wäre`).",
      problemItSolves:
        "Corrige el error #1 de hispanohablantes en B1 (*..., weil ich habe keine Zeit*) y enseña a redactar correos profesionales sin sonar brusco.",
      prerequisites: [
        "Orden V2 y pasado Perfekt (`de-a1-1`, `de-a2-1`).",
      ],
      expectedCompetencies: [
        "Construir subordinadas (`weil, dass, obwohl, damit, wenn`) con coma obligatoria y verbo conjugado al final absoluto.",
        "Aplicar la inversión Verbo–Coma–Verbo cuando la subordinada encabeza la oración.",
        "Redactar correos formales (`Sie/Ihnen/Ihr`) con Konjunktiv II cortés (`Könnten wir...`, `Wäre es möglich...`).",
      ],
    },
    foundations: {
      formalDefinition:
        "Una oración subordinada alemana (*Nebensatz*) introducida por un conector subordinante exige coma obligatoria y desplaza el verbo conjugado al final absoluto (*Verb-Endstellung*); si precede a la oración principal, ocupa la Posición 1 completa generando la secuencia Verbo–Coma–Verbo.",
      pedagogicalExplanation:
        "Los conectores `weil`, `dass`, `obwohl`, `damit` y `wenn` tienen un 'imán al final de la frase' que arrastra el verbo conjugado hasta el punto. Y si decides empezar por el `weil` o `obwohl`, toda esa cláusula cuenta como Posición 1, así que justo después de la coma chocas dos verbos: `Obwohl der Fix fertig **ist, können** wir noch nicht releasen`.",
      analogyOrMentalModel:
        "Verbo–Coma–Verbo = cuando la subordinada abre la frase, el verbo de la subordinada cierra antes de la coma y el verbo principal abre inmediatamente después.",
      corePrinciples: [
        "Coma obligatoria antes de `weil, dass, obwohl, damit, wenn` + verbo conjugado al final absoluto.",
        "Subordinada al inicio → **Verbo–Coma–Verbo** (`Weil ich ein Meeting habe, kann ich nicht kommen`).",
        "Cortesía profesional = Konjunktiv II (`könnte, würde, hätte, wäre`) en vez de imperativo o `Ich will`.",
        "En trato formal, `Sie / Ihnen / Ihr` SIEMPRE llevan mayúscula inicial.",
      ],
      bilingualTerminology: [
        {
          en: "Subordinate Clause (Nebensatz)",
          es: "Oración Subordinada con Verbo Final",
          definition:
            "Cláusula introducida por `weil, dass, obwohl, damit, wenn` separada por coma cuyo verbo conjugado va al final.",
        },
        {
          en: "Verb–Comma–Verb Inversion",
          es: "Inversión Verbo–Coma–Verbo",
          definition:
            "Encuentro de ambos verbos conjugados alrededor de la coma cuando una *Nebensatz* ocupa la Posición 1.",
        },
        {
          en: "Polite Konjunktiv II",
          es: "Subjuntivo II de Cortesía",
          definition:
            "Formas `könnte, würde, hätte, wäre` usadas para formular solicitudes y propuestas profesionales en Alemania.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Abre el correo formal con `Sehr geehrte Frau [Apellido],` / `Guten Tag Herr [Apellido],`.",
        "2. Expón el motivo usando una subordinada con coma y verbo al final (`..., weil ich ein wichtiges Meeting habe.`).",
        "3. Si empiezas con contraste o causa, aplica Verbo–Coma–Verbo (`Obwohl der Fix fertig ist, können wir noch nicht releasen.`).",
        "4. Formula tu propuesta usando Konjunktiv II (`Könnten wir den Termin auf Donnerstag verschieben?` / `Wäre es möglich...`).",
        "5. Revisa mayúsculas en TODOS los sustantivos y en `Sie/Ihnen/Ihr`, y cierra con `Vielen Dank im Voraus für Ihr Verständnis.` + `Mit freundlichen Grüßen`.",
      ],
      internalMechanisms:
        "A diferencia de `weil` (que envía el verbo al final), `denn` ocupa Posición 0 y mantiene orden V2 normal (`..., denn ich habe keine Zeit`); dominar esta distinción evita mezclas híbridas incorrectas.",
      formulasOrRules: [
        "Hauptsatz + , + weil/dass/obwohl/damit + ... + [Verbo conjugado].",
        "Weil/Obwohl + ... + [Verbo 1] + , + [Verbo 2] + [Sujeto] + ... .",
      ],
      conceptRelationships: [
        "Cierra al 100% `german-progressive` (4/4 COMPLETE) integrando V2 (`de-a1-1`), Akkusativ (`de-a1-2`) y pasado (`de-a2-1`).",
      ],
      limitationsAndExceptions: [
        "Cuando hay un verbo modal + infinitivo en una subordinada, el **modal conjugado** va al final absoluto detrás del infinitivo (`..., damit Ihr Team das Problem lösen **kann**`).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Corregir error B1 típico: *Ich kann nicht kommen, weil ich habe keine Zeit.*",
        reasoning:
          "`weil` exige mover `habe` al final absoluto de la cláusula.",
        solution:
          "'Ich kann nicht kommen, weil ich keine Zeit habe.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Correo formal a la Dra. Weber reprogramando cita médica con `weil` y Konjunktiv II.",
        reasoning:
          "Combina trato `Sie`/`Ihr` con mayúscula, subordinada y cortesía profesional.",
        solution:
          "'Guten Tag Frau Dr. Weber, leider muss ich meinen Termin heute absagen, weil ich kurzfristig ein wichtiges Meeting habe. Könnten wir den Termin auf Donnerstag verschieben? Vielen Dank im Voraus für Ihr Verständnis! Mit freundlichen Grüßen, Alex Silva'",
      },
      {
        level: "advanced",
        domain: "apis_microservices",
        scenario:
          "Correo laboral a Herr Klein aplicando `Obwohl` inicial (Verbo–Coma–Verbo) + `damit` con modal al final.",
        reasoning:
          "Muestra dominio B1 completo de subordinadas encadenadas en entorno tech.",
        solution:
          "'Hallo Herr Klein, obwohl der Fix schon fertig ist, können wir noch nicht releasen, weil Staging heute instabil war. Ich schicke Ihnen die Logs, damit Ihr Team das Problem schneller prüfen kann. Ich würde mich freuen, wenn wir morgen um 10:00 Uhr kurz sprechen könnten. Viele Grüße, Alex'",
      },
    ],
    misconceptions: [
      {
        mistake: "Colocar el verbo conjugado inmediatamente tras el sujeto dentro de una cláusula `weil` (*weil ich habe*).",
        whyItHappens:
          "Transferencia directa del español ('porque yo tengo') e inglés ('because I have').",
        incorrectExample:
          "'Ich schreibe Ihnen, weil ich brauche einen neuen Termin.'",
        correctedExample:
          "'Ich schreibe Ihnen, weil ich einen neuen Termin brauche.'",
      },
      {
        mistake: "Escribir `ihr` o `ihnen` en minúscula en un correo formal dirigido a `Sie`.",
        whyItHappens:
          "Se confunde con el pronombre posesivo de 'ella' (`ihr`).",
        incorrectExample:
          "'Vielen Dank für ihr Verständnis.'",
        correctedExample:
          "'Vielen Dank für Ihr Verständnis.' (`Sie/Ihnen/Ihr` siempre con mayúscula en trato formal).",
      },
    ],
    comparisonOrVisualMarkdown: `| Conector | Significado | Posición del Verbo | Ejemplo |
| :--- | :--- | :--- | :--- |
| **weil** | porque | Al final | \`..., weil ich ein Meeting habe.\` |
| **dass** | que | Al final | \`Ich hoffe, dass es klappt.\` |
| **obwohl** | aunque | Al final (o Verbo–Coma–Verbo) | \`Obwohl es spät ist, arbeite ich.\` |
| **damit** | para que | Al final (modal al final absoluto) | \`..., damit Sie es prüfen können.\` |`,
    practicalApplication: {
      title: "Taller de 2 Correos Formales B1 (Clínica + Trabajo Tech en Alemania)",
      environmentSetup: "Editor de texto + lectura en voz alta (grabadora).",
      prerequisites: ["Plantilla formal `Sie` + lista de conectores subordinantes"],
      commandsOrCode: `Checklist B1 antes de enviar:
[ ] Coma obligatoria antes de cada weil/dass/obwohl/damit/wenn
[ ] Verbo conjugado al final absoluto de cada Nebensatz
[ ] Mayúscula en TODOS los sustantivos y en Sie/Ihnen/Ihr
[ ] Al menos 1 fórmula Konjunktiv II (Könnten wir / Wäre es möglich)`,
      expectedOutputs:
        "2 correos formales impecables (clínica + colega tech) leídos en voz alta.",
      verificationSteps: [
        "Subrayar cada verbo conjugado en ambos correos verificando V2 en principales y posición final en subordinadas.",
      ],
      troubleshooting: [
        "Si olvidas enviar el verbo al final al hablar, practica 10 repeticiones cortas de `..., weil ich Zeit habe` hasta que suene automático.",
      ],
      deliverables: [
        "2 correos formales B1 revisados + lectura grabada.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Une ambas frases usando `weil`: `Ich lerne Deutsch.` + `Ich möchte in Berlin arbeiten.`",
        hint: "Coma + `weil` + infinitivo + modal conjugado al final.",
        hiddenSolution:
          "`Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.`",
        specificFeedback: "Recuerda: con modal + infinitivo, el modal conjugado va al final absoluto.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Invierte el orden colocando `Obwohl...` al inicio (aplica Verbo–Coma–Verbo): `Ich komme heute ins Büro, obwohl ich wenig Zeit habe.`",
        hint: "Después de la coma va inmediatamente el verbo principal `komme`.",
        hiddenSolution:
          "`Obwohl ich wenig Zeit habe, komme ich heute ins Büro.`",
        specificFeedback: "Dominar Verbo–Coma–Verbo eleva inmediatamente tu nivel B1.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Redacta un correo formal (`Sie`) a una clínica o colega en Alemania explicando que no puedes asistir hoy usando `weil`, proponiendo otro horario con Konjunktiv II y cerrando correctamente.",
        hint: "Incluye saludo, `weil` con verbo al final, `Könnten wir...`, `Ihr` en mayúscula y cierre.",
        hiddenSolution:
          "`Guten Tag Frau Müller, leider muss ich unseren Termin heute absagen, weil ich ein dringendes Kundenmeeting habe. Könnten wir den Termin auf Freitag um 10:00 Uhr verschieben? Vielen Dank im Voraus für Ihr Verständnis. Mit freundlichen Grüßen, Alex Silva`",
        specificFeedback: "Nivel Goethe B1 sólido y natural para el entorno laboral alemán.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Contraste `denn` vs. `weil`] ¿Cuál es la diferencia sintáctica exacta entre `..., denn ich habe keine Zeit` y `..., weil ich keine Zeit habe`?",
        hint: "Posición 0 vs. subordinada con verbo final.",
        hiddenSolution:
          "`denn` es una conjunción coordinante en Posición 0 que mantiene el orden V2 normal (`denn ich habe...`), mientras `weil` es subordinante y envía el verbo conjugado al final (`weil ich ... habe`).",
        specificFeedback: "Conocer ambos evita mezclar sus reglas.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Subordinadas `weil/obwohl/damit` e inversión Verbo–Coma–Verbo.",
      masteryEvaluation: "Correo formal B1 con `Sie`, `weil` y Konjunktiv II (`de-b1-1`).",
      certificationSimulation: "Contraste sintáctico exacto `denn` vs. `weil`.",
    },
    consolidation: {
      essentialSummary: [
        "En toda *Nebensatz* (`weil, dass, obwohl, damit, wenn`): coma obligatoria + verbo conjugado al final; al inicio → Verbo–Coma–Verbo.",
        "Usa Konjunktiv II (`könnte, wäre, würde`) y mayúscula en `Sie/Ihnen/Ihr` para comunicación profesional.",
      ],
      activeRecallQuestions: [
        "¿Qué ocurre cuando una subordinada `obwohl` inicia la oración?",
        "¿Dónde va el verbo modal conjugado en `..., damit wir das Problem lösen können`?",
        "¿Por qué `Sie/Ihnen/Ihr` siempre se escriben con mayúscula en trato formal?",
      ],
      srsCandidates: [
        {
          front: "Alemán B1: ¿Qué ocurre con el verbo al empezar una frase con `Obwohl...` o `Weil...`?",
          back: "La subordinada entera ocupa la Posición 1 y se produce **Verbo–Coma–Verbo**: `Obwohl es spät ist, arbeite ich noch.`",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `german-progressive` (4/4 COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "Goethe-Institut — B1 Prüfungsziele & Briefe schreiben",
        author: "Goethe-Institut",
        resourceType: "syllabus",
        authorityLevel: "official_syllabus",
        language: "en/es",
        estimatedMinutes: 30,
        version: "Goethe-Zertifikat B1",
        validatedAt: "2026-12-30",
        url: "https://www.goethe.de/de/spr/kup/prf/prf/gb1.html",
        associatedActivity: "Revisar criterios oficiales de redacción formal B1 y modelos de examen.",
        recommendationReason: "Estándar oficial de certificación internacional de alemán.",
      },
      {
        source: "VHS Lernportal — Curso Certificado B1 (App VHS Deutsch)",
        author: "DVV / Gobierno Alemán",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 30,
        version: "B1",
        validatedAt: "2026-12-30",
        url: "https://www.vhs-lernportal.de/",
        associatedActivity: "Completar módulos de subordinadas y correspondencia formal B1.",
        recommendationReason: "Curso oficial gratuito de alta calidad pedagógica.",
      },
    ],
  },
};

export const GERMAN_RUBRICS_BY_ID: Record<string, RubricCriterion[]> = {
  "de-a1-1": [
    {
      id: "de-a1-1-r1",
      label: "Saludo contextual (Guten Abend) y presentación A1",
      weightPercent: 30,
      passingStandard:
        "Usa `Guten Abend` para las 8 PM (jamás `Gute Nacht`), se presenta y responde naturalmente a `Wie geht's?`.",
      source: "Goethe-Institut A1 & Spoken German Standards",
    },
    {
      id: "de-a1-1-r2",
      label: "Regla V2 estricta con marcador temporal inicial",
      weightPercent: 40,
      passingStandard:
        "Aplica inversión correcta al empezar por `Heute`/`Jetzt` colocando el verbo conjugado en posición 2 y modal/infinitivo correctamente.",
      source: "DW Nicos Weg A1",
    },
    {
      id: "de-a1-1-r3",
      label: "Mayúsculas en sustantivos y vocabulario núcleo 80/20",
      weightPercent: 30,
      passingStandard:
        "Capitaliza el 100% de sustantivos e integra al menos un modal o adverbio núcleo (`schon/noch/hier`).",
      source: "VHS Lernportal A1",
    },
  ],
  "de-a1-2": [
    {
      id: "de-a1-2-r1",
      label: "Akkusativ masculino correcto (`einen`/`den`/`keinen`)",
      weightPercent: 40,
      passingStandard:
        "Declina correctamente al menos un sustantivo masculino en objeto directo dentro de un pedido cortés (`Sie`).",
      source: "Goethe-Institut A1 Akkusativ",
    },
    {
      id: "de-a1-2-r2",
      label: "Uso natural de >= 2 comodines nativos",
      weightPercent: 35,
      passingStandard:
        "Integra `Ach so!`, `Na ja...`, `Genau!`, `Mist!` u `Oh Mann!` en el punto exacto del diálogo.",
      source: "Spoken German Pragmatics",
    },
    {
      id: "de-a1-2-r3",
      label: "Frase de rutina real respetando V2 y mayúsculas",
      weightPercent: 25,
      passingStandard:
        "Cierra con 1 frase realista de rutina sin calcos literales del español.",
      source: "DW Nicos Weg A1+",
    },
  ],
  "de-a2-1": [
    {
      id: "de-a2-1-r1",
      label: "Perfekt hablado correcto (`haben` vs. `sein` + Partizip II final)",
      weightPercent: 45,
      passingStandard:
        "Incluye al menos 1 Perfekt con `haben` y 1 con `sein` (movimiento) con Satzklammer exacto.",
      source: "Goethe-Institut A2",
    },
    {
      id: "de-a2-1-r2",
      label: "Präteritum solo en excepciones habladas (`war/hatte`/modales)",
      weightPercent: 30,
      passingStandard:
        "Usa Präteritum únicamente donde suena nativo al hablar, evitando Präteritum literario.",
      source: "Spoken German A2 Standards",
    },
    {
      id: "de-a2-1-r3",
      label: "Inversión V2 temporal y mayúsculas",
      weightPercent: 25,
      passingStandard:
        "Abre al menos 1 frase con `Gestern`/`Am Abend` respetando V2 y mayúsculas en sustantivos.",
      source: "DW Nicos Weg A2",
    },
  ],
  "de-b1-1": [
    {
      id: "de-b1-1-r1",
      label: "Subordinadas (`weil/dass/obwohl/damit`) con coma y verbo al final",
      weightPercent: 40,
      passingStandard:
        "Aplica correctamente coma obligatoria y posición final del verbo conjugado (y Verbo–Coma–Verbo si va al inicio).",
      source: "Goethe-Institut B1",
    },
    {
      id: "de-b1-1-r2",
      label: "Cortesía profesional con Konjunktiv II",
      weightPercent: 30,
      passingStandard:
        "Formula la propuesta/solicitud con `Könnten wir...`, `Wäre es möglich...` o `Ich würde...`.",
      source: "VHS Lernportal B1",
    },
    {
      id: "de-b1-1-r3",
      label: "Registro formal (`Sie/Ihnen/Ihr` en mayúscula) y estructura de correo",
      weightPercent: 30,
      passingStandard:
        "Mantiene saludo formal, capitalización de sustantivos y pronombres formales, y despedida estándar.",
      source: "Goethe-Zertifikat B1 Briefe schreiben",
    },
  ],
};
