import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const PMBOK_NEGOTIATION_DEEP_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "pmbok-scrum-empirismo": {
    learningObjectiveId: "PMBOK-M1-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource: "The Scrum Guide (2020 Official)",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Muchos equipos practican 'teatro ágil': Dailies de 35 minutos reportando estatus al líder, cambios de alcance a mitad de sprint y 40% de carry-over. Sin empirismo real ni Definition of Done verificable, Scrum se convierte en burocracia costosa.",
      problemItSolves:
        "Restaura el control empírico (transparencia, inspección, adaptación), la protección del Sprint Goal y una Definition of Done objetiva que elimina el 'casi terminado'.",
      prerequisites: [
        "Experiencia básica trabajando en equipos de desarrollo de software.",
      ],
      expectedCompetencies: [
        "Aplicar los 3 pilares del empirismo y las 3 responsabilidades de Scrum 2020 (PO, Developers, Scrum Master).",
        "Conectar cada artefacto con su compromiso obligatorio (Product Goal, Sprint Goal, Definition of Done).",
        "Desactivar anti-patrones críticos: Daily de estatus, carry-over crónico y Weaponized Velocity.",
      ],
    },
    foundations: {
      formalDefinition:
        "Scrum (Scrum Guide 2020) es un marco ligero de control empírico basado en transparencia, inspección y adaptación que permite a un Scrum Team autogestionado generar valor mediante incrementos utilizables que cumplen una Definition of Done formal.",
      pedagogicalExplanation:
        "Si un restaurante sirve platos 'al 90% cocinados' para presumir que sacó 40 platos hoy, los clientes se enferman. En Scrum, la **Definition of Done** es la regla de que nada sale de la cocina a menos que esté 100% cocinado, probado y listo para comer; y la **Daily** no es pasar lista al jefe, sino coordinar cómo sacar los platos que ya casi salen antes de empezar nuevos.",
      analogyOrMentalModel:
        "Transparencia = tablero honesto; Inspección = revisar el tablero de derecha a izquierda; Adaptación = ajustar el plan hoy mismo, no en un mes.",
      corePrinciples: [
        "Sin transparencia, la inspección engaña; inspeccionar sin adaptar es teatro ágil.",
        "Un solo Scrum Team (<=10 personas): PO (valor/orden), Developers (calidad/DoD/Sprint Backlog), SM (efectividad sistémica).",
        "3 Artefactos → 3 Compromisos: Product Backlog/Product Goal, Sprint Backlog/Sprint Goal, Increment/DoD.",
        "Si un ítem no cumple la DoD, NO es un incremento y vuelve al Product Backlog (cero crédito parcial).",
      ],
      bilingualTerminology: [
        {
          en: "Definition of Done (DoD)",
          es: "Definición de Terminado",
          definition:
            "Descripción formal y verificable del estado de calidad requerido para que un incremento sea potencialmente liberable.",
        },
        {
          en: "Sprint Goal",
          es: "Objetivo del Sprint",
          definition:
            "Propósito único y coherente del sprint que crea foco y permite flexibilidad de alcance sin perder el resultado.",
        },
        {
          en: "Weaponized Velocity",
          es: "Velocidad Usada como Arma",
          definition:
            "Anti-patrón de usar Story Points para comparar equipos o evaluar personas, destruyendo la transparencia e inflando estimaciones.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Rediseña la Daily (<= 15 min): camina el tablero de **derecha a izquierda** (ítems más cercanos a Done) enfocados en el **Sprint Goal** y bloqueos, no en reportes individuales.",
        "2. Protege el Sprint Goal con el PO: acuerda que cambios urgentes a mitad de sprint solo entran intercambiando alcance equivalente sin romper el objetivo (o cancelando el sprint si quedó obsoleto).",
        "3. Endurece la DoD con criterios binarios objetivos (PR revisado, pruebas unitarias/E2E en verde, telemetría, feature flag, desplegable sin pasos manuales).",
        "4. Reduce el tamaño de historias (slicing vertical <= 2–3 días) e impone límite WIP para eliminar el 40% de carry-over.",
        "5. Mide resultados reales: % de Sprint Goals cumplidos, reducción de carry-over y defectos escapados a producción (nunca Story Points individuales).",
      ],
      internalMechanisms:
        "Cuando las historias son demasiado grandes o no existe límite WIP, el trabajo se acumula al final del sprint creando un cuello de botella en QA/Review y arrastrando el 40% al siguiente sprint.",
      formulasOrRules: [
        "Product Backlog -> Product Goal | Sprint Backlog -> Sprint Goal | Increment -> Definition of Done",
      ],
      conceptRelationships: [
        "Conecta directamente con el enfoque adaptativo/híbrido de PMBOK 7 (`pmbok-7-value-risk`) y las métricas de flujo (`pmbok-flow-metrics-retros`).",
      ],
      limitationsAndExceptions: [
        "Scrum no obliga a usar Story Points ni Jira; el empirismo funciona igual o mejor con slicing pequeño y métricas de flujo (Cycle Time/Throughput).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "cicd",
        scenario:
          "Daily de 35 minutos donde 8 devs recitan 'ayer API, hoy API, sin bloqueos' mirando al líder.",
        reasoning:
          "Es reporte de ocupación, no inspección hacia el Sprint Goal.",
        solution:
          "Caminar el tablero de derecha a izquierda en <= 15 min: 'Checkout lleva 3 días en Review y amenaza el Sprint Goal; ¿quién hace pair review ahora?'",
      },
      {
        level: "intermediate",
        domain: "cicd",
        scenario:
          "DoD vaga ('probado en local y ok de QA') genera bugs de regresión en producción cada sprint.",
        reasoning:
          "Falta transparencia de calidad objetiva.",
        solution:
          "DoD verificable: PR aprobado, tests unitarios >= 80% en lógica nueva, E2E críticos en verde en staging, logs/telemetría y feature flag listos.",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "Daily de 30m al líder, PO cambia prioridades a mitad de sprint y 40% de historias se arrastran sin terminar.",
        reasoning:
          "Faltan los 3 pilares: foco en Sprint Goal, protección del sprint y slicing/WIP controlado.",
        solution:
          "1) Daily de derecha a izquierda centrada en Sprint Goal (<=15m); 2) Acuerdo explícito de Sprint Goal protegido + política de cambio por intercambio con el PO; 3) DoD objetiva + límite WIP + slicing vertical <= 3 días. Medición: carry-over < 10%, cumplimiento de Sprint Goal >= 80% y caída de bugs escapados.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que el Scrum Master es un jefe de proyecto que asigna tareas y pide estatus en la Daily.",
        whyItHappens:
          "Se renombra al Project Manager tradicional sin cambiar comportamientos.",
        incorrectExample:
          "El SM pregunta uno por uno '¿por qué te atrasaste en el ticket 412?'",
        correctedExample:
          "La Daily es de los Developers para inspeccionar su plan hacia el Sprint Goal; el SM facilita y remueve impedimentos sistémicos.",
      },
      {
        mistake: "Usar Story Points para comparar productividad entre dos equipos o individuos.",
        whyItHappens:
          "Presión gerencial por tener una métrica simple de 'rendimiento'.",
        incorrectExample:
          "Exigir subir de 40 a 60 puntos por sprint.",
        correctedExample:
          "Los equipos inflan estimaciones (Goodhart's Law); mide valor entregado, Cycle Time p85 y defectos escapados.",
      },
    ],
    comparisonOrVisualMarkdown: `| Artefacto Scrum 2020 | Compromiso Obligatorio | Anti-patrón si falta |
| :--- | :--- | :--- |
| **Product Backlog** | **Product Goal** | Lista infinita de deseos sin dirección |
| **Sprint Backlog** | **Sprint Goal** | Bolsa de tareas desconectadas que cambia cada día |
| **Increment** | **Definition of Done** | Tareas 'al 90%' y deuda técnica/bugs en producción |`,
    practicalApplication: {
      title: "Auditoría de DoD, Sprint Goal y 2 Experimentos Scrum",
      environmentSetup: "Tablero Jira/Linear actual + Scrum Guide 2020.",
      prerequisites: ["Historial de los últimos 2 sprints del equipo"],
      commandsOrCode: `Formato Sprint Goal:
"Lograr [resultado medible] para [segmento de usuario], verificado por [evidencia/métrica]."`,
      expectedOutputs:
        "Documento de 1 página con DoD verificable, 2 Sprint Goals reescritos y 2 experimentos concretos.",
      verificationSteps: [
        "Confirmar que cada criterio de la DoD puede comprobarse como Sí/No objetivo sin ambigüedad.",
      ],
      troubleshooting: [
        "Si el PO introduce emergencias constantes cada semana, reserva un buffer explícito (ej. 15% de capacidad) o evalúa flujo continuo Kanban para soporte.",
      ],
      deliverables: [
        "DoD actualizada + 2 Sprint Goals + 2 experimentos de mejora.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué ocurre en Scrum 2020 con una historia que está '95% lista' al terminar el sprint pero no cumple la Definition of Done?",
        hint: "Recuerda el compromiso del Increment.",
        hiddenSolution:
          "No es un incremento, no se presenta como terminada en la Sprint Review y regresa al Product Backlog para ser re-priorizada por el Product Owner.",
        specificFeedback: "Protege la transparencia real de calidad.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué recorrer el tablero de derecha a izquierda en la Daily mejora el flujo frente a las 3 preguntas clásicas por persona?",
        hint: "Enfoca en terminar trabajo, no en empezar más.",
        hiddenSolution:
          "Prioriza los ítems más cercanos a *Done* (Review/QA), haciendo visibles bloqueos reales y promoviendo colaboración para cerrar trabajo antes de abrir tareas nuevas.",
        specificFeedback: "Dejar de empezar y empezar a terminar reduce carry-over.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tu equipo tiene Daily de 30m al líder, PO cambia prioridades a mitad de sprint y 40% de carry-over. Como Scrum Master, diseña 3 cambios estructurales en 2 semanas y sus métricas de éxito.",
        hint: "Ataca Daily, protección de Sprint Goal y tamaño/WIP/DoD.",
        hiddenSolution:
          "1) Daily de <=15m de derecha a izquierda dirigida por Developers hacia el Sprint Goal; 2) Contrato de Sprint Goal protegido con el PO (intercambio de alcance solo si no rompe el objetivo); 3) DoD verificable + slicing <= 3 días + límite WIP. Métricas: duración Daily <=15m, carry-over de 40% a <15% y >=80% de Sprint Goals logrados.",
        specificFeedback: "Intervención sistémica alineada a Scrum Guide 2020.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Coaching a Gerencia] Un Director quiere usar la velocidad en Story Points para bonificar al equipo que entregue más puntos este trimestre. ¿Qué efecto perverso ocurrirá y qué métricas alternativas propones?",
        hint: "Ley de Goodhart + Weaponized Velocity.",
        hiddenSolution:
          "Ocurrirá inflación artificial de puntos (historias de 2 puntos pasan a 5), caída de calidad (se salta la DoD) y pérdida total de transparencia. Alternativas: cumplimiento de outcomes/Sprint Goals, Cycle Time p85, tasa de defectos escapados y métricas DORA.",
        specificFeedback: "Cuando una estimación se vuelve meta, deja de ser una buena estimación.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "3 pilares, 3 compromisos de Scrum 2020 y Daily de derecha a izquierda.",
      masteryEvaluation: "Plan de 3 cambios estructurales ante Daily de 30m y 40% carry-over (`pmbok-scrum-empirismo`).",
      certificationSimulation: "Defensa contra Weaponized Velocity frente a un Director.",
    },
    consolidation: {
      essentialSummary: [
        "Scrum 2020 exige transparencia, inspección y adaptación respaldadas por Product Goal, Sprint Goal y DoD verificable.",
        "Camina el tablero de derecha a izquierda en la Daily y jamás conviertas Story Points en KPI individual.",
      ],
      activeRecallQuestions: [
        "¿Cuáles son los 3 artefactos y sus 3 compromisos en Scrum Guide 2020?",
        "¿Por qué inspeccionar sin adaptar es teatro ágil?",
        "¿Cuál es la responsabilidad exacta del Scrum Master?",
      ],
      srsCandidates: [
        {
          front: "Scrum Guide 2020: ¿Cuál es el compromiso obligatorio de cada uno de los 3 artefactos?",
          back: "Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done (DoD).",
        },
      ],
      connectionsToPrevious: [
        "Abre `pmbok-scrum-master` y enlaza con sistemas de valor y riesgos en `pmbok-7-value-risk`.",
      ],
      suggestedNextLessonId: "pmbok-7-value-risk",
    },
    structuredResources: [
      {
        source: "The Scrum Guide (2020 Official)",
        author: "Ken Schwaber & Jeff Sutherland",
        resourceType: "syllabus",
        authorityLevel: "official_syllabus",
        language: "en/es",
        estimatedMinutes: 25,
        version: "November 2020",
        validatedAt: "2026-12-30",
        url: "https://scrumguides.org/scrum-guide.html",
        associatedActivity: "Verificar definiciones oficiales de roles, eventos, artefactos y compromisos.",
        recommendationReason: "Fuente normativa oficial única de Scrum.",
      },
      {
        source: "Scrum.org — Definition of Done",
        author: "Scrum.org",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.scrum.org/resources/what-definition-done",
        associatedActivity: "Contrastar DoD de equipo vs. estándares organizacionales de calidad.",
        recommendationReason: "Guía oficial práctica para diseñar DoD verificables.",
      },
    ],
  },

  "pmbok-7-value-risk": {
    learningObjectiveId: "PMBOK-M2-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource: "PMI — PMBOK Guide 7th Edition",
    isOfficialSyllabusRequirement: true,
    learningContext: {
      whyItMatters:
        "Entregar un proyecto 'en tiempo y presupuesto' que nadie usa o que falla por un riesgo externo previsible es un fracaso de gestión. PMBOK 7 gira el foco hacia Sistemas de Entrega de Valor, tailoring del enfoque y gestión cuantitativa de riesgos.",
      problemItSolves:
        "Evita dogmas metodológicos (forzar cascada o Scrum puro donde no aplica) y reemplaza registros de riesgos 'cementerio' por EMV, dueños nominales y disparadores tempranos.",
      prerequisites: [
        "Fundamentos de entrega iterativa (`pmbok-scrum-empirismo`).",
      ],
      expectedCompetencies: [
        "Aplicar Tailoring para elegir enfoque Predictivo, Adaptativo o Híbrido según incertidumbre y restricciones.",
        "Calcular exposición cualitativa y Valor Monetario Esperado (`EMV = Probabilidad × Impacto`).",
        "Definir las 5 estrategias ante amenazas (Evitar, Mitigar, Transferir, Escalar, Aceptar) con dueño y trigger observable.",
      ],
    },
    foundations: {
      formalDefinition:
        "PMBOK 7ª edición define la gestión de proyectos como un Sistema de Entrega de Valor guiado por 12 Principios y 8 Dominios de Desempeño que prioriza resultados (outcomes), adaptación contextual (tailoring) y manejo proactivo de la incertidumbre.",
      pedagogicalExplanation:
        "Construir una casa con fecha fija de entrega de permisos (predictivo) no es igual a descubrir el diseño de una app nueva con IA (adaptativo). Y una integración bancaria con fecha regulatoria fija pero API cambiante combina ambos (**híbrido**): hitos legales fijos afuera, sprints cortos de descubrimiento adentro. Y en vez de cruzar los dedos ante riesgos, les pones precio esperado (EMV) y una alarma temprana (trigger).",
      analogyOrMentalModel:
        "EMV = prima de seguro calculada: si un riesgo de $20,000 tiene 30% de probabilidad (`EMV = $6,000`), invertir $1,000 hoy para mitigarlo es matemáticamente obvio.",
      corePrinciples: [
        "Outcomes (valor real) por encima de Outputs (entregables vacíos).",
        "Tailoring: Predictivo (requisitos estables), Adaptativo (alta incertidumbre), Híbrido (hitos regulatorios fijos + iteración técnica interna).",
        "Riesgo ≠ Problema (issue): un riesgo es incierto futuro; un problema ya ocurrió.",
        "Todo riesgo alto requiere EMV/puntaje, estrategia (Evitar/Mitigar/Transferir/Escalar/Aceptar), dueño nominal y trigger temprano.",
      ],
      bilingualTerminology: [
        {
          en: "Tailoring (Predictive / Adaptive / Hybrid)",
          es: "Adaptación del Enfoque de Desarrollo",
          definition:
            "Selección deliberada del ciclo de vida y prácticas ajustadas a la incertidumbre y restricciones del proyecto.",
        },
        {
          en: "Expected Monetary Value (EMV)",
          es: "Valor Monetario Esperado",
          definition:
            "Exposición cuantitativa de un riesgo calculada como `Probabilidad (%) × Impacto ($ o días)`.",
        },
        {
          en: "Risk Trigger",
          es: "Disparador Temprano de Riesgo",
          definition:
            "Señal observable que indica que un riesgo está a punto de materializarse y activa el plan de contingencia.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Evalúa estabilidad de requisitos e incertidumbre técnica para seleccionar enfoque Predictivo, Adaptativo o Híbrido.",
        "2. En proyectos con fecha regulatoria fija + API inestable, diseña un **enfoque híbrido**: hitos predictivos (certificación bancaria, corte legal) + sprints adaptativos semanales con spikes tempranos y canary rollouts.",
        "3. Identifica riesgos clave y calcula `Probabilidad × Impacto` y `EMV`.",
        "4. Asigna estrategia (Evitar, Mitigar, Transferir, Escalar o Aceptar) + dueño nominal + trigger temprano.",
        "5. Revisa el registro de riesgos en cada planificación y antes de cada release (evita el Excel cementerio).",
      ],
      internalMechanisms:
        "Cuantificar EMV traduce intuiciones técnicas a lenguaje financiero ejecutivo, facilitando aprobación de tiempo preventivo antes de que el riesgo se convierta en crisis costosa.",
      formulasOrRules: [
        "EMV = Probabilidad (%) × Impacto ($ o días)",
        "5 Estrategias ante Amenazas: Evitar · Mitigar · Transferir · Escalar · Aceptar",
      ],
      conceptRelationships: [
        "Complementa la entrega ágil (`pmbok-scrum-empirismo`) y se conecta con stakeholders y flujo en `pmbok-flow-metrics-retros`.",
      ],
      limitationsAndExceptions: [
        "El EMV promedio puede subestimar riesgos catastróficos de baja probabilidad y alto impacto (ej. 1% × quiebra); esos exigen estrategia de Evitar/Mitigar sin depender solo del promedio.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "mobile_android_ios",
        scenario:
          "Riesgo de rechazo en App Store (30% probabilidad, impacto 10 días / USD 20,000 en campaña).",
        reasoning:
          "`EMV = 0.30 × $20,000 = $6,000` (y 3 días esperados).",
        solution:
          "Estrategia: Mitigar enviando build a App Review 7 días antes con checklist de Privacy Manifest; Trigger: rechazo o 'In Review' > 48h; Dueño: Mobile Release Lead.",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Integración bancaria en 10 semanas con fecha regulatoria fija pero API del proveedor que cambia con frecuencia.",
        reasoning:
          "Ni cascada pura ni Scrum sin hitos regulatorios funcionan por separado.",
        solution:
          "Enfoque Híbrido: hitos fijos (certificación bancaria semana 7, corte legal semana 10) + sprints semanales con spike técnico en semana 1, adaptador desacoplado/contract tests contra el API bancario y rollout canary.",
      },
      {
        level: "advanced",
        domain: "banking_fintech",
        scenario:
          "Priorizar mitigaciones semana 1 para esa integración bancaria: (R1) cambios breaking en API del banco, (R2) demora en certificación de seguridad bancaria.",
        reasoning:
          "Atacar ambos riesgos en semana 1 evita bloqueos irreversibles en semana 9.",
        solution:
          "R1 (Mitigar): capa anti-corrupción + contract tests diarios contra sandbox del banco (Trigger: fallo de contrato > 24h). R2 (Mitigar/Escalar): enviar documentación de arquitectura y seguridad desde semana 2 con revisión intermedia en semana 5 (Trigger: feedback pendiente > 5 días hábiles).",
      },
    ],
    misconceptions: [
      {
        mistake: "Confundir un riesgo con un problema (issue) ya ocurrido.",
        whyItHappens:
          "Uso coloquial impreciso en reuniones.",
        incorrectExample:
          "Anotar en el registro de riesgos: 'El servidor de pruebas está caído hoy.'",
        correctedExample:
          "Eso es un problema (issue) con acción correctiva inmediata; el riesgo sería 'El entorno de staging puede caer durante la semana de certificación (25% prob.)'.",
      },
      {
        mistake: "Tratar PMBOK 7 como si siguiera exigiendo los 49 procesos burocráticos de PMBOK 6.",
        whyItHappens:
          "Conocimiento desactualizado de ediciones anteriores.",
        incorrectExample:
          "Generar 15 documentos de procesos sin conexión al valor de negocio.",
        correctedExample:
          "Aplicar los 12 principios, 8 dominios y tailoring de PMBOK 7 enfocados en outcomes reales.",
      },
    ],
    comparisonOrVisualMarkdown: `| Enfoque | Requisitos / Incertidumbre | Ejemplo Típico |
| :--- | :--- | :--- |
| **Predictivo** | Estables, alto costo de cambio | Migración física de data center / norma cerrada |
| **Adaptativo** | Alta incertidumbre técnica/producto | Nuevo producto móvil o agente IA |
| **Híbrido** | Hito regulatorio fijo + incertidumbre técnica | Integración bancaria con fecha legal y API cambiante |`,
    practicalApplication: {
      title: "Matriz de Riesgos Cuantitativa (EMV + Triggers) y Tailoring",
      environmentSetup: "Hoja de cálculo / tabla Markdown de 1 página.",
      prerequisites: ["1 proyecto o release real próximo"],
      commandsOrCode: `Columnas obligatorias del Risk Register vivo:
| ID | Riesgo | Prob% | Impacto($/d) | EMV | Estrategia | Dueño | Trigger | Plan Contingencia |`,
      expectedOutputs:
        "Registro de 5 riesgos calificados con EMV, dueño nominal y trigger para los 2 más altos.",
      verificationSteps: [
        "Confirmar que ningún riesgo alto carece de dueño nominal o disparador temprano medible.",
      ],
      troubleshooting: [
        "Si un riesgo tiene dueño 'el equipo', no tiene dueño: asigna una sola persona responsable de vigilar el trigger.",
      ],
      deliverables: [
        "Risk Register vivo de 1 página + justificación de enfoque (Predictivo/Adaptativo/Híbrido).",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Calcula el EMV de un riesgo con 25% de probabilidad e impacto de USD 40,000, y distingue riesgo vs. problema.",
        hint: "`EMV = 0.25 × 40,000`.",
        hiddenSolution:
          "`EMV = USD 10,000`. Riesgo es un evento incierto futuro; problema (issue) es un evento que ya ocurrió y requiere resolución inmediata.",
        specificFeedback: "Base cuantitativa de gestión de riesgos.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Nombra las 5 estrategias de PMBOK ante amenazas y da un ejemplo técnico de 'Evitar' vs. 'Mitigar'.",
        hint: "Evitar elimina la causa raíz; Mitigar reduce probabilidad o impacto.",
        hiddenSolution:
          "Evitar, Mitigar, Transferir, Escalar, Aceptar. Evitar: no adoptar un proveedor sin SLA eligiendo otro estándar; Mitigar: usar feature flags y pruebas canary para reducir impacto si falla.",
        specificFeedback: "Elegir la estrategia adecuada optimiza costo de respuesta.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Diseña el enfoque híbrido PMBOK 7 y 2 mitigaciones desde semana 1 para la integración bancaria en 10 semanas con fecha regulatoria fija y API cambiante.",
        hint: "Separa capa predictiva (hitos regulatorios) de capa adaptativa (sprints/contract tests) + 2 riesgos con trigger.",
        hiddenSolution:
          "Enfoque híbrido: hitos fijos regulatorios/certificación (semanas 4, 7, 10) + sprints adaptativos semanales con spike semana 1 y canary. Riesgo 1 (API cambiante): mitigar con capa anti-corrupción + contract tests diarios en sandbox (trigger: fallo de esquema >24h). Riesgo 2 (retraso certificación): mitigar enviando evidencia parcial desde semana 3 (trigger: observaciones abiertas >5 días).",
        specificFeedback: "Tailoring y gestión preventiva a nivel Senior/Staff.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Decisión de Riesgo] Un riesgo de fuga de datos tiene probabilidad del 2% pero impacto regulatorio de USD 2,000,000 (`EMV = $40,000`). Alguien propone 'Aceptarlo pasivamente' porque 2% es bajo. ¿Por qué es un error?",
        hint: "Riesgos catastróficos de cola baja probabilidad / alto impacto.",
        hiddenSolution:
          "Aunque la probabilidad sea 2%, el impacto existencial/regulatorio (USD 2M + daño reputacional) no es absorbible; la aceptación pasiva solo sirve para riesgos menores. Debe aplicarse Evitar/Mitigar (controles OWASP, cifrado, auditoría) y Transferir parcialmente (ciberseguro).",
        specificFeedback: "Nunca apliques aceptación pasiva a riesgos de impacto existencial.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo EMV, 5 estrategias y tailoring PMBOK 7.",
      masteryEvaluation: "Diseño de enfoque híbrido y 2 riesgos críticos para integración bancaria (`pmbok-7-value-risk`).",
      certificationSimulation: "Evaluación de riesgo catastrófico de baja probabilidad.",
    },
    consolidation: {
      essentialSummary: [
        "PMBOK 7 prioriza entrega de valor (outcomes) mediante 12 principios, 8 dominios y tailoring (Predictivo/Adaptativo/Híbrido).",
        "Cuantifica riesgos con EMV y asigna siempre estrategia, dueño nominal y trigger temprano.",
      ],
      activeRecallQuestions: [
        "¿Qué cambió fundamentalmente entre PMBOK 6 y PMBOK 7?",
        "¿Cuándo conviene un enfoque Híbrido frente a Adaptativo puro?",
        "¿Por qué un Risk Register sin triggers ni dueños falla?",
      ],
      srsCandidates: [
        {
          front: "PMBOK 7: ¿Cuáles son las 5 estrategias de respuesta ante amenazas y cómo se calcula el EMV?",
          back: "Evitar, Mitigar, Transferir, Escalar y Aceptar. `EMV = Probabilidad (%) × Impacto ($ o días)`.",
        },
      ],
      connectionsToPrevious: [
        "Conecta el empirismo de `pmbok-scrum-empirismo` con las métricas de flujo y stakeholders en `pmbok-flow-metrics-retros`.",
      ],
      suggestedNextLessonId: "pmbok-flow-metrics-retros",
    },
    structuredResources: [
      {
        source: "PMI — PMBOK Guide 7th Edition Overview",
        author: "Project Management Institute (PMI)",
        resourceType: "syllabus",
        authorityLevel: "official_syllabus",
        language: "en/es",
        estimatedMinutes: 30,
        version: "7th Edition",
        validatedAt: "2026-12-30",
        url: "https://www.pmi.org/standards/pmbok",
        associatedActivity: "Revisar los 12 principios y 8 dominios de desempeño.",
        recommendationReason: "Estándar global oficial del PMI.",
      },
      {
        source: "PMI — Risk Management Library",
        author: "PMI",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.pmi.org/learning/library",
        associatedActivity: "Profundizar en análisis cuantitativo EMV y triggers de riesgo.",
        recommendationReason: "Biblioteca técnica oficial de gestión de riesgos.",
      },
    ],
  },

  "pmbok-flow-metrics-retros": {
    learningObjectiveId: "PMBOK-M3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource: "Kanban Guide (ProKanban Flow Metrics) & DORA Four Keys",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Un equipo puede completar 6 historias/semana y aun así hacer esperar 3 semanas a los stakeholders si su WIP está inflado (18 ítems abiertos). La Ley de Little, Work Item Age y retrospectivas con experimentos acotados resuelven cuellos de botella sin contratar más gente.",
      problemItSolves:
        "Reemplaza estimaciones subjetivas y retrospectivas de quejas por métricas objetivas de flujo (WIP, Throughput, Cycle Time p85, Work Item Age) y gestión inteligente de stakeholders.",
      prerequisites: [
        "Empirismo Scrum (`pmbok-scrum-empirismo`) y entrega de valor (`pmbok-7-value-risk`).",
      ],
      expectedCompetencies: [
        "Diagnosticar cuellos de botella aplicando la Ley de Little (`Cycle Time = WIP / Throughput`) y Work Item Age.",
        "Usar percentiles (`p50`/`p85`) de Cycle Time en lugar de promedios para prometer fechas con confianza real.",
        "Gestionar stakeholders con la matriz Poder × Interés y facilitar retrospectivas con 1–2 experimentos medibles.",
      ],
    },
    foundations: {
      formalDefinition:
        "La gestión basada en flujo mide cuatro variables objetivas (WIP, Throughput, Cycle Time y Work Item Age) gobernadas por la Ley de Little para optimizar la previsibilidad y velocidad de entrega de valor.",
      pedagogicalExplanation:
        "Si una autopista tiene demasiados autos al mismo tiempo (WIP = 18), todos avanzan a paso de tortuga aunque salgan 6 autos por semana: cada auto tarda 3 semanas en cruzar (`18 / 6 = 3`). Si regulas el semáforo de entrada para mantener solo 8 autos en la vía (límite WIP), el tiempo de cruce cae a la mitad sin construir nuevos carriles.",
      analogyOrMentalModel:
        "Work Item Age = cronómetro encendido sobre cada plato en la cocina: te avisa qué pedido lleva demasiado tiempo antes de que el cliente reclame.",
      corePrinciples: [
        "Ley de Little: `Cycle Time promedio = WIP / Throughput`. Reducir WIP reduce Cycle Time sin horas extra.",
        "Work Item Age es el indicador temprano en la Daily; Cycle Time p85 sirve para pronósticos confiables (nunca uses solo promedio).",
        "Matriz Poder × Interés evita saturar a ejecutivos o descuidar aliados clave.",
        "Retrospectiva accionable = máx 1–2 experimentos con Acción + Dueño + Fecha + Métrica de verificación.",
      ],
      bilingualTerminology: [
        {
          en: "WIP (Work In Progress) & Throughput",
          es: "Trabajo en Progreso y Tasa de Entrega",
          definition:
            "WIP es la cantidad de ítems iniciados sin terminar; Throughput es la cantidad de ítems terminados por unidad de tiempo.",
        },
        {
          en: "Cycle Time (p85) & Work Item Age",
          es: "Tiempo de Ciclo (p85) y Edad del Ítem en Progreso",
          definition:
            "Cycle Time mide inicio → Done en ítems cerrados; Work Item Age mide cuánto lleva abierto un ítem que aún no termina.",
        },
        {
          en: "Power-Interest Stakeholder Matrix",
          es: "Matriz Poder × Interés de Stakeholders",
          definition:
            "Clasificación en 4 cuadrantes para calibrar cadencia y profundidad de comunicación según autoridad e interés real.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Calcula `Cycle Time = WIP / Throughput` para diagnosticar por qué una historia tarda semanas aunque haya buen Throughput.",
        "2. Impón límites WIP explícitos en columnas cuello de botella (ej. `In Review`, `QA`) y revisa los ítems con mayor `Work Item Age` en la Daily.",
        "3. Usa `p50` y `p85` de Cycle Time para prometer fechas con 85% de probabilidad real.",
        "4. Clasifica stakeholders en la Matriz Poder × Interés (Gestionar de cerca, Mantener satisfechos, Mantener informados, Monitorear).",
        "5. En retrospectiva (45 min): muestra datos objetivos (10m) → elige 1 cuello de botella con 5 Porqués (15m) → acuerda 1–2 experimentos con dueño/fecha/métrica (15m) → revisa experimento anterior (5m).",
      ],
      internalMechanisms:
        "Limitar el WIP reduce el cambio de contexto (context switching) y expone bloqueos en Code Review o QA de inmediato en vez de esconderlos abriendo nuevos tickets.",
      formulasOrRules: [
        "Cycle Time promedio = WIP / Throughput  (ej. 18 / 6 = 3 semanas)",
        "Acción Retro = [Experimento] + [Dueño] + [Plazo] + [Métrica de éxito]",
      ],
      conceptRelationships: [
        "Cierra al 100% `pmbok-scrum-master` (3/3 COMPLETE) y comparte la Ley de Little con `sys-d7`.",
      ],
      limitationsAndExceptions: [
        "La Ley de Little asume estabilidad promedio de flujo en la ventana analizada; si las historias tienen tamaños salvajemente distintos, primero estandariza slicing vertical.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "cicd",
        scenario:
          "Throughput = 6 historias/semana pero cada historia tarda 3 semanas en llegar a producción.",
        reasoning:
          "Por la Ley de Little: `WIP = Throughput × Cycle Time = 6 × 3 = 18` ítems abiertos simultáneamente.",
        solution:
          "Imponer límite WIP = 8–9 y revisar `Work Item Age` cada mañana para desbloquear ítems envejecidos, reduciendo Cycle Time de 3 semanas a ~1.5 semanas.",
      },
      {
        level: "intermediate",
        domain: "cicd",
        scenario:
          "Retrospectiva produce 'Mejorar la comunicación entre Dev y QA' sin dueño ni métrica.",
        reasoning:
          "Deseo vago que nadie ejecuta.",
        solution:
          "'Durante 2 sprints, hacer Three Amigos de 10 min antes de mover cualquier historia a In Progress (Dueño: QA Lead). Éxito: reducir bugs devueltos de staging de 9 a <= 3/sprint.'",
      },
      {
        level: "advanced",
        domain: "cicd",
        scenario:
          "Mapa Poder × Interés para un lanzamiento de pagos móviles.",
        reasoning:
          "Ajusta cadencia y profundidad de comunicación por cuadrante.",
        solution:
          "Alto Poder/Alto Interés (VP Producto): demo semanal y Go/No-Go; Alto Poder/Bajo Interés (Legal/Finanzas): resumen ejecutivo BLUF quincenal; Bajo Poder/Alto Interés (Soporte/Beta): release notes; Bajo/Bajo: boletín mensual.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que tener a todos ocupados al 100% en 3 tickets cada uno acelera la entrega.",
        whyItHappens:
          "Confundir eficiencia de recurso (ocupación) con eficiencia de flujo (velocidad de cierre).",
        incorrectExample:
          "Abrir 20 tickets en paralelo para un equipo de 5 personas.",
        correctedExample:
          "Limitar el WIP a ~8 ítems y colaborar en terminar los más antiguos (mayor Work Item Age).",
      },
      {
        mistake: "Salir de una retrospectiva con 10 acciones sin dueño.",
        whyItHappens:
          "Querer resolver todos los problemas a la vez.",
        incorrectExample:
          "Lista larga en Confluence que nadie vuelve a abrir.",
        correctedExample:
          "Elegir máximo 1–2 experimentos acotados en 2 semanas con dueño nominal y métrica verificable.",
      },
    ],
    comparisonOrVisualMarkdown: `| Métrica de Flujo | Qué responde | Cuándo se usa |
| :--- | :--- | :--- |
| **WIP** | ¿Cuántas cosas empezamos sin terminar? | Límite de columnas en tablero |
| **Throughput** | ¿Cuántas terminamos por semana? | Pronóstico de capacidad |
| **Cycle Time (p85)** | ¿Cuánto tarda el 85% de los ítems? | Compromisos realistas de fecha |
| **Work Item Age** | ¿Qué ítem activo lleva demasiado tiempo? | Intervención diaria en Daily Scrum |`,
    practicalApplication: {
      title: "Cálculo de Cycle Time p85 + Experimento de Retrospectiva + Mapa de Stakeholders",
      environmentSetup: "CSV de últimos 15 tickets cerrados + hoja de cálculo.",
      prerequisites: ["Fechas `In Progress` y `Done` de 15 tickets"],
      commandsOrCode: `1. Cycle Time = Done_Date - Start_Date
2. Ordenar ascendente y tomar percentil 85 (ítem #13 de 15)
3. Verificar WIP actual y 2 ítems con mayor Work Item Age`,
      expectedOutputs:
        "Mini-reporte de flujo (WIP, Throughput, Cycle Time p85) + 1 experimento de retrospectiva + tabla Poder × Interés.",
      verificationSteps: [
        "Comprobar que `WIP / Throughput` coincide aproximadamente con el Cycle Time promedio observado.",
      ],
      troubleshooting: [
        "Si un ticket estuvo pausado 2 semanas esperando a un tercero, NO lo saques del Cycle Time: justamente expone el costo real de esa dependencia externa.",
      ],
      deliverables: [
        "Reporte de flujo + 1 acción de retrospectiva verificable + mapa de 4 stakeholders.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Si tu equipo tiene `WIP = 18` y `Throughput = 6 ítems/semana`, ¿cuál es su Cycle Time promedio y qué pasa si bajas el WIP a 9 manteniendo el Throughput?",
        hint: "Aplica `Cycle Time = WIP / Throughput`.",
        hiddenSolution:
          "Actual: `18 / 6 = 3 semanas`. Bajando WIP a 9: `9 / 6 = 1.5 semanas` (se reduce el tiempo de entrega a la mitad sin agregar personal).",
        specificFeedback: "Limitar el WIP es la palanca más rápida para acelerar entregas.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué debes usar el percentil `p85` de Cycle Time en lugar del promedio para dar fechas a stakeholders?",
        hint: "Los tiempos de entrega tienen cola larga hacia la derecha.",
        hiddenSolution:
          "El promedio es distorsionado por valores extremos y solo da ~50% de probabilidad de cumplir; el `p85` permite prometer plazos con 85% de confianza histórica real.",
        specificFeedback: "Mejora drásticamente la confianza con producto y negocio.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tu equipo entrega 6 historias/semana pero cada historia tarda 3 semanas desde inicio hasta producción. Diagnostica con Ley de Little y Work Item Age y diseña la acción exacta para la retrospectiva.",
        hint: "Deduce el WIP (~18) y propone límite WIP + seguimiento diario de edad.",
        hiddenSolution:
          "Diagnóstico: por Ley de Little, `WIP ≈ 18` ítems abiertos simultáneamente (exceso de trabajo paralelo y colas en Review/QA). Acción de retrospectiva: 'Durante 2 sprints fijar límite WIP = 8 (máx 2 en Code Review) y revisar los 2 ítems con mayor Work Item Age al inicio de cada Daily (Dueño: Scrum Master + Tech Lead). Éxito: bajar Cycle Time p85 de 21 días a <= 12 días.'",
        specificFeedback: "Diagnóstico matemático + experimento medible y acotado.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Gestión de Stakeholders] Legal tiene Alto Poder de bloqueo pero Bajo Interés diario en tecnología. ¿En qué cuadrante está y qué cadencia de comunicación aplicas?",
        hint: "Alto Poder + Bajo Interés = Mantener satisfechos.",
        hiddenSolution:
          "Cuadrante 'Mantener satisfechos': no invitarlos a Dailies ni abrumarlos con detalles técnicos; enviarles un resumen ejecutivo BLUF en hitos clave (privacidad, términos, fechas de corte) con antelación suficiente para evitar bloqueos sorpresa.",
        specificFeedback: "Comunicación calibrada al cuadrante evita fricción y sorpresas.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo Ley de Little y uso de p85 vs. promedio.",
      masteryEvaluation: "Diagnóstico de 6 historias/sem con 3 semanas de espera (`pmbok-flow-metrics-retros`).",
      certificationSimulation: "Estrategia de comunicación para stakeholder Alto Poder / Bajo Interés.",
    },
    consolidation: {
      essentialSummary: [
        "Usa las 4 métricas de flujo (WIP, Throughput, Cycle Time p85, Work Item Age) y la Ley de Little para reducir tiempos sin horas extra.",
        "Alinea stakeholders con Poder × Interés y convierte retrospectivas en 1–2 experimentos con dueño y métrica.",
      ],
      activeRecallQuestions: [
        "¿Qué fórmula relaciona Cycle Time, WIP y Throughput?",
        "¿Por qué Work Item Age es la métrica más accionable durante la Daily?",
        "¿Qué 4 elementos debe tener toda acción de retrospectiva?",
      ],
      srsCandidates: [
        {
          front: "Flujo Ágil / Kanban: ¿Cuál es la Ley de Little y cuál es la palanca más rápida para bajar Cycle Time?",
          back: "`Cycle Time = WIP / Throughput`. Reducir el WIP (limitar trabajo en progreso) recorta el Cycle Time sin contratar más personas.",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `pmbok-scrum-master` (3/3 COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "Kanban Guide (ProKanban — Flow Metrics)",
        author: "ProKanban",
        resourceType: "syllabus",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://kanbanguides.org/english/",
        associatedActivity: "Revisar definiciones exactas de WIP, Throughput, Cycle Time y Work Item Age.",
        recommendationReason: "Guía oficial estándar de métricas de flujo.",
      },
      {
        source: "DORA — Software Delivery Metrics (Four Keys)",
        author: "Google Cloud / DORA",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://dora.dev/guides/dora-metrics-four-keys/",
        associatedActivity: "Conectar métricas de flujo de equipo con Lead Time, Deployment Frequency y CFR.",
        recommendationReason: "Estándar empírico de la industria en desempeño de ingeniería.",
      },
    ],
  },

  "neg-m1-salary-batna": {
    learningObjectiveId: "NEG-M1-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Harvard Program on Negotiation (BATNA / ZOPA) & Tech Compensation Standards",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Una sola negociación salarial bien preparada (USD o COP) puede generar un incremento equivalente a años de ahorro adicional; improvisar en la primera llamada suele anclarte por debajo del mercado durante todo tu ciclo en la empresa.",
      problemItSolves:
        "Sustituye el miedo a negociar y las justificaciones personales por BATNA sólido, anclaje con datos de mercado y negociación de paquete total.",
      prerequisites: [
        "Conocimiento básico de tu rol objetivo y referencias de mercado.",
      ],
      expectedCompetencies: [
        "Definir BATNA, Precio de Reserva y ZOPA antes de sentarse a negociar.",
        "Manejar la pregunta de expectativa salarial en screening sin revelar salario actual ni anclarse bajo.",
        "Negociar palancas de compensación total (sign-on bonus, revisión a 6 meses con KPIs, PTO, estipendio) cuando el base llega al tope.",
      ],
    },
    foundations: {
      formalDefinition:
        "La negociación basada en intereses combina preparación estructural (BATNA, Precio de Reserva y ZOPA), anclaje sustentado en benchmarks objetivos y expansión del valor mediante palancas de compensación total.",
      pedagogicalExplanation:
        "Si vas a comprar un auto y solo tienes una opción, aceptas cualquier precio. Si ya tienes otro auto excelente esperando (tu **BATNA**), negocias con calma y sin desesperación. Además, cuando el vendedor dice 'no puedo bajar más el precio base', aún puedes negociar mantenimiento gratis, seguro o bono de entrega (paquete total).",
      analogyOrMentalModel:
        "BATNA = tu red de seguridad real; cuanto más fuerte es tu plan B, más serena y efectiva es tu negociación.",
      corePrinciples: [
        "Tu poder en la mesa es proporcional a tu BATNA (empleo estable, otra oferta, fondo de emergencia).",
        "Nunca aceptes en vivo por teléfono ni uses tu salario actual o tus gastos personales como argumento.",
        "En screening busca primero la banda presupuestada; si anclas, da un rango cuyo piso te haga genuinamente feliz.",
        "Si el salario base tiene tope, negocia compensación total: sign-on bonus, revisión formal a 6 meses por escrito, PTO y presupuesto de formación.",
      ],
      bilingualTerminology: [
        {
          en: "BATNA (Best Alternative to a Negotiated Agreement)",
          es: "Mejor Alternativa a un Acuerdo Negociado",
          definition:
            "Tu mejor plan B real si decides retirarte de la mesa sin firmar.",
        },
        {
          en: "ZOPA (Zone of Possible Agreement)",
          es: "Zona de Posible Acuerdo",
          definition:
            "Rango donde tu precio de reserva mínimo se solapa con el máximo presupuestado por la empresa.",
        },
        {
          en: "Anchoring Bias",
          es: "Sesgo de Anclaje",
          definition:
            "Tendencia cognitiva por la cual el primer número creíble puesto sobre la mesa condiciona toda la negociación posterior.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Investiga 3 benchmarks reales (Levels.fyi, Glassdoor, colegas) y fija: Ancla ideal, Objetivo realista y Precio de Reserva.",
        "2. En screening, pregunta primero: 'Para asegurar alineación, ¿cuál es la banda presupuestada para este rol?'. Si insisten, da un rango de mercado vinculado a compensación total.",
        "3. Al recibir oferta, agradece con entusiasmo y pide 24–48h para revisarla por escrito.",
        "4. Redacta contraoferta colaborativa: entusiasmo genuino + anclaje respaldado por impacto técnico + señal de cierre rápido.",
        "5. Si el base está cerrado (ej. tope $4,700 vs. meta $5,200), abre palancas de paquete total: sign-on bonus, revisión a 6 meses atada a 2–3 KPIs escritos, PTO pago y presupuesto de certificaciones/equipo.",
      ],
      internalMechanisms:
        "Justificar con 'subió mi arriendo' traslada la conversación a tu economía personal (donde la empresa no tiene incentivo); justificar con valor de mercado e impacto medible convierte el salario en inversión rentable.",
      formulasOrRules: [
        "Compensación Total = Base + Sign-On + Bono/Equity + PTO Pago + Estipendios + Revisión Escrita 6m",
      ],
      conceptRelationships: [
        "Se potencia con Empatía Táctica (`neg-m2-tactical-empathy`) y se evalúa con Pre-Mortem (`neg-m3-decisions-biases`).",
      ],
      limitationsAndExceptions: [
        "Nunca inventes una oferta competidora falsa (bluff): si te piden probarla o retiran la oferta, pierdes credibilidad y quemás la relación.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "En screening inicial el recruiter pregunta: '¿Cuál es tu expectativa salarial exacta?'",
        reasoning:
          "Primero busca información de la banda; si debe anclar, ancla con criterio de mercado.",
        solution:
          "'Estoy muy entusiasmado con el rol. Para asegurar alineación, ¿podrías compartirme la banda presupuestada? [Si insisten:] Según referencias de mercado para Senior QA remoto y este alcance, apunto a USD 5,500–6,500 en compensación total, flexible según estructura de beneficios.'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Oferta de USD 4,800/mes con meta de USD 5,500 y empleo actual estable (BATNA sólida).",
        reasoning:
          "Contraoferta escrita colaborativa que une entusiasmo, impacto y cierre rápido.",
        solution:
          "'Muchas gracias por la oferta; estoy muy motivado con el reto de escalar la plataforma móvil. Revisando el alcance —liderar arquitectura QA y reducir regresiones— y referencias de mercado, ¿hay margen para llegar a USD 5,500? Si nos acercamos a ese número, firmo esta misma semana.'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Te ofrecen USD 4,500/mes como contractor (objetivo USD 5,200) y el recruiter dice que el base cierra en USD 4,700.",
        reasoning:
          "Acepta la restricción del base y expande el pastel con compensación total + revisión contractual.",
        solution:
          "'Agradezco el esfuerzo por llevar el base al tope de USD 4,700. Si ese es el límite de la banda actual, ¿podríamos cerrar la brecha combinando USD 4,700 base + un sign-on bonus de USD 3,000 + 15 días de PTO pagos + una revisión salarial formal al mes 6 hacia USD 5,200 atada a 2 entregables medibles por escrito? Con eso firmo mañana mismo.'",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que negociar respetuosamente hará que te retiren la oferta.",
        whyItHappens:
          "Miedo emocional y falta de práctica.",
        incorrectExample:
          "Aceptar la primera oferta en la llamada por temor a incomodar.",
        correctedExample:
          "Las empresas serias esperan negociación profesional basada en datos; una contraoferta colaborativa proyecta criterio senior.",
      },
      {
        mistake: "Revelar tu salario actual bajo para 'ser transparente'.",
        whyItHappens:
          "Se asume que el salario previo define tu valor actual.",
        incorrectExample:
          "'Ahora gano $3,000, así que con $3,500 estaría bien' cuando la banda es $5,000–$6,000.",
        correctedExample:
          "Enfocar la conversación en el valor de mercado del nuevo rol y el alcance de impacto.",
      },
    ],
    comparisonOrVisualMarkdown: `| Elemento | Enfoque Improvisado | Enfoque Harvard / BATNA |
| :--- | :--- | :--- |
| **Screening** | Revela salario actual bajo | Pide banda primero; ancla en rango de mercado |
| **Argumento** | "Subieron mis gastos personales" | Impacto medible + benchmarks (Levels.fyi) |
| **Tope de Base** | Acepta o se retira bruscamente | Negocia paquete total (Sign-on, 6m review escrita, PTO) |`,
    practicalApplication: {
      title: "Hoja BATNA Personal + 2 Plantillas de Negociación Salarial",
      environmentSetup: "Documento de 1 página + consulta en Levels.fyi.",
      prerequisites: ["3 referencias salariales reales (COP y USD) para tu rol"],
      commandsOrCode: `Hoja BATNA:
- Ancla ideal: $___ | Objetivo: $___ | Reserva (walk-away): $___
- BATNA actual + 3 acciones para fortalecerla en 60 días
- 3 palancas no salariales de respaldo (Sign-on, 6m KPI review, PTO/Formación)`,
      expectedOutputs:
        "Hoja BATNA completa + guion de screening + correo de contraoferta listos para usar.",
      verificationSteps: [
        "Confirmar que ninguna plantilla menciona salario actual ni necesidades personales.",
      ],
      troubleshooting: [
        "Si sientes ansiedad al enviar la contraoferta, recuerda que tu fondo de emergencia de 6 meses y entrevistas paralelas son parte real de tu BATNA.",
      ],
      deliverables: [
        "Hoja BATNA de 1 página + 2 guiones listos.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Define BATNA, Precio de Reserva y ZOPA con un ejemplo salarial concreto.",
        hint: "Plan B, piso mínimo y zona de cruce.",
        hiddenSolution:
          "BATNA: empleo actual en $4,600. Precio de Reserva: $5,000 mínimos para cambiar. Si la empresa tiene presupuesto hasta $5,600, la ZOPA es [$5,000 – $5,600].",
        specificFeedback: "Sin estos 3 números claros, negocias a ciegas.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Nombra 4 palancas de compensación total que puedes negociar cuando el salario base alcanzó el tope de la banda.",
        hint: "Piensa en efectivo inicial, tiempo libre, crecimiento escrito y beneficios.",
        hiddenSolution:
          "1) Sign-on bonus, 2) Revisión salarial escrita a 6 meses atada a entregables medibles, 3) Días de PTO pagos adicionales, 4) Presupuesto anual de certificaciones/formación o estipendio de equipo/home office.",
        specificFeedback: "Expande el valor sin obligar al recruiter a romper la banda base.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Te ofrecen USD 4,500/mes como contractor (meta USD 5,200) y el base cierra en USD 4,700. Redacta tu contraoferta completa maximizando compensación total sin quemar la relación.",
        hint: "Valida el esfuerzo en $4,700 + paquete total + señal de cierre.",
        hiddenSolution:
          "'Agradezco mucho el ajuste al tope de USD 4,700 y estoy entusiasmado por sumarme al equipo. Para cerrar la brecha frente a mi objetivo de USD 5,200 respetando el tope base, propongo: USD 4,700 base + USD 3,000 sign-on bonus + 15 días de PTO pagos + revisión escrita al mes 6 hacia USD 5,200 vinculada a 2 objetivos claros de impacto. Si podemos estructurarlo así, estoy listo para firmar esta misma semana.'",
        specificFeedback: "Firme, colaborativo y orientado a cierre.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Presión de Cierre] Un recruiter te llama con una 'oferta explosiva' que vence hoy a las 5 PM para presionarte a aceptar sin negociar. ¿Cómo respondes?",
        hint: "Mantén calma, reafirma interés y pide 24–48h para revisar el contrato escrito.",
        hiddenSolution:
          "'Estoy muy entusiasmado con la oportunidad y quiero tomar esta decisión con responsabilidad. Para revisar los detalles del contrato y responderles con seguridad, necesito hasta mañana a las 5 PM. ¿Podemos confirmar ese margen?' (Si una empresa te niega 24h razonables, es una señal fuerte de alerta cultural).",
        specificFeedback: "Nunca tomes decisiones Tipo 1 bajo presión artificial de 2 horas.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "BATNA/ZOPA y palancas de compensación total.",
      masteryEvaluation: "Contraoferta completa con tope base en USD 4,700 (`neg-m1-salary-batna`).",
      certificationSimulation: "Manejo sereno de una oferta explosiva con plazo artificial.",
    },
    consolidation: {
      essentialSummary: [
        "Define BATNA, Precio de Reserva y ZOPA antes de hablar de dinero.",
        "Ancla con benchmarks de mercado e impacto, nunca con salario actual ni gastos personales.",
        "Cuando el base llega al tope, negocia compensación total (sign-on, revisión escrita 6m, PTO, formación).",
      ],
      activeRecallQuestions: [
        "¿Por qué tu poder de negociación depende directamente de tu BATNA?",
        "¿Qué debes responder cuando te piden expectativa salarial en la primera llamada?",
        "¿Por qué nunca debes aceptar una oferta en vivo por teléfono?",
      ],
      srsCandidates: [
        {
          front: "Negociación Salarial: ¿Qué palancas negocias si el salario base llegó al tope de banda?",
          back: "Sign-on bonus, revisión salarial escrita a 6 meses atada a KPIs medibles, días de PTO pagos y presupuesto de formación/equipo.",
        },
      ],
      connectionsToPrevious: [
        "Abre `negotiation-influence` y se potencia con Empatía Táctica en `neg-m2-tactical-empathy`.",
      ],
      suggestedNextLessonId: "neg-m2-tactical-empathy",
    },
    structuredResources: [
      {
        source: "Harvard Program on Negotiation — BATNA Basics",
        author: "Harvard Law School PON",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.pon.harvard.edu/tag/batna/",
        associatedActivity: "Estudiar cálculo y fortalecimiento sistemático de BATNA y ZOPA.",
        recommendationReason: "Referencia académica y práctica líder en negociación.",
      },
      {
        source: "Levels.fyi — Tech Compensation Benchmarks",
        author: "Levels.fyi",
        resourceType: "tool",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.levels.fyi/",
        associatedActivity: "Consultar bandas verificadas de compensación total por nivel y geografía.",
        recommendationReason: "Fuente de datos reales más confiable para benchmarks tech.",
      },
    ],
  },

  "neg-m2-tactical-empathy": {
    learningObjectiveId: "NEG-M2-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Harvard PON Active Listening & Chris Voss Tactical Empathy Framework",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Cuando un jefe dice 'no hay presupuesto' o un cliente exige trabajo gratis fuera del contrato, discutir de frente activa la defensividad. La Empatía Táctica descubre las restricciones reales y convierte al adversario en co-autor de la solución.",
      problemItSolves:
        "Reemplaza discusiones estériles y preguntas acusatorias ('¿por qué?') por Mirroring, Labeling, Auditoría de Acusaciones y Preguntas Calibradas.",
      prerequisites: [
        "Conceptos de negociación basada en intereses (`neg-m1-salary-batna`).",
      ],
      expectedCompetencies: [
        "Aplicar Mirroring (espejo de 1–3 palabras + silencio 3s) y Labeling ('Parece que...', 'Suena a que...').",
        "Formular Preguntas Calibradas con '¿Cómo...?' y '¿Qué...?' que trasladen el problema a resolución conjunta.",
        "Usar Auditoría de Acusaciones y buscar el 'Tienes razón' (That's right) antes de proponer tu salida.",
      ],
    },
    foundations: {
      formalDefinition:
        "La Empatía Táctica es la comprensión y verbalización precisa de la perspectiva, emociones y restricciones de la contraparte —sin implicar acuerdo ni cesión— para desactivar resistencias y descubrir información oculta.",
      pedagogicalExplanation:
        "Cuando alguien se siente incomprendido, se atrinchera en un 'no'. Si primero nombras exactamente su presión ('Parece que finanzas cerró el presupuesto este trimestre y tienes poco margen') y luego le preguntas '¿Cómo podríamos estructurar un plan para el próximo ciclo?', dejas de ser el problema y te vuelves su aliado para resolverlo.",
      analogyOrMentalModel:
        "Pregunta calibrada con 'Cómo/Qué' = entregarle el volante con tu mapa: la otra persona se siente en control mientras resuelve tu restricción.",
      corePrinciples: [
        "Empatía táctica ≠ estar de acuerdo ni ceder.",
        "Mirroring (últimas 1–3 palabras + pausa 3s) extrae información oculta sin interrogar.",
        "Labeling ('Parece que...', 'Suena a que...') neutraliza emociones negativas antes de negociar.",
        "Preguntas Calibradas ('¿Cómo...?', '¿Qué...?') reemplazan al '¿Por qué?' acusatorio; busca el 'Tienes razón', no un 'Sí' falso.",
      ],
      bilingualTerminology: [
        {
          en: "Mirroring & Labeling",
          es: "Espejo y Etiquetado Emocional",
          definition:
            "Repetir 1–3 palabras clave en tono curioso y nombrar con fórmulas neutrales la preocupación percibida del otro.",
        },
        {
          en: "Calibrated Questions",
          es: "Preguntas Calibradas",
          definition:
            "Preguntas abiertas iniciadas con 'Cómo' o 'Qué' que invitan a la contraparte a resolver una restricción conjunta.",
        },
        {
          en: "Accusation Audit",
          es: "Auditoría de Acusaciones",
          definition:
            "Nombrar proactivamente los posibles temores o críticas del otro al inicio para desarmarlos antes de que crezcan.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Abre conversaciones delicadas con una **Auditoría de Acusaciones** breve de 1–2 frases ('Probablemente sientas que hablar de alcance ahora agrega presión...').",
        "2. Escucha y aplica **Mirroring** sobre la frase clave + silencio de 3 segundos.",
        "3. Nombra la restricción oculta con **Labeling** ('Parece que hay un compromiso fuerte con dirección para este viernes...').",
        "4. Espera la confirmación genuina ('Exacto, tienes razón').",
        "5. Lanza una **Pregunta Calibrada** que proteja tus límites ('¿Cómo podríamos cubrir ese alcance extra sin comprometer las entregas ya acordadas en el contrato, o qué ítem actual preferirías mover para darle espacio?').",
      ],
      internalMechanisms:
        "Etiquetar una emoción negativa reduce la actividad de la amígdala (affect labeling), moviendo a la contraparte del modo defensa/ataque al modo resolución analítica.",
      formulasOrRules: [
        "Secuencia Táctica = Accusation Audit -> Mirroring(3s silencio) -> Labeling -> 'That's right' -> Calibrated Question ('¿Cómo/Qué...?')",
      ],
      conceptRelationships: [
        "Refuerza el manejo de objeciones de `ora-m3` y protege los acuerdos de `neg-m1-salary-batna`.",
      ],
      limitationsAndExceptions: [
        "Evita frases mecánicas como 'Lo que yo escucho es...' o repetir como loro en cada oración; usa tono genuino, calmado y pausado.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Manager: 'Hiciste un gran año, pero finanzas congeló presupuestos.'",
        reasoning:
          "Convierte al manager de adversario en aliado para navegar finanzas.",
        solution:
          "'Suena a que tienes presión fuerte de finanzas este trimestre y poco margen en el presupuesto actual. ¿Cómo podríamos diseñar un plan a 6 meses con metas claras de impacto que te facilite defender mi ajuste en el próximo ciclo, o qué palancas no salariales sí están disponibles hoy?'",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "PM exige: 'Necesitamos las 5 features para el viernes sin excepción.'",
        reasoning:
          "Hace visible el trade-off sin sonar negativo ni rígido.",
        solution:
          "'¿Las 5 para el viernes? [pausa 3s] Parece que hay un compromiso importante con el cliente. Con el equipo actual podemos entregar 2 con calidad de producción o las 5 con alto riesgo en checkout. ¿Qué combinación protege mejor el objetivo del cliente?'",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Cliente B2B pide trabajo fuera de contrato 'como favor rápido' insinuando no renovar si te niegas.",
        reasoning:
          "Protege límites contractuales sin confrontación usando Labeling + Pregunta Calibrada.",
        solution:
          "'Parece que esta nueva funcionalidad es urgente para tu equipo y que te preocupa llegar a tiempo al lanzamiento. Quiero ayudarte a que salga bien, y al mismo tiempo mantener intacta la calidad de las entregas ya comprometidas. ¿Cómo prefieres que lo manejemos: lo incluimos mediante un add-on acotado de alcance o intercambiamos una de las tareas actuales del sprint para mantener el presupuesto y la fecha?'",
      },
    ],
    misconceptions: [
      {
        mistake: "Preguntar '¿Por qué no tienes presupuesto?' o '¿Por qué quieres eso para el viernes?'.",
        whyItHappens:
          "Buscamos razones lógicas sin notar el efecto emocional de la palabra 'por qué'.",
        incorrectExample:
          "'¿Por qué me pides trabajo fuera del contrato si ya firmamos?'",
        correctedExample:
          "Reemplazar '¿Por qué?' por '¿Qué objetivo clave buscas resolver con este cambio?' o '¿Cómo prefieres que prioricemos esto dentro del contrato?'.",
      },
      {
        mistake: "Confundir un 'Sí' rápido y cortés con un acuerdo real.",
        whyItHappens:
          "El 'sí' superficial suele ser una forma de terminar la llamada rápido.",
        incorrectExample:
          "Dar por cerrado un compromiso porque el otro dijo 'sí, claro, lo revisamos'.",
        correctedExample:
          "Buscar el 'Tienes razón' (resumen exacto) y confirmar el cómo ('¿Cómo aseguramos que esto avance el martes?').",
      },
    ],
    comparisonOrVisualMarkdown: `| Herramienta | Fórmula | Efecto Psicológico |
| :--- | :--- | :--- |
| **Mirroring** | Repetir 1–3 palabras clave + silencio 3s | Invita al otro a revelar su motivación real |
| **Labeling** | "Parece que..." / "Suena a que..." | Reduce defensividad y valida perspectiva |
| **Accusation Audit** | Nombrar objeciones posibles al inicio | Desarma críticas antes de que escalen |
| **Calibrated Question** | "¿Cómo podríamos...?" / "¿Qué tendría que pasar...?" | Convierte al otro en co-diseñador de tu límite |`,
    practicalApplication: {
      title: "Guion de Conversación Difícil con Accusation Audit, Labeling y Preguntas Calibradas",
      environmentSetup: "Hoja de 1 página + grabador de voz (60s).",
      prerequisites: ["1 conversación difícil real pendiente"],
      commandsOrCode: `1. Accusation Audit (2 frases)
2. 2 Labels ("Parece que...", "Suena a que...")
3. 2 Preguntas Calibradas ("¿Cómo...?", "¿Qué...?")`,
      expectedOutputs:
        "Guion táctico listo + lectura grabada en tono sereno y pausado.",
      verificationSteps: [
        "Verificar 0 preguntas iniciadas con '¿Por qué?' y tono libre de sarcasmo o defensividad.",
      ],
      troubleshooting: [
        "Después de lanzar un Label o un Mirror, cuenta mentalmente 3 segundos completos en silencio: si rompes el silencio antes, pierdes el efecto.",
      ],
      deliverables: [
        "Guion táctico de 1 página + grabación de práctica.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Convierte esta pregunta defensiva en una Pregunta Calibrada: '¿Por qué no pueden subir mi salario este año?'",
        hint: "Empieza con '¿Qué...?' o '¿Cómo...?' orientado a futuro.",
        hiddenSolution:
          "'¿Qué resultados concretos tendrían que ocurrir en los próximos 6 meses para justificar este ajuste salarial?'",
        specificFeedback: "Transforma un reclamo en una hoja de ruta negociable.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Redacta una Auditoría de Acusaciones de 2 frases antes de pedir una reducción de alcance a un stakeholder estresado.",
        hint: "Nombra lo peor que el stakeholder podría pensar de ti al escucharte.",
        hiddenSolution:
          "'Probablemente sientas que proponer ajustar el alcance a mitad de sprint complica tu compromiso con dirección y te haga dudar de si llegaremos a tiempo. Precisamente porque quiero proteger la fecha de lanzamiento, te traigo dos opciones claras.'",
        specificFeedback: "Desactiva la hostilidad antes de presentar la propuesta.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Un cliente B2B pide trabajo fuera de contrato 'como favor rápido' insinuando no renovar. Redacta tu respuesta con Labeling + Pregunta Calibrada protegiendo límites y relación.",
        hint: "Nombra su urgencia + ofrece opciones (add-on o intercambio de alcance).",
        hiddenSolution:
          "'Parece que este ajuste es crítico para tu presentación y te preocupa llegar corto de tiempo. Quiero que el lanzamiento sea un éxito sin poner en riesgo los entregables ya acordados. ¿Cómo prefieres estructurarlo: lo cotizamos como un add-on rápido esta semana o intercambiamos una de las tareas actuales del sprint para mantener presupuesto y fecha?'",
        specificFeedback: "Mantiene firmeza contractual con absoluta colaboración.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Resolución de Conflicto] En una negociación salarial el recruiter dice secamente 'Es lo máximo que podemos pagar'. ¿Cómo aplicas Mirroring + Pregunta Calibrada sin ceder de inmediato?",
        hint: "Espejo breve + silencio + pregunta orientada a paquete total.",
        hiddenSolution:
          "'¿Lo máximo que pueden pagar? [silencio 3s — esperar si amplía información]. Parece que la banda salarial base está muy ajustada este trimestre. ¿Cómo podríamos cerrar la brecha usando otras palancas del paquete, como un bono de firma o revisión formal a 6 meses?'",
        specificFeedback: "Mantiene la puerta abierta donde otros se habrían rendido.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Transformación de '¿Por qué?' a Preguntas Calibradas y Accusation Audit.",
      masteryEvaluation: "Respuesta táctica al cliente B2B pidiendo trabajo fuera de contrato (`neg-m2-tactical-empathy`).",
      certificationSimulation: "Desbloqueo de un 'es lo máximo que podemos pagar' con Mirroring + Calibrated Question.",
    },
    consolidation: {
      essentialSummary: [
        "Usa Accusation Audit, Mirroring (con silencio de 3s), Labeling y Preguntas Calibradas ('¿Cómo/Qué?') para desactivar defensividad.",
        "Evita '¿Por qué?' acusatorios y busca el 'Tienes razón' genuino antes de proponer opciones.",
      ],
      activeRecallQuestions: [
        "¿Por qué la Empatía Táctica NO significa ceder ante la otra parte?",
        "¿Qué ocurre si rompes el silencio inmediatamente después de hacer un Mirror?",
        "¿Qué diferencia hay entre un 'Sí' falso y un 'Tienes razón'?",
      ],
      srsCandidates: [
        {
          front: "Empatía Táctica: ¿Qué 3 herramientas verbales desactivan defensividad sin ceder en tus límites?",
          back: "1) Mirroring (repetir 1–3 palabras + silencio 3s), 2) Labeling ('Parece que...'), 3) Preguntas Calibradas ('¿Cómo/Qué...?').",
        },
      ],
      connectionsToPrevious: [
        "Complementa la negociación salarial (`neg-m1-salary-batna`) y prepara la toma de decisiones sin sesgos en `neg-m3-decisions-biases`.",
      ],
      suggestedNextLessonId: "neg-m3-decisions-biases",
    },
    structuredResources: [
      {
        source: "Harvard Program on Negotiation — Active Listening",
        author: "Harvard Law School PON",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.pon.harvard.edu/daily/conflict-resolution/active-listening-in-negotiation/",
        associatedActivity: "Revisar técnicas de escucha activa y descubrimiento de intereses subyacentes.",
        recommendationReason: "Fuente rigurosa en escucha estratégica de negociación.",
      },
      {
        source: "The Black Swan Group — Tactical Empathy Concepts",
        author: "Chris Voss / Black Swan Group",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.blackswanltd.com/newsletter",
        associatedActivity: "Practicar Labeling, Mirroring y Accusation Audits en escenarios reales.",
        recommendationReason: "Origen práctico de las herramientas de Empatía Táctica.",
      },
    ],
  },

  "neg-m3-decisions-biases": {
    learningObjectiveId: "NEG-M3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Gary Klein Project Premortem (HBR) & Farnam Street Decision Models",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Muchos profesionales pierden años en empleos estancados o frameworks rotos por falacia del costo hundido y sesgo del statu quo, o se paralizan analizando decisiones reversibles como si fueran permanentes.",
      problemItSolves:
        "Aplica el marco Tipo 1 vs. Tipo 2, el análisis Pre-Mortem y el Decision Journal para tomar decisiones de carrera, finanzas y arquitectura con claridad y menos sesgos.",
      prerequisites: [
        "Criterio básico de evaluación de trade-offs (`neg-m1-salary-batna`).",
      ],
      expectedCompetencies: [
        "Clasificar decisiones en Tipo 1 (irreversibles) y Tipo 2 (reversibles) asignando velocidad y rigor acordes.",
        "Ejecutar un Pre-Mortem de 15 minutos antes de compromisos mayores para detectar riesgos ciegos.",
        "Neutralizar los 5 sesgos más caros (costo hundido, confirmación, statu quo, resulting, planning fallacy) y mantener un Decision Journal.",
      ],
    },
    foundations: {
      formalDefinition:
        "La toma de decisiones estructurada distingue reversibilidad (Tipo 1 vs. Tipo 2), aplica prospectiva inversa (Pre-Mortem de Gary Klein) para neutralizar el exceso de optimismo y registra supuestos previos en un Decision Journal para evitar el sesgo retrospectivo.",
      pedagogicalExplanation:
        "Si vas a probar una app nueva de notas (Tipo 2, puerta giratoria), decide en 5 minutos; si no sirve, la desinstalas. Si vas a cambiar de empresa o elegir la base de datos central (Tipo 1, puerta de un solo sentido), haz un **Pre-Mortem**: viaja mentalmente 1 año al futuro, imagina que fue un desastre total y escribe las 5 razones más probables. Eso te muestra peligros que el entusiasmo de hoy no te dejaba ver.",
      analogyOrMentalModel:
        "Pregunta antídoto contra el Costo Hundido: 'Si empezara hoy desde cero, ¿volvería a elegir esto?'",
      corePrinciples: [
        "Tipo 1 (irreversible): análisis profundo, Pre-Mortem y margen de seguridad. Tipo 2 (reversible): decide rápido con ~70% de información.",
        "Pre-Mortem: imaginar el fracaso en 12 meses legitima la crítica y destapa riesgos ocultos.",
        "Los costos pasados ya se fueron: toda decisión racional compara únicamente costos y beneficios futuros.",
        "Decision Journal registra supuestos antes del resultado para aprender del proceso sin caer en *resulting*.",
      ],
      bilingualTerminology: [
        {
          en: "Type 1 vs. Type 2 Decisions",
          es: "Decisiones Irreversibles vs. Reversibles",
          definition:
            "Clasificación que separa compromisos de alto costo de reversión (Tipo 1) de experimentos fácilmente reversibles (Tipo 2).",
        },
        {
          en: "Pre-Mortem Analysis",
          es: "Análisis Pre-Mortem",
          definition:
            "Ejercicio de imaginar que una decisión fracasó rotundamente al cabo de un año para identificar causas raíz y mitigaciones antes de comprometerse.",
        },
        {
          en: "Sunk Cost Fallacy & Status Quo Bias",
          es: "Falacia del Costo Hundido y Sesgo del Statu Quo",
          definition:
            "Persistir en una mala opción por lo ya invertido y sobreestimar el riesgo de cambiar frente al costo silencioso de quedarse quieto.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Clasifica la decisión: si es Tipo 2 (reversible), fija un plazo breve y decide con ~70% de información; si es Tipo 1, activa el protocolo completo.",
        "2. Lista >= 3 alternativas (incluyendo explícitamente 'no hacer nada' con su costo oculto a 2 años).",
        "3. Construye una matriz ponderada con 4 criterios clave que sumen 100%.",
        "4. Ejecuta un **Pre-Mortem** en silencio (5 min): 'Pasó 1 año y esto salió mal; escribe las 5 causas más probables' y define mitigaciones para las 2 más críticas.",
        "5. Registra la entrada en tu **Decision Journal** (contexto, supuestos clave, qué debe ser cierto y fecha de revisión en 6 meses) para evaluar calidad de proceso sin sesgo retrospectivo.",
      ],
      internalMechanisms:
        "Estudios de psicología cognitiva (prospective hindsight) muestran que asumir que un evento ya ocurrió ('imaginemos que fracasó') aumenta en ~30% la capacidad de identificar causas reales frente a preguntar simplemente '¿qué podría salir mal?'.",
      formulasOrRules: [
        "Filtro Sunk Cost: Si empezara hoy desde cero, ¿elegiría esto?",
        "Outside View (anti-Planning Fallacy): ¿Cuánto tardaron proyectos similares en el pasado?",
      ],
      conceptRelationships: [
        "Cierra al 100% `negotiation-influence` (3/3 COMPLETE) y mejora decisiones de arquitectura, finanzas y carrera.",
      ],
      limitationsAndExceptions: [
        "No uses matrices ponderadas para decisiones triviales Tipo 2: sobre-analizar puertas reversibles destruye velocidad operativa.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "general_english",
        scenario:
          "Colega lleva 2 años en un rol estancado pero no busca opciones porque 'ya invertí mucho tiempo construyendo reputación aquí'.",
        reasoning:
          "Actúan dos sesgos: **Falacia del Costo Hundido** (mirar 2 años pasados) y **Sesgo del Statu Quo** (ignorar el costo de quedarse 2 años más estancado).",
        solution:
          "Aplicar filtro 'Si hoy arrancaras de cero, ¿aceptarías este rol?' + Pre-Mortem de 'no hacer nada' en 12 meses + Decision Journal evaluando 3 opciones reales.",
      },
      {
        level: "intermediate",
        domain: "general_english",
        scenario:
          "Elegir entre Startup temprana ($6,000/mes, runway 10m) y empresa consolidada ($5,200/mes, equipo estable).",
        reasoning:
          "Decisión Tipo 1 donde el salario nominal oculta riesgo de continuidad.",
        solution:
          "Pre-Mortem de la Startup: si Serie A se retrasa, hay recorte al mes 8 sin indemnización. Mitigación: exigir transparencia de burn rate/runway y contar con fondo de emergencia de 9 meses antes de aceptar.",
      },
      {
        level: "advanced",
        domain: "automation_appium_playwright",
        scenario:
          "Equipo mantiene un framework E2E propio frágil hace 4 meses y rechaza migrar a Playwright por el esfuerzo invertido.",
        reasoning:
          "Costo hundido puro; el tiempo pasado no vuelve.",
        solution:
          "Comparar únicamente futuro: 12 meses de mantenimiento frágil vs. 3 semanas de migración a Playwright + registro en Decision Journal con revisión a 90 días.",
      },
    ],
    misconceptions: [
      {
        mistake: "Evaluar la calidad de una decisión únicamente por su resultado final (Resulting).",
        whyItHappens:
          "En retrospectiva todo parece obvio.",
        incorrectExample:
          "Concluir que una apuesta imprudente fue 'una gran decisión' solo porque salió bien por suerte.",
        correctedExample:
          "Registrar supuestos y probabilidades en un Decision Journal antes del resultado para auditar la calidad del proceso.",
      },
      {
        mistake: "Tratar decisiones Tipo 2 (reversibles) con comités lentos de Tipo 1.",
        whyItHappens:
          "Aversión al error en organizaciones burocráticas.",
        incorrectExample:
          "Tardar 3 semanas aprobando un cambio reversible de formato de Daily.",
        correctedExample:
          "Decidir rápido con ~70% de información, probar 2 semanas y ajustar con datos.",
      },
    ],
    comparisonOrVisualMarkdown: `| Sesgo Cognitivo | Síntoma Típico | Antídoto Concreto |
| :--- | :--- | :--- |
| **Costo Hundido** | "Ya invertí 2 años aquí, no puedo salir" | "¿Si empezara hoy desde cero, lo elegiría?" |
| **Statu Quo** | "Mejor malo conocido..." | Pre-Mortem explícito de la opción "no hacer nada" |
| **Confirmación** | Solo busca datos que apoyen su gusto | Asignar rol de abogado del diablo |
| **Planning Fallacy** | "Lo terminamos en 1 semana" | **Outside View** (histórico de proyectos similares) |
| **Resulting** | Juzgar proceso solo por suerte del resultado | **Decision Journal** escrito antes del desenlace |`,
    practicalApplication: {
      title: "Entrada de Decision Journal + Matriz Ponderada + Pre-Mortem",
      environmentSetup: "Plantilla de 1 página en Markdown/Notion.",
      prerequisites: ["1 decisión Tipo 1 real pendiente"],
      commandsOrCode: `Decision Journal:
1. Decisión Tipo 1 y fecha de revisión (+6 meses)
2. 3+ Opciones (incluyendo "no hacer nada")
3. Matriz ponderada (4 criterios sumando 100%)
4. Pre-Mortem: 3 causas de fracaso + 2 mitigaciones hoy`,
      expectedOutputs:
        "Entrada de Decision Journal completa lista para revisar en 6 meses.",
      verificationSteps: [
        "Confirmar que incluiste el costo oculto de 'no hacer nada' en la matriz y al menos 2 mitigaciones concretas del Pre-Mortem.",
      ],
      troubleshooting: [
        "Si todas las opciones empatan en tu matriz, ajusta los pesos a tus prioridades reales actuales y elimina criterios secundarios.",
      ],
      deliverables: [
        "Entrada de Decision Journal + matriz ponderada + Pre-Mortem de 1 página.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Clasifica como Tipo 1 o Tipo 2: (a) probar un nuevo linter en un branch, (b) firmar un contrato con cláusula de no competencia de 2 años.",
        hint: "¿Cuál es reversible a bajo costo?",
        hiddenSolution:
          "(a) Tipo 2 (reversible en minutos: decidir rápido); (b) Tipo 1 (irreversible y de alto impacto legal/laboral: requiere análisis profundo y revisión legal).",
        specificFeedback: "Asignar el rigor correcto evita tanto parálisis como imprudencia.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué un Pre-Mortem funciona mejor que preguntar en reunión '¿Alguien ve algún riesgo?'",
        hint: "Piensa en el sesgo de optimismo grupal y en prospective hindsight.",
        hiddenSolution:
          "Cuando un grupo ya eligió un plan, nadie quiere parecer pesimista. Al asumir como hecho que el plan ya fracasó en 12 meses, el Pre-Mortem legitima el pensamiento crítico y descubre causas concretas que el optimismo ocultaba.",
        specificFeedback: "Herramienta de 15 minutos con enorme retorno preventivo.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tu colega lleva 2 años en un rol estancado pero no busca opciones porque 'ya invertí mucho tiempo aquí'. Identifica los 2 sesgos y diseña un ejercicio breve de Pre-Mortem + Decision Journal.",
        hint: "Costo Hundido + Statu Quo.",
        hiddenSolution:
          "Sesgos: Falacia del Costo Hundido y Sesgo del Statu Quo. Ejercicio: 1) Filtro 'Si hoy arrancaras de cero, ¿elegirías este rol?'; 2) Pre-Mortem de 'quedarse 12 meses más sin cambios' (pérdida de valor de mercado, rezago técnico); 3) Decision Journal comparando 3 rutas (negociar promoción con KPIs a 6m, entrevistar activamente, quedarse) con supuestos escritos y fecha de revisión en 90 días.",
        specificFeedback: "Desbloquea decisiones de carrera paralizadas por miedo al cambio.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Estimación de Proyecto] Tu equipo estima que una migración de base de datos tomará 3 semanas porque 'todo el código está limpio'. ¿Qué sesgo opera y qué técnica aplicas para corregir la estimación?",
        hint: "Planning Fallacy + Outside View.",
        hiddenSolution:
          "Opera la **Planning Fallacy** (exceso de confianza basado en el *inside view*). Corrección: aplicar **Outside View** revisando cuánto tardaron las últimas 3 migraciones similares de la empresa/industria (incluyendo pruebas, rollback y sorpresas) para fijar una estimación realista con margen.",
        specificFeedback: "El Outside View es el antídoto más eficaz contra plazos irreales.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Tipo 1 vs. Tipo 2, Pre-Mortem y 5 sesgos cognitivos.",
      masteryEvaluation: "Diagnóstico de sesgos y ejercicio Pre-Mortem + Decision Journal para colega estancado (`neg-m3-decisions-biases`).",
      certificationSimulation: "Corrección de Planning Fallacy usando Outside View.",
    },
    consolidation: {
      essentialSummary: [
        "Decide rápido en puertas Tipo 2 (~70% info) y aplica Pre-Mortem + Decision Journal en puertas Tipo 1.",
        "Neutraliza Costo Hundido, Statu Quo, Confirmación, Planning Fallacy y Resulting con preguntas filtro y Outside View.",
      ],
      activeRecallQuestions: [
        "¿Cuál es la pregunta antídoto contra la falacia del costo hundido?",
        "¿En qué consiste exactamente un análisis Pre-Mortem?",
        "¿Por qué se escribe un Decision Journal ANTES de conocer el resultado?",
      ],
      srsCandidates: [
        {
          front: "Decisiones: ¿Qué diferencia a una Decisión Tipo 1 de una Tipo 2 y cómo se maneja cada una?",
          back: "Tipo 1 = irreversible (alto rigor, Pre-Mortem, Decision Journal); Tipo 2 = reversible (decidir rápido con ~70% de información y ajustar).",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `negotiation-influence` (3/3 COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "Harvard Business Review — Performing a Project Premortem",
        author: "Gary Klein / HBR",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "HBR Classic",
        validatedAt: "2026-12-30",
        url: "https://hbr.org/2007/09/performing-a-project-premortem",
        associatedActivity: "Aplicar el protocolo original de Gary Klein antes de un lanzamiento o decisión de carrera.",
        recommendationReason: "Artículo original que introdujo el Pre-Mortem.",
      },
      {
        source: "Farnam Street — Mental Models & Decision Making",
        author: "Shane Parrish / Farnam Street",
        resourceType: "documentation",
        authorityLevel: "supplementary_third_party",
        language: "en",
        estimatedMinutes: 25,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://fs.blog/mental-models/",
        associatedActivity: "Explorar Decision Journals, inversión y sesgos cognitivos aplicados.",
        recommendationReason: "Compendio práctico de modelos mentales para decisiones claras.",
      },
    ],
  },
};

export const PMBOK_NEGOTIATION_RUBRICS_BY_ID: Record<
  string,
  RubricCriterion[]
> = {
  "pmbok-scrum-empirismo": [
    {
      id: "pmbok-m1-r1",
      label: "Transformación de Daily y protección de Sprint Goal",
      weightPercent: 35,
      passingStandard:
        "Rediseña la Daily <=15m de derecha a izquierda y acuerda protección del Sprint Goal con el PO.",
      source: "The Scrum Guide (2020 Official)",
    },
    {
      id: "pmbok-m1-r2",
      label: "Definition of Done objetiva y reducción de carry-over",
      weightPercent: 35,
      passingStandard:
        "Define criterios verificables de DoD, slicing pequeño y límites WIP contra el 40% de carry-over.",
      source: "Scrum.org — Definition of Done",
    },
    {
      id: "pmbok-m1-r3",
      label: "Métricas de validación no manipulables",
      weightPercent: 30,
      passingStandard:
        "Mide éxito por carry-over, cumplimiento de Sprint Goals y bugs escapados (no Story Points individuales).",
      source: "Empirical Process Control Standards",
    },
  ],
  "pmbok-7-value-risk": [
    {
      id: "pmbok-m2-r1",
      label: "Diseño de enfoque Híbrido (Tailoring PMBOK 7)",
      weightPercent: 40,
      passingStandard:
        "Combina hitos predictivos regulatorios con ejecución adaptativa iterativa para el API cambiante.",
      source: "PMI — PMBOK Guide 7th Edition",
    },
    {
      id: "pmbok-m2-r2",
      label: "Mitigación temprana de 2 riesgos críticos desde semana 1",
      weightPercent: 35,
      passingStandard:
        "Aplica estrategias concretas (contract tests, certificación temprana) antes de que ocurran.",
      source: "PMI Risk Management Standards",
    },
    {
      id: "pmbok-m2-r3",
      label: "Cuantificación (EMV), dueño y disparadores tempranos",
      weightPercent: 25,
      passingStandard:
        "Define triggers observables y responsables nominales evitando un registro estático.",
      source: "PMBOK 7 Uncertainty Performance Domain",
    },
  ],
  "pmbok-flow-metrics-retros": [
    {
      id: "pmbok-m3-r1",
      label: "Diagnóstico con Ley de Little y Work Item Age",
      weightPercent: 40,
      passingStandard:
        "Deduce el exceso de WIP (~18 ítems) que explica 3 semanas de espera con 6 ítems/semana.",
      source: "Kanban Guide (ProKanban Flow Metrics)",
    },
    {
      id: "pmbok-m3-r2",
      label: "Experimento accionable de retrospectiva",
      weightPercent: 35,
      passingStandard:
        "Propone acción concreta con límite WIP, dueño, plazo acotado y métrica verificable (p85).",
      source: "Continuous Improvement & Flow Management",
    },
    {
      id: "pmbok-m3-r3",
      label: "Uso de percentiles y alineación con stakeholders",
      weightPercent: 25,
      passingStandard:
        "Distingue p85 vs. promedio para comunicar plazos confiables a stakeholders.",
      source: "DORA & Flow Predictability",
    },
  ],
  "neg-m1-salary-batna": [
    {
      id: "neg-m1-r1",
      label: "Manejo colaborativo del tope de banda base ($4,700)",
      weightPercent: 30,
      passingStandard:
        "Agradece el esfuerzo manteniendo relación positiva y usa referencias de mercado/impacto.",
      source: "Harvard Program on Negotiation",
    },
    {
      id: "neg-m1-r2",
      label: "Expansión mediante palancas de compensación total",
      weightPercent: 45,
      passingStandard:
        "Propone combinaciones concretas: sign-on bonus, revisión escrita a 6 meses con KPIs, PTO pago o estipendios.",
      source: "Tech Compensation Negotiation Standards",
    },
    {
      id: "neg-m1-r3",
      label: "Señal de cierre claro y protección de BATNA",
      weightPercent: 25,
      passingStandard:
        "Incluye condición clara de firma rápida sin recurrir a amenazas ni gastos personales.",
      source: "Harvard PON — BATNA & ZOPA",
    },
  ],
  "neg-m2-tactical-empathy": [
    {
      id: "neg-m2-r1",
      label: "Uso efectivo de Labeling sin defensividad",
      weightPercent: 35,
      passingStandard:
        "Nombra la urgencia/restricción del cliente con fórmula neutral ('Parece que...') sin confrontar.",
      source: "Tactical Empathy & Harvard PON Active Listening",
    },
    {
      id: "neg-m2-r2",
      label: "Pregunta Calibrada ('¿Cómo...?' / '¿Qué...?')",
      weightPercent: 35,
      passingStandard:
        "Evita '¿Por qué?' y traslada el trade-off al cliente para co-diseñar la salida.",
      source: "Black Swan Group — Calibrated Questions",
    },
    {
      id: "neg-m2-r3",
      label: "Protección firme de límites contractuales y relación",
      weightPercent: 30,
      passingStandard:
        "Ofrece opciones viables (add-on o intercambio de alcance) sin regalar trabajo ni amenazar.",
      source: "B2B Scope Negotiation Practices",
    },
  ],
  "neg-m3-decisions-biases": [
    {
      id: "neg-m3-r1",
      label: "Identificación exacta de los 2 sesgos cognitivos",
      weightPercent: 35,
      passingStandard:
        "Identifica Falacia del Costo Hundido y Sesgo del Statu Quo con sus mecanismos.",
      source: "Cognitive Biases & Farnam Street Mental Models",
    },
    {
      id: "neg-m3-r2",
      label: "Aplicación de Pre-Mortem sobre 'no hacer nada'",
      weightPercent: 35,
      passingStandard:
        "Hace visibles los riesgos de quedarse 12 meses más estancado frente a alternativas.",
      source: "Gary Klein — Performing a Project Premortem (HBR)",
    },
    {
      id: "neg-m3-r3",
      label: "Estructura de Decision Journal con supuestos y fecha de revisión",
      weightPercent: 30,
      passingStandard:
        "Incluye >=3 opciones, criterios objetivos, supuestos escritos y revisión calendarizada.",
      source: "Decision Quality Standards",
    },
  ],
};
