import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const HEALTH_DEEP_CONTENT_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "health-m1-sleep-strength": {
    learningObjectiveId: "HEALTH-M1-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "CDC Sleep Hygiene Guidelines & NIH/NHLBI Sleep Science (Educativo — no sustituye consulta médica)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Dormir 6 horas durante 10 días seguidos deteriora tu atención tanto como pasar 24 horas despierto, y sabotea la consolidación de memoria (N3/REM) de todo lo que estudias en SRS, inglés y arquitectura.",
      problemItSolves:
        "Corrige el insomnio por cafeína tardía, jet lag social de fines de semana y fragmentación nocturna con un protocolo simple y basado en fisiología.",
      prerequisites: [
        "Disposición a medir tus horarios de sueño y cafeína durante 7 días.",
      ],
      expectedCompetencies: [
        "Explicar el rol de sueño profundo (N3) y REM en la consolidación de memoria y aprendizaje.",
        "Regular los dos motores biológicos (ritmo circadiano con luz matutina + presión de adenosina con corte de cafeína).",
        "Aplicar la regla nocturna 3-2-1 y ancla de despertar estable eliminando el jet lag social.",
      ],
    },
    foundations: {
      formalDefinition:
        "La arquitectura del sueño alterna ciclos de sueño profundo NREM (N3, reparación física y transferencia hipocampo→corteza) y sueño REM (integración procedimental y emocional), regulados por el ritmo circadiano y la acumulación de adenosina.",
      pedagogicalExplanation:
        "El café de las 5:00 p.m. no te da energía nueva: solo le pone un tapón a los sensores de cansancio (adenosina) durante 5–7 horas de vida media. Aunque te acuestes a las 11:00 p.m., el 25% de esa cafeína sigue circulando y recorta tu sueño profundo. Y dormir hasta el mediodía el domingo es como viajar en avión 4 husos horarios cada fin de semana (jet lag social).",
      analogyOrMentalModel:
        "Dormir 7.5–8h es el botón de 'Guardar en Disco' de tu cerebro: estudiar hasta la 1:00 a.m. sacrificando sueño es escribir código todo el día sin hacer commit.",
      corePrinciples: [
        "Educativo: ante insomnio crónico (>3 meses) o sospecha de apnea, consulta a un médico.",
        "Dos reguladores: luz solar matutina (10–15 min) fija el reloj circadiano; cortar cafeína 8–10h antes protege la presión de adenosina.",
        "Ancla de despertar estable (variación <= 60 min en fines de semana) elimina el jet lag social.",
        "Regla 3-2-1: 3h sin comida pesada/alcohol, 2h sin trabajo cognitivo intenso, 1h sin pantallas brillantes + cuarto fresco (18–20°C).",
      ],
      bilingualTerminology: [
        {
          en: "Circadian Rhythm & Adenosine Pressure",
          es: "Ritmo Circadiano y Presión de Adenosina",
          definition:
            "Los dos reguladores biológicos del sueño: reloj interno sincronizado por luz natural y acumulación química de sueño durante la vigilia.",
        },
        {
          en: "Social Jet Lag",
          es: "Desfase Horario Social",
          definition:
            "Desincronización circadiana causada por dormir y despertar mucho más tarde los fines de semana que entre semana.",
        },
        {
          en: "NREM N3 (Deep Sleep) & REM",
          es: "Sueño Profundo N3 y Sueño REM",
          definition:
            "Fases clave que consolidan memoria declarativa (N3) y habilidades procedimentales/regulación emocional (REM).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Fija una hora ancla de despertar constante (variación <= 60 min sábado/domingo) y cuenta 8h hacia atrás para acostarte.",
        "2. Toma 10–15 min de luz solar exterior al despertar para calibrar la liberación nocturna de melatonina.",
        "3. Configura alarma de corte de cafeína 8–10h antes de dormir (ej. 1:30 p.m. si duermes 10:30 p.m.).",
        "4. Aplica regla 3-2-1 nocturna: sin cenas pesadas ni alcohol (3h), descarga mental en nota (2h), pantallas fuera de la cama y cuarto oscuro/fresco (1h).",
        "5. Si llevas >20 min despierto con ansiedad en la cama, sal a otra habitación con luz tenue hasta sentir sueño (asociación cama = descanso).",
      ],
      internalMechanisms:
        "El alcohol actúa como sedante inicial pero suprime y fragmenta el sueño REM en la segunda mitad de la noche; la luz azul intensa a medianoche suprime la melatonina retrasando la fase circadiana.",
      formulasOrRules: [
        "Vida media cafeína ≈ 5–7h (corte óptimo: 8–10h antes de dormir)",
        "Regla 3-2-1: 3h comida/alcohol · 2h trabajo · 1h pantallas",
      ],
      conceptRelationships: [
        "Potencia la retención de SRS y metacognición (`ora-m4-metacognition`) y prepara fuerza/nutrición en `health-m2-strength-nutrition`.",
      ],
      limitationsAndExceptions: [
        "Si hay ronquidos fuertes con pausas respiratorias o somnolencia diurna severa pese a dormir 8h, la higiene del sueño no basta: requiere evaluación médica de trastornos del sueño.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Ingeniero toma café 4:30 p.m., cena pesado 9:30 p.m. y revisa Slack en cama a las 11:15 p.m.",
        reasoning:
          "Ataca simultáneamente adenosina, digestión nocturna y melatonina.",
        solution:
          "Último café 1:30 p.m., cena ligera <= 8:00 p.m., celular cargando fuera del alcance a las 10:15 p.m. y 10 min de luz solar a las 7:00 a.m.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Ingeniero duerme 6h entre semana, toma café a las 5 p.m. y duerme 10h el domingo sintiéndose lento.",
        reasoning:
          "Combina deuda crónica de sueño (equivale a 24h despierto tras 10 días), bloqueo residual de adenosina y jet lag social del domingo.",
        solution:
          "3 cambios por impacto: 1) Fijar hora de despertar constante (<=60m variación domingo) y ampliar ventana a 7.5–8h; 2) Mover último café antes de 1:30–2:00 p.m.; 3) Luz matutina 10–15 min + regla 3-2-1 nocturna.",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Elegir entre estudiar arquitectura hasta la 1:00 a.m. antes de una entrevista o dormir 8h completas cortando a las 10:00 p.m.",
        reasoning:
          "La consolidación N3/REM y la fluidez ejecutiva de la corteza prefrontal dependen del sueño completo.",
        solution:
          "Cortar a las 10:00 p.m. con un Blurting de 2 minutos y dormir 8h completas: mayor retención real y mejor desempeño verbal bajo presión al día siguiente.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que 'recuperas' el sueño perdido de lunes a viernes durmiendo 11 horas el domingo.",
        whyItHappens:
          "Sensación pasajera de descanso el domingo por la mañana.",
        incorrectExample:
          "Dormir 6h entre semana y levantarse a las 11:30 a.m. el domingo.",
        correctedExample:
          "Mantener ancla de despertar (<=60m de diferencia) y priorizar 7.5–8h consistentes cada noche.",
      },
      {
        mistake: "Usar una copa de vino o cerveza para 'dormir más rápido'.",
        whyItHappens:
          "El alcohol induce somnolencia inicial (sedación).",
        incorrectExample:
          "Beber alcohol 1 hora antes de dormir para relajarse.",
        correctedExample:
          "Evitar alcohol >= 3h antes de acostarse porque fragmenta el sueño y suprime la fase REM.",
      },
    ],
    comparisonOrVisualMarkdown: `| Factor | Efecto Fisiológico | Ajuste de Alto ROI |
| :--- | :--- | :--- |
| **Luz solar matutina** | Calibra reloj circadiano (+14–16h melatonina) | 10–15 min al aire libre al despertar |
| **Cafeína tardía** | Bloquea adenosina (vida media 5–7h) | Corte 8–10h antes de dormir |
| **Domingo hasta mediodía** | Genera jet lag social e insomnio nocturno | Variación <= 60 min en hora de despertar |
| **Regla 3-2-1** | Protege N3, REM y latencia de sueño | 3h comida/alcohol · 2h trabajo · 1h pantallas |`,
    practicalApplication: {
      title: "Protocolo Nocturno con 2 Alarmas + Bitácora de 7 Días",
      environmentSetup: "Alarmas en iPhone + tabla de registro de 7 días.",
      prerequisites: ["Definir hora fija objetivo de despertar"],
      commandsOrCode: `2 Alarmas diarias:
1) [Hora dormir - 9h] -> "Corte de cafeína"
2) [Hora dormir - 45m] -> "Wind-down: dejar celular fuera de cama"`,
      expectedOutputs:
        "Protocolo configurado con 2 alarmas + seguimiento de 7 días midiendo energía a las 2:00 p.m.",
      verificationSteps: [
        "Confirmar al día 7 si mover el corte de cafeína y la hora fija de despertar mejoró tu energía de media tarde.",
      ],
      troubleshooting: [
        "Si necesitas algo caliente a las 4:00 p.m., sustituye el café por infusión herbal sin cafeína para mantener el ritual sin afectar adenosina.",
      ],
      deliverables: [
        "Protocolo de sueño con 2 alarmas + bitácora de 7 días.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué la cafeína a las 4:30 p.m. sigue afectando tu sueño a las 11:00 p.m. aunque logres quedarte dormido?",
        hint: "Vida media de 5–7 horas + sueño profundo N3.",
        hiddenSolution:
          "Por su vida media de 5–7h, a las 11:00 p.m. aún queda cerca de la mitad de la cafeína bloqueando receptores de adenosina, reduciendo la profundidad del sueño N3 aunque no notes insomnio evidente.",
        specificFeedback: "Cantidad de horas en cama ≠ calidad de arquitectura del sueño.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Describe la regla 3-2-1 nocturna y explica el papel de cada número.",
        hint: "Comida/alcohol, trabajo cognitivo y pantallas.",
        hiddenSolution:
          "3h antes: última comida pesada y cero alcohol (evita reflujo y supresión REM); 2h antes: cerrar trabajo exigente y descargar pendientes en nota; 1h antes: bajar luces y apagar pantallas brillantes.",
        specificFeedback: "Simple de recordar y altísimo impacto en calidad nocturna.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Un ingeniero remoto duerme 6h entre semana, toma café a las 5 p.m. y duerme 10h el domingo sintiéndose mentalmente lento. Explica los mecanismos fisiológicos y propone 3 cambios en orden de impacto.",
        hint: "Deuda de sueño N3/REM, adenosina y jet lag social.",
        hiddenSolution:
          "Mecanismos: 1) Privación crónica (6h×10d equivale a 24h despierto, deteriorando consolidación N3/REM); 2) Cafeína 5 p.m. bloquea adenosina reduciendo sueño profundo; 3) Dormir 10h el domingo causa jet lag social desfasando melatonina. Cambios por impacto: 1) Ancla de despertar estable + 7.5–8h en cama; 2) Cortar cafeína 8–10h antes de dormir; 3) 10–15 min luz matutina + regla 3-2-1 (recordando consultar médico si persiste fatiga severa).",
        specificFeedback: "Diagnóstico fisiológico claro y plan realista.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Estudio y Sueño] ¿Qué relación directa existe entre dormir bien (N3 + REM) y tu progreso en tarjetas SRS Leitner y fluidez en inglés?",
        hint: "Transferencia hipocampo → corteza + habilidades procedimentales.",
        hiddenSolution:
          "Durante N3 el cerebro consolida memoria declarativa (vocabulario, definiciones técnicas de SRS) transfiriéndola del hipocampo a la corteza; durante REM integra habilidades procedimentales y fluidez comunicativa. Sacrificar sueño reduce drásticamente el retorno de cada hora estudiada.",
        specificFeedback: "Dormir bien multiplica el rendimiento de MasteryHub.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Vida media de cafeína, regla 3-2-1 y jet lag social.",
      masteryEvaluation: "Diagnóstico y plan de 3 cambios para ingeniero remoto con deuda de sueño (`health-m1-sleep-strength`).",
      certificationSimulation: "Conexión entre sueño N3/REM y retención SRS/idiomas.",
    },
    consolidation: {
      essentialSummary: [
        "Protege 7.5–8h de sueño con ancla fija de despertar, 10–15 min de luz solar matutina, corte de cafeína 8–10h antes y regla 3-2-1.",
        "Dormir bien consolida N3/REM y multiplica tu aprendizaje diario.",
      ],
      activeRecallQuestions: [
        "¿Cuál es la diferencia funcional entre sueño profundo N3 y sueño REM?",
        "¿Cuántas horas antes de dormir conviene cortar la cafeína y por qué?",
        "¿Por qué dormir hasta el mediodía el domingo provoca insomnio esa misma noche?",
      ],
      srsCandidates: [
        {
          front: "Salud & Sueño: ¿Qué significa la regla nocturna 3-2-1 para higiene del sueño?",
          back: "3h antes: sin comida pesada ni alcohol; 2h antes: cerrar trabajo cognitivo exigente; 1h antes: apagar pantallas brillantes y bajar luces.",
        },
      ],
      connectionsToPrevious: [
        "Establece la base de energía cerebral para fuerza y nutrición en `health-m2-strength-nutrition`.",
      ],
      suggestedNextLessonId: "health-m2-strength-nutrition",
    },
    structuredResources: [
      {
        source: "CDC — About Sleep and Sleep Hygiene",
        author: "CDC",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.cdc.gov/sleep/about/index.html",
        associatedActivity: "Revisar guías oficiales de duración y hábitos de sueño saludable.",
        recommendationReason: "Referencia oficial de salud pública basada en evidencia.",
      },
      {
        source: "NIH / NHLBI — Why Is Sleep Important?",
        author: "National Institutes of Health",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.nhlbi.nih.gov/health/sleep/why-sleep-important",
        associatedActivity: "Profundizar en rol del sueño sobre cognición, inmunidad y metabolismo.",
        recommendationReason: "Fuente científica oficial del NIH.",
      },
    ],
  },

  "health-m2-strength-nutrition": {
    learningObjectiveId: "HEALTH-M2-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "WHO Physical Activity Guidelines & Harvard Healthy Eating Plate (Educativo — no sustituye consulta médica)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Pasar 9 horas sentado frente a la pantalla con almuerzos altos en harinas refinadas dispara el bajón de las 3:00 p.m. y acelera pérdida muscular. No necesitas 2 horas diarias de gimnasio: una dosis mínima efectiva sostenible transforma tu energía.",
      problemItSolves:
        "Rompe la mentalidad 'todo o nada' con una rutina de fuerza de 35 min (2–3x/sem), 7,000–8,000 pasos (NEAT) y el Plato Saludable de Harvard.",
      prerequisites: [
        "Base de sueño y descanso (`health-m1-sleep-strength`).",
      ],
      expectedCompetencies: [
        "Diseñar una rutina Full-Body de 35–45 min (2–3x/sem) cubriendo los 5 patrones motores fundamentales con sobrecarga progresiva segura.",
        "Prevenir el perfil 'sedentario activo' sumando 7,000–8,000+ pasos/día (caminata de 10 min tras comer).",
        "Estructurar comidas prácticas con el Plato Saludable (1/2 vegetales, 1/4 proteína, 1/4 carbohidratos complejos + grasas saludables).",
      ],
    },
    foundations: {
      formalDefinition:
        "La dosis mínima efectiva de acondicionamiento y nutrición sostenible combina entrenamiento de fuerza de cuerpo completo (>=2 días/semana según OMS), actividad aeróbica/NEAT diario (7,000–8,000+ pasos) y alimentación balanceada rica en proteína y fibra sin extremos restrictivos.",
      pedagogicalExplanation:
        "Muchos abandonan el ejercicio porque creen que si no tienen 2 horas para ir al gimnasio no vale la pena. En realidad, 35 minutos 3 veces por semana haciendo 5 movimientos básicos (empujar, jalar, sentadilla, bisagra de cadera y core), caminar 10 minutos después de almorzar y llenar medio plato con vegetales + un cuarto de proteína eliminan el bajón de las 3:00 p.m. y protegen tu salud por décadas.",
      analogyOrMentalModel:
        "Caminata de 10 minutos post-almuerzo = esponja muscular natural que absorbe el pico de glucosa antes de que te dé sueño en la reunión de las 3:00 p.m.",
      corePrinciples: [
        "Educativo: adapta siempre a lesiones previas y consulta profesional ante condiciones médicas.",
        "Guía OMS: >= 2 días/sem de fuerza (5 patrones: empuje, tracción, rodilla, bisagra, core) + 150–300 min aeróbico moderado.",
        "NEAT: 7,000–8,000+ pasos diarios combaten el riesgo del 'sedentario activo'.",
        "Plato Saludable (Harvard): 1/2 vegetales/fibra, 1/4 proteína de calidad, 1/4 carbohidrato complejo + hidratación.",
      ],
      bilingualTerminology: [
        {
          en: "NEAT (Non-Exercise Activity Thermogenesis)",
          es: "Actividad Física No Deportiva",
          definition:
            "Movimiento acumulado fuera del entrenamiento formal (caminar, subir escaleras, llamadas de pie) clave para energía y metabolismo.",
        },
        {
          en: "Progressive Overload & RIR",
          es: "Sobrecarga Progresiva y Repeticiones en Reserva",
          definition:
            "Incremento gradual de carga o dificultad manteniendo técnica limpia y 1–2 repeticiones en reserva para progresar sin lesionarse.",
        },
        {
          en: "Active Sedentary",
          es: "Sedentario Activo",
          definition:
            "Persona que entrena 45 minutos pero permanece sentada las otras 15 horas del día, manteniendo riesgo metabólico y fatiga.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Bloquea 3 citas inamovibles de 35–40 min/semana (Lun-Mié-Vie) con rutina Full-Body cubriendo los 5 patrones (sentadilla, remo, flexiones/press, peso muerto rumano, plancha).",
        "2. Aplica sobrecarga progresiva segura: cuando completes 3×10–12 con técnica limpia y 1–2 RIR, sube ligeramente peso o dificultad.",
        "3. Instala 2 anclas de pasos (caminata de 10 min tras almorzar + 1 llamada diaria caminando) para llegar a 7,000–8,000+ pasos.",
        "4. Aplica el Plato Saludable en 3 desayunos y 3 almuerzos rápidos (<15 min) priorizando proteína + fibra y agua antes del café.",
        "5. Regla anti-'todo o nada': en semanas caóticas, haz una versión mínima de 20 min en vez de 0.",
      ],
      internalMechanisms:
        "Los almuerzos basados en harinas refinadas sin proteína ni fibra provocan un pico rápido de glucosa e insulina seguido de hipoglucemia reactiva (somnolencia a las 3:00 p.m.); combinar proteína, fibra y 10 minutos de caminata aplana esa curva.",
      formulasOrRules: [
        "Plato Harvard = 50% Vegetales/Fibra + 25% Proteína + 25% Carbohidrato Complejo + Agua",
        "OMS mínimo semanal = >= 2 sesiones fuerza Full-Body + 150 min aeróbico moderado",
      ],
      conceptRelationships: [
        "Se apoya en el sueño de `health-m1-sleep-strength` y se complementa con ergonomía y estrés en `health-m3-ergonomics-stress`.",
      ],
      limitationsAndExceptions: [
        "Si llevas 6+ meses sin entrenar, empieza las primeras 2 semanas con volumen moderado (2 series por ejercicio) para evitar dolor muscular extremo que provoque abandono.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Bajón diario a las 3:00 p.m. tras almorzar pasta blanca grande con bebida azucarada.",
        reasoning:
          "Pico glucémico rápido por exceso de carbohidrato refinado y falta de proteína/fibra/movimiento.",
        solution:
          "Cambiar a Plato Saludable (mitad ensalada/vegetales, cuarto proteína sólida, cuarto carbohidrato complejo + agua) + caminata de 10 min al terminar.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Agenda remota apretada sin 2 horas libres para ir al gimnasio.",
        reasoning:
          "Un Full-Body en casa o gimnasio cercano de 35 min 3x/sem entrega ~80% del beneficio.",
        solution:
          "5 min movilidad + 3×10 Sentadilla copa + 3×10 Remo con mancuerna + 3×10 Flexiones/press + 3×10 Peso muerto rumano + 3×30s Plancha (Lun-Mié-Vie).",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Plan realista de 4 semanas para profesional remoto con 6 meses sin entrenar y somnolencia diaria a las 3:00 p.m.",
        reasoning:
          "Progresión gradual de adherencia antes de intensidad.",
        solution:
          "Semanas 1–2: 2 sesiones Full-Body de 25 min (2 series), 6,000 pasos/día con caminata de 10 min post-almuerzo y ajuste del almuerzo al Plato Saludable. Semanas 3–4: subir a 3 sesiones de 35 min (3 series con 1–2 RIR) y 7,500–8,000 pasos/día + hidratación matutina.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que entrenar 45 min en la mañana compensa pasar 12 horas inmóvil en la silla.",
        whyItHappens:
          "Se asume que ejercicio formal y sedentarismo se cancelan entre sí.",
        incorrectExample:
          "Hacer pesas a las 7 a.m. y acumular solo 1,800 pasos el resto del día.",
        correctedExample:
          "Combinar 2–3 sesiones de fuerza con NEAT diario (7,000–8,000+ pasos y pausas de pie).",
      },
      {
        mistake: "Abandonar toda la semana porque faltaste el lunes ('todo o nada').",
        whyItHappens:
          "Perfeccionismo rígido.",
        incorrectExample:
          "'Ya fallé el lunes, empiezo el próximo mes.'",
        correctedExample:
          "Reemplazar por versión de 20 min el martes: la consistencia imperfecta gana siempre.",
      },
    ],
    comparisonOrVisualMarkdown: `| Pilar | Dosis Mínima Efectiva | Beneficio Clave en Trabajo Remoto |
| :--- | :--- | :--- |
| **Fuerza** | 2–3 días/sem × 35 min (5 patrones) | Postura, masa muscular, sensibilidad insulina |
| **NEAT / Pasos** | 7,000–8,000+ pasos/día (10m post-comida) | Estabiliza glucosa y elimina bajón de las 3 p.m. |
| **Nutrición** | Plato Harvard (1/2 veg, 1/4 prot, 1/4 carb) | Saciedad sostenida sin dietas extremas |`,
    practicalApplication: {
      title: "Calendario de 3 Bloques de Fuerza + Anclas de Pasos + 6 Comidas Base",
      environmentSetup: "Google Calendar + lista de 6 comidas rápidas.",
      prerequisites: ["Un par de mancuernas/bandas o acceso a gimnasio básico"],
      commandsOrCode: `Semana Tipo:
- Lun / Mié / Vie: 35 min Full-Body (bloqueado en calendario)
- Lun–Dom: 10 min caminata post-almuerzo + 1 llamada caminando
- 3 desayunos + 3 almuerzos Plato Saludable (< 15 min preparación)`,
      expectedOutputs:
        "3 bloques fijos en calendario + plan de pasos + 6 menús rápidos.",
      verificationSteps: [
        "Registrar durante 1 semana tu nivel de somnolencia a las 3:00 p.m. tras aplicar Plato Saludable + 10 min de caminata.",
      ],
      troubleshooting: [
        "Si el trabajo te come la tarde, agenda tus 35 min de fuerza a primera hora antes de abrir Slack o al mediodía.",
      ],
      deliverables: [
        "Calendario bloqueado + plan de pasos + 6 comidas prácticas.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Enumera los 5 patrones motores fundamentales de una rutina sostenible de fuerza y señala cuál es clave para contrarrestar la postura encorvada de escritorio.",
        hint: "Empuje, tracción, rodilla, bisagra y core.",
        hiddenSolution:
          "1) Empuje, 2) **Tracción** (remos/dominadas — clave para abrir hombros y fortalecer espalda alta frente al escritorio), 3) Dominante de rodilla, 4) Bisagra de cadera, 5) Core/estabilidad.",
        specificFeedback: "Priorizar tracción corrige años de postura frente al teclado.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué es el perfil 'sedentario activo' y qué hábito de 10 minutos ayuda a corregirlo?",
        hint: "Entrenamiento breve + muchas horas sentado.",
        hiddenSolution:
          "Alguien que entrena 45 min pero pasa 14–15h sentado el resto del día. Agregar caminatas cortas de 10 min después de comer y llamadas caminando (meta 7,000–8,000+ pasos) rompe el sedentarismo continuo.",
        specificFeedback: "Movimiento distribuido a lo largo del día complementa el entrenamiento.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña un plan realista de 4 semanas para alguien que trabaja 9h en casa, siente bajón a las 3 p.m. y lleva 6 meses sin entrenar por falta de tiempo.",
        hint: "Progresión Semanas 1–2 vs. 3–4 cubriendo fuerza, pasos y almuerzo.",
        hiddenSolution:
          "Semanas 1–2 (adherencia): 2 sesiones Full-Body de 25 min en casa (5 patrones, 2 series), caminata de 10 min post-almuerzo (6,000 pasos) y almuerzo Plato Saludable (1/2 vegetales, 1/4 proteína, 1/4 carb complejo + agua). Semanas 3–4 (consolidación): subir a 3 sesiones de 35 min (3 series con sobrecarga progresiva 1–2 RIR) y 7,500–8,000 pasos diarios, manteniendo regla anti-'todo o nada' (20 min > 0).",
        specificFeedback: "Plan ejecutable, progresivo y basado en evidencia OMS/Harvard.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Sobrecarga Segura] Completas 3×12 en remo con mancuerna sintiendo que podrías hacer 6 repeticiones más fácilmente. ¿Qué ajustas en la siguiente semana según sobrecarga progresiva?",
        hint: "Objetivo: técnica limpia con 1–2 RIR.",
        hiddenSolution:
          "Incrementar ligeramente el peso (o tempo/dificultad) en la siguiente sesión hasta trabajar en el rango de 8–12 repeticiones con técnica limpia dejando 1–2 repeticiones en reserva (RIR).",
        specificFeedback: "Progresión gradual genera adaptación sin sobrecargar articulaciones.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "5 patrones motores, NEAT y Plato Saludable.",
      masteryEvaluation: "Plan de 4 semanas de dosis mínima efectiva para trabajador remoto (`health-m2-strength-nutrition`).",
      certificationSimulation: "Ajuste seguro de carga aplicando RIR.",
    },
    consolidation: {
      essentialSummary: [
        "Aplica dosis mínima efectiva: 2–3 sesiones Full-Body de 35 min (5 patrones), 7,000–8,000+ pasos (10 min post-comida) y Plato Saludable de Harvard.",
        "Vence el 'todo o nada': 20 minutos imperfectos siempre ganan a cero.",
      ],
      activeRecallQuestions: [
        "¿Cuáles son las proporciones del Plato Saludable de Harvard?",
        "¿Qué significa dejar 1–2 RIR en entrenamiento de fuerza?",
        "¿Por qué una caminata de 10 minutos tras almorzar ayuda contra el bajón de las 3:00 p.m.?",
      ],
      srsCandidates: [
        {
          front: "Salud & Energía: ¿Cuáles son los 5 patrones motores de una rutina Full-Body sostenible?",
          back: "Empuje, Tracción (clave para postura de escritorio), Dominante de rodilla, Bisagra de cadera y Core/estabilidad (2–3x/semana, 35 min).",
        },
      ],
      connectionsToPrevious: [
        "Suma fuerza y nutrición sobre `health-m1-sleep-strength` y prepara ergonomía y estrés en `health-m3-ergonomics-stress`.",
      ],
      suggestedNextLessonId: "health-m3-ergonomics-stress",
    },
    structuredResources: [
      {
        source: "WHO — Guidelines on Physical Activity and Sedentary Behaviour",
        author: "World Health Organization",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 25,
        version: "2020",
        validatedAt: "2026-12-30",
        url: "https://www.who.int/publications/i/item/9789240015128",
        associatedActivity: "Revisar recomendaciones oficiales semanales de fuerza y actividad aeróbica.",
        recommendationReason: "Estándar global de referencia de la OMS.",
      },
      {
        source: "Harvard T.H. Chan — Healthy Eating Plate",
        author: "Harvard School of Public Health",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/",
        associatedActivity: "Aplicar proporciones simples sin conteo obsesivo de calorías.",
        recommendationReason: "Guía nutricional práctica basada en evidencia científica.",
      },
    ],
  },

  "health-m3-ergonomics-stress": {
    learningObjectiveId: "HEALTH-M3-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "OSHA Computer Workstations Ergonomics & American Academy of Ophthalmology (Educativo — no sustituye consulta médica)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Trabajar 8–10 horas encorvado sobre una laptop destruye tus cervicales, seca tus ojos y, sin un ritual de cierre, mantiene tu cerebro procesando bugs en segundo plano hasta la medianoche (camino directo al burnout).",
      problemItSolves:
        "Integra 5 ajustes ergonómicos de bajo costo, pausas visuales/activas (20-20-20) y herramientas fisiológicas de regulación del estrés (suspiro fisiológico + Shutdown Ritual).",
      prerequisites: [
        "Higiene del sueño (`health-m1-sleep-strength`).",
      ],
      expectedCompetencies: [
        "Auditar y corregir los 5 puntos ergonómicos de escritorio (pantalla a ojos, ángulos 90°, lumbar, 20-20-20 y cambio de postura).",
        "Ejecutar micro-pausas activas cada 50–90 min sin romper el flujo profundo.",
        "Aplicar el Suspiro Fisiológico y un Shutdown Ritual de 5 minutos para cortar el efecto Zeigarnik y prevenir burnout.",
      ],
    },
    foundations: {
      formalDefinition:
        "La ergonomía remota y regulación autonómica combinan alineación biomecánica del puesto de trabajo (OSHA), descanso ocular periódico (20-20-20) y señales claras de desactivación simpática (respiración + cierre de jornada) para sostener alto rendimiento sin lesiones ni burnout.",
      pedagogicalExplanation:
        "Si trabajas directo en la laptop sobre una mesa, tienes que elegir entre doblar el cuello o levantar los hombros: tarde o temprano duele. Elevar la pantalla a la altura de tus ojos y usar teclado/mouse externos resuelve el 80% del dolor cervical. Y cerrar el día escribiendo el estado de tus 3 tareas de mañana le avisa a tu cerebro que puede soltar el trabajo (apagando el efecto Zeigarnik).",
      analogyOrMentalModel:
        "Shutdown Ritual = cerrar sesión limpiamente en el sistema operativo para que no queden procesos consumiendo CPU toda la noche.",
      corePrinciples: [
        "Educativo preventivo: ante dolor persistente, hormigueo en brazos/manos o ansiedad prolongada, consulta a un profesional de salud.",
        "Mayor ROI ergonómico en laptop: soporte elevador (borde superior a altura de ojos, 50–70 cm) + teclado y mouse externos + soporte lumbar.",
        "Regla 20-20-20 (AAO): cada 20 min mirar a 20 pies (~6m) por 20s; 'la mejor postura es la siguiente postura' (levantarse 2–3 min cada 50–60 min).",
        "Suspiro fisiológico (doble inhalación nasal + exhalación larga) baja activación simpática en <60s; Shutdown Ritual corta la rumiación nocturna.",
      ],
      bilingualTerminology: [
        {
          en: "20-20-20 Rule (Visual Fatigue)",
          es: "Regla 20-20-20 para Fatiga Visual",
          definition:
            "Cada 20 minutos enfocar un objeto a ~6 metros (20 pies) durante 20 segundos y parpadear conscientemente.",
        },
        {
          en: "Physiological Sigh",
          es: "Suspiro Fisiológico",
          definition:
            "Doble inhalación nasal seguida de una exhalación lenta y prolongada por la boca (2–3 ciclos) para reducir estrés agudo rápidamente.",
        },
        {
          en: "Zeigarnik Effect & Shutdown Ritual",
          es: "Efecto Zeigarnik y Ritual de Cierre",
          definition:
            "Tendencia del cerebro a rumiar tareas inconclusas; se mitiga externalizando pendientes en una nota y cerrando canales laborales al terminar el día.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. **Ergonomía física:** eleva la laptop/monitor al nivel de ojos (50–70 cm), conecta teclado y mouse externos, ajusta ángulos ~90° (pies apoyados, codos neutros, muñecas rectas) y soporte lumbar.",
        "2. **Pausas visuales y motoras:** aplica regla 20-20-20 cada 20 min y micro-pausa de 3 min cada 60–90 min (caminar 60s, 5 retracciones escapulares, estirar muñecas).",
        "3. **Regulación de estrés agudo:** antes de una reunión tensa o tras un incidente, realiza 2–3 ciclos de Suspiro Fisiológico.",
        "4. **Shutdown Ritual (5 min al cerrar jornada):** anota estado del bug/tarea y primer paso de mañana, cierra Slack/correo laboral en el teléfono, haz 3 suspiros y cambia de espacio físico.",
        "5. **Recuperación real:** sustituye scroll nocturno por recuperación activa (caminar sin pantalla, música, lectura en papel).",
      ],
      internalMechanisms:
        "La doble inhalación del suspiro fisiológico re-expande los alvéolos pulmonares colapsados maximizando el intercambio de CO2, mientras la exhalación larga estimula el nervio vago reduciendo la frecuencia cardíaca en segundos.",
      formulasOrRules: [
        "20-20-20: cada 20 min -> mirar a 6 metros -> durante 20 segundos",
        "Shutdown Ritual (5m) = Anotar 3 tareas de mañana + Cerrar Slack/Email + 3 Suspiros + Cambio de espacio",
      ],
      conceptRelationships: [
        "Cierra al 100% `health-sleep-energy` (3/3 COMPLETE) y protege el descanso de `health-m1-sleep-strength`.",
      ],
      limitationsAndExceptions: [
        "Ninguna silla ergonómica costosa sustituye el movimiento periódico: permanecer 4 horas inmóvil en la mejor silla del mundo igual produce rigidez y fatiga.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Dolor de cuello y muñecas a las 4 p.m. trabajando directo en laptop sobre mesa baja.",
        reasoning:
          "Flexión cervical sostenida ('tech neck') y extensión de muñecas.",
        solution:
          "Elevar laptop a altura de ojos (soporte o libros estables) + teclado y mouse externos + cojín lumbar + micro-pausa de 2 min cada 50 min.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Terminas a las 6:30 p.m. pero piensas en un bug durante la cena y revisas Slack a las 10 p.m.",
        reasoning:
          "Efecto Zeigarnik abierto sin señal de cierre al sistema nervioso.",
        solution:
          "6:25 p.m.: anotar estado exacto del bug y primer paso de mañana → cerrar Slack y silenciar notificaciones hasta 8:30 a.m. → 3 suspiros fisiológicos + caminata de 10 min.",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Tras 6 meses en laptop remota, terminas cada día con dolor cervical, ojos secos y mente acelerada.",
        reasoning:
          "Requiere intervenir los 3 frentes simultáneamente (ergonomía, pausas, cierre mental).",
        solution:
          "1) Ergonomía: soporte elevador + teclado/mouse externos + codos/rodillas 90° + soporte lumbar; 2) Pausas: regla 20-20-20 + 3 min de movilidad (retracciones escapulares/muñecas) cada 60–90 min; 3) Cierre mental: Shutdown Ritual de 5 min + Suspiro Fisiológico + desconexión de Slack (y consultar especialista si persiste dolor u hormigueo).",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que hacer scroll en el teléfono durante 15 minutos descansa la mente entre bloques de código.",
        whyItHappens:
          "Se confunde dejar de trabajar con descansar la corteza prefrontal.",
        incorrectExample:
          "Pasar del IDE a 15 minutos de noticias y redes sociales y volver más agotado.",
        correctedExample:
          "Elegir recuperación real sin pantallas: mirar a lo lejos (20-20-20), caminar 3 minutos o respirar lento.",
      },
      {
        mistake: "Trabajar en la cama o el sofá para 'estar más cómodo'.",
        whyItHappens:
          "Comodidad aparente los primeros 15 minutos.",
        incorrectExample:
          "Responder Slack y programar 3 horas desde la cama.",
        correctedExample:
          "Acelera dolor cervical/lumbar y destruye la asociación psicológica cama = sueño; mantén un espacio de escritorio definido.",
      },
    ],
    comparisonOrVisualMarkdown: `| Frente | Problema Remoto Típico | Intervención Inmediata de Alto ROI |
| :--- | :--- | :--- |
| **Ergonomía Física** | Tech neck / muñecas dobladas en laptop | Elevador a ojos + teclado/mouse externos + soporte lumbar |
| **Ojos & Movimiento** | Ojos secos y rigidez tras 3h inmóvil | Regla 20-20-20 + pausa activa de 3 min cada 60–90 min |
| **Estrés & Cierre** | Rumiación nocturna (Efecto Zeigarnik) | Suspiro fisiológico + Shutdown Ritual 5 min + silenciar Slack |`,
    practicalApplication: {
      title: "Auditoría Ergonómica con Foto de Perfil + Shutdown Ritual de 5 Días",
      environmentSetup: "Cámara del teléfono (foto de perfil sentado) + nota de Shutdown Ritual.",
      prerequisites: ["Tu escritorio actual de trabajo remoto"],
      commandsOrCode: `Checklist foto de perfil (5 puntos):
1. Borde superior monitor a altura de ojos (50–70cm)
2. Codos ~90° y muñecas rectas
3. Soporte lumbar pegado a pelvis
4. Pies planos en el suelo
5. Alarma suave cada 50–60 min`,
      expectedOutputs:
        "2 ajustes físicos aplicados hoy + Shutdown Ritual escrito y ejecutado 5 días seguidos.",
      verificationSteps: [
        "Comparar tensión cervical y facilidad para desconectar al día 5 frente al día 1.",
      ],
      troubleshooting: [
        "Si te cuesta no abrir Slack en la noche, mueve el icono fuera de la pantalla principal y programa modo Concentración automático a las 6:30 p.m.",
      ],
      deliverables: [
        "Lista de ajustes ergonómicos aplicados + Shutdown Ritual escrito.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué es la regla 20-20-20 y qué ajuste físico tiene mayor ROI si trabajas todo el día en una laptop?",
        hint: "Ojos + separar pantalla de teclado.",
        hiddenSolution:
          "Regla 20-20-20: cada 20 min mirar a ~6 metros (20 pies) por 20 segundos. Ajuste de mayor ROI en laptop: soporte elevador a altura de ojos + teclado y mouse externos.",
        specificFeedback: "Dos ajustes simples que previenen molestias crónicas.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Explica cómo ejecutar el Suspiro Fisiológico y qué efecto tiene el Shutdown Ritual sobre el Efecto Zeigarnik.",
        hint: "Doble inhalación nasal + externalizar pendientes.",
        hiddenSolution:
          "Suspiro fisiológico: doble inhalación nasal (profunda + sorbo extra) + exhalación lenta larga por la boca (2–3 ciclos) para bajar activación simpática. El Shutdown Ritual externaliza pendientes por escrito y cierra canales laborales, cerrando los bucles abiertos del Efecto Zeigarnik.",
        specificFeedback: "Herramientas inmediatas para proteger tu salud mental en tecnología.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tras 6 meses en laptop remota terminas con dolor cervical, ojos secos y mente acelerada. Diseña tu plan de 3 frentes (ergonomía, pausas y cierre mental) desde mañana.",
        hint: "Cubre los 3 frentes con acciones específicas y medibles.",
        hiddenSolution:
          "1) Ergonomía: elevar laptop a ojos (50–70cm), teclado/mouse externos, codos/rodillas a 90° y soporte lumbar; 2) Pausas: regla 20-20-20 cada 20 min + pausa activa de 3 min cada 60–90 min (caminar, retracciones escapulares, muñecas); 3) Cierre mental: Shutdown Ritual de 5 min (anotar 3 tareas de mañana, silenciar Slack/email), 3 suspiros fisiológicos y recuperación sin pantallas (acudiendo a profesional si el dolor persiste).",
        specificFeedback: "Plan integral sostenible para trabajo remoto de largo plazo.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Prevención de Burnout] Un Tech Lead presume trabajar 11h seguidas sin pausas y responder Slack a las 11 p.m., pero sus PRs tienen cada vez más bugs y tarda el doble en depurar. ¿Qué explicación fisiológica le das?",
        hint: "Fatiga de corteza prefrontal + falta de recuperación + deuda de sueño.",
        hiddenSolution:
          "Mantener el sistema nervioso simpático activado sin pausas ni cierre mental deteriora la corteza prefrontal (atención, memoria de trabajo y detección de errores) y fragmenta el sueño. Incorporar micro-pausas cada 60–90 min, Shutdown Ritual y desconexión nocturna recupera velocidad de depuración y reduce defectos costosos.",
        specificFeedback: "Descansar bien es un multiplicador técnico, no un lujo.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Regla 20-20-20, Suspiro Fisiológico y Efecto Zeigarnik.",
      masteryEvaluation: "Plan de 3 frentes para dolor cervical, ojos secos y rumiación (`health-m3-ergonomics-stress`).",
      certificationSimulation: "Argumento técnico-fisiológico contra la disponibilidad 24/7 y el burnout.",
    },
    consolidation: {
      essentialSummary: [
        "Eleva la laptop a altura de ojos + teclado/mouse externos, aplica 20-20-20 y muévete 2–3 min cada hora.",
        "Regula el estrés agudo con Suspiro Fisiológico y cierra cada jornada con un Shutdown Ritual de 5 minutos.",
      ],
      activeRecallQuestions: [
        "¿Cuáles son los 5 puntos ergonómicos clave de un escritorio remoto?",
        "¿Por qué 'la mejor postura es la siguiente postura'?",
        "¿Cómo corta el Shutdown Ritual el Efecto Zeigarnik?",
      ],
      srsCandidates: [
        {
          front: "Ergonomía & Estrés: ¿Qué es el Suspiro Fisiológico y cuándo usarlo?",
          back: "2–3 ciclos de doble inhalación nasal + exhalación lenta y larga por la boca; reduce la activación simpática en < 60 segundos en picos de estrés.",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `health-sleep-energy` (3/3 COMPLETE) y el bloque completo de `backlog-career-life`.",
      ],
    },
    structuredResources: [
      {
        source: "OSHA — Computer Workstations Ergonomics Checklist",
        author: "OSHA (U.S. Dept. of Labor)",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.osha.gov/etools/computer-workstations",
        associatedActivity: "Auditar monitor, silla, teclado, muñecas y postura con checklist oficial.",
        recommendationReason: "Estándar ergonómico oficial de referencia mundial.",
      },
      {
        source: "American Academy of Ophthalmology — 20-20-20 Rule",
        author: "AAO",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 10,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.aao.org/eye-health/tips-prevention/computer-usage",
        associatedActivity: "Aplicar medidas oficiales contra fatiga visual digital y sequedad ocular.",
        recommendationReason: "Recomendación médica oficial de oftalmología.",
      },
    ],
  },
};

export const HEALTH_RUBRICS_BY_ID: Record<string, RubricCriterion[]> = {
  "health-m1-sleep-strength": [
    {
      id: "health-m1-r1",
      label: "Explicación fisiológica (N3/REM, adenosina y ritmo circadiano)",
      weightPercent: 40,
      passingStandard:
        "Explica deuda de sueño (6h/noche), vida media de cafeína (5 p.m.) y jet lag social del domingo.",
      source: "NIH/NHLBI & CDC Sleep Science",
    },
    {
      id: "health-m1-r2",
      label: "3 cambios concretos ordenados por impacto",
      weightPercent: 40,
      passingStandard:
        "Propone ancla fija de despertar + 7.5–8h, corte de cafeína 8–10h antes y luz matutina + regla 3-2-1.",
      source: "CDC Sleep Hygiene Guidelines",
    },
    {
      id: "health-m1-r3",
      label: "Enfoque educativo seguro",
      weightPercent: 20,
      passingStandard:
        "Incluye criterio responsable de consultar a un médico ante síntomas persistentes o sospecha de apnea.",
      source: "Evidence-Based Health Literacy",
    },
  ],
  "health-m2-strength-nutrition": [
    {
      id: "health-m2-r1",
      label: "Dosis mínima efectiva de fuerza progresiva (4 semanas)",
      weightPercent: 35,
      passingStandard:
        "Propone 2–3 sesiones Full-Body de 25–35 min cubriendo los 5 patrones motores con progresión gradual.",
      source: "WHO Physical Activity Guidelines",
    },
    {
      id: "health-m2-r2",
      label: "Integración de NEAT/pasos contra sedentarismo",
      weightPercent: 30,
      passingStandard:
        "Incluye 6,000–8,000 pasos diarios y caminata de 10 min post-almuerzo para estabilizar energía.",
      source: "Metabolic Health & NEAT Principles",
    },
    {
      id: "health-m2-r3",
      label: "Nutrición práctica (Plato Saludable) contra bajón 3 p.m.",
      weightPercent: 35,
      passingStandard:
        "Aplica 1/2 vegetales, 1/4 proteína, 1/4 carbohidratos complejos + agua evitando dietas extremas.",
      source: "Harvard Healthy Eating Plate",
    },
  ],
  "health-m3-ergonomics-stress": [
    {
      id: "health-m3-r1",
      label: "Frente 1 — Ergonomía física de alto ROI",
      weightPercent: 35,
      passingStandard:
        "Eleva pantalla a ojos (50–70cm), añade teclado/mouse externos, ángulos 90° y soporte lumbar.",
      source: "OSHA Computer Workstations Checklist",
    },
    {
      id: "health-m3-r2",
      label: "Frente 2 — Pausas visuales (20-20-20) y micro-movilidad",
      weightPercent: 30,
      passingStandard:
        "Combina regla 20-20-20 cada 20 min con pausas de pie y movilidad cervical/escapular cada 60–90 min.",
      source: "American Academy of Ophthalmology & Ergonomics",
    },
    {
      id: "health-m3-r3",
      label: "Frente 3 — Cierre mental y regulación del estrés",
      weightPercent: 35,
      passingStandard:
        "Implementa Shutdown Ritual de 5 min (Efecto Zeigarnik), Suspiro Fisiológico y desconexión real de Slack.",
      source: "Autonomic Stress Regulation & Burnout Prevention",
    },
  ],
};
