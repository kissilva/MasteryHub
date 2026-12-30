import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const PT_IT_DEEP_CONTENT_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "pt-m1-portunol": {
    learningObjectiveId: "PT-M1-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Dicionário Michaelis pt-BR & Fonética del Portugués Brasileño Estándar",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "La cercanía entre español y portugués es una trampa: sin corregir contracciones obligatorias (`no/na/do/pelo`), falsos amigos (`escritório/oficina`, `acordar`, `propina`, `esquisito`) y 4 sonidos clave de Brasil, terminas hablando portuñol.",
      problemItSolves:
        "Desmonta los calcos del español desde la primera semana para sonar portugués brasileño auténtico.",
      prerequisites: [
        "Español nativo (cero portugués previo requerido).",
      ],
      expectedCompetencies: [
        "Aplicar automáticamente las contracciones obligatorias (`no/na`, `do/da`, `pelo/pela`, `ao/à`, `num/numa`).",
        "Evitar los 15 falsos amigos críticos en contexto laboral y cotidiano.",
        "Producir los 4 rasgos fonéticos de pt-BR: nasalización (`-ão`), R inicial `/h/`, palatalización `d/t + i` (`/dʒi/, /tʃi/`) y L final (`/u/`).",
      ],
    },
    foundations: {
      formalDefinition:
        "La competencia inicial anti-portuñol exige fusión obligatoria de preposición + artículo, sustitución léxica de falsos cognados y dominio de los cuatro fenómenos fonológicos distintivos del portugués brasileño.",
      pedagogicalExplanation:
        "Decir en Brasil *'Comi uma pasta muito esquisita na cena e deixei boa propina'* significa literalmente 'Comí una carpeta muy rara en la escena y dejé un buen soborno'. Y decir *'em o escritório'* delata portuñol instantáneo porque `em + o` SIEMPRE se funde en `no`.",
      analogyOrMentalModel:
        "Contracciones = soldadura obligatoria (`em+o=no`, `de+o=do`, `por+o=pelo`); jamás las separes.",
      corePrinciples: [
        "Contracciones obligatorias: `no/na`, `do/da`, `pelo/pela`, `ao/à`, `num/numa`, `nesse/nessa`.",
        "Falsos amigos críticos: `escritório` (oficina), `acordar` (despertar) vs. `combinar` (acordar), `macarrão` (pasta), `gorjeta` (propina), `jantar` (cena), `delicioso/gostoso` (no *esquisito*).",
        "4 sonidos BR: `-ão` nasal, `R` inicial/`RR` como `/h/` suave, `d/t` ante `i`/`e` final palatalizados (`/dʒi/`, `/tʃi/`), `L` final como `/u/` (`Brasil` = /bra-ziu/).",
      ],
      bilingualTerminology: [
        {
          en: "Mandatory Preposition Contractions",
          es: "Contracciones Obligatorias (no/do/pelo/ao)",
          definition:
            "Fusión gramatical obligatoria entre preposiciones (`em, de, por, a`) y artículos en portugués.",
        },
        {
          en: "False Cognates (Falsos Amigos)",
          es: "Falsos Amigos Español–Portugués",
          definition:
            "Palabras gráficamente iguales o similares con significados totalmente distintos (`oficina`, `propina`, `esquisito`, `acordar`, `pasta`).",
        },
        {
          en: "Brazilian Palatalization & Nasalization",
          es: "Palatalización y Nasalización Brasileña",
          definition:
            "Pronunciación de `d/t + i` como `/dʒi, tʃi/` (`dia`, `noite`), `L` final como `/u/` y vocales nasales `-ão/-ões`.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Antes de escribir o hablar, funde toda preposición + artículo: `em o → no`, `de a → da`, `por o → pelo`, `a o → ao`.",
        "2. Revisa falsos amigos en tu frase: ¿oficina? → `escritório`; ¿acordar una reunión? → `combinar`; ¿despertar? → `acordar`; ¿pasta comida? → `macarrão`; ¿propina? → `gorjeta`.",
        "3. Entrena los 4 sonidos BR en Forvo: `reunião` (/heu-ni-ãu/), `noite` (/noi-tʃi/), `dia` (/dʒi-a/), `Brasil` (/bra-ziu/).",
        "4. Haz 10 min de shadowing con música clara (*Velha Infância*, *Águas de Março*) exagerando nasalización y R aspirada.",
      ],
      internalMechanisms:
        "En portugués brasileño, la `e` átona al final de palabra se eleva a `/i/`, lo que dispara automáticamente la palatalización de `t/d` anterior (`noite` → /noi-tʃi/, `tarde` → /tar-dʒi/).",
      formulasOrRules: [
        "em+o=no | de+o=do | por+o=pelo | a+o=ao | em+um=num",
      ],
      conceptRelationships: [
        "Base fonética y léxica para el sistema verbal vivo en `pt-m2-verbs-connectors`.",
      ],
      limitationsAndExceptions: [
        "En el habla informal brasileña oirás `pro` (`para o`) y `pra` (`para a`), totalmente naturales al hablar, pero usa `para o/a` o `ao/à` en correos formales.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Traducir: 'Hoy me desperté temprano, fui a la oficina en metro y tuve una reunión por la tarde.'",
        reasoning:
          "Usa `acordei` (desperté), `ao escritório` (nunca *oficina*) y `de metrô`.",
        solution:
          "'Hoje eu acordei cedo, fui ao escritório de metrô e tive uma reunião à tarde.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Traducir: 'La pasta estuvo exquisita en la cena; dejé una buena propina.'",
        reasoning:
          "Evita 4 falsos amigos simultáneos (`pasta`, `esquisito`, `cena`, `propina`).",
        solution:
          "'O macarrão estava delicioso no jantar; deixei uma boa gorjeta.'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Traducir evitando portuñol: 'Hoy me desperté a las 7, pasé por el café antes de ir a la oficina, acordé la reunión con el equipo de calidad y cené una pasta deliciosa con buena propina.'",
        reasoning:
          "Integra `acordei`, `pelo café`, `ao escritório`, `combinei`, `com o time de qualidade`, `jantei`, `macarrão`, `gorjeta`.",
        solution:
          "'Hoje eu acordei às 7h, passei pelo café antes de ir ao escritório, combinei a reunião com o time de qualidade e jantei um macarrão delicioso deixando uma boa gorjeta.'",
      },
    ],
    misconceptions: [
      {
        mistake: "Decir *'Vamos acordar o horário da reunião'* creyendo que significa 'Vamos a pactar el horario'.",
        whyItHappens:
          "Falso cognado directo con el español 'acordar'.",
        incorrectExample:
          "'Acordamos a entrega para sexta.'",
        correctedExample:
          "'Combinamos a entrega para sexta-feira.' (`acordar` = despertarse).",
      },
      {
        mistake: "Separar preposición y artículo (*em o escritório*, *por o centro*).",
        whyItHappens:
          "Traducción palabra por palabra del español 'en la', 'por el'.",
        incorrectExample:
          "'Trabalho em o escritório de a empresa.'",
        correctedExample:
          "'Trabalho no escritório da empresa.'",
      },
    ],
    comparisonOrVisualMarkdown: `| Español | Falso Amigo a Evitar | Portugués Brasileño Correcto |
| :--- | :--- | :--- |
| oficina | *oficina* (taller) | **escritório** |
| pactar / acordar | *acordar* (despertar) | **combinar / acertar** |
| pasta (comida) | *pasta* (carpeta) | **macarrão** |
| propina | *propina* (soborno) | **gorjeta** |
| exquisito | *esquisito* (raro) | **delicioso / gostoso** |`,
    practicalApplication: {
      title: "Shadowing pt-BR + Audio de 60s Anti-Portuñol",
      environmentSetup: "Forvo (`forvo.com/languages/pt/`) + grabadora de voz.",
      prerequisites: ["Lista de 6 frases cotidianas con `no/na/do/pelo/ao`"],
      commandsOrCode: `10 palabras clave en Forvo:
reunião · informações · escritório · noite · dia · Brasil · rápido · carro · trabalho · fácil`,
      expectedOutputs:
        "Audio de 60s con nasalización clara, R inicial `/h/`, palatalización `d/t+i` y 0 falsos amigos.",
      verificationSteps: [
        "Escuchar tu grabación verificando que `noite` suena `/noi-tʃi/` y `Brasil` suena `/bra-ziu/`.",
      ],
      troubleshooting: [
        "Si te cuesta la nasalización de `-ão`, pellizca suavemente tu nariz al decir `não`: debes sentir vibración nasal clara.",
      ],
      deliverables: [
        "Audio de 60s + 6 frases escritas sin contracciones rotas ni falsos amigos.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Aplica las contracciones obligatorias: (1) `em + o` escritorio, (2) `de + a` empresa, (3) `por + o` centro, (4) `a + o` médico.",
        hint: "Fusión total en una sola palabra.",
        hiddenSolution:
          "(1) `no escritório`, (2) `da empresa`, (3) `pelo centro`, (4) `ao médico`.",
        specificFeedback: "Automatizar estas 4 elimina el 50% del portuñol.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Corrige los 4 falsos amigos de esta frase: *'Fui à oficina, acordei a reunião, comi uma pasta esquisita e deixei propina.'*",
        hint: "Oficina, pactar, comida italiana, delicioso y gratificación.",
        hiddenSolution:
          "`Fui ao escritório, combinei a reunião, comi um macarrão delicioso e deixei gorjeta.`",
        specificFeedback: "Evita malentendidos cómicos o incómodos en Brasil.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Traduce al portugués brasileño natural y señala qué falsos amigos/contracciones cuidaste: 'Hoy me desperté a las 7, pasé por el café antes de ir a la oficina, acordé la reunión con el equipo de calidad y cené una pasta deliciosa con buena propina.'",
        hint: "Cuida `acordei`, `pelo`, `ao escritório`, `combinei`, `jantei`, `macarrão`, `gorjeta`.",
        hiddenSolution:
          "`Hoje eu acordei às 7h, passei pelo café antes de ir ao escritório, combinei a reunião com o time de qualidade e jantei um macarrão delicioso com uma boa gorjeta.` (Contracciones: `às`, `pelo`, `ao`; falsos amigos evitados: `escritório`, `combinei`, `jantei`, `macarrão`, `gorjeta`).",
        specificFeedback: "Portugués brasileño limpio y natural.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Pronunciación pt-BR] ¿Cómo se pronuncian `reunião`, `tarde`, `noite` y `difícil` en Brasil?",
        hint: "R inicial `/h/`, nasal `-ão`, palatalización y L final `/u/`.",
        hiddenSolution:
          "`reunião` = /heu-ni-ãu/; `tarde` = /tar-dʒi/; `noite` = /noi-tʃi/; `difícil` = /dʒi-fi-siu/.",
        specificFeedback: "Estos 4 rasgos transforman tu acento de inmediato.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Contracciones obligatorias y corrección de falsos amigos.",
      masteryEvaluation: "Traducción completa anti-portuñol de la jornada (`pt-m1-portunol`).",
      certificationSimulation: "Transcripción fonética práctica de los 4 rasgos BR.",
    },
    consolidation: {
      essentialSummary: [
        "Funde siempre preposiciones y artículos (`no/na/do/da/pelo/ao`) y evita falsos amigos (`escritório`, `combinar`, `macarrão`, `gorjeta`).",
        "Entrena nasalización `-ão`, R inicial `/h/`, palatalización `d/t+i` y L final `/u/`.",
      ],
      activeRecallQuestions: [
        "¿Qué significa `acordar` en portugués y cómo se dice 'pactar/acordar'?",
        "¿Cuál es la contracción de `por + o` y `de + a`?",
        "¿Cómo suena la `L` al final de sílaba en `Brasil` y `fácil`?",
      ],
      srsCandidates: [
        {
          front: "Portugués BR: ¿Qué significan en realidad `oficina`, `esquisito`, `propina` y `acordar`?",
          back: "`oficina` = taller; `esquisito` = raro; `propina` = soborno; `acordar` = despertarse.",
        },
      ],
      connectionsToPrevious: [
        "Abre `portuguese-progressive` y prepara tiempos verbales y conectores en `pt-m2-verbs-connectors`.",
      ],
      suggestedNextLessonId: "pt-m2-verbs-connectors",
    },
    structuredResources: [
      {
        source: "Dicionário Michaelis — Português Brasileiro",
        author: "Editora Melhoramentos",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 15,
        version: "Online",
        validatedAt: "2026-12-30",
        url: "https://michaelis.uol.com.br/moderno-portugues/",
        associatedActivity: "Verificar significado y uso real de falsos amigos en pt-BR.",
        recommendationReason: "Diccionario de referencia del portugués brasileño.",
      },
      {
        source: "Forvo — Pronunciación Nativa de Portugués",
        author: "Forvo",
        resourceType: "tool",
        authorityLevel: "supplementary_third_party",
        language: "en/es",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://forvo.com/languages/pt/",
        associatedActivity: "Escuchar hablantes de Brasil para nasalización, R inicial y palatalización.",
        recommendationReason: "Audios reales de nativos para calibrar pronunciación.",
      },
    ],
  },

  "pt-m2-verbs-connectors": {
    learningObjectiveId: "PT-M2-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Gramática del Portugués Brasileño Contemporáneo (Perfeito/Imperfeito, A gente, Conectores)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Conjugar *a gente vamos*, decir *vou ir* o usar pretérito compuesto (*tenho ido ontem*) delata desconocimiento del sistema verbal real de Brasil. Dominar Perfeito vs. Imperfeito y conectores B1 da fluidez inmediata.",
      problemItSolves:
        "Enseña el sistema verbal que realmente se habla en Brasil (Perfeito, Imperfeito, `vou + infinitivo`, gerundio `-ndo`, `a gente` + 3ª sing.) y 6 conectores naturales.",
      prerequisites: [
        "Contracciones y falsos amigos (`pt-m1-portunol`).",
      ],
      expectedCompetencies: [
        "Contrastar Pretérito Perfeito (acción puntual cerrada) con Pretérito Imperfeito (hábito/contexto en pasado).",
        "Aplicar concordancia estricta de `a gente` + 3ª persona singular (`a gente vai`, `a gente fez`) y futuro inmediato sin *vou ir*.",
        "Enlazar ideas fluidamente con `porém, além disso, ou seja, aliás, inclusive, apesar de`.",
      ],
    },
    foundations: {
      formalDefinition:
        "El portugués brasileño hablado articula el eje temporal mediante Pretérito Perfeito (evento concluido), Pretérito Imperfeito (hábito o trasfondo), gerundio progresivo (`estar + -ndo`) y futuro perifrástico (`ir + infinitivo`), con pronombre conversacional `a gente` en 3ª persona singular.",
      pedagogicalExplanation:
        "En Brasil casi nadie dice *'amanhã farei'* en una reunión: dicen `'amanhã eu vou fazer'` o `'a gente vai fazer'`. La regla de oro de `a gente` es sencilla: significa 'nosotros', pero gramaticalmente es singular (`a gente vai`, `a gente fez`, jamás *a gente vamos*). Y para ayer usa siempre Perfeito (`fiz`, `fui`), nunca `tenho feito` (que significa 'he venido haciendo repetidamente').",
      analogyOrMentalModel:
        "Imperfeito = decorado de fondo (`fazia`, `estava validando`); Perfeito = evento que corta la escena (`automatizou`, `caiu`).",
      corePrinciples: [
        "`a gente` SIEMPRE conjuga en 3ª persona singular (`a gente vai`, `a gente fez`); usa `nós` en documentos formales.",
        "Futuro inmediato = `vou/vai/vamos + infinitivo`, pero con el verbo `ir` se dice solo `eu vou` (jamás *vou ir*).",
        "Progresivo BR = `estar + gerundio (-ndo)` (`estou rodando`, nunca *estou a rodar* de Portugal).",
        "Conectores B1 clave: `porém`, `além disso`, `ou seja`, `aliás`, `inclusive`, `apesar de`.",
      ],
      bilingualTerminology: [
        {
          en: "Pretérito Perfeito vs. Imperfeito",
          es: "Pasado Puntual vs. Hábito/Contexto",
          definition:
            "Perfeito narra hechos cerrados (`fiz`, `testei`); Imperfeito expresa hábitos pasados o acciones en curso (`fazia`, `estava testando`).",
        },
        {
          en: "`A gente` Concordance",
          es: "Concordancia de `A gente` (3ª Singular)",
          definition:
            "Pronombre coloquial/semi-formal equivalente a 'nosotros' que exige verbo en 3ª persona singular (`a gente vai`).",
        },
        {
          en: "Brazilian Discourse Connectors",
          es: "Conectores Discursivos pt-BR",
          definition:
            "Marcadores (`porém, além disso, ou seja, aliás, apesar de`) que cohesionan argumentos en nivel B1+.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Describe el pasado habitual o escenario con **Imperfeito** (`Antes a gente fazia tudo manualmente...`).",
        "2. Introduce el cambio o hecho puntual con **Perfeito** (`...mas mês passado eu automatizei os testes...`).",
        "3. Expresa el plan próximo con **futuro inmediato** (`Semana que vem a gente vai integrar no CI...`, sin decir *vou ir*).",
        "4. Une las ideas con al menos 2 conectores B1 (`além disso`, `ou seja`, `porém`, `apesar de`).",
        "5. Audita concordancia de `a gente` (3ª sing.) y uso correcto de gerundio `-ndo`.",
      ],
      internalMechanisms:
        "`Tenho feito` en portugués NO equivale al pretérito perfecto compuesto del español peninsular (*hoy he ido*): indica acción reiterada o continua desde el pasado hasta el presente ('he estado haciendo').",
      formulasOrRules: [
        "Narración: Imperfeito (contexto/hábito) + Perfeito (evento) + vou/a gente vai + inf. (próximo paso)",
      ],
      conceptRelationships: [
        "Conecta la base anti-portuñol (`pt-m1-portunol`) con la comunicación profesional tech de Brasil (`pt-m3-tech-brazil`).",
      ],
      limitationsAndExceptions: [
        "Aunque `a gente` es aceptado en dailies y charlas de equipo, en propuestas ejecutivas escritas o correos a clientes externos prefiere `nós` (`Nós identificamos...`).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Corregir 3 errores comunes: *Ontem a gente fizemos o deploy e amanhã eu vou ir ao escritório.*",
        reasoning:
          "Corrige concordancia de `a gente` (`fez`) y elimina la redundancia *vou ir*.",
        solution:
          "'Ontem a gente fez o deploy e amanhã eu vou ao escritório.'",
      },
      {
        level: "intermediate",
        domain: "automation_appium_playwright",
        scenario:
          "Combinar Imperfeito + Perfeito + gerundio contando una mejora en QA.",
        reasoning:
          "Contrasta hábito previo (`fazia`) con acción cerrada (`automatizamos`, `vimos`) y proceso en curso (`estava falhando`).",
        solution:
          "'Antes a gente fazia os testes manualmente, mas ontem automatizamos o fluxo quando vimos que estava falhando no Safari.'",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "Párrafo B1 de 5 frases con Imperfeito, Perfeito, futuro inmediato y 2 conectores.",
        reasoning:
          "Integra todas las estructuras verbales vivas del pt-BR.",
        solution:
          "'Antes eu estudava sem revisão espaçada e esquecia muito vocabulário. Mês passado eu organizei um sistema de flashcards e comecei a praticar 15 minutos por dia. Além disso, gravei minha voz para corrigir a pronúncia; porém ainda preciso melhorar a velocidade. Na semana que vem, a gente vai treinar reuniões técnicas, ou seja, vou praticar português falado todos os dias.'",
      },
    ],
    misconceptions: [
      {
        mistake: "Decir *'A gente vamos testar'* o *'A gente fizemos'*.",
        whyItHappens:
          "Como significa 'nosotros', el cerebro conjuga en 1ª persona plural.",
        incorrectExample:
          "'A gente precisamos revisar o PR.'",
        correctedExample:
          "'A gente precisa revisar o PR.' (3ª persona singular siempre).",
      },
      {
        mistake: "Traducir 'Ayer he hecho el deploy' como *'Ontem tenho feito o deploy'*.",
        whyItHappens:
          "Calco del pretérito perfecto compuesto español.",
        incorrectExample:
          "'Ontem tenho falado com o cliente.'",
        correctedExample:
          "'Ontem eu falei com o cliente.' (Evento puntual pasado = Pretérito Perfeito).",
      },
    ],
    comparisonOrVisualMarkdown: `| Estructura | Error Frecuente | Forma Natural pt-BR |
| :--- | :--- | :--- |
| **Nosotros informal** | *A gente vamos / fizemos* | **A gente vai / fez** (3ª sing.) |
| **Futuro de \`ir\`** | *Amanhã eu vou ir* | **Amanhã eu vou** |
| **Ayer puntual** | *Ontem tenho feito* | **Ontem eu fiz** (Perfeito) |
| **Progresivo** | *Estou a fazer* (PT-PT) | **Estou fazendo** (PT-BR) |`,
    practicalApplication: {
      title: "Relato B1 de 90s: Pasado (Imperfeito/Perfeito), Cambio y Plan",
      environmentSetup: "Conjugação.com.br + grabadora de voz.",
      prerequisites: ["5 irregulares clave: `fazer, ter, ir, ver, poder`"],
      commandsOrCode: `Esquema 6 frases:
1-2. Antes eu/a gente [Imperfeito]...
3-4. Mês passado eu [Perfeito]... Além disso / Porém...
5-6. Semana que vem a gente vai [inf.]..., ou seja...`,
      expectedOutputs:
        "Guion de 6 frases + audio de 90s usando Perfeito, Imperfeito, `a gente` y 3 conectores.",
      verificationSteps: [
        "Auditar 0 ocurrencias de *a gente vamos*, *vou ir* o *tenho feito ontem*.",
      ],
      troubleshooting: [
        "Memoriza el bloque de 5 irregulares en Perfeito (`fiz, tive, fui, vi, pude`): cubren una fracción enorme de tus conversaciones diarias.",
      ],
      deliverables: [
        "Guion B1 + grabación de 90 segundos.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Corrige los 2 errores: `A gente vamos revisar o bug e amanhã eu vou ir para a reunião.`",
        hint: "Concordancia de `a gente` + verbo `ir`.",
        hiddenSolution:
          "`A gente vai revisar o bug e amanhã eu vou para a reunião.`",
        specificFeedback: "Dos correcciones que inmediatamente suenan 100% Brasil.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Completa eligiendo Imperfeito o Perfeito: `Eu ___ (estar) testando o checkout quando o servidor ___ (cair).`",
        hint: "Fondo en curso + interrupción puntual.",
        hiddenSolution:
          "`Eu estava testando o checkout quando o servidor caiu.`",
        specificFeedback: "Fórmula clásica de narración de incidentes en pt-BR.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Escribe 5–6 frases en pt-BR contando una mejora en tu trabajo/estudio incluyendo: Imperfeito (antes), Perfeito (qué hiciste), `vou + inf.` / `a gente vai` (próxima semana) y >= 2 conectores (`porém, além disso, ou seja, apesar de`).",
        hint: "Revisa contracciones y concordancia de `a gente`.",
        hiddenSolution:
          "`Antes a gente rodava a regressão manualmente e perdia muitas horas; porém no mês passado eu automatizei os fluxos críticos no Playwright. Além disso, integrei os testes no pipeline, ou seja, agora detectamos falhas antes de subir para produção. Na próxima semana, a gente vai adicionar testes de API para cobrir ainda mais cenários.`",
        specificFeedback: "Nivel B1 fluido, cohesionado y natural.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Matiz Semántico] ¿Qué significa realmente `Eu tenho estudado português todos os dias` frente a `Ontem eu estudei português`?",
        hint: "Acción repetida hasta hoy vs. evento cerrado.",
        hiddenSolution:
          "`Tenho estudado` indica una acción repetida o continua desde el pasado hasta el presente ('he venido estudiando'); `estudei` (Perfeito) marca un evento puntual concluido ayer.",
        specificFeedback: "Evita el error clásico de hispanohablantes con `ter + particípio`.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Concordancia `a gente`, Imperfeito vs. Perfeito y `tenho feito`.",
      masteryEvaluation: "Párrafo B1 de 5–6 frases sobre mejora laboral/estudio (`pt-m2-verbs-connectors`).",
      certificationSimulation: "Diferenciación semántica de `tenho estudado` vs. `estudei`.",
    },
    consolidation: {
      essentialSummary: [
        "Usa Perfeito para eventos cerrados, Imperfeito para hábitos/fondo, `vou + inf.` para futuro y `a gente` siempre en 3ª singular.",
        "Cohesiona tu discurso con `porém`, `além disso`, `ou seja`, `aliás` y `apesar de`.",
      ],
      activeRecallQuestions: [
        "¿Con qué persona verbal conjuga siempre `a gente`?",
        "¿Por qué nunca se dice *vou ir* en portugués?",
        "¿Qué significa `ou seja` y cuándo se usa?",
      ],
      srsCandidates: [
        {
          front: "Portugués BR B1: ¿Cómo se conjuga `a gente` y qué significa `tenho feito`?",
          back: "`a gente` conjuga SIEMPRE en 3ª persona singular (`a gente vai / fez`). `tenho feito` significa acción repetida hasta hoy ('he venido haciendo'), no un evento puntual de ayer.",
        },
      ],
      connectionsToPrevious: [
        "Eleva `pt-m1-portunol` a discurso conectado y prepara el portugués profesional tech en `pt-m3-tech-brazil`.",
      ],
      suggestedNextLessonId: "pt-m3-tech-brazil",
    },
    structuredResources: [
      {
        source: "Conjugação.com.br — Conjugador Oficial pt-BR",
        author: "Conjugação.com.br",
        resourceType: "tool",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.conjugacao.com.br/",
        associatedActivity: "Verificar formas irregulares de Perfeito e Imperfeito.",
        recommendationReason: "Referencia rápida y fiable de conjugación brasileña.",
      },
      {
        source: "Dicionário Michaelis — Gramática y Conectores",
        author: "Editora Melhoramentos",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 15,
        version: "Online",
        validatedAt: "2026-12-30",
        url: "https://michaelis.uol.com.br/moderno-portugues/",
        associatedActivity: "Consultar matices de `porém`, `contudo`, `aliás` e `inclusive`.",
        recommendationReason: "Fuente lexicográfica autorizada en Brasil.",
      },
    ],
  },

  "pt-m3-tech-brazil": {
    learningObjectiveId: "PT-M3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Brazilian Tech Engineering Communication Standards (Nubank / Alura Tech pt-BR)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "En squads de Brasil, usar palabras de diccionario escolar o sonar seco (*'Isso está errado'*) genera fricción cultural; dominar `homologação`, `subir pra produção`, `gargalo`, `destravar` y el tono diplomático brasileño te integra al nivel B2.",
      problemItSolves:
        "Entrega el glosario real de ingeniería en Brasil, suavizadores culturales profesionales y estructura de dailies, reportes de bugs y demos.",
      prerequisites: [
        "Sistema verbal y conectores B1 (`pt-m2-verbs-connectors`).",
      ],
      expectedCompetencies: [
        "Usar con precisión la jerga tech de Brasil (`homologação/HML`, `subir para produção`, `destravar`, `gargalo`, `alinhamento`, `ponto de atenção`, `contorno`).",
        "Reportar bloqueos y riesgos técnicos con diplomacia brasileña (firme en datos, cálido en la forma).",
        "Evitar falsos amigos corporativos (`sucesso` = éxito, no incidente; `combinar` = pactar, no *acordar*).",
      ],
    },
    foundations: {
      formalDefinition:
        "El portugués profesional tech B2 combina vocabulario operativo de ingeniería brasileña (`homologação`, `gargalo`, `alinhamento`, `destravar`) con pragmática colaborativa orientada a soluciones y suavizadores respetuosos.",
      pedagogicalExplanation:
        "En São Paulo o en squads remotos de Brasil, decir *'Isso está errado, não podemos subir'* suena duro y defensivo. En cambio decir `'Pessoal, só um ponto de atenção antes de subir pra produção: encontramos um bloqueio em HML... Faz sentido fazermos um alinhamento rápido pra destravar?'` comunica exactamente la misma firmeza técnica con la calidez que abre puertas en equipos brasileños.",
      analogyOrMentalModel:
        "Diplomacia tech BR = mano firme en los datos + guante cordial en la forma (`Só um ponto de atenção...`, `Faz sentido...?`, `Combinado!`).",
      corePrinciples: [
        "Glosario indispensable: `homologação (HML)` = staging, `subir pra prod` = deploy, `destravar` = unblock, `gargalo` = bottleneck, `alinhamento` = sync, `ponto de atenção` = riesgo/heads-up.",
        "Suavizadores profesionales: `Só um ponto de atenção...`, `Faz sentido a gente validar...?`, `Na minha visão...`.",
        "Evita calcos fatales: `sucesso` significa **éxito** (incidente = `incidente`/`ocorrência`), `combinar/alinhar` (jamás *acordar o escopo*).",
      ],
      bilingualTerminology: [
        {
          en: "Staging / UAT (`Homologação` / HML)",
          es: "Entorno de Homologación",
          definition:
            "Término estándar en ingeniería de Brasil para el entorno de pre-producción donde QA valida antes del release.",
        },
        {
          en: "Bottleneck & Unblock (`Gargalo` / `Destravar`)",
          es: "Cuello de Botella y Desbloquear",
          definition:
            "Expresiones diarias en dailies brasileñas para señalar restricciones de rendimiento o bloqueos de equipo.",
        },
        {
          en: "Heads-up / Risk Flag (`Ponto de atenção`)",
          es: "Punto de Atención / Alerta de Riesgo",
          definition:
            "Suavizador ejecutivo para levantar un riesgo técnico serio sin sonar confrontativo.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Abre el mensaje/update con saludo cordial (`Bom dia, pessoal!` / `Oi, time!`).",
        "2. Expón el hallazgo en `homologação (HML)` con datos objetivos y sin culpar personas.",
        "3. Introduce el riesgo con suavizador (`Só um ponto de atenção: se subirmos hoje, o risco de rollback é alto...`).",
        "4. Propón acción colaborativa (`Faz sentido fazermos um alinhamento rápido de 10 min com o back pra destravar isso?`).",
        "5. Cierra confirmando próximos pasos con `Combinado!`.",
      ],
      internalMechanisms:
        "Usar preguntas colaborativas (`Faz sentido...?`, `Consegue dar uma olhada comigo?`) reduce la resistencia en culturas de alto contexto relacional como Brasil manteniendo el rigor del gate de calidad.",
      formulasOrRules: [
        "Update B2 BR = Saludo + Hallazgo en HML + 'Ponto de atenção' (riesgo) + 'Alinhamento' para 'destravar' + 'Combinado!'",
      ],
      conceptRelationships: [
        "Cierra al 100% `portuguese-progressive` (3/3 COMPLETE) y replica el framing BLUF/V-R-E-P en portugués brasileño.",
      ],
      limitationsAndExceptions: [
        "Ser diplomático nunca significa ocultar un bug P0: la severidad y el impacto deben quedar 100% explícitos junto a la propuesta de solución.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "cicd",
        scenario:
          "Update de Daily reportando bloqueo 500 en pagos en staging.",
        reasoning:
          "Usa `homologação`, `porém`, `alinhamento rápido` y `destravar`.",
        solution:
          "'Bom dia, pessoal! Ontem finalizei os testes de login em homologação. Hoje vou focar no pagamento, porém estou com um bloqueio porque o endpoint retorna erro 500. Alguém do back consegue fazer um alinhamento rápido depois da daily pra gente destravar isso?'",
      },
      {
        level: "intermediate",
        domain: "performance",
        scenario:
          "Levantar riesgo de cuello de botella en base de datos antes de desplegar sin caché.",
        reasoning:
          "Suavizador + término real `gargalo` + pregunta calibrada.",
        solution:
          "'Pessoal, só um ponto de atenção antes de subir para produção: se a gente liberar hoje sem cache, o banco pode virar um gargalo. Faz sentido rodarmos um teste de carga em HML antes do release?'",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "Mensaje de Slack a squad en Brasil por bug crítico en HML que impide subir a producción hoy.",
        reasoning:
          "Combina claridad ejecutiva, riesgo de rollback, `ponto de atenção` y `alinhamento`.",
        solution:
          "'Oi, time! Passando um aviso importante sobre o release de hoje: encontramos um bug crítico em homologação (HML) no webhook de pagamento que impede a confirmação do pedido. Um ponto de atenção: se subirmos para produção assim, teremos alto risco de rollback e impacto direto na conversão. Já documentei os logs no ticket — faz sentido fazermos um alinhamento de 10 min agora com o backend para destravar o fix e revalidar em HML? Obrigado!'",
      },
    ],
    misconceptions: [
      {
        mistake: "Usar *sucesso* para traducir 'suceso / incidente en producción'.",
        whyItHappens:
          "Falso amigo directo con el español 'suceso'.",
        incorrectExample:
          "'Tivemos um sucesso grave em produção ontem.' (Dijiste 'Tuvimos un éxito grave'!).",
        correctedExample:
          "'Tivemos um incidente / uma ocorrência grave em produção ontem.'",
      },
      {
        mistake: "Traducir 'Vamos a acordar el alcance' como *'Vamos acordar o escopo'*.",
        whyItHappens:
          "Falso amigo `acordar` = despertarse.",
        incorrectExample:
          "'Precisamos acordar o escopo antes do sprint.'",
        correctedExample:
          "'Precisamos combinar / alinhar o escopo antes do sprint.'",
      },
    ],
    comparisonOrVisualMarkdown: `| Expresión Tech ES/EN | Portugués Tech Real (Brasil) | Uso |
| :--- | :--- | :--- |
| Staging / Pre-prod | **homologação (HML)** | Validación pre-release |
| Deploy to prod | **subir para produção** | Liberación |
| Bottleneck | **gargalo** | Performance / flujo |
| Unblock | **destravar** | Resolver impedimento |
| Heads-up / Risk | **ponto de atenção** | Alerta diplomática |`,
    practicalApplication: {
      title: "Daily + Mensaje Slack de Bloqueo HML + Mini-Demo de 90s en pt-BR",
      environmentSetup: "Nubank Engineering Blog / Alura + grabadora de voz.",
      prerequisites: ["Glosario tech BR y suavizadores B2"],
      commandsOrCode: `Checklist mensaje Slack B2 BR:
[ ] Saludo cordial (Oi, time! / Bom dia, pessoal!)
[ ] Términos reales (homologação, subir pra prod, ponto de atenção, alinhamento, destravar)
[ ] 0 falsos amigos (sucesso, acordar, embaraçado)`,
      expectedOutputs:
        "Mensaje Slack de bloqueo + audio de mini-demo de 90s sin calcos del español.",
      verificationSteps: [
        "Verificar que el tono es firme en el impacto de negocio pero colaborativo en la propuesta.",
      ],
      troubleshooting: [
        "Lee 1 artículo corto por semana en `building.nubank.com.br` subrayando 3 colocaciones reales de arquitectura en pt-BR.",
      ],
      deliverables: [
        "Mensaje Slack + reporte de bug diplomático + audio de mini-demo 90s.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Traduce al vocabulario tech real de Brasil: (1) staging, (2) desplegar a producción, (3) cuello de botella, (4) desbloquear.",
        hint: "Jerga diaria de squads en Brasil.",
        hiddenSolution:
          "(1) `homologação (HML)`, (2) `subir para produção`, (3) `gargalo`, (4) `destravar`.",
        specificFeedback: "Estas 4 palabras aparecen en casi todas las dailies en Brasil.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Suaviza esta frase seca sin perder firmeza técnica: *'Isso está errado, não podemos subir hoje.'*",
        hint: "Usa `Só um ponto de atenção...` y `Faz sentido...?`.",
        hiddenSolution:
          "`Pessoal, só um ponto de atenção: encontramos uma falha crítica em HML e, na minha visão, o risco de subir hoje é alto. Faz sentido corrigirmos e revalidarmos antes do release?`",
        specificFeedback: "Mantiene el 100% del estándar de calidad ganando colaboración.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Redacta un mensaje de Slack para tu squad en Brasil por bug crítico en `homologação (HML)` que impide `subir para produção` hoy, incluyendo `ponto de atenção` (riesgo de rollback) y `alinhamento` para `destravar`.",
        hint: "Tono cordial + impacto claro + llamada a acción.",
        hiddenSolution:
          "`Oi, pessoal! Acabamos de identificar um bug crítico em homologação (HML) no fluxo de pagamento que impede subir para produção hoje. Um ponto de atenção: se liberarmos com essa falha, o risco de rollback e perda de transações é alto. Já subi os logs no ticket — faz sentido fazermos um alinhamento rápido de 10 minutos com o backend agora para destravar a correção e revalidar em HML? Obrigado!`",
        specificFeedback: "Mensaje B2 listo para cualquier squad tech brasileño.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Falsos Amigos Corporativos] Corrige los 2 errores graves en este mensaje: *'Tivemos um sucesso em produção e precisamos acordar o plano de contorno.'*",
        hint: "`sucesso` y `acordar`.",
        hiddenSolution:
          "`Tivemos um incidente (ou uma ocorrência) em produção e precisamos combinar/alinhar o plano de contorno.`",
        specificFeedback: "Evitar estos dos falsos amigos protege tu credibilidad en incidentes.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Vocabulario tech BR y suavizadores diplomáticos.",
      masteryEvaluation: "Mensaje Slack B2 por bloqueo crítico en `homologação` (`pt-m3-tech-brazil`).",
      certificationSimulation: "Corrección de falsos amigos corporativos en incidentes.",
    },
    consolidation: {
      essentialSummary: [
        "Domina `homologação`, `subir para produção`, `gargalo`, `destravar`, `alinhamento` y `ponto de atenção`.",
        "Combina firmeza en los datos con cordialidad brasileña y evita `sucesso`/`acordar` en incidentes.",
      ],
      activeRecallQuestions: [
        "¿Qué significa `homologação` (HML) y `gargalo` en un squad de Brasil?",
        "¿Por qué no debes decir `Tivemos um sucesso` al reportar un incidente?",
        "¿Qué dos suavizadores profesionales abren bien una advertencia técnica en Brasil?",
      ],
      srsCandidates: [
        {
          front: "Portugués Tech B2: ¿Qué significan `homologação`, `gargalo`, `destravar` y `ponto de atenção`?",
          back: "`homologação` = staging/UAT; `gargalo` = cuello de botella; `destravar` = desbloquear; `ponto de atenção` = alerta diplomática de riesgo.",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `portuguese-progressive` (3/3 COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "Engineering Blog — Nubank (pt-BR / Tech)",
        author: "Nubank Engineering",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 25,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://building.nubank.com.br/",
        associatedActivity: "Leer artículos de arquitectura y QA en portugués real de industria.",
        recommendationReason: "Input técnico auténtico de ingeniería brasileña de alto nivel.",
      },
      {
        source: "Alura — Artigos de Tecnologia em Português",
        author: "Alura",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "en/es",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.alura.com.br/artigos",
        associatedActivity: "Extraer colocaciones técnicas cotidianas de desarrollo y pruebas.",
        recommendationReason: "Amplio catálogo técnico redactado en portugués brasileño actual.",
      },
    ],
  },

  "it-m1-foundations": {
    learningObjectiveId: "IT-M1-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Italiano Standard A1–A2 (Fonética, Artículos, Falsos Amigos & @parla_con_tutti)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Para un hispanohablante el italiano parece engañosamente fácil, pero leer `ch`/`gh` mal, ignorar las consonantes dobles (`nono` vs. `nonno`) y caer en falsos amigos (`salire`, `guardare`, `burro`, `officina`) produce itañol inmediato.",
      problemItSolves:
        "Establece reglas exactas de pronunciación italiana, artículos definidos y los 6 falsos amigos clave desde la primera semana.",
      prerequisites: [
        "Español nativo (cero italiano previo requerido).",
      ],
      expectedCompetencies: [
        "Leer y pronunciar correctamente `ci/ce` vs. `chi/che`, `gi/ge` vs. `ghi/ghe`, `gn`, `gli` y consonantes dobles (`geminazione`).",
        "Evitar los 6 falsos amigos críticos (`salire`, `guardare`, `burro`, `officina`, `pronto`, `imbarazzato`).",
        "Aplicar artículos definidos (`il, lo, la, l', i, gli, le`) y expresiones de *Italiano REAL*.",
      ],
    },
    foundations: {
      formalDefinition:
        "La fonología y morfología base del italiano exige contraste fonémico entre consonantes simples y geminadas (dobles), alternancia ortográfica suave/dura en `c/g` y selección precisa de artículos definidos según sonido inicial del sustantivo.",
      pedagogicalExplanation:
        "En italiano la letra `h` después de `c` o `g` NO es muda como en español: sirve para endurecer el sonido (`ci` = 'chi', pero `chi` = 'ki' como en *chiave* o *perché*). Y las consonantes dobles se alargan un instante porque cambian por completo el significado: `nono` es 'noveno', pero `nonno` es 'abuelo'; `pala` es 'pala', pero `palla` es 'pelota'.",
      analogyOrMentalModel:
        "La `h` en `chi/che/ghi/ghe` es el escudo duro que impide que `e/i` suavicen la `c` o la `g`.",
      corePrinciples: [
        "`ci/ce` = /tʃi, tʃe/ (*ciao*); `chi/che` = /ki, ke/ (*perché*); `gn` = ñ (*lasagna*); `gli` = ll palatal (*famiglia*).",
        "Consonantes dobles (`geminazione`): sostén el sonido un instante (`nono/nonno`, `casa/cassa`, `sete/sette`).",
        "Falsos amigos críticos: `salire` = subir (salir = `uscire`), `guardare` = mirar, `burro` = mantequilla, `ufficio` = oficina (`officina` = taller), `presto` = pronto (`pronto` = listo/¿aló?).",
      ],
      bilingualTerminology: [
        {
          en: "Consonant Gemination (`Geminazione`)",
          es: "Consonantes Dobles Alargadas",
          definition:
            "Duración prolongada obligatoria de consonantes dobles italianas que distingue pares mínimos de significado (`nono` vs. `nonno`).",
        },
        {
          en: "Soft vs. Hard C/G Alternation",
          es: "Alternancia Suave vs. Dura en C/G",
          definition:
            "Regla ortográfica: `c/g + e,i` son suaves; `ch/gh + e,i` son duras (/k, g/).",
        },
        {
          en: "Italian False Friends (Anti-Itañol)",
          es: "Falsos Amigos Español–Italiano",
          definition:
            "Trampas léxicas (`salire`, `guardare`, `burro`, `officina`, `pronto`, `imbarazzato`) que alteran el sentido real.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Entrena lectura en voz alta: `ciao / chiave`, `gelato / spaghetti`, `famiglia`, `lasagna`.",
        "2. Pronuncia 5 pares mínimos de dobles exagerando la pequeña pausa: `casa/cassa`, `nono/nonno`, `pala/palla`, `caro/carro`, `sete/sette`.",
        "3. Memoriza el mapa de falsos amigos: salir → `uscire`, subir → `salire`, mirar → `guardare`, mantequilla → `burro`, oficina → `ufficio`, pronto/temprano → `presto`.",
        "4. Combina diariamente 1 micro-lección de *Italiano REAL* + 1 de *LECCIONES* (`@parla_con_tutti`) repitiendo en voz alta.",
      ],
      internalMechanisms:
        "Los artículos masculinos italianos siguen el sonido inicial: `lo` (plural `gli`) se usa ante `s + consonante` (*lo studente*), `z` (*lo zaino*), `gn`, `ps`; `l'` ante vocal; `il` (plural `i`) en el resto.",
      formulasOrRules: [
        "ci/ce=/tʃ/ vs. chi/che=/k/ | gi/ge=/dʒ/ vs. ghi/ghe=/g/ | gn=/ɲ/ | gli=/ʎ/",
      ],
      conceptRelationships: [
        "Construye la fonética y vocabulario limpio necesarios para la inmersión en series de `it-m2-series-immersion`.",
      ],
      limitationsAndExceptions: [
        "En el pasado próximo (`Passato Prossimo`), verbos de movimiento como `uscire` y `salire` llevan auxiliar `essere` con concordancia de género/número (`sono uscito/a`, `sono salito/a`), mientras `guardare` y `fare` llevan `avere`.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Traducir evitando itañol: 'Salí de casa, subí a la oficina y miré una lección.'",
        reasoning:
          "Usa `uscire` (salir), `salire` (subir), `ufficio` (oficina) y `guardare` (mirar).",
        solution:
          "'Sono uscito di casa, sono salito in ufficio e ho guardato una lezione di italiano.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Traducir: 'Esta mañana salí temprano de casa, subí a la oficina, miré un episodio corto y desayuné pan con mantequilla.'",
        reasoning:
          "Evita 4 falsos amigos: `presto` (temprano/pronto, no `pronto`), `uscire` (salir), `salire` (subir), `ufficio` (no `officina`), `guardare` (mirar) y `burro` (mantequilla).",
        solution:
          "'Stamattina sono uscito presto di casa, sono salito in ufficio, ho guardato un breve episodio e ho fatto colazione con pane e burro.'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Elegir artículo definido correcto para: `studente`, `amico`, `caffè`, `zaino`, `famiglia`.",
        reasoning:
          "Aplica regla fonética de `lo/l'/il/la`.",
        solution:
          "`lo studente` (`s`+cons.), `l'amico` (vocal), `il caffè` (cons. común), `lo zaino` (`z`), `la famiglia` (fem.).",
      },
    ],
    misconceptions: [
      {
        mistake: "Decir *'Sono salito di casa'* para expresar 'Salí de casa'.",
        whyItHappens:
          "Falso amigo directo con el español 'salir'.",
        incorrectExample:
          "'Salgo di casa alle 8.' (Dijiste 'Subo de casa').",
        correctedExample:
          "'Esco di casa alle 8.' / 'Sono uscito di casa alle 8.' (`uscire` = salir).",
      },
      {
        mistake: "Leer `perché` o `chiave` como 'perche' o 'chiave' con /tʃ/ española.",
        whyItHappens:
          "Transferencia de la dígrafa española `ch`.",
        incorrectExample:
          "Pronunciar *spaghetti* o *perché* con sonidos suaves.",
        correctedExample:
          "Pronunciar `chi/che` = /ki, ke/ (`/per-ke/`, `/kia-ve/`) y `ghi/ghe` = /gi, ge/.",
      },
    ],
    comparisonOrVisualMarkdown: `| Italiano | NO significa (ES) | SÍ significa en Italiano |
| :--- | :--- | :--- |
| **salire** | salir | **subir** (salir = \`uscire\`) |
| **guardare** | guardar | **mirar / ver** |
| **burro** | burro | **mantequilla** |
| **officina** | oficina | **taller** (oficina = \`ufficio\`) |
| **pronto** | pronto | **listo / ¿aló?** (pronto = \`presto\`) |`,
    practicalApplication: {
      title: "Sprint Italiano REAL (20 min): Pares Mínimos Dobles + 5 Frases sin Itañol",
      environmentSetup: "`@parla_con_tutti` + grabadora de voz.",
      prerequisites: ["5 pares mínimos (`casa/cassa`, `nono/nonno`, `pala/palla`, `caro/carro`, `sete/sette`)"],
      commandsOrCode: `Drill de lectura (60s):
ciao / chiave / perché / gelato / spaghetti / famiglia / lasagna
casa-cassa · nono-nonno · pala-palla · sete-sette`,
      expectedOutputs:
        "5 frases grabadas sin itañol + 3 expresiones reales para SRS.",
      verificationSteps: [
        "Escuchar la grabación comprobando pausa clara en consonantes dobles y pronunciación dura de `chi/che`.",
      ],
      troubleshooting: [
        "Para notar la doble consonante en `nonno`, haz una micro-pausa sosteniendo la lengua en la `n` antes de soltar la segunda sílaba (`non-no`).",
      ],
      deliverables: [
        "Audio de 5 frases + 3 tarjetas SRS de falsos amigos / Italiano REAL.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Cómo se pronuncian `chiave`, `cena`, `famiglia` y `nonno`?",
        hint: "Recuerda `chi=/ki/`, `ce=/tʃe/`, `gli=/ʎ/` y doble `nn`.",
        hiddenSolution:
          "`chiave` = /kia-ve/; `cena` = /tʃe-na/; `famiglia` = /fa-mi-ʎa/; `nonno` = /non-no/ (doble n sostenida).",
        specificFeedback: "Base fonética limpia desde el día 1.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Corrige el itañol: *'Sono salito di casa pronto per andare in officina.'*",
        hint: "Salir = `uscire`, temprano = `presto`, oficina = `ufficio`.",
        hiddenSolution:
          "`Sono uscito di casa presto per andare in ufficio.`",
        specificFeedback: "Eliminaste 3 falsos amigos en una sola oración.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Traduce al italiano natural y explica qué falsos amigos evitaste: 'Esta mañana salí temprano de casa, subí a la oficina, miré un episodio corto y desayuné pan con mantequilla.'",
        hint: "Usa `uscito`, `presto`, `salito`, `ufficio`, `guardato`, `burro`.",
        hiddenSolution:
          "`Stamattina sono uscito presto di casa, sono salito in ufficio, ho guardato un breve episodio e ho fatto colazione con pane e burro.` (Falsos amigos evitados: `uscire` en vez de *salire* para salir, `presto` en vez de *pronto*, `ufficio` en vez de *officina*, `guardare` para mirar y `burro` para mantequilla).",
        specificFeedback: "Italiano natural, limpio y sin calcos.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Artículos Definidos] Coloca el artículo correcto (`il, lo, la, l'`) delante de: `ufficio`, `studente`, `spagnolo`, `lezione`, `lavoro`.",
        hint: "Vocal → `l'`; `s`+consonante → `lo`.",
        hiddenSolution:
          "`l'ufficio`, `lo studente`, `lo spagnolo`, `la lezione`, `il lavoro`.",
        specificFeedback: "Regla de artículos dominada.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Fonética `c/g/ch/gh/dobles` y artículos definidos.",
      masteryEvaluation: "Traducción anti-itañol de la mañana completa (`it-m1-foundations`).",
      certificationSimulation: "Selección exacta de artículos `il/lo/la/l'`.",
    },
    consolidation: {
      essentialSummary: [
        "Domina `ci/ce` vs. `chi/che`, `gn`, `gli` y consonantes dobles (`geminazione`).",
        "Evita los 6 falsos amigos (`uscire/salire`, `guardare`, `burro`, `ufficio`, `presto/pronto`, `imbarazzato`).",
      ],
      activeRecallQuestions: [
        "¿Qué efecto tiene la `h` en `chi/che` y `ghi/ghe`?",
        "¿Cómo se dice 'oficina' y 'mantequilla' en italiano?",
        "¿Cuándo se usa el artículo masculino `lo` en lugar de `il`?",
      ],
      srsCandidates: [
        {
          front: "Italiano A1: ¿Qué significan en realidad `salire`, `guardare`, `burro` y `officina`?",
          back: "`salire` = subir (salir = `uscire`); `guardare` = mirar; `burro` = mantequilla; `officina` = taller (oficina = `ufficio`).",
        },
      ],
      connectionsToPrevious: [
        "Abre `italian-progressive` y prepara la inmersión graduada en series en `it-m2-series-immersion`.",
      ],
      suggestedNextLessonId: "it-m2-series-immersion",
    },
    structuredResources: [
      {
        source: "One World Italiano — Gramática y Ejercicios Gratuitos",
        author: "One World Italiano",
        resourceType: "course",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 25,
        version: "A1–A2",
        validatedAt: "2026-12-30",
        url: "https://www.oneworlditaliano.com/",
        associatedActivity: "Practicar artículos, pronunciación y ejercicios de Passato Prossimo.",
        recommendationReason: "Plataforma gratuita estructurada y clara para base italiana.",
      },
      {
        source: "IG @parla_con_tutti — Italiano REAL & LECCIONES",
        author: "@parla_con_tutti",
        resourceType: "video",
        authorityLevel: "supplementary_third_party",
        language: "es",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.instagram.com/p/C2-kZ3OL1Mh/",
        associatedActivity: "Alternar reels de *Italiano REAL* y *LECCIONES* con repetición en voz alta.",
        recommendationReason: "Expresiones vivas y curaduría adaptada a hispanohablantes.",
      },
    ],
  },

  "it-m2-series-immersion": {
    learningObjectiveId: "IT-M2-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "RaiPlay Authentic Italian Input & Graded Immersion Methodology (A2 → B1/B2)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Estudiar solo gramática de libro no entrena la musicalidad, velocidad real ni los conectores hablados (`allora`, `comunque`, `cioè`, `ma dai!`) que dominan el italiano cotidiano.",
      problemItSolves:
        "Establece una escalera graduada de 5 series italianas y un protocolo activo de 20 minutos (subtítulos solo en italiano + shadowing + Passato Prossimo) para construir oído B1.",
      prerequisites: [
        "Fonética italiana y base anti-itañol (`it-m1-foundations`).",
      ],
      expectedCompetencies: [
        "Seleccionar la serie adecuada por nivel (*Un medico in famiglia* → *I Cesaroni* → *Montalbano* → *Mare Fuori* → *Suburra*).",
        "Ejecutar el protocolo activo de 20 min con Language Reactor (subtítulos solo en italiano + 3 pasadas de shadowing).",
        "Resumir escenas en *Passato Prossimo* alternando correctamente `avere` y `essere` con conectores cotidianos.",
      ],
    },
    foundations: {
      formalDefinition:
        "La inmersión auditiva graduada combina input comprensible progresivo (de comedia familiar estándar a drama regional), imitación prosódica simultánea (shadowing) y producción inmediata en *Passato Prossimo* usando conectores discursivos nativos.",
      pedagogicalExplanation:
        "Saltar directo a *Suburra* en A2 te frustra porque hablan romano velocísimo. Empezar por *Un medico in famiglia* o *I Cesaroni* con subtítulos **en italiano** (nunca en español), hacer 3 pasadas de shadowing de una escena de 45 segundos y resumir lo que pasó usando `allora`, `comunque` y `cioè` entrena tu oído y tu boca a la vez.",
      analogyOrMentalModel:
        "Escalera de 5 series = pesas progresivas para el oído: primero ritmo claro estándar, luego acentos romano, siciliano y napolitano.",
      corePrinciples: [
        "Escalera: *Un medico in famiglia* (A1–A2) → *I Cesaroni* (A2–B1) → *Montalbano* (B1) → *Mare Fuori* (B1–B2) → *Suburra* (B2).",
        "Protocolo 20 min: 12 min visionado con subtítulos solo en italiano + 5 min shadowing de 45s + 3 min extraer 3 frases completas a SRS.",
        "5 comodines omnipresentes: `allora` (entonces), `cioè` (o sea), `comunque` (de todos modos), `ma dai!` (¡venga ya!), `magari!` (¡ojalá!).",
        "Passato Prossimo: verbos de movimiento/estado usan `essere` con concordancia (`è andato/a`, `sono usciti/e`); resto usa `avere`.",
      ],
      bilingualTerminology: [
        {
          en: "Passato Prossimo (`essere` vs. `avere`)",
          es: "Pasado Próximo Italiano",
          definition:
            "Tiempo pasado hablado estándar en italiano; exige concordancia del participio cuando el auxiliar es `essere`.",
        },
        {
          en: "Italian Spoken Fillers (`Allora / Comunque / Cioè`)",
          es: "Conectores Hablados Italianos",
          definition:
            "Marcadores discursivos de altísima frecuencia que estructuran el habla espontánea italiana.",
        },
        {
          en: "Regional Accent Exposure",
          es: "Exposición a Acentos Regionales",
          definition:
            "Reconocimiento progresivo de variantes habladas (romano, siciliano, napolitano) sobre la base del italiano estándar.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Elige la serie correspondiente a tu nivel actual en RaiPlay o Netflix.",
        "2. Configura Language Reactor con **subtítulos solo en italiano** y mira 10–12 minutos sin pausar en cada palabra desconocida.",
        "3. Rebobina 45 segundos de un diálogo claro y haz 3 pasadas de **shadowing** imitando la entonación musical y las consonantes dobles.",
        "4. Extrae 3 frases completas (no palabras sueltas) con conectores (`allora`, `comunque`, `cioè`, `però`) y envíalas a SRS.",
        "5. Resume la escena en 4–5 frases en *Passato Prossimo* verificando el auxiliar `essere` (con concordancia) vs. `avere`.",
      ],
      internalMechanisms:
        "En italiano, la entonación melódica y el alargamiento de la vocal tónica penúltima cargan gran parte de la inteligibilidad; el shadowing de 45s entrena esa prosodia mucho mejor que leer gramática en silencio.",
      formulasOrRules: [
        "Passato Prossimo con essere: Lui è arrivato / Lei è arrivata / Loro sono usciti",
        "Protocolo 20m = 12m Input (sub IT) + 5m Shadowing (45s × 3) + 3m Output/SRS",
      ],
      conceptRelationships: [
        "Cierra al 100% `italian-progressive` (2/2 COMPLETE) aplicando la fonética limpia de `it-m1-foundations`.",
      ],
      limitationsAndExceptions: [
        "En series como *Mare Fuori* o *Suburra* aparecen expresiones dialectales napolitanas/romanas: entrénalas para comprensión auditiva, pero mantén italiano estándar al hablar en contextos profesionales.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Elegir auxiliar correcto (`essere` vs. `avere`) en Passato Prossimo.",
        reasoning:
          "`andare` y `uscire` son verbos de movimiento (`essere` + concordancia); `guardare` y `parlare` usan `avere`.",
        solution:
          "'Maria è andata a Roma ed è uscita con gli amici; poi hanno guardato un film insieme.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Integrar 3 conectores hablados (`allora`, `cioè`, `comunque`) en un comentario natural.",
        reasoning:
          "Da fluidez real evitando frases telegráficas.",
        solution:
          "'Allora, l'episodio mi è piaciuto molto, cioè la storia è davvero divertente. Comunque, all'inizio parlavano un po' veloce!'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Resumen B1 de 4–5 frases en Passato Prossimo de una escena vista, con >= 2 conectores y auxiliar `essere`.",
        reasoning:
          "Integra concordancia de `essere`, `avere`, conectores cotidianos y vocabulario limpio.",
        solution:
          "'Ieri ho guardato un episodio di *Un medico in famiglia*. Allora, all'inizio il nonno è uscito presto di casa per andare al mercato, però ha dimenticato il portafoglio! Cioè, ha dovuto chiamare suo figlio per chiedere aiuto. Comunque, alla fine sono tornati insieme a casa e hanno riso molto.'",
      },
    ],
    misconceptions: [
      {
        mistake: "Mirar series italianas con subtítulos en español creyendo que así entrenas el oído.",
        whyItHappens:
          "Sensación de comodidad al entender el 100% de la trama.",
        incorrectExample:
          "Ver 10 episodios leyendo subtítulos en español sin asociar sonidos italianos.",
        correctedExample:
          "Usar subtítulos únicamente en italiano con series graduadas a tu nivel + 5 min de shadowing.",
      },
      {
        mistake: "Usar siempre `avere` en Passato Prossimo (*Ho andato*, *Ho uscito*).",
        whyItHappens:
          "Transferencia directa del español ('He ido', 'He salido').",
        incorrectExample:
          "'Ieri ho andato al cinema con Marco.'",
        correctedExample:
          "'Ieri sono andato al cinema con Marco.' (Movimiento exige `essere` + concordancia).",
      },
    ],
    comparisonOrVisualMarkdown: `| Serie Italiana | Nivel | Acento / Registro | Qué Entrena |
| :--- | :--- | :--- | :--- |
| **Un medico in famiglia** | A1–A2 | Estándar claro | Vocabulario diario, ritmo accesible |
| **I Cesaroni** | A2–B1 | Romano ligero | Diálogo ágil, conectores coloquiales |
| **Il Commissario Montalbano** | B1 | Estándar + siciliano | Narrativa, escucha atenta |
| **Mare Fuori / Suburra** | B1–B2 | Napolitano / Romano rápido | Velocidad real y registro directo |`,
    practicalApplication: {
      title: "Bloque de Inmersión (25 min): Escena en RaiPlay/Netflix + Shadowing + Resumen",
      environmentSetup: "RaiPlay / Netflix + Language Reactor + grabadora de voz.",
      prerequisites: ["Episodio elegido según tu nivel (A1–A2 o B1)"],
      commandsOrCode: `Protocolo 25 min:
00–12m: Ver escena con subtítulos SOLO en italiano
12–17m: 3 pasadas de shadowing sobre 45s de diálogo
17–25m: Extraer 3 frases completas + grabar resumen oral de 30s`,
      expectedOutputs:
        "3 frases reales con conectores + resumen oral de 30s en italiano.",
      verificationSteps: [
        "Verificar que usaste `essere` con concordancia en verbos de movimiento/estado y >= 2 conectores (`allora`, `comunque`, `cioè`, `però`).",
      ],
      troubleshooting: [
        "Si un episodio de *Montalbano* o *Mare Fuori* te resulta demasiado rápido, baja temporalmente a *Un medico in famiglia* o reduce la velocidad a 0.85x en la primera pasada de shadowing.",
      ],
      deliverables: [
        "3 frases para SRS + resumen escrito/oral en Passato Prossimo.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Completa el Passato Prossimo con `essere` o `avere` y concordancia: (1) `Laura ___ (andare) in ufficio.` (2) `Noi ___ (guardare) una serie.` (3) `Marco e Luca ___ (uscire) presto.`",
        hint: "Revisa movimiento + género/número con `essere`.",
        hiddenSolution:
          "(1) `è andata`, (2) `abbiamo guardato`, (3) `sono usciti`.",
        specificFeedback: "La concordancia con `essere` es sello de italiano correcto.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué significan los 5 comodines italianos `allora`, `cioè`, `comunque`, `ma dai!` y `magari!`?",
        hint: "Expresiones que oirás en cada episodio.",
        hiddenSolution:
          "`allora` = entonces; `cioè` = o sea / es decir; `comunque` = de todos modos / en fin; `ma dai!` = ¡venga ya! / ¡no puede ser!; `magari!` = ¡ojalá!.",
        specificFeedback: "Aportan naturalidad instantánea al hablar.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Escribe un resumen corto en italiano (4–5 frases en Passato Prossimo) de una escena/episodio visto incluyendo >= 2 conectores (`allora, comunque, cioè, però`) y al menos 1 verbo con auxiliar `essere`.",
        hint: "Cuida concordancia con `essere` y cero falsos amigos.",
        hiddenSolution:
          "`Ieri sera ho guardato un episodio di *I Cesaroni*. Allora, Giulio è andato al bar molto presto per parlare con suo fratello, però c'è stato un malinteso divertente. Cioè, tutti hanno pensato che volesse cambiare lavoro! Comunque, alla fine hanno chiarito tutto e sono tornati a casa contenti.`",
        specificFeedback: "Resumen B1 natural, cohesionado y preciso.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Estrategia Auditiva] Estás en nivel A2 y quieres empezar inmersión con *Suburra* porque te gustan los thrillers, pero no entiendes casi nada. ¿Cómo ajustas tu plan sin perder motivación?",
        hint: "Escala progresivamente y usa shadowing acotado.",
        hiddenSolution:
          "Reservar *Suburra* (B2, romano veloz) para más adelante o usarla solo como premio puntual, y hacer el entrenamiento diario de 20 min con *Un medico in famiglia* o *I Cesaroni* con subtítulos solo en italiano y shadowing de 45s hasta consolidar oído B1.",
        specificFeedback: "Mantener comprensión del 70–85% maximiza velocidad de adquisición.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Auxiliar `essere` vs. `avere` y 5 comodines italianos.",
      masteryEvaluation: "Resumen B1 en Passato Prossimo con conectores y `essere` (`it-m2-series-immersion`).",
      certificationSimulation: "Ajuste inteligente de dificultad de inmersión auditiva.",
    },
    consolidation: {
      essentialSummary: [
        "Sigue la escalera de 5 series con el protocolo de 20 min (subtítulos solo en italiano + shadowing 45s + 3 frases SRS).",
        "Domina `Passato Prossimo` (`essere` con concordancia vs. `avere`) y los 5 comodines (`allora, cioè, comunque, ma dai!, magari!`).",
      ],
      activeRecallQuestions: [
        "¿Por qué ver series con subtítulos en italiano supera a verlas con subtítulos en español?",
        "¿Qué regla de concordancia exige el auxiliar `essere` en Passato Prossimo?",
        "¿Qué serie de la escalera es ideal para empezar en A1–A2 y cuál para B2?",
      ],
      srsCandidates: [
        {
          front: "Italiano B1: ¿Qué 5 comodines cotidianos estructuran el italiano hablado en series?",
          back: "`Allora` (entonces), `Cioè` (o sea), `Comunque` (de todos modos), `Ma dai!` (¡venga ya!) y `Magari!` (¡ojalá!).",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `italian-progressive` (2/2 COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "RaiPlay — Catálogo Oficial de Series Italianas",
        author: "RAI (Radiotelevisione Italiana)",
        resourceType: "video",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 30,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.raiplay.it/",
        associatedActivity: "Ver episodios graduados con subtítulos en italiano para shadowing.",
        recommendationReason: "Plataforma oficial de la televisión pública italiana.",
      },
      {
        source: "Curaduría de 5 Series Italianas (@parla_con_tutti)",
        author: "@parla_con_tutti",
        resourceType: "video",
        authorityLevel: "supplementary_third_party",
        language: "es",
        estimatedMinutes: 10,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.instagram.com/p/C2-kZ3OL1Mh/",
        associatedActivity: "Seguir la progresión A1→B2 de las 5 series recomendadas.",
        recommendationReason: "Mapa graduado directo para pasar de italiano estándar a regional.",
      },
    ],
  },
};

export const PT_IT_RUBRICS_BY_ID: Record<string, RubricCriterion[]> = {
  "pt-m1-portunol": [
    {
      id: "pt-m1-r1",
      label: "Contracciones obligatorias impecables (`às`, `pelo`, `ao`)",
      weightPercent: 35,
      passingStandard:
        "Funde todas las preposiciones y artículos sin separar nunca (`em o`, `por o`, `a o`).",
      source: "Gramática pt-BR Estándar",
    },
    {
      id: "pt-m1-r2",
      label: "Cero falsos amigos (`acordei`, `escritório`, `combinei`, `jantei`, `macarrão`, `gorjeta`)",
      weightPercent: 45,
      passingStandard:
        "Evita todos los falsos cognados del escenario y explica brevemente cuáles cuidó.",
      source: "Dicionário Michaelis pt-BR",
    },
    {
      id: "pt-m1-r3",
      label: "Naturalidad general pt-BR",
      weightPercent: 20,
      passingStandard:
        "Redacción natural brasileña sin calcos sintácticos del español.",
      source: "Anti-Portuñol Standards",
    },
  ],
  "pt-m2-verbs-connectors": [
    {
      id: "pt-m2-r1",
      label: "Contraste correcto Imperfeito vs. Perfeito",
      weightPercent: 40,
      passingStandard:
        "Usa Imperfeito para el hábito previo y Perfeito para la mejora puntual cerrada (sin *tenho feito ontem*).",
      source: "Conjugação.com.br & Gramática pt-BR",
    },
    {
      id: "pt-m2-r2",
      label: "Futuro inmediato y concordancia de `a gente`",
      weightPercent: 30,
      passingStandard:
        "Usa `vou + infinitivo` o `a gente vai` con concordancia estricta en 3ª singular y sin *vou ir*.",
      source: "Spoken Brazilian Portuguese Standards",
    },
    {
      id: "pt-m2-r3",
      label: "Uso natural de >= 2 conectores B1",
      weightPercent: 30,
      passingStandard:
        "Cohesiona el párrafo con conectores reales (`porém, além disso, ou seja, apesar de`).",
      source: "Dicionário Michaelis",
    },
  ],
  "pt-m3-tech-brazil": [
    {
      id: "pt-m3-r1",
      label: "Vocabulario real de ingeniería brasileña",
      weightPercent: 40,
      passingStandard:
        "Emplea correctamente `homologação (HML)`, `subir para produção`, `ponto de atenção`, `alinhamento` y `destravar`.",
      source: "Nubank / Alura Tech pt-BR",
    },
    {
      id: "pt-m3-r2",
      label: "Claridad técnica y riesgo de rollback",
      weightPercent: 35,
      passingStandard:
        "Comunica impacto de negocio y riesgo sin ambigüedad ni falsos amigos (`sucesso`, `acordar`).",
      source: "Tech Squad Communication B2",
    },
    {
      id: "pt-m3-r3",
      label: "Diplomacia y tono colaborativo brasileño",
      weightPercent: 25,
      passingStandard:
        "Usa suavizadores cordiales y propuesta accionable manteniendo firmeza en calidad.",
      source: "Brazilian Tech Culture B2",
    },
  ],
  "it-m1-foundations": [
    {
      id: "it-m1-r1",
      label: "Cero falsos amigos (`uscire`, `presto`, `salire`, `ufficio`, `guardare`, `burro`)",
      weightPercent: 50,
      passingStandard:
        "Traduce correctamente cada término clave evitando itañol y explica los falsos amigos evitados.",
      source: "One World Italiano & @parla_con_tutti",
    },
    {
      id: "it-m1-r2",
      label: "Gramática y Passato Prossimo (`essere` vs. `avere`)",
      weightPercent: 30,
      passingStandard:
        "Conjuga correctamente `sono uscito/a`, `sono salito/a`, `ho guardato`, `ho fatto colazione`.",
      source: "Italiano Standard A1–A2",
    },
    {
      id: "it-m1-r3",
      label: "Ortografía y naturalidad italiana",
      weightPercent: 20,
      passingStandard:
        "Respeta dobles (`stamattina`, `ufficio`, `burro`, `fatto`) y preposiciones correctas.",
      source: "Fonética y Ortografía Italiana",
    },
  ],
  "it-m2-series-immersion": [
    {
      id: "it-m2-r1",
      label: "Narración en Passato Prossimo con auxiliar `essere` concordado",
      weightPercent: 40,
      passingStandard:
        "Redacta 4–5 frases claras usando correctamente `avere` y al menos 1 verbo con `essere` concordado.",
      source: "Italiano B1 Gramática",
    },
    {
      id: "it-m2-r2",
      label: "Integración natural de >= 2 conectores cotidianos",
      weightPercent: 35,
      passingStandard:
        "Usa adecuadamente `allora`, `comunque`, `cioè` o `però` en el resumen.",
      source: "RaiPlay & @parla_con_tutti Spoken Italian",
    },
    {
      id: "it-m2-r3",
      label: "Fluidez y ausencia de itañol",
      weightPercent: 25,
      passingStandard:
        "Vocabulario natural y ortografía limpia de consonantes dobles.",
      source: "Inmersión Graduada B1",
    },
  ],
};
