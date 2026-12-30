import type { LearningTrack } from "./types";
import {
  PMBOK_NEGOTIATION_DEEP_BY_ID,
  PMBOK_NEGOTIATION_RUBRICS_BY_ID,
} from "./pmbok-negotiation-deep-content";
import {
  FINANZAS_DERECHO_DEEP_BY_ID,
  FINANZAS_DERECHO_RUBRICS_BY_ID,
} from "./finanzas-derecho-deep-content";
import {
  HEALTH_DEEP_CONTENT_BY_ID,
  HEALTH_RUBRICS_BY_ID,
} from "./health-deep-content";

const CAREER_LIFE_DEEP_BY_ID = {
  ...PMBOK_NEGOTIATION_DEEP_BY_ID,
  ...FINANZAS_DERECHO_DEEP_BY_ID,
  ...HEALTH_DEEP_CONTENT_BY_ID,
};

const CAREER_LIFE_RUBRICS_BY_ID = {
  ...PMBOK_NEGOTIATION_RUBRICS_BY_ID,
  ...FINANZAS_DERECHO_RUBRICS_BY_ID,
  ...HEALTH_RUBRICS_BY_ID,
};

function enrichCareerLifeTrack(track: LearningTrack): LearningTrack {
  return {
    ...track,
    levels: track.levels.map((level) => ({
      ...level,
      modules: level.modules.map((mod) => ({
        ...mod,
        deepContent: mod.deepContent ?? CAREER_LIFE_DEEP_BY_ID[mod.id],
        rubricCriteria: mod.rubricCriteria ?? CAREER_LIFE_RUBRICS_BY_ID[mod.id],
      })),
    })),
  };
}

export const pmbokScrumMasterTrack: LearningTrack = enrichCareerLifeTrack({
  id: "pmbok-scrum-master",
  title: "PMBOK 7 & Scrum Master",
  subtitle: "Entrega de Valor, Gestión de Riesgos, Flujo Ágil y Facilitación",
  icon: "layers",
  accentColor: "sky",
  evaluatorSystemPrompt:
    "Evalúa criterio de gestión de proyectos (PMBOK 7ª ed.) y Scrum (Scrum Guide 2020) con foco en entrega de valor, gestión de riesgos, métricas de flujo (Cycle Time, WIP, Ley de Little) y liderazgo servicial en equipos de ingeniería.",
  diagnosticQuestions: [
    {
      id: "pmbok-diag-1",
      levelCode: "Scrum · Flujo",
      topic: "Empirismo y Definition of Done",
      prompt:
        "Un equipo cierra 40 Story Points por sprint, pero acumula bugs de regresión en producción y deja tareas al 90%. ¿Qué pilar empírico falla y cómo lo corrige la Definition of Done?",
    },
    {
      id: "pmbok-diag-2",
      levelCode: "PMBOK 7 · Riesgos",
      topic: "Enfoques de entrega y gestión de riesgos",
      prompt:
        "¿Cómo decides entre un enfoque predictivo, híbrido o adaptativo según PMBOK 7 y cómo estructuras una respuesta a un riesgo crítico antes de que ocurra?",
    },
    {
      id: "pmbok-diag-3",
      levelCode: "Métricas · Retrospectivas",
      topic: "Ley de Little y límites WIP",
      prompt:
        "Si tu equipo tiene 18 ítems en progreso simultáneamente (WIP = 18) y un Throughput de 6 ítems por semana, ¿cuál es el Cycle Time promedio y qué palanca tiene mayor impacto inmediato?",
    },
  ],
  levels: [
    {
      id: "pmbok-l1",
      code: "Scrum · PMBOK 7",
      title: "Scrum Guide 2020, PMBOK 7 y Métricas de Flujo",
      description:
        "Empirismo sin teatro ágil, sistemas de entrega de valor, gestión de riesgos y mejora continua basada en datos de flujo.",
      modules: [
        {
          id: "pmbok-scrum-empirismo",
          title: "Scrum Guide 2020: Empirismo, Roles y Definition of Done",
          subtitle: "Transparencia, inspección y adaptación sin teatro ágil",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Aplicar los 3 pilares del empirismo (transparencia, inspección, adaptación) y los 5 valores de Scrum en eventos reales.",
            "Diferenciar con precisión las responsabilidades de Product Owner, Scrum Master y Developers.",
            "Usar Sprint Goal, Product Goal y Definition of Done (DoD) como contratos objetivos de calidad.",
            "Detectar y desactivar anti-patrones frecuentes (Daily de estatus, Story Points como KPI individual).",
          ],
          officialResources: [
            {
              title: "The Scrum Guide (2020 Official)",
              url: "https://scrumguides.org/scrum-guide.html",
            },
            {
              title: "Scrum.org — Definition of Done",
              url: "https://www.scrum.org/resources/what-definition-done",
            },
          ],
          theoryMarkdown: `### 1. Empirismo: por qué Scrum existe para trabajo complejo
Scrum no es un proceso de microgestión ni una fábrica de tickets: es un **marco empírico ligero** diseñado para entornos donde la incertidumbre es alta (dominio complejo de Cynefin) y el conocimiento emerge al entregar incrementos reales.

Los **3 pilares del empirismo** son interdependientes:
- **Transparencia:** el trabajo emergente y el estado real del incremento deben ser visibles para quienes ejecutan y quienes reciben valor. Sin transparencia, la inspección engaña.
- **Inspección:** revisar artefactos y progreso hacia el objetivo con frecuencia suficiente para detectar desviaciones indeseables (en Sprint Planning, Daily Scrum, Sprint Review y Retrospective).
- **Adaptación:** ajustar el proceso o el producto *inmediatamente* cuando un aspecto se desvía de límites aceptables. Inspeccionar sin adaptar es teatro ágil.

### 2. Responsabilidades claras (Scrum Guide 2020)
La versión 2020 eliminó "Equipo de Desarrollo" para hablar de **un solo Scrum Team** autogestionado (típicamente <= 10 personas) con 3 responsabilidades:
- **Product Owner (PO):** maximiza el valor del producto; es una persona (no un comité) dueña del *Product Backlog*, del *Product Goal* y del orden de prioridad.
- **Developers:** cualquier perfil que crea el incremento (backend, frontend, mobile, QA, diseño, datos). Son dueños del *Sprint Backlog*, de la calidad diaria y de cumplir la *Definition of Done*.
- **Scrum Master (SM):** responsable de la efectividad del Scrum Team. Liderazgo servicial: enseña empirismo, elimina impedimentos sistémicos, facilita eventos cuando se requiere y protege al equipo de interrupciones.

### 3. Artefactos y sus compromisos obligatorios
Cada artefacto en Scrum 2020 tiene un **compromiso explícito** que garantiza transparencia:
- **Product Backlog** -> Compromiso: **Product Goal** (estado futuro medible del producto).
- **Sprint Backlog** -> Compromiso: **Sprint Goal** (el *por qué* único del sprint; da flexibilidad de alcance si el objetivo se protege).
- **Increment** -> Compromiso: **Definition of Done (DoD)** (estándar formal de calidad; si un ítem no cumple la DoD, *no es un incremento* y vuelve al Product Backlog).

### 4. Checklist operativo y trampas comunes
**Checklist de salud Scrum:**
- [ ] La Daily dura <= 15 min y gira alrededor del **Sprint Goal** y bloqueos, no de un reporte individual al SM o Tech Lead.
- [ ] La DoD incluye pruebas automatizadas, revisión de código, accesibilidad básica, telemetría y despliegue verificable.
- [ ] La Sprint Review incluye stakeholders reales inspeccionando software funcionando (no diapositivas).

**Trampas comunes:**
- **Carry-over crónico:** arrastrar historias al 80% sprint tras sprint indica DoD débil, historias demasiado grandes o WIP descontrolado.
- **Weaponized Velocity:** usar Story Points para comparar equipos o evaluar desempeño individual destruye la transparencia y dispara la inflación de puntos.`,
          examples: [
            {
              label: "Reescribir una Daily de estatus a inspección de Sprint Goal",
              input:
                "Dev 1: 'Ayer trabajé en la API, hoy sigo en la API, sin bloqueos.' (repetido por 8 personas durante 35 min).",
              output:
                "Tablero recorrido de derecha a izquierda (más cercano a Done): 'La historia de Checkout lleva 3 días en Code Review; si no sale hoy perdemos el Sprint Goal de pagos v2. ¿Quién hace pair review en los próximos 30 min?'",
              note: "Caminar el tablero de derecha a izquierda enfoca la Daily en terminar trabajo y proteger el Sprint Goal, no en justificar ocupación.",
            },
            {
              label: "Definition of Done objetiva vs. vaga",
              input: "DoD vaga: 'Código listo, probado en local y aprobado por QA.'",
              output:
                "DoD objetiva: 'PR aprobado por 2 pares; cobertura unitaria >= 80% en lógica nueva; E2E críticos en verde en staging; sin errores P0/P1 de accesibilidad; feature flag y logs de error configurados; desplegable a producción sin pasos manuales.'",
              note: "Una DoD verificable elimina la ambigüedad del 'casi terminado' y reduce deuda técnica oculta.",
            },
          ],
          actionableLab: {
            title: "Auditoría de DoD y Sprint Goal de tu equipo actual",
            durationMinutes: 25,
            stack: ["Scrum Guide 2020", "Jira / Linear", "QA Strategy"],
            steps: [
              "Escribe tu Definition of Done actual en una lista y marca con [FALTA] criterios objetivos de pruebas, observabilidad, seguridad y despliegue.",
              "Toma los últimos 2 sprints de tu equipo y sintetiza cada uno en 1 sola frase de Sprint Goal orientada a impacto de usuario (formato: 'Lograr [resultado] para [usuario], verificado por [métrica/evidencia]').",
              "Identifica 2 anti-patrones presentes en tu Daily o Sprint Review y redacta el experimento concreto de 1 sprint para corregirlos.",
            ],
            deliverable:
              "Documento de 1 página con DoD actualizado, 2 Sprint Goals reescritos y 2 experimentos de mejora para el próximo sprint.",
          },
          assessmentPrompt:
            "Tu equipo convierte la Daily en un reporte de 30 minutos al líder, el PO cambia prioridades a mitad de sprint y el 40% de las historias se arrastran sin terminar. Como Scrum Master, ¿qué 3 cambios estructurales aplicas en las próximas 2 semanas y cómo mides si funcionaron?",
        },
        {
          id: "pmbok-7-value-risk",
          title: "PMBOK 7ª Ed.: Principios, Dominios y Gestión de Riesgos",
          subtitle: "De procesos rígidos a sistemas de entrega de valor",
          cognitiveLevel: "Estratégico",
          objectives: [
            "Conectar los 12 principios y 8 dominios de desempeño de PMBOK 7 con decisiones diarias de ingeniería y producto.",
            "Elegir entre enfoque predictivo, híbrido y adaptativo según estabilidad de requisitos e incertidumbre técnica.",
            "Construir un registro de riesgos cuantificable (Probabilidad × Impacto, EMV) con disparadores tempranos y planes de respuesta.",
          ],
          officialResources: [
            {
              title: "PMI — PMBOK Guide 7th Edition Overview",
              url: "https://www.pmi.org/standards/pmbok",
            },
            {
              title: "PMI — Risk Management Resources",
              url: "https://www.pmi.org/learning/library",
            },
          ],
          theoryMarkdown: `### 1. El giro de PMBOK 7: de 49 procesos a Sistemas de Entrega de Valor
PMBOK 7ª edición abandonó la lista prescriptiva de procesos por áreas de conocimiento y se centró en **outcomes (resultados de valor)** en lugar de simples *outputs* (entregables cumplidos en fecha que nadie usa).

Se estructura en dos bloques:
- **12 Principios de Gestión de Proyectos:** administración responsable (stewardship), equipo colaborativo, stakeholders, enfoque en valor, pensamiento sistémico, liderazgo, adaptación al contexto (*tailoring*), calidad, complejidad, riesgo, adaptabilidad/resiliencia y gestión del cambio.
- **8 Dominios de Desempeño:** Stakeholders, Equipo, Enfoque de Desarrollo y Ciclo de Vida, Planificación, Trabajo del Proyecto, Entrega, Medición e Incertidumbre.

### 2. Selección del Enfoque de Desarrollo (Tailoring)
No todo proyecto debe ser 100% Scrum ni 100% cascada. Usa esta matriz de decisión:
- **Predictivo:** requisitos estables, regulación fija, alto costo de cambio (ej. migración física de data center, cumplimiento normativo cerrado).
- **Adaptativo (Ágil):** alta incertidumbre de producto/tecnología, aprendizaje mediante iteraciones cortas (ej. nuevo producto móvil o feature con IA).
- **Híbrido:** hitos fijos externos (fecha de lanzamiento regulatoria, contrato hardware) combinados con ejecución iterativa interna en sprints.

### 3. Gestión de Riesgos cuantitativa y accionable
Un riesgo es un evento incierto que, si ocurre, afecta positivamente (oportunidad) o negativamente (amenaza) los objetivos.

Fórmulas esenciales:
- **Exposición cualitativa:** \`Puntaje = Probabilidad (1-5) × Impacto (1-5)\`
- **Valor Monetario Esperado (EMV):** \`EMV = Probabilidad (%) × Impacto ($ o días)\`

Las **5 estrategias ante amenazas** (PMBOK):
1. **Evitar (Avoid):** eliminar la causa raíz cambiando alcance o arquitectura.
2. **Mitigar (Mitigate):** reducir probabilidad o impacto antes de que ocurra (ej. feature flags, pruebas de carga).
3. **Transferir (Transfer):** trasladar impacto financiero a un tercero (seguros, SLAs con penalidad).
4. **Escalar (Escalate):** cuando el riesgo supera la autoridad del equipo.
5. **Aceptar (Accept):** pasiva (documentar) o activa (reservar contingencia de tiempo/presupuesto).

### 4. Trampas comunes en gestión de riesgos
- **Confundir riesgo con problema (issue):** un riesgo *puede* pasar; un problema *ya pasó*.
- **Registro de riesgos "cementerio":** crear un Excel al inicio del proyecto y nunca revisarlo en planificación o releases. Todo riesgo alto requiere **dueño nominal** y **disparador temprano (trigger)** observable.`,
          examples: [
            {
              label: "Cálculo de EMV y estrategia de mitigación para un release móvil",
              input:
                "Riesgo: rechazo en revisión de App Store por nueva política de privacidad. Probabilidad estimada: 30%. Impacto: retraso de 10 días con costo de campaña de USD 20,000.",
              output:
                "EMV = 0.30 × USD 20,000 = USD 6,000 (y 3 días esperados). Estrategia: Mitigar enviando build a TestFlight/App Review 7 días antes del lanzamiento con checklist de Privacy Manifest. Trigger: rechazo o estado 'In Review' > 48h. Dueño: Mobile Release Lead.",
              note: "Cuantificar EMV justifica ante negocio invertir 1 día preventivo para evitar una exposición esperada de USD 6,000.",
            },
            {
              label: "Enfoque híbrido en migración de pasarela de pagos",
              input:
                "Fecha regulatoria inamovible en 12 semanas para retirar pasarela antigua, pero la documentación del nuevo proveedor tiene vacíos técnicos.",
              output:
                "Capa Predictiva: hitos fijos de certificación bancaria, corte legal y comunicación a usuarios (semanas 4, 9 y 12). Capa Adaptativa: sprints semanales con spike técnico en semana 1, tráfico canary 5%->25%->100% y rollback automático.",
              note: "PMBOK 7 promueve adaptar (tailor) el ciclo de vida al contexto en lugar de forzar dogmas metodológicos.",
            },
          ],
          actionableLab: {
            title: "Matriz de Riesgos y Tailoring para un lanzamiento real",
            durationMinutes: 25,
            stack: ["PMBOK 7", "Risk Register", "Release Management"],
            steps: [
              "Elige un proyecto o release próximo (técnico o personal) y justifica en 3 líneas si conviene enfoque predictivo, adaptativo o híbrido.",
              "Lista 5 riesgos (técnicos, dependencia externa, seguridad, alcance, negocio) y califícalos con Probabilidad (1–5) × Impacto (1–5).",
              "Para los 2 riesgos con mayor puntaje, define: Estrategia (Evitar/Mitigar/Transferir/Aceptar), Dueño, Disparador temprano y Plan de contingencia.",
            ],
            deliverable:
              "Registro de riesgos accionable de 1 página con disparadores y plan de mitigación.",
          },
          assessmentPrompt:
            "Tu empresa debe lanzar una integración bancaria en 10 semanas con una fecha regulatoria fija, pero el API del proveedor cambia con frecuencia. ¿Cómo diseñarías un enfoque híbrido según PMBOK 7 y qué 2 riesgos críticos mitigarías desde la semana 1?",
        },
        {
          id: "pmbok-flow-metrics-retros",
          title: "Métricas de Flujo, Stakeholders y Retrospectivas Accionables",
          subtitle: "Ley de Little, límites WIP, mapas de poder-interés y mejora continua real",
          cognitiveLevel: "Senior",
          objectives: [
            "Medir y optimizar el flujo de entrega usando WIP, Throughput, Cycle Time y Work Item Age.",
            "Gestionar stakeholders según su matriz Poder × Interés con cadencias de comunicación sin ruido.",
            "Facilitar retrospectivas que produzcan máximo 1–2 acciones con dueño, fecha y métrica de verificación.",
          ],
          officialResources: [
            {
              title: "Kanban Guide (ProKanban — Flow Metrics)",
              url: "https://kanbanguides.org/english/",
            },
            {
              title: "DORA — Software Delivery Metrics",
              url: "https://dora.dev/guides/dora-metrics-four-keys/",
            },
          ],
          theoryMarkdown: `### 1. Las 4 métricas de flujo y la Ley de Little
La velocidad en Story Points mide esfuerzo relativo estimado, no fluidez real del sistema. Para diagnosticar cuellos de botella en ingeniería, usa las **4 métricas de flujo**:
- **WIP (Work In Progress):** número de ítems iniciados y no terminados.
- **Throughput:** cantidad de ítems terminados (que cumplen DoD) por unidad de tiempo (ej. ítems/semana).
- **Cycle Time:** tiempo transcurrido desde que un ítem entra en progreso hasta que llega a *Done*.
- **Work Item Age:** tiempo que lleva abierto un ítem que *aún está en progreso* (la métrica más útil en la Daily para intervenir a tiempo).

**Ley de Little:**
\`Cycle Time promedio = WIP / Throughput\`

Implicación directa: si quieres reducir tu Cycle Time a la mitad sin contratar a nadie, **reduce el WIP a la mitad** (dejar de empezar y empezar a terminar).

### 2. Gestión estratégica de Stakeholders (Matriz Poder × Interés)
Muchos proyectos técnicamente impecables fracasan por desalineación con stakeholders. Clasifícalos en 4 cuadrantes:
- **Alto Poder + Alto Interés (Gestionar de cerca):** patrocinadores, VP de producto, clientes clave. Involucrar en decisiones y Sprint Reviews.
- **Alto Poder + Bajo Interés (Mantener satisfechos):** legal, seguridad corporativa, finanzas. Resumen ejecutivo breve sin sobrecargar de detalles técnicos.
- **Bajo Poder + Alto Interés (Mantener informados):** soporte, QA externo, usuarios beta. Notas de release y demos periódicas.
- **Bajo Poder + Bajo Interés (Monitorear):** boletín general con bajo esfuerzo.

### 3. Retrospectivas que sí cambian comportamientos
Una retrospectiva sin experimentos verificables se convierte en sesión de quejas. Estructura de 45 min:
1. **Datos objetivos (10 min):** mostrar Cycle Time p85, bugs escapados, ítems envejecidos y cumplimiento del Sprint Goal.
2. **Generar hipótesis (15 min):** elegir *un* problema sistémico (ej. PRs esperando > 48h) usando los 5 Porqués.
3. **Experimento acotado (15 min):** definir máximo **1 o 2 acciones** con formato: *Acción + Dueño + Fecha límite + Métrica de éxito*.
4. **Cierre (5 min):** revisar si el experimento del sprint anterior funcionó (mantener, ajustar o descartar).

### 4. Trampas comunes
- **Usar promedios en vez de percentiles:** los tiempos de entrega tienen cola larga; usa **p50 y p85** de Cycle Time para prometer fechas con 85% de confianza.
- **Retrospectivas con 10 acciones sin dueño:** si todo es prioridad, nada se ejecuta.`,
          examples: [
            {
              label: "Diagnóstico con Ley de Little y límite WIP",
              input:
                "Equipo de 5 ingenieros tiene 20 tickets en 'In Progress' + 'In Review' y completa 5 tickets/semana.",
              output:
                "Cycle Time promedio = 20 / 5 = 4 semanas. Al imponer límite WIP = 8 (máx. 2 por columna crítica) y priorizar code reviews cada mañana, el WIP baja a 8 y el Cycle Time cae a ~1.6 semanas sin horas extra.",
              note: "Limitar el WIP expone inmediatamente los cuellos de botella (como QA o Code Review) en vez de ocultarlos acumulando trabajo sin terminar.",
            },
            {
              label: "Acción de retrospectiva bien formulada vs. genérica",
              input: "Acción genérica: 'Mejorar la comunicación entre Dev y QA.'",
              output:
                "Acción verificable: 'Durante los próximos 2 sprints, hacer una sesión de Three Amigos de 10 min antes de mover cualquier historia a In Progress (Dueño: QA Lead). Éxito: reducir bugs devueltos desde staging de 9 a <= 3 por sprint.'",
              note: "Una acción buena tiene experimento acotado en tiempo, dueño claro y métrica observable.",
            },
          ],
          actionableLab: {
            title: "Cálculo de métricas de flujo y diseño de retrospectiva basada en datos",
            durationMinutes: 25,
            stack: ["Jira / Linear / CSV", "Hoja de cálculo", "Retrospective"],
            steps: [
              "Toma los últimos 15 tickets cerrados de tu equipo y calcula su Cycle Time (fecha Done - fecha In Progress), el percentil 85 (p85) y el WIP actual del tablero.",
              "Identifica los 2 tickets con mayor Work Item Age hoy y documenta qué bloqueo real los detiene.",
              "Diseña 1 experimento de retrospectiva con dueño, plazo de 2 semanas y métrica de éxito, más una tabla Poder × Interés con tus 4 stakeholders principales.",
            ],
            deliverable:
              "Mini-reporte de flujo (WIP, Throughput, Cycle Time p85) + 1 acción de retrospectiva verificable + mapa de 4 stakeholders.",
          },
          assessmentPrompt:
            "Tu equipo entrega 6 historias por semana pero los stakeholders reclaman que una historia tarda 3 semanas desde que inicia hasta producción. Usando la Ley de Little y Work Item Age, explica qué está pasando y qué acción concreta llevarías a la próxima retrospectiva.",
        },
      ],
    },
  ],
});

export const finanzasImpuestosCoTrack: LearningTrack = enrichCareerLifeTrack({
  id: "finanzas-impuestos-co",
  title: "Finanzas e Impuestos (Tech CO)",
  subtitle: "Flujo de Caja, ETFs, Renta Colombia, Ingresos USD y Criterio Fiscal",
  icon: "sparkles",
  accentColor: "emerald",
  evaluatorSystemPrompt:
    "Evalúa criterio de finanzas personales, inversión indexada e impuestos en Colombia para profesionales tech (ingresos locales COP o remotos USD). Recuerda siempre validar la declaración y planeación tributaria anualmente con un contador público.",
  diagnosticQuestions: [
    {
      id: "fin-diag-1",
      levelCode: "Base Patrimonial",
      topic: "Liquidez vs. deuda de alto interés",
      prompt:
        "Tienes COP 15M ahorrados, un fondo de emergencia de 1 mes y una tarjeta de crédito al 27% EA. ¿En qué orden asignas ese capital y por qué?",
    },
    {
      id: "fin-diag-2",
      levelCode: "Inversión Indexada",
      topic: "ETFs, TER e interés compuesto",
      prompt:
        "¿Qué diferencia de patrimonio a 20 años produce invertir en un ETF global de bajo costo (TER 0.07%) frente a un fondo tradicional con comisión del 2.5% anual?",
    },
    {
      id: "fin-diag-3",
      levelCode: "Impuestos CO · USD",
      topic: "IBC y planeación fiscal en Colombia",
      prompt:
        "Si recibes ingresos como independiente o contractor en USD desde Colombia, ¿cómo se calcula la base mínima de aportes a seguridad social (IBC) y qué documentos debes conservar para tu contador?",
    },
  ],
  levels: [
    {
      id: "fin-l1",
      code: "Finanzas · Fiscal CO",
      title: "Flujo de Caja, Inversión Indexada y Criterio Fiscal Colombia",
      description:
        "Orden financiero personal, construcción de patrimonio con ETFs de bajo costo y criterio tributario para ingresos COP/USD.",
      modules: [
        {
          id: "fin-flujo-fondo",
          title: "Flujo de Caja, Deuda y Fondo de Emergencia (6 Meses)",
          subtitle: "Arquitectura financiera anti-estrés antes de invertir",
          cognitiveLevel: "Práctico",
          objectives: [
            "Calcular tu costo de vida esencial mensual, tasa de ahorro neta y runway real.",
            "Construir un fondo de emergencia líquido de 6 meses en instrumentos de bajo riesgo.",
            "Aplicar la regla de oro deuda vs. inversión comparando tasas Efectivas Anuales (EA) reales.",
          ],
          officialResources: [
            {
              title: "Bogleheads — Getting Started",
              url: "https://www.bogleheads.org/wiki/Getting_started",
            },
            {
              title: "Banco de la República — Educación Económica",
              url: "https://www.banrep.gov.co/es/educacion-economica",
            },
          ],
          theoryMarkdown: `### 1. Finanzas personales como ingeniería de sistemas
Antes de buscar el "mejor activo", estabiliza tu flujo de caja. Sin control de flujo, un aumento de salario solo infla el estilo de vida (*lifestyle creep*).

Fórmulas base que debes conocer de memoria:
- **Tasa de ahorro neta:** \`(Ingreso neto mensual - Gasto total mensual) / Ingreso neto mensual\`
- **Runway de emergencia (meses):** \`Liquidez disponible / Gastos esenciales mensuales\`
- **Gastos esenciales:** vivienda, alimentación base, servicios, salud, transporte mínimo y obligaciones de deuda.

### 2. Fondo de Emergencia (3 a 6 meses; 6–9 meses si eres contractor USD)
El fondo de emergencia **no busca rentabilidad máxima**, sino **liquidez inmediata + preservación de capital** para evitar vender inversiones en caída o endeudarte con tarjeta ante un despido o imprevisto médico.
- **Dónde tenerlo en Colombia:** cuentas de ahorro de alto rendimiento (neobancos vigilados por Superfinanciera con seguro Fogafín hasta el tope legal), FICs abiertos conservadores a la vista o CDTs escalonados solo para el tramo de meses 4–6.
- **Regla de separación:** jamás mezcles el fondo de emergencia con la cuenta de gastos diarios ni con capital invertido en acciones/cripto.

### 3. Estrategia contra deuda cara: Avalancha vs. Bola de Nieve
Pagar una deuda al **28% EA** equivale a obtener un retorno **garantizado y libre de impuestos del 28% EA**. Ningún ETF diversificado garantiza eso.
- **Método Avalancha (óptimo matemático):** pagas mínimos en todas las deudas y envías 100% del excedente a la deuda con **mayor tasa EA** (normalmente tarjetas de crédito o créditos de libre inversión).
- **Método Bola de Nieve (óptimo conductual):** atacas primero la deuda de menor saldo para liberar flujo rápido y ganar tracción psicológica.
- **Excepción:** deudas con tasa baja subsidiada o hipoteca por debajo de la inflación + retorno conservador pueden coexistir con inversión gradual.

### 4. Trampas comunes
- **Dejar compras a 12–36 cuotas en tarjeta:** en Colombia, las tarjetas cobran intereses cerca de la tasa de usura; si compras a cuotas, hazlo solo a 1 cuota o con tasa 0% real sin comisiones ocultas.
- **No presupuestar gastos anuales irregulares:** impuestos (renta, predial, vehículo), seguros, SOAT y vacaciones deben prorratearse mensualmente (\`Gasto anual / 12\`) en un fondo de provisión (*sinking fund*).`,
          examples: [
            {
              label: "Decisión matemática: pagar tarjeta vs. invertir en ETF",
              input:
                "Tienes COP 10,000,000 libres. Opción A: pagar deuda de tarjeta al 28% EA. Opción B: invertir en ETF con retorno histórico nominal promedio del 10% anual (variable y sujeto a impuestos).",
              output:
                "Opción A ahorra COP 2,800,000 seguros en intereses en 1 año (riesgo cero). Opción B podría rendir ~COP 1,000,000 o caer -15% en un mal año. Diferencia a favor de pagar deuda: +18% garantizado.",
              note: "Siempre liquida deuda de consumo de alto interés antes de invertir en renta variable, manteniendo al menos 1 mes de liquidez mínima de contingencia.",
            },
            {
              label: "Cálculo de meta de Fondo de Emergencia para perfil tech",
              input:
                "Ingresos netos: COP 12M/mes. Gastos esenciales: COP 5M/mes. Gastos discrecionales: COP 3M/mes. Ahorro actual: COP 4M/mes.",
              output:
                "Meta 6 meses esenciales = 6 × COP 5M = COP 30M. Tasa de ahorro neta = 4M / 12M = 33.3%. Tiempo para completar el fondo desde cero = 30M / 4M = 7.5 meses con transferencia automática el día 1 de cada mes.",
              note: "El fondo se calcula sobre gastos esenciales ajustados a modo emergencia, no sobre el nivel de gasto máximo.",
            },
          ],
          actionableLab: {
            title: "Auditoría de flujo de caja, deudas y regla de ahorro automático",
            durationMinutes: 25,
            stack: ["Hoja de cálculo", "Extractos bancarios", "Sinking Funds"],
            steps: [
              "Descarga los movimientos de los últimos 2 meses y clasifica tus gastos en 3 bloques: Esenciales, Discrecionales y Provisiones anuales (impuestos/seguros ÷ 12).",
              "Lista todas tus deudas vigentes con saldo, cuota mínima y tasa EA; ordénalas de mayor a menor tasa (Avalancha).",
              "Calcula tu meta exacta de fondo de emergencia (6 × gastos esenciales) y programa una transferencia automática el día después de recibir tu ingreso.",
            ],
            deliverable:
              "Hoja de flujo de caja personal + plan de liquidación de deuda + meta numérica de fondo de emergencia con fecha estimada.",
          },
          assessmentPrompt:
            "Tienes COP 12M disponibles, 2 meses de fondo de emergencia y una deuda de tarjeta de crédito de COP 8M al 26% EA. ¿Qué haces exactamente con los COP 12M y cómo estructuras tu presupuesto para no volver a caer en deuda de consumo?",
        },
        {
          id: "fin-inversion-etfs-compuesto",
          title: "Inversión Indexada (ETFs), Diversificación e Interés Compuesto",
          subtitle: "Construcción de patrimonio de largo plazo con comisiones mínimas",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Modelar el crecimiento patrimonial con interés compuesto y evaluar el impacto destructivo de comisiones altas (TER).",
            "Distinguir renta variable global (ETFs amplios), renta fija y diversificación geográfica/monetaria (USD vs. COP).",
            "Diseñar una política de inversión escrita (IPS) con DCA (Dollar-Cost Averaging) y rebalanceo anual.",
          ],
          officialResources: [
            {
              title: "Bogleheads — Three-Fund Portfolio",
              url: "https://www.bogleheads.org/wiki/Three-fund_portfolio",
            },
            {
              title: "Investor.gov — Compound Interest Calculator",
              url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
            },
          ],
          theoryMarkdown: `### 1. Interés compuesto y la matemática del tiempo + comisiones
La variable más poderosa en inversión no es adivinar la próxima acción ganadora, sino **tasa de ahorro × tiempo × bajo costo**.

Fórmula de valor futuro con aportes periódicos (DCA):
\`VF = P × ((1 + r)^n - 1) / r\`
donde \`P\` es el aporte periódico, \`r\` la tasa real por período y \`n\` el número de períodos.

**El costo silencioso del TER (Total Expense Ratio):**
Un fondo tradicional con comisión del **2.0% anual** frente a un ETF indexado del **0.07% anual** puede consumir más del **30% de tu patrimonio final** en un horizonte de 25–30 años, incluso si ambos invierten en el mismo índice.

### 2. Por qué los ETFs indexados ganan a la mayoría de gestores activos
- **Diversificación instantánea:** un solo ETF global (ej. índices que replican FTSE All-World, MSCI ACWI o S&P 500) distribuye el riesgo en cientos o miles de empresas.
- **Cobertura cambiaria natural para residentes en Colombia:** mantener activos productivos denominados en USD/moneda fuerte reduce la exposición exclusiva al peso colombiano y a la inflación local.
- **Eficiencia fiscal (ETFs domiciliados en EE. UU. vs. Irlanda UCITS):** para residentes fuera de EE. UU. (como Colombia), los ETFs UCITS domiciliados en Irlanda suelen reducir la retención sobre dividendos (15% en vez de 30% en acciones US) y evitan el riesgo de *US Estate Tax* sobre activos domiciliados en EE. UU. por encima de USD 60,000. *Verifica siempre el tratamiento tributario vigente con tu contador.*

### 3. Disciplina conductual: DCA y Política de Inversión (IPS)
- **Dollar-Cost Averaging (DCA):** invertir una cantidad fija cada mes sin intentar predecir el techo o piso del mercado (*time in the market beats timing the market*).
- **Asignación de activos (Asset Allocation):** decide tu porcentaje de Renta Variable (crecimiento, alta volatilidad a corto plazo) vs. Renta Fija (estabilidad, liquidez para metas de 1–5 años).
- **Rebalanceo:** 1 vez al año, ajusta pesos si se desvían > 5 puntos porcentuales (idealmente dirigiendo nuevos aportes al activo rezagado).

### 4. Trampas comunes
- **Invertir dinero que necesitas en menos de 3–5 años en renta variable:** si la bolsa cae 30% justo cuando necesitas la cuota inicial de vivienda, cristalizas la pérdida.
- **Vender en pánico durante caídas de mercado:** las caídas del 15%–30% son el precio normal de entrada para capturar retornos reales de largo plazo.
- **Plataformas no reguladas y promesas de "2% mensual garantizado":** si un rendimiento parece libre de riesgo y muy superior a tasas soberanas, es fraude o riesgo oculto extremo.`,
          examples: [
            {
              label: "Efecto de comisiones (0.10% vs. 2.10%) en 20 años",
              input:
                "Aporte mensual de USD 500 durante 20 años (total aportado: USD 120,000). Retorno bruto del mercado: 8% anual.",
              output:
                "Con ETF de bajo costo (retorno neto ~7.9%): ~USD 289,000. Con fondo costoso (retorno neto ~5.9%): ~USD 226,000. Diferencia perdida solo en comisiones: ~USD 63,000.",
              note: "No controlas el retorno del mercado, pero sí controlas las comisiones y tu constancia de aporte.",
            },
            {
              label: "Política de Inversión Personal (IPS) de 5 líneas",
              input:
                "Profesional tech de 30 años, horizonte 20 años, fondo de emergencia de 6 meses ya completo.",
              output:
                "1) Objetivo: independencia financiera a 20 años. 2) Asignación: 85% ETF renta variable global diversificada (acumulación) / 15% renta fija. 3) Aporte: USD 600 el día 5 de cada mes (DCA). 4) Rebalanceo: anual en enero. 5) Regla anti-pánico: no vender por noticias ni caídas de mercado.",
              note: "Escribir las reglas en frío evita decisiones impulsivas cuando hay euforia o pánico bursátil.",
            },
          ],
          actionableLab: {
            title: "Simulación de interés compuesto y redacción de tu IPS",
            durationMinutes: 25,
            stack: ["Calculadora compuesta", "IPS (1 página)", "ETFs"],
            steps: [
              "Simula tu aporte mensual realista a 10, 15 y 20 años con retorno real conservador (5%–7% anual) y compara el impacto de una comisión de 0.1% vs. 2.0%.",
              "Define tu horizonte por meta: corto plazo (< 3 años, solo renta fija/liquidez) vs. largo plazo (> 7 años, renta variable diversificada).",
              "Redacta tu Investment Policy Statement (IPS) de 1 página con asignación objetivo, fecha mensual de aporte y reglas de rebalanceo.",
            ],
            deliverable:
              "Documento IPS personal de 1 página + tabla de simulación patrimonial a 10/15/20 años.",
          },
          assessmentPrompt:
            "Un amigo te propone invertir tus ahorros de los próximos 18 meses (destinados a una maestría) en un ETF 100% acciones porque 'el S&P 500 siempre sube'. ¿Qué riesgos concretos le señalarías y qué alternativa le recomendarías?",
        },
        {
          id: "fin-impuestos-co-usd",
          title: "Impuestos Colombia (DIAN), Seguridad Social (IBC) e Ingresos USD",
          subtitle: "Criterio fiscal para conversar con tu contador sin ir a ciegas",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Entender los conceptos clave de declaración de renta de persona natural en Colombia (UVT, ingresos brutos, cédula general, deducciones y límites).",
            "Calcular correctamente la base de cotización a seguridad social (IBC) para independientes y evitar requerimientos de la UGPP.",
            "Organizar soportes fiscales de ingresos en USD (exportación de servicios, diferencia en cambio, facturación electrónica) antes del cierre anual.",
          ],
          officialResources: [
            {
              title: "DIAN Colombia — Portal Oficial",
              url: "https://www.dian.gov.co/",
            },
            {
              title: "UGPP Colombia — Aportes de Independientes",
              url: "https://www.ugpp.gov.co/",
            },
          ],
          theoryMarkdown: `> **Nota obligatoria:** Este módulo desarrolla criterio financiero y alfabetización fiscal; **no constituye asesoría tributaria ni contable**. Las reglas, topes en UVT y reformas tributarias en Colombia cambian con frecuencia: **valida anualmente tu declaración, régimen y planeación fiscal con un contador público certificado en Colombia.**

### 1. Conceptos clave de Renta Persona Natural (DIAN)
En Colombia, la obligación de declarar renta no siempre implica pagar impuesto, pero omitir la declaración genera sanciones costosas.
- **UVT (Unidad de Valor Tributario):** referencia anual que actualiza la DIAN para definir topes de ingresos, patrimonio, consignaciones, compras con tarjeta y rangos tarifarios.
- **Residencia fiscal:** en general, permanecer más de 183 días calendario en Colombia dentro de un período cualquiera de 365 días continuos te hace residente fiscal (tributas por ingresos y patrimonio mundial, aplicando convenios de doble imposición si existen).
- **Planeación antes del 31 de diciembre:** en agosto–octubre solo se *reporta* lo ocurrido el año anterior; las optimizaciones legales (ej. cuentas AFC, aportes voluntarios a pensión, medicina prepagada, dependientes, intereses de vivienda, factura electrónica deducible) se ejecutan **antes del cierre del año fiscal**, siempre dentro de los topes legales vigentes en UVT.

### 2. Seguridad Social (PILA) y el riesgo UGPP para independientes
Si recibes ingresos como prestador de servicios o contractor B2B (local o USD), debes cotizar seguridad social mensualmente sobre tu **Ingreso Base de Cotización (IBC)**:
- **Regla general de IBC:** mínimo el **40% del valor mensualizado de tus ingresos netos** (nunca inferior a 1 SMMLV ni superior al tope de 25 SMMLV).
- **Porcentajes base aproximados sobre el IBC:** Salud (12.5%), Pensión (16%) y ARL (según nivel de riesgo, usualmente riesgo I para oficina/software ~0.522%).
- **Por qué importa la UGPP:** la Unidad de Gestión Pensional y Parafiscales cruza información con la DIAN. Cotizar sobre 1 SMMLV cuando declaras ingresos altos es uno de los errores más costosos y auditados en perfiles tech remotos.

### 3. Ingresos remotos en USD y Régimen Ordinario vs. Régimen Simple (RST)
- **Exportación de servicios:** los servicios prestados desde Colombia para ser utilizados exclusivamente en el exterior pueden estar **exentos de IVA** si cumplen requisitos formales (contrato escrito, factura electrónica con requisitos DIAN, evidencia de aprovechamiento en el exterior).
- **Monetización y diferencia en cambio:** conserva soportes de cada transferencia (invoice, Swift/wire, comprobante de monetización y TRM aplicada) para conciliar exactamente con tus extractos bancarios y declaración.
- **Régimen Ordinario vs. RST:** el Régimen Simple tributa sobre ingresos brutos con tarifas bajas según actividad, mientras el Ordinario tributa sobre renta líquida (permite costos y deducciones). La conveniencia depende de tu margen de costos/gastos reales y debe simularse con contador antes del plazo anual de inscripción.

### 4. Checklist de higiene fiscal mensual (cero sorpresas)
- [ ] Emitir factura electrónica (si eres obligado) o documento equivalente con soporte de contrato.
- [ ] Guardar comprobante de pago PILA (IBC correcto) todos los meses.
- [ ] Archivar certificados de retención, extractos bancarios/brokers y facturas de deducciones en una carpeta anual por mes.
- [ ] Agendar una reunión de **pre-cierre fiscal en octubre/noviembre** con tu contador (no esperar a agosto del año siguiente).`,
          examples: [
            {
              label: "Cálculo ilustrativo de IBC para contractor independiente",
              input:
                "Ingreso neto mensual equivalente: COP 20,000,000 como contractor de software en Colombia.",
              output:
                "IBC mínimo (40%) = COP 8,000,000. Aportes aproximados mensuales sobre IBC: Salud (12.5%) = COP 1,000,000; Pensión (16%) = COP 1,280,000; ARL Riesgo I (~0.522%) ≈ COP 41,800. Total PILA ≈ COP 2,321,800/mes.",
              note: "Cotizar correctamente protege ante sanciones UGPP y además los aportes obligatorios a salud y pensión suelen ser ingresos no constitutivos de renta (validar con contador).",
            },
            {
              label: "Agenda de reunión de pre-cierre fiscal (noviembre) con contador",
              input:
                "Profesional tech con contrato laboral en Colombia + freelance ocasional en USD y ETFs en broker internacional.",
              output:
                "Preguntas clave: 1) ¿Qué topes en UVT superé este año (ingresos, patrimonio, activos en el exterior)? 2) ¿Cuánto cupo real me queda de deducciones/rentas exentas antes del 31 de diciembre? 3) ¿Debo presentar Declaración de Activos en el Exterior? 4) ¿Cómo soportamos la diferencia en cambio y los dividendos del broker?",
              note: "Llegar con números ordenados convierte al contador en un socio estratégico, no en un tramitador de última hora.",
            },
          ],
          actionableLab: {
            title: "Carpeta fiscal anual y checklist de pre-cierre con contador",
            durationMinutes: 25,
            stack: ["DIAN", "PILA / UGPP", "Carpeta Fiscal"],
            steps: [
              "Crea una estructura de carpetas para el año fiscal actual: `01-Ingresos-Facturas`, `02-Seguridad-Social-PILA`, `03-Deducciones-Certificados`, `04-Extractos-Inversiones`, `05-Declaraciones`.",
              "Verifica si tus aportes actuales de seguridad social corresponden al IBC legal (especialmente si tienes ingresos adicionales o remotos).",
              "Redacta 5 preguntas específicas sobre tu situación (laboral vs. B2B, activos en USD, deducciones vigentes, RST vs. Ordinario) y agenda tu revisión anual con contador.",
            ],
            deliverable:
              "Estructura de carpeta fiscal organizada + cuestionario de 5 puntos listo para tu contador público.",
          },
          assessmentPrompt:
            "Un desarrollador en Colombia pasa de contrato laboral local a contractor remoto ganando USD 5,000/mes y sigue pagando seguridad social sobre 1 salario mínimo sin guardar soporte de sus transferencias. ¿Qué 3 riesgos fiscales/legales enfrenta y qué pasos inmediatos debería validar con su contador?",
        },
      ],
    },
  ],
});

export const derechoTechPracticoTrack: LearningTrack = enrichCareerLifeTrack({
  id: "derecho-tech-practico",
  title: "Derecho Práctico para Tech",
  subtitle: "Contratos Laborales vs. B2B/USD, Propiedad Intelectual, NDA y Datos",
  icon: "shield-check",
  accentColor: "amber",
  evaluatorSystemPrompt:
    "Evalúa alfabetización legal preventiva para profesionales de tecnología (contratos laborales vs. contractor B2B/USD, propiedad intelectual, Prior Inventions, NDA, non-compete, protección de datos Ley 1581/GDPR y Estatuto del Consumidor). Aclara siempre que este contenido es educativo y no sustituye asesoría legal profesional.",
  diagnosticQuestions: [
    {
      id: "der-diag-1",
      levelCode: "Contratos · B2B",
      topic: "Laboral vs. Contractor internacional",
      prompt:
        "Al comparar una oferta laboral local en COP con una oferta contractor B2B en USD, ¿qué costos ocultos y cláusulas contractuales debes revisar antes de comparar solo el monto mensual?",
    },
    {
      id: "der-diag-2",
      levelCode: "IP · NDA",
      topic: "Propiedad intelectual y Prior Inventions",
      prompt:
        "¿Qué riesgo implica una cláusula de cesión total de propiedad intelectual sin anexo de Prior Inventions para alguien que mantiene proyectos open-source o side projects?",
    },
    {
      id: "der-diag-3",
      levelCode: "Datos · Consumidor",
      topic: "Ley 1581 / GDPR en entornos de QA",
      prompt:
        "¿Por qué clonar datos reales de clientes desde producción hacia un entorno de staging/QA viola principios de Ley 1581 y GDPR?",
    },
  ],
  levels: [
    {
      id: "der-l1",
      code: "Contratos · IP · Datos",
      title: "Contratos Tech, Propiedad Intelectual y Protección de Datos",
      description:
        "Criterio preventivo para leer contratos tech, proteger tus proyectos propios y aplicar privacidad real en ingeniería y vida diaria.",
      modules: [
        {
          id: "der-contratos-b2b",
          title: "Contrato Laboral vs. Contractor B2B/USD: Cláusulas Críticas",
          subtitle: "Cómo evaluar una oferta más allá del salario nominal",
          cognitiveLevel: "Práctico",
          objectives: [
            "Comparar compensación total real entre contrato laboral en Colombia (prestaciones sociales) y contractor B2B en USD.",
            "Identificar las 6 cláusulas críticas de todo contrato B2B: pago/net-terms, terminación, jurisdicción, responsabilidad, exclusividad y propiedad intelectual.",
            "Detectar señales de subordinación encubierta y negociar términos equilibrados antes de firmar.",
          ],
          officialResources: [
            {
              title: "Función Pública — Código Sustantivo del Trabajo (CO)",
              url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=33104",
            },
            {
              title: "Ministerio del Trabajo Colombia",
              url: "https://www.mintrabajo.gov.co/",
            },
          ],
          theoryMarkdown: `> **Nota legal:** Esta ruta ofrece criterio educativo preventivo y **no sustituye la asesoría de un abogado laboral o comercial**. Antes de firmar contratos de alto valor, equity complejo o disputas, consulta con un abogado habilitado en la jurisdicción aplicable.

### 1. Contrato Laboral (CO) vs. Contractor B2B (USD)
Un error frecuente es comparar salario bruto mensual 1:1. En Colombia, un contrato laboral indefinido incluye carga prestacional y protecciones que en B2B corren por tu cuenta:
- **Contrato Laboral (ordinario):** prima de servicios (1 mes/año), cesantías (1 mes/año), intereses sobre cesantías (12%), vacaciones pagadas (15 días hábiles/año), aportes patronales a salud/pensión/ARL/caja de compensación e indemnización por despido sin justa causa.
- **Salario Integral (CO):** aplica a partir de 13 SMMLV (10 base + 3 factor prestacional que cubre primas y cesantías, pero **no** vacaciones).
- **Contractor B2B (prestación de servicios / Independent Contractor):** autonomía técnica y de horario, sin prestaciones legales, seguridad social 100% a tu cargo, riesgo cambiario (TRM) y terminación usualmente más ágil (*at-will* o con preaviso de 15–30 días).

**Regla rápida de equivalencia financiera:** para igualar el costo total y riesgo de un contrato laboral ordinario en Colombia, una tarifa B2B suele requerir un multiplicador aproximado de **1.35× a 1.50×** sobre el salario laboral equivalente (ajustando por PTO pagado, bonos y cobertura de salud).

### 2. Las 6 cláusulas críticas que debes leer con lupa
1. **Pagos y Net Terms:** frecuencia (mensual/quincenal), moneda (USD), plazo de pago (\`Net-15\` o \`Net-30\`), quién asume comisiones de transferencia y qué pasa si hay mora.
2. **Terminación y Preaviso:** exigir reciprocidad (si te piden 30 días de preaviso para renunciar, que la empresa también dé 30 días o pago equivalente al terminar sin causa).
3. **Jurisdicción y Ley Aplicable:** en contratos US/EU suele fijarse Delaware, Nueva York o arbitraje internacional. Evalúa qué tan viable sería reclamar un impago (por eso importan pagos frecuentes y clientes verificados).
4. **Limitación de Responsabilidad (Limitation of Liability):** evitar responsabilidad ilimitada por daños indirectos o lucro cesante; buscar tope equivalente a los honorarios cobrados en los últimos 3–6 meses.
5. **Exclusividad y Conflict of Interest:** un contractor genuino no debería tener prohibición absoluta de trabajar con otros clientes no competidores.
6. **Gastos, equipo y PTO:** dejar por escrito días libres pagos (si se negociaron), feriados locales y suministro/propiedad de laptop.

### 3. Trampas comunes antes de firmar
- **Firmar bajo presión de "es estándar, nadie lo cambia":** los contratos comerciales siempre son negociables; incluso si no cambian el texto base, pueden añadir un *Addendum* o *Exhibit*.
- **Acuerdos verbales de bono o PTO fuera del contrato:** si no está escrito en el contrato o SOW (*Statement of Work*), legalmente no existe.`,
          examples: [
            {
              label: "Comparación financiera real: Laboral COP vs. B2B USD",
              input:
                "Oferta A: Laboral indefinido COP 12M/mes. Oferta B: Contractor USD 3,500/mes sin PTO pago ni bonos (TRM referencia COP 4,000 = COP 14M/mes).",
              output:
                "En Oferta A, sumando prima, cesantías, intereses, vacaciones y aportes patronales, el paquete equivalente supera ~COP 16M–17M/mes más estabilidad. En Oferta B, al descontar seguridad social (~COP 1.6M), 15 días de vacaciones no pagas y riesgo cambiario, el neto real queda por debajo de Oferta A.",
              note: "Siempre compara compensación anualizada neta ajustada por prestaciones, PTO, impuestos y riesgo de terminación.",
            },
            {
              label: "Negociación de cláusula de terminación asimétrica",
              input:
                "Cláusula borrador: 'El contratista debe dar 30 días de preaviso; la empresa puede terminar el contrato inmediatamente sin preaviso ni pago.'",
              output:
                "Propuesta profesional: 'Solicito alinear la cláusula de terminación sin causa para que sea recíproca: 15 o 30 días de preaviso escrito por cualquiera de las partes, manteniendo la terminación inmediata solo por incumplimiento material (for cause).'",
              note: "Pedir reciprocidad es razonable, profesional y muestra madurez comercial.",
            },
          ],
          actionableLab: {
            title: "Auditoría de contrato tech con checklist de 10 puntos",
            durationMinutes: 25,
            stack: ["Contratos B2B", "Compensación Total", "Checklist"],
            steps: [
              "Toma un contrato laboral o de servicios previo (o una plantilla pública de Independent Contractor Agreement) y subraya las 6 cláusulas críticas.",
              "Arma una hoja rápida comparando tu compensación anualizada actual en formato laboral vs. el monto mínimo en USD que necesitarías en B2B (incluyendo PILA, 15 días de descanso y colchón cambiario).",
              "Redacta 2 correos cortos y respetuosos para negociar: (1) reciprocidad de preaviso y (2) tope de responsabilidad.",
            ],
            deliverable:
              "Checklist personal de 10 puntos para contratos + calculadora de equivalencia Laboral vs. B2B.",
          },
          assessmentPrompt:
            "Recibes una oferta como contractor remoto en USD con pago Net-45, responsabilidad ilimitada por daños indirectos y terminación inmediata sin preaviso por parte de la empresa. ¿Cuáles son los 3 riesgos principales y cómo propondrías ajustarlos sin sonar conflictivo?",
        },
        {
          id: "der-ip-nda-noncompete",
          title: "Propiedad Intelectual, Prior Inventions, NDA y Non-Compete",
          subtitle: "Protege tus proyectos personales, código open-source y movilidad laboral",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Entender qué cubre una cláusula de Cesión de Propiedad Intelectual (Work Made for Hire / IP Assignment) y cómo acotarla al horario y recursos de la empresa.",
            "Redactar y adjuntar un anexo de Prior Inventions para blindar tus side projects antes de firmar.",
            "Distinguir NDA, Non-Solicitation y Non-Compete, y detectar red flags de alcance excesivo.",
          ],
          officialResources: [
            {
              title: "OMPI / WIPO — Propiedad Intelectual y Software",
              url: "https://www.wipo.int/copyright/en/",
            },
            {
              title: "Dirección Nacional de Derecho de Autor (Colombia)",
              url: "https://www.derechodeautor.gov.co/",
            },
          ],
          theoryMarkdown: `> **Nota legal:** Contenido estrictamente educativo para detectar riesgos tempranos; no reemplaza revisión por un abogado especialista en propiedad intelectual o derecho laboral.

### 1. Propiedad Intelectual (IP) en software: qué cedes y qué debes proteger
En contratos tech internacionales es normal que todo lo desarrollado **para la empresa** (código, arquitectura, documentación) pertenezca a la empresa (*IP Assignment* / *Work Made for Hire*). El peligro aparece cuando la redacción es **sobre-amplia**:
- **Red flag clásica:** *"El contratista/empleado cede toda invención o software creado durante la vigencia del contrato, dentro o fuera del horario laboral."*
- **Riesgo real:** si construyes un side project (por ejemplo una app educativa o librería open-source) el fin de semana, la empresa podría reclamar titularidad si no existe exclusión expresa.

**Los 3 candados de protección:**
1. **Alcance acotado:** limitar la cesión a trabajos creados *en el marco de los servicios contratados*, *con recursos/equipos de la empresa* o *relacionados directamente con el negocio del cliente*.
2. **Anexo de Prior Inventions (Exhibit A):** listar expresamente todos tus proyectos existentes antes de iniciar el contrato para que queden excluidos.
3. **Higiene operativa:** nunca desarrolles proyectos personales en la laptop corporativa, ni con cuentas de correo/GitHub de la empresa, ni en horario laboral.

### 2. NDA (Confidencialidad): qué es razonable y qué es abusivo
Un **NDA (Non-Disclosure Agreement)** protege información confidencial real (código propietario, clientes, pricing, roadmaps).
- **Exclusiones estándar que todo buen NDA debe tener:** información que ya es pública, que ya conocías previamente, que recibiste legítimamente de un tercero o que desarrollaste de forma independiente sin usar información confidencial.
- **Duración razonable:** 2 a 5 años tras terminar la relación (excepto secretos industriales estrictos). Un NDA perpetuo sobre "cualquier conversación" es excesivo.

### 3. Non-Compete vs. Non-Solicitation
- **Non-Solicitation (No captación):** te comprometes durante 6–12 meses a no llevarte clientes ni reclutar activamente empleados de la empresa. Suele ser razonable si está acotado.
- **Non-Compete (No competencia):** restringe trabajar para competidores después de salir. En muchos países (incluida Colombia en materia laboral post-contractual) los pactos de no competencia sin compensación adecuada tienen fuertes límites de validez, pero en contratos B2B internacionales pueden usarse para intimidar o litigar.
- **Cómo negociarlo:** pedir eliminarlo o restringirlo estrictamente a competidores directos nombrados, duración máxima de 6 meses y compensación económica durante la restricción.

### 4. Trampas comunes
- **Dejar el Exhibit de Prior Inventions en blanco por afán:** si no listas tus proyectos previos, pierdes la prueba más limpia de titularidad anterior.
- **Subir código propietario a herramientas de IA personales sin autorización:** viola el NDA y puede ser causal inmediata de terminación *for cause*.`,
          examples: [
            {
              label: "Redacción de exclusión en Exhibit de Prior Inventions",
              input:
                "Tienes un proyecto personal web/móvil de aprendizaje y contribuciones open-source antes de entrar a una fintech.",
              output:
                "Exhibit A — Prior & Personal Projects: 'LearningOS (plataforma personal de estudio y gestión de hábitos, repositorio personal previo a la fecha de inicio) y contribuciones open-source no relacionadas con servicios financieros ni desarrolladas con equipos o información confidencial de la Empresa.'",
              note: "Nombrar el proyecto de forma clara pero sin revelar secretos personales establece fecha y separación limpia.",
            },
            {
              label: "Respuesta profesional ante cláusula de IP sobre tiempo libre",
              input:
                "El contrato dice que la empresa es dueña de 'cualquier software escrito durante la relación contractual'.",
              output:
                "'Estoy totalmente de acuerdo en que todo el trabajo realizado para la empresa o con sus recursos les pertenezca al 100%. Mantengo proyectos educativos personales fuera de horario y en mi equipo propio; ¿podemos acotar la cláusula de IP a entregables del rol y negocios relacionados, y adjuntar mi lista de Prior Inventions?'",
              note: "La mayoría de empresas tech serias aceptan esta aclaración sin fricción porque protege a ambas partes.",
            },
          ],
          actionableLab: {
            title: "Tu Anexo de Prior Inventions y protocolo de higiene IP",
            durationMinutes: 20,
            stack: ["IP Assignment", "Prior Inventions", "NDA"],
            steps: [
              "Redacta tu propio documento reutilizable 'Exhibit A — Prior Inventions' listando tus repositorios, apps personales, blogs o frameworks propios.",
              "Revisa tu entorno actual y confirma separación estricta: cuentas Git/SSH personales vs. trabajo, dispositivos y uso autorizado de herramientas de IA.",
              "Escribe una plantilla de 4 líneas para solicitar acotamiento de IP y eliminación/reducción de Non-Compete en futuras ofertas.",
            ],
            deliverable:
              "Anexo de Prior Inventions listo para adjuntar + checklist de higiene de propiedad intelectual.",
          },
          assessmentPrompt:
            "Un contrato remoto B2B incluye una cláusula de cesión de todo software que escribas durante el contrato y un Non-Compete global de 2 años en 'tecnología y software'. ¿Qué riesgos concretos implica y qué 3 cambios exactos propondrías antes de firmar?",
        },
        {
          id: "der-datos-consumidor",
          title: "Protección de Datos (Ley 1581 / GDPR) y Estatuto del Consumidor",
          subtitle: "Privacidad práctica en software, QA y defensa de derechos cotidianos",
          cognitiveLevel: "Práctico",
          objectives: [
            "Aplicar principios de minimización, finalidad y anonimización de datos personales (PII) en ingeniería y entornos QA.",
            "Ejercer derechos de Habeas Data (conocer, actualizar, rectificar y suprimir) bajo Ley 1581 de 2012 y GDPR.",
            "Usar herramientas prácticas del Estatuto del Consumidor en Colombia (garantía, derecho de retracto, reversión de pago y PQRS).",
          ],
          officialResources: [
            {
              title: "SIC Colombia — Protección de Datos Personales",
              url: "https://www.sic.gov.co/proteccion-de-datos-personales",
            },
            {
              title: "GDPR Official Legal Text (EUR-Lex)",
              url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
            },
          ],
          theoryMarkdown: `> **Nota legal:** Esta guía brinda alfabetización práctica sobre privacidad y derechos del consumidor; **no constituye asesoría jurídica**. Ante incidentes de brecha de datos o reclamaciones formales complejas, acude a un abogado o al oficial de protección de datos (DPO).

### 1. Ley 1581 de 2012 (Colombia) y GDPR (Europa): principios compartidos
Tanto la Ley 1581 (vigilada por la SIC) como el GDPR exigen tratar datos personales (PII: nombre, cédula, correo, teléfono, IP identificable, biometría, salud) bajo principios estrictos:
- **Finalidad y autorización:** solo recolectar datos para un fin legítimo informado y con base legal/consentimiento previo y expreso.
- **Minimización:** recolectar únicamente el dato estrictamente necesario.
- **Seguridad y confidencialidad:** proteger contra acceso no autorizado, filtración o uso indebido.
- **Datos sensibles:** salud, biometría, orientación política/religiosa o datos de menores requieren protección reforzada.

### 2. Privacidad en ingeniería y QA (donde ocurren las brechas reales)
Como profesional tech o QA, eres línea directa de defensa frente a fugas de PII:
- **Nunca clonar producción a QA/Staging sin anonimización:** copiar nombres, correos o documentos reales a ambientes con menor seguridad viola finalidad y seguridad.
- **Logs, Crashlytics y Analytics:** auditar que los payloads HTTP, stack traces y eventos de analítica **no registren** tokens, contraseñas, números de tarjeta, cédulas ni correos en texto plano.
- **Retención y borrado:** verificar que el flujo de "Eliminar cuenta" realmente elimine o anonimice datos en tablas relacionadas y backups según política.

### 3. Derechos cotidianos en Colombia: Habeas Data y Estatuto del Consumidor (Ley 1480)
- **Habeas Data (Ley 1581 / Ley 1266):** tienes derecho a conocer qué datos tiene una entidad sobre ti, actualizarlos, rectificar reportes erróneos en centrales de riesgo y solicitar supresión de bases comerciales/spam (incluyendo el Registro de Números Excluidos de la CRC).
- **Derecho de Retracto (compras a distancia/e-commerce):** regla general de **5 días hábiles** desde la entrega del bien o celebración del contrato de servicios (con excepciones legales como bienes perecederos o uso personal).
- **Reversión del pago:** aplica en compras electrónicas por fraude, operación no solicitada, producto no recibido o defectuoso, siguiendo el procedimiento y plazos legales ante comercio y emisor del pago.
- **Garantía legal y PQRS:** toda reclamación debe radicarse por escrito guardando número de radicado; si no responden o vulneran derechos, existe ruta ante la SIC (*SIC Facilita* / demanda de protección al consumidor).

### 4. Trampas comunes
- **Usar datos reales "solo para reproducir un bug rápido" en local:** los dumps locales sin cifrar en laptops son una causa clásica de brecha de datos.
- **Reclamar solo por teléfono sin radicado:** sin soporte escrito ni fecha de radicación, pierdes trazabilidad de plazos legales.`,
          examples: [
            {
              label: "Auditoría de logs en app móvil (PII leak)",
              input:
                "Log de error en QA: `POST /api/login failed for user juan.perez@mail.com, doc=1020304050, token=eyJhbGci...`",
              output:
                "Log corregido: `POST /api/login failed [errorCode=AUTH_INVALID_CREDENTIALS, userIdHash=8f3a9c, requestId=req_9182]` — cero PII y cero secretos en logs.",
              note: "Redacción y enmascaramiento en el logger central evita fugas incluso si un tercero compromete el agregador de logs.",
            },
            {
              label: "Reclamación estructurada de Habeas Data / Consumidor",
              input:
                "Una empresa te sigue enviando SMS comerciales diarios tras pedir por teléfono que no lo hagan.",
              output:
                "Radicado escrito (correo oficial / PQRS) citando Ley 1581 de 2012 solicitando supresión inmediata de tu número de bases comerciales + copia de evidencia + registro en RNE de la CRC. Si incumplen en plazo legal, queja documentada ante la SIC.",
              note: "Documentar fecha, radicado y evidencia convierte una molestia en un proceso exigible.",
            },
          ],
          actionableLab: {
            title: "Auditoría de privacidad QA y política de datos sintéticos",
            durationMinutes: 20,
            stack: ["Ley 1581", "GDPR", "QA Privacy"],
            steps: [
              "Revisa un proyecto o app donde trabajes y verifica 3 superficies: logs de consola/crash, ambientes de staging y capturas de pantalla en tickets de Jira.",
              "Escribe 4 reglas concretas de datos sintéticos/anonimización para tu equipo (ej. usar dominios `@example.com` y generadores Faker).",
              "Revisa una política de privacidad o correo comercial que recibas y redacta una plantilla reutilizable de solicitud de supresión de datos (Habeas Data).",
            ],
            deliverable:
              "Mini-política de 4 reglas de privacidad para QA + plantilla personal de solicitud Habeas Data.",
          },
          assessmentPrompt:
            "Un desarrollador propone descargar un backup de la base de datos de producción a los laptops del equipo para depurar un fallo de checkout más rápido. Explica qué principios de Ley 1581/GDPR se vulneran y qué alternativa técnica segura propones.",
        },
      ],
    },
  ],
});

export const negotiationInfluenceTrack: LearningTrack = enrichCareerLifeTrack({
  id: "negotiation-influence",
  title: "Negociación, Influencia & Decisiones",
  subtitle: "Alto ROI · Ofertas Salariales USD, BATNA, Anclaje y Criterio Ejecutivo",
  icon: "sparkles",
  accentColor: "amber",
  evaluatorSystemPrompt:
    "Evalúa estrategia de negociación salarial/ejecutiva y toma de decisiones de alto impacto (BATNA, ZOPA, anclaje, empatía táctica, mirroring, labeling, preguntas calibradas, decisiones Tipo 1/2, Pre-Mortem y sesgos cognitivos).",
  diagnosticQuestions: [
    {
      id: "neg-diag-1",
      levelCode: "Negociación · BATNA",
      topic: "Expectativa salarial y anclaje",
      prompt:
        "En la primera llamada de screening, un reclutador te pide tu expectativa salarial exacta antes de compartir la banda. ¿Cómo respondes usando datos de mercado sin anclarte demasiado bajo?",
    },
    {
      id: "neg-diag-2",
      levelCode: "Empatía Táctica",
      topic: "Preguntas calibradas y labeling",
      prompt:
        "Un gerente te dice: 'No hay presupuesto para subirte el sueldo este año'. ¿Cómo respondes usando labeling y una pregunta calibrada con 'Cómo' o 'Qué' en vez de discutir?",
    },
    {
      id: "neg-diag-3",
      levelCode: "Decisiones · Sesgos",
      topic: "Decisiones Tipo 1 vs. Tipo 2 y Pre-Mortem",
      prompt:
        "¿Cómo diferencias una decisión irreversible (Tipo 1) de una reversible (Tipo 2) y cómo usas un Pre-Mortem de 15 minutos antes de elegir entre dos ofertas de trabajo?",
    },
  ],
  levels: [
    {
      id: "neg-l1",
      code: "Alto ROI · Criterio",
      title: "Negociación Salarial, Empatía Táctica y Decisiones de Alto Impacto",
      description:
        "Frameworks probados para negociar compensación USD/COP, liderar conversaciones difíciles y tomar decisiones con menos sesgos.",
      modules: [
        {
          id: "neg-m1-salary-batna",
          title: "BATNA, ZOPA, Anclaje y Negociación Salarial (USD / COP)",
          subtitle: "Una sola buena negociación paga años de estudio",
          cognitiveLevel: "Senior",
          objectives: [
            "Calcular tu BATNA, precio de reserva y rango objetivo respaldado por datos reales de mercado.",
            "Aplicar anclaje basado en evidencia y negociar compensación total (base, bono, equity, PTO, revisión a 6 meses).",
            "Ejecutar una contraoferta escrita que fortalezca la relación en vez de generar fricción.",
          ],
          officialResources: [
            {
              title: "Harvard Program on Negotiation — BATNA Basics",
              url: "https://www.pon.harvard.edu/tag/batna/",
            },
            {
              title: "Levels.fyi — Tech Compensation Benchmarks",
              url: "https://www.levels.fyi/",
            },
          ],
          theoryMarkdown: `### 1. La anatomía de toda negociación: BATNA, Reserva y ZOPA
Negociar no es regatear ni pelear: es resolver un problema de asignación de valor con información clara.
- **BATNA (Best Alternative to a Negotiated Agreement):** tu mejor plan B real si esta negociación no se cierra (tu empleo actual, otra oferta avanzada, clientes freelance). **Tu poder en la mesa es directamente proporcional a la fuerza de tu BATNA.**
- **Precio de Reserva (Walk-away point):** el mínimo absoluto por debajo del cual prefieres ejecutar tu BATNA.
- **ZOPA (Zone of Possible Agreement):** el rango donde tu mínimo aceptable se solapa con el máximo que la empresa está dispuesta a pagar.

### 2. Anclaje con datos y manejo de la pregunta de expectativa
El primer número creíble puesto sobre la mesa genera un **sesgo de anclaje** que arrastra toda la conversación.
- **En screening inicial:** intenta primero obtener la banda salarial (*"Para asegurar alineación, ¿cuál es el rango presupuestado para este rol?"*).
- **Si insisten en un número:** da un **rango respaldado por mercado** cuyo piso sea un número con el que realmente estarías feliz, aclarando que depende de la compensación total (prestaciones, PTO, bono, modalidad laboral vs. B2B).
- **Nunca menciones tu salario actual como techo:** tu valor depende del impacto del rol nuevo y del mercado (US/LATAM), no de cuánto te pagaban antes.

### 3. Negociar el paquete completo (cuando el salario base tiene tope)
Si la empresa llega al techo de su banda salarial, desplaza la conversación a **palancas de compensación total**:
- Bono de firma (*sign-on bonus*) para cubrir prima/bono que dejas atrás.
- Revisión salarial formal a 6 meses atada a 2–3 entregables medibles por escrito.
- Días de PTO adicionales, presupuesto anual de formación/certificaciones, estipendio de home office o equipo.

### 4. Trampas comunes
- **Aceptar en vivo por teléfono:** agradece con entusiasmo y pide 24–48 horas para revisar la oferta escrita completa.
- **Justificar con necesidades personales ("subió mi arriendo"):** negocia desde **valor de mercado e impacto medible** ("reduje incidentes en producción 40% y lideré automatización móvil"), nunca desde gastos personales.`,
          examples: [
            {
              label: "Respuesta en primera llamada sobre expectativa salarial",
              input: "Recruiter: 'Antes de avanzar, ¿cuál es tu expectativa salarial?'",
              output:
                "'Estoy muy entusiasmado con el rol. Para asegurar que estamos alineados, ¿podrías compartirme la banda presupuestada para la posición? [Si insisten:] Según benchmarks de mercado para Senior QA Automation remoto y el alcance técnico que discutimos, estoy apuntando a un rango de USD 5,500–6,500 mensuales en compensación total, flexible según beneficios y estructura del contrato.'",
              note: "Primero buscas información; si debes anclar, anclas alto con criterio de mercado y vinculándolo al paquete completo.",
            },
            {
              label: "Correo de contraoferta colaborativa",
              input:
                "Oferta recibida: USD 4,800/mes. Tu objetivo: USD 5,500/mes. Tienes empleo estable actual (BATNA sólida).",
              output:
                "'Muchas gracias por la oferta y por las conversaciones con el equipo; estoy muy motivado con el reto de escalar la plataforma móvil. Revisando el alcance del rol —liderar arquitectura de pruebas y reducir regresiones de release— y referencias de mercado, ¿hay margen para llegar a USD 5,500 mensuales? Si logramos acercarnos a ese número, estoy listo para firmar esta misma semana.'",
              note: "Combina entusiasmo genuino + anclaje basado en impacto + señal clara de cierre rápido.",
            },
          ],
          actionableLab: {
            title: "Hoja de preparación BATNA y guion de contraoferta personal",
            durationMinutes: 25,
            stack: ["BATNA", "Levels.fyi", "Negotiation Script"],
            steps: [
              "Investiga 3 referencias salariales reales para tu rol objetivo (local COP y remoto USD) y define: Ancla ideal, Objetivo realista y Precio de reserva.",
              "Documenta tu BATNA actual y 3 acciones concretas para fortalecerla en los próximos 60 días (ej. entrevistas activas, portafolio medible, ahorro de 6 meses).",
              "Redacta dos plantillas listas para usar: (1) respuesta de screening y (2) correo de contraoferta con 3 palancas no salariales de respaldo.",
            ],
            deliverable:
              "Hoja BATNA de 1 página + 2 guiones de negociación salarial listos para personalizar.",
          },
          assessmentPrompt:
            "Te ofrecen USD 4,500/mes como contractor (tu objetivo era USD 5,200) y el recruiter dice que el presupuesto base está cerrado en USD 4,700. ¿Cómo estructuras tu respuesta para maximizar la compensación total sin quemar la relación?",
        },
        {
          id: "neg-m2-tactical-empathy",
          title: "Empatía Táctica, Mirroring y Preguntas Calibradas",
          subtitle: "Desactivar resistencias y descubrir restricciones ocultas",
          cognitiveLevel: "Senior",
          objectives: [
            "Usar Mirroring (espejo) y Labeling (etiquetado emocional) para bajar la defensividad de la contraparte.",
            "Formular preguntas calibradas ('¿Cómo...?', '¿Qué...?') que inviten a la contraparte a co-diseñar la solución.",
            "Aplicar auditoría de acusaciones antes de conversaciones difíciles con jefes, clientes o equipos.",
          ],
          officialResources: [
            {
              title: "Harvard Program on Negotiation — Active Listening",
              url: "https://www.pon.harvard.edu/daily/conflict-resolution/active-listening-in-negotiation/",
            },
            {
              title: "The Black Swan Group — Tactical Empathy Concepts",
              url: "https://www.blackswanltd.com/newsletter",
            },
          ],
          theoryMarkdown: `### 1. Qué es la Empatía Táctica (y qué NO es)
Popularizada por Chris Voss, la **empatía táctica** no significa estar de acuerdo ni ceder: significa **demostrar comprensión precisa de la perspectiva y restricciones del otro** para desactivar su modo defensivo y obtener información real.

### 2. Las 3 herramientas verbales de alto impacto
1. **Mirroring (Espejo):** repetir con tono curioso y calmado las últimas 1–3 palabras clave que dijo la otra persona y hacer silencio 3 segundos.
   - Efecto: la otra persona amplía y revela el motivo oculto detrás de su postura.
2. **Labeling (Etiquetado):** nombrar en voz alta la emoción o preocupación percibida sin juzgar, usando fórmulas neutrales:
   - *"Parece que..."*, *"Suena a que..."*, *"Da la impresión de que..."* (evita *"Lo que yo escucho es..."*, que suena artificial).
3. **Preguntas Calibradas (abiertas con *Cómo* o *Qué*):** evitan el *"¿Por qué?"* (que dispara defensividad) y trasladan el problema a resolución conjunta:
   - *"¿Cómo podríamos hacer que esto funcione dentro de las restricciones actuales?"*
   - *"¿Qué tendría que pasar en los próximos 6 meses para justificar este nivel de compensación?"*

### 3. Auditoría de Acusaciones (Accusation Audit)
Antes de pedir un aumento, negociar alcance o dar feedback difícil, **nombra tú primero los temores o críticas que el otro podría pensar**:
- Ejemplo: *"Probablemente sientas que hablar de ajuste salarial en medio de un trimestre apretado es inoportuno..."*
- Efecto: desarma la objeción antes de que crezca y genera alivio inmediato.

### 4. Buscar el "Tienes razón" ("That's right"), no el "Sí" falso
Un "sí" rápido suele ser solo una forma educada de sacarte de encima. El verdadero punto de quiebre ocurre cuando resumes la postura y metas del otro con tanta precisión que responde **"Exacto, tienes razón"**. Solo entonces propones tu solución.`,
          examples: [
            {
              label: "Desbloquear un 'No hay presupuesto' en revisión salarial",
              input: "Manager: 'Hiciste un gran año, pero finanzas congeló presupuestos hasta nuevo aviso.'",
              output:
                "Labeling + Pregunta calibrada: 'Suena a que tienes presión fuerte de finanzas este trimestre y poco margen en el presupuesto actual. ¿Cómo podríamos estructurar un plan para los próximos 6 meses —con metas claras de impacto— que te facilite defender mi promoción en el próximo ciclo, o qué palancas fuera del salario base sí están disponibles hoy?'",
              note: "Conviertes al manager de adversario en aliado para navegar las restricciones de finanzas.",
            },
            {
              label: "Negociar alcance irreal con un Product Manager",
              input: "PM: 'Necesitamos las 5 features para el viernes sin excepción.'",
              output:
                "Mirroring + Pregunta calibrada: '¿Las 5 para el viernes? [pausa] Parece que hay un compromiso importante con el cliente. Con el equipo actual podemos entregar 2 con calidad de producción para el viernes o las 5 con riesgo alto de fallos en checkout. ¿Qué combinación protege mejor el objetivo del cliente esta semana?'",
              note: "Haces visible el trade-off sin sonar negativo ni bloquear por terquedad.",
            },
          ],
          actionableLab: {
            title: "Simulación de conversación difícil con 3 herramientas tácticas",
            durationMinutes: 20,
            stack: ["Tactical Empathy", "Labeling", "Calibrated Questions"],
            steps: [
              "Elige una conversación difícil real pendiente (aumento, reducción de alcance, feedback a un par o negociación con cliente).",
              "Redacta: (1) una Auditoría de Acusaciones de 2 frases, (2) dos Labels ('Parece que...') y (3) dos Preguntas Calibradas con 'Cómo' o 'Qué'.",
              "Léelo en voz alta en tono calmado y pausado (grabando 60 segundos si puedes) eliminando cualquier tono defensivo o agresivo.",
            ],
            deliverable:
              "Guion táctico de 1 página listo para tu próxima conversación clave.",
          },
          assessmentPrompt:
            "Un cliente B2B te pide añadir trabajo fuera del contrato original 'como favor rápido' y amenaza implícitamente con no renovar si no lo haces. Redacta una respuesta usando Labeling y una Pregunta Calibrada que proteja tus límites y la relación.",
        },
        {
          id: "neg-m3-decisions-biases",
          title: "Toma de Decisiones Tipo 1/2, Pre-Mortem y Sesgos Cognitivos",
          subtitle: "Calidad de decisiones bajo incertidumbre en carrera y arquitectura",
          cognitiveLevel: "Estratégico",
          objectives: [
            "Clasificar decisiones en Tipo 1 (irreversibles) y Tipo 2 (reversibles) para asignar velocidad y rigor adecuados.",
            "Ejecutar un análisis Pre-Mortem y una matriz ponderada antes de decisiones mayores de carrera, finanzas o tecnología.",
            "Neutralizar 5 sesgos cognitivos de alto costo: costo hundido, confirmación, anclaje, statu quo y exceso de confianza.",
          ],
          officialResources: [
            {
              title: "Farnam Street — Mental Models & Decision Making",
              url: "https://fs.blog/mental-models/",
            },
            {
              title: "Harvard Business Review — Performing a Project Premortem",
              url: "https://hbr.org/2007/09/performing-a-project-premortem",
            },
          ],
          theoryMarkdown: `### 1. Decisiones Tipo 1 vs. Tipo 2 (Marco de Jeff Bezos)
Gran parte de la parálisis y los errores graves vienen de aplicar el mismo proceso a todas las decisiones:
- **Tipo 1 (Puerta de un solo sentido / Irreversibles):** alto costo de revertir (ej. cambiar de empleo/país, firmar un contrato con non-compete, elegir arquitectura de base de datos core, comprar vivienda). Requieren análisis pausado, consulta externa, Pre-Mortem y margen de seguridad.
- **Tipo 2 (Puerta de doble sentido / Reversibles):** bajo costo de revertir (ej. probar una herramienta de productividad, lanzar un feature flag al 5%, cambiar formato de Daily). Deben tomarse **rápido con ~70% de la información** y ajustarse con feedback real.

### 2. El Pre-Mortem (Gary Klein): detectar fallos antes de comprometerte
Los grupos suelen caer en optimismo excesivo cuando ya eligieron un plan. El **Pre-Mortem** invierte la pregunta:
1. Imagina que **pasó 1 año y la decisión fue un fracaso rotundo**.
2. En 5 minutos en silencio, escribe las **5 razones más probables** por las que fracasó (ej. "el cliente recortó presupuesto", "el manager cambió", "la deuda técnica nos impidió entregar").
3. Diseña hoy una señal temprana o plan de mitigación para las 2 causas más peligrosas.

### 3. Los 5 sesgos cognitivos más caros en carrera y tech
- **Falacia del costo hundido (Sunk Cost):** seguir en un trabajo tóxico, proyecto fallido o inversión mala solo por el tiempo/dinero ya invertido. *Antídoto:* preguntar *"Si empezara hoy desde cero, ¿volvería a elegir esto?"*
- **Sesgo de confirmación:** buscar solo evidencia que respalde lo que ya quieres creer. *Antídoto:* asignar explícitamente el rol de abogado del diablo.
- **Sesgo del statu quo:** sobreestimar el riesgo de cambiar y subestimar el costo invisible de quedarse quieto 3 años.
- **Resulting (juzgar por el resultado y no por el proceso):** una buena decisión con 80% de probabilidad de éxito puede salir mal el 20% de las veces; evalúa la calidad de tu proceso y tus supuestos.
- **Exceso de confianza en estimaciones (Planning Fallacy):** subestimar tiempos y costos. *Antídoto:* usar **Outside View** (¿cuánto han tardado proyectos similares en el pasado?).

### 4. Diario de Decisiones (Decision Journal)
Para decisiones Tipo 1, registra en 10 líneas antes de saber el resultado: contexto, alternativas evaluadas, supuestos clave, qué tendría que ser verdad para que salga bien y fecha de revisión en 6 meses. Esto elimina el sesgo retrospectivo (*"yo ya sabía"*) y acelera tu criterio.`,
          examples: [
            {
              label: "Pre-Mortem para elegir entre dos ofertas de trabajo",
              input:
                "Oferta 1: Startup temprana USD 6,000/mes con runway de 10 meses. Oferta 2: Empresa consolidada USD 5,200/mes con equipo estable y plan de crecimiento.",
              output:
                "Pre-Mortem Oferta 1 (fracaso en 12 meses): la ronda Serie A se retrasa, hay recortes al mes 8 y pierdes estabilidad sin indemnización. Mitigación si eliges Oferta 1: exigir transparencia sobre runway/burn rate actual y tener fondo de emergencia de 9 meses antes de entrar.",
              note: "El Pre-Mortem no te dice qué elegir, pero hace visibles riesgos que el entusiasmo por el salario nominal ocultaba.",
            },
            {
              label: "Desarmar falacia del costo hundido en un proyecto técnico",
              input:
                "Llevas 4 meses manteniendo un framework propio de pruebas frágil y te resistes a migrar a Playwright/Appium estándar por el esfuerzo invertido.",
              output:
                "Pregunta filtro: 'Si hoy arrancáramos el proyecto desde cero, ¿construiríamos este framework propio?' Respuesta: No. Los 4 meses ya son pasado; la decisión racional compara el costo futuro de mantenerlo 12 meses vs. 3 semanas de migración.",
              note: "Las decisiones racionales solo evalúan costos y beneficios futuros.",
            },
          ],
          actionableLab: {
            title: "Decision Journal + Pre-Mortem de una decisión real pendiente",
            durationMinutes: 25,
            stack: ["Decision Journal", "Pre-Mortem", "Matriz Ponderada"],
            steps: [
              "Elige una decisión Tipo 1 que estés evaluando (carrera, finanzas, estudio o arquitectura) y lista al menos 3 opciones (incluyendo 'no hacer nada').",
              "Crea una matriz ponderada con 4 criterios clave (sumando 100% de peso) y puntúa cada opción del 1 al 5.",
              "Ejecuta un Pre-Mortem de 5 minutos sobre tu opción ganadora: escribe 3 causas de fracaso y 2 mitigaciones concretas, y guarda la entrada en tu Decision Journal.",
            ],
            deliverable:
              "Entrada de Decision Journal con matriz ponderada y Pre-Mortem de 1 página.",
          },
          assessmentPrompt:
            "Un colega lleva 2 años en un rol estancado sin aprendizaje ni aumento, pero no busca opciones porque 'ya invertí mucho tiempo construyendo reputación aquí'. Identifica los 2 sesgos cognitivos en juego y diseña un ejercicio breve de Pre-Mortem + Decision Journal para ayudarle a decidir con claridad.",
        },
      ],
    },
  ],
});

export const healthSleepEnergyTrack: LearningTrack = enrichCareerLifeTrack({
  id: "health-sleep-energy",
  title: "Salud, Sueño & Gestión de Energía",
  subtitle: "Alto ROI Diario · Sueño, Fuerza, Nutrición Sostenible y Ergonomía Remota",
  icon: "sparkles",
  accentColor: "emerald",
  evaluatorSystemPrompt:
    "Evalúa hábitos sostenibles basados en evidencia sobre sueño, entrenamiento de fuerza, nutrición práctica, ergonomía en trabajo remoto y manejo de estrés. Aclara siempre que este contenido es educativo y no sustituye consulta o diagnóstico médico.",
  diagnosticQuestions: [
    {
      id: "health-diag-1",
      levelCode: "Sueño · Memoria",
      topic: "Presión de sueño y ritmo circadiano",
      prompt:
        "¿Por qué tomar café a las 4:00 p.m. y mirar pantallas brillantes a medianoche deteriora la consolidación de memoria aunque logres 'dormir' 7 horas?",
    },
    {
      id: "health-diag-2",
      levelCode: "Fuerza · Nutrición",
      topic: "Dosis mínima efectiva de fuerza y proteína",
      prompt:
        "Para un profesional remoto con agenda ajustada, ¿cuál es una dosis mínima efectiva semanal de fuerza, actividad diaria (pasos) y estructura de comidas para sostener energía sin dietas extremas?",
    },
    {
      id: "health-diag-3",
      levelCode: "Ergonomía · Estrés",
      topic: "Prevención de fatiga en escritorio",
      prompt:
        "¿Qué 3 ajustes ergonómicos y de pausas activas reducen más rápido la tensión cervical, fatiga visual y agotamiento mental en jornadas de 8 horas frente a pantalla?",
    },
  ],
  levels: [
    {
      id: "health-l1",
      code: "Energía · Longevidad",
      title: "Sueño, Fuerza Sostenible, Nutrición y Ergonomía Remota",
      description:
        "Protocolos simples y sostenibles para proteger el cerebro, la salud metabólica y el rendimiento cognitivo diario.",
      modules: [
        {
          id: "health-m1-sleep-strength",
          title: "Arquitectura del Sueño y Consolidación de Memoria",
          subtitle: "El multiplicador silencioso del aprendizaje, SRS y foco profundo",
          cognitiveLevel: "Práctico",
          objectives: [
            "Comprender los dos motores del sueño (ritmo circadiano y presión de adenosina) y sus fases (sueño profundo N3 y REM).",
            "Aplicar un protocolo de higiene del sueño basado en luz matutina, ventana de cafeína y horario estable.",
            "Corregir hábitos nocturnos que fragmentan el sueño sin depender de soluciones extremas.",
          ],
          officialResources: [
            {
              title: "CDC — About Sleep and Sleep Hygiene",
              url: "https://www.cdc.gov/sleep/about/index.html",
            },
            {
              title: "NIH / NHLBI — Why Is Sleep Important?",
              url: "https://www.nhlbi.nih.gov/health/sleep/why-sleep-important",
            },
          ],
          theoryMarkdown: `> **Nota de salud:** Este contenido promueve hábitos generales basados en evidencia y **no sustituye consulta médica**. Si presentas insomnio crónico (> 3 meses), ronquidos fuertes con pausas respiratorias (posible apnea) o somnolencia diurna severa, consulta a un médico.

### 1. Por qué el sueño es la base del aprendizaje técnico y de idiomas
Dormir no es "apagar" el cerebro: es la fase donde se ejecuta el mantenimiento cognitivo:
- **Sueño profundo (NREM N3):** reparación física, regulación inmune/metabólica y transferencia de recuerdos declarativos desde el hipocampo hacia la corteza (consolida lo que estudiaste hoy).
- **Sueño REM:** integración creativa, regulación emocional y consolidación de habilidades procedimentales (idiomas, música, resolución de problemas).
- **Costo de la privación crónica:** dormir 6 horas durante 10 días seguidos produce un deterioro de atención equivalente a pasar 24 horas despierto, pero el cerebro *deja de notar* cuán deteriorado está.

### 2. Los dos reguladores biológicos del sueño
1. **Ritmo Circadiano (reloj de ~24h):** sincronizado principalmente por la **luz natural**. Exponerse a 10–15 minutos de luz solar exterior al despertar fija el temporizador para liberar melatonina ~14–16 horas después.
2. **Presión de Sueño (Adenosina):** se acumula desde que despiertas. La cafeína no elimina el cansancio: **bloquea temporalmente los receptores de adenosina**. Su vida media promedio es de 5–7 horas (aún queda ~25% circulando 10–12 horas después).

### 3. Protocolo práctico de higiene del sueño (regla 3-2-1 + anclas)
- **Ancla de despertar estable:** variar la hora de levantarse <= 60 min incluso fines de semana evita el "jet lag social".
- **Corte de cafeína:** idealmente **8 a 10 horas antes de dormir** (ej. último café antes de la 1:00–2:00 p.m. si duermes a las 10:30 p.m.).
- **Regla 3-2-1 nocturna:**
  - **3 horas antes:** última comida pesada y evitar alcohol (el alcohol seda al inicio pero destruye el sueño REM y fragmenta la segunda mitad de la noche).
  - **2 horas antes:** cerrar trabajo cognitivo exigente y preocupaciones en una nota rápida para el día siguiente.
  - **1 hora antes:** bajar intensidad de luces y pantallas; ambiente fresco (~18–20 °C), oscuro y silencioso.

### 4. Trampas comunes
- **"Compensar" el domingo durmiendo hasta el mediodía:** desplaza tu reloj circadiano y garantiza insomnio el domingo por la noche.
- **Usar la cama para trabajar o hacer scroll:** el cerebro debe asociar la cama exclusivamente con descanso; si llevas > 20 min despierto con ansiedad, sal a otra habitación con luz tenue hasta sentir sueño.`,
          examples: [
            {
              label: "Auditoría de cafeína y pantallas en jornada remota",
              input:
                "Café a las 4:30 p.m., cena pesada a las 9:30 p.m., revisión de Slack en la cama a las 11:15 p.m. Resultado: sueño ligero y fatiga a las 3:00 p.m.",
              output:
                "Ajuste mínimo viable: mover último café a la 1:30 p.m. (cambiar café de la tarde por té descafeinado/agua), cenar ligero antes de las 8:00 p.m., dejar el teléfono cargando fuera del alcance de la cama a las 10:15 p.m. y tomar 10 min de luz natural a las 7:00 a.m.",
              note: "Tres cambios simples atacan directamente adenosina, digestión nocturna y señal circadiana.",
            },
            {
              label: "Proteger la consolidación de estudio SRS",
              input:
                "Estudiar inglés o arquitectura hasta la 1:00 a.m. sacrificando 2 horas de sueño antes de una entrevista.",
              output:
                "Cortar el estudio a las 10:00 p.m. y dormir 7.5–8h completas. La consolidación en sueño N3/REM retiene más vocabulario y da mejor fluidez ejecutiva al día siguiente que 2 horas extra con fatiga.",
              note: "Dormir bien es parte del algoritmo de aprendizaje, no tiempo robado al estudio.",
            },
          ],
          actionableLab: {
            title: "Protocolo nocturno de 3 pasos y registro de sueño de 7 días",
            durationMinutes: 20,
            stack: ["Higiene del Sueño", "Alarmas", "Bitácora"],
            steps: [
              "Define tu hora fija objetivo de despertar y calcula hacia atrás 8 horas en cama (para lograr ~7.5h reales de sueño).",
              "Configura 2 alarmas en tu teléfono: (1) 'Corte de cafeína' (9h antes de dormir) y (2) 'Apagado de pantallas / Wind-down' (45 min antes de dormir).",
              "Prepara una tabla simple de 7 días para anotar: hora de despertar, luz matutina (sí/no), hora último café y nivel de energía percibida (1–5) a las 2:00 p.m.",
            ],
            deliverable:
              "Protocolo personal de sueño configurado con 2 alarmas + plantilla de registro de 7 días.",
          },
          assessmentPrompt:
            "Un ingeniero remoto duerme 6 horas entre semana, toma café a las 5:00 p.m. para rendir y duerme 10 horas los domingos, pero se siente mentalmente lento y olvida lo que estudia. Explica los mecanismos fisiológicos en juego y propón 3 cambios concretos por orden de impacto.",
        },
        {
          id: "health-m2-strength-nutrition",
          title: "Fuerza Sostenible, Pasos Diarios y Nutrición Práctica",
          subtitle: "Dosis mínima efectiva para energía estable, metabolismo y longevidad",
          cognitiveLevel: "Práctico",
          objectives: [
            "Diseñar una rutina sostenible de fuerza (2–3 sesiones/semana) con sobrecarga progresiva segura.",
            "Integrar actividad diaria no deportiva (NEAT / 7,000–8,000+ pasos) para estabilizar glucosa y energía mental.",
            "Estructurar comidas prácticas con proteína suficiente, fibra y cero extremos restrictivos.",
          ],
          officialResources: [
            {
              title: "WHO — Guidelines on Physical Activity and Sedentary Behaviour",
              url: "https://www.who.int/publications/i/item/9789240015128",
            },
            {
              title: "Harvard T.H. Chan — Healthy Eating Plate",
              url: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/",
            },
          ],
          theoryMarkdown: `> **Nota de salud:** Guía educativa de hábitos generales para adultos sanos; **no sustituye evaluación médica, fisioterapéutica ni nutricional clínica**, especialmente si tienes lesiones previas o condiciones metabólicas.

### 1. Dosis mínima efectiva de ejercicio (Guías OMS + Longevidad)
La OMS recomienda para adultos:
- **150–300 minutos/semana** de actividad aeróbica moderada (caminar rápido, bicicleta, trote suave Zona 2) **o** 75–150 min vigorosa.
- **Al menos 2 días/semana** de fortalecimiento muscular que trabaje todos los grupos mayores.

**Por qué la fuerza es innegociable en trabajos de escritorio:**
A partir de los 30 años se pierde masa muscular progresivamente si no hay estímulo mecánico. Mantener fuerza protege articulaciones, mejora la sensibilidad a la insulina, estabiliza el estado de ánimo y previene dolor de espalda.

### 2. Plantilla sostenible de fuerza (2–3 días/semana, 35–45 min)
Enfócate en **5 patrones fundamentales** (en gimnasio o casa con mancuernas/peso corporal):
1. **Empuje:** flexiones o press con mancuernas.
2. **Tracción (clave para postura de escritorio):** remo con mancuerna/banda o dominadas asistidas.
3. **Dominante de rodilla:** sentadillas o zancadas.
4. **Bisagra de cadera:** peso muerto rumano o puente de glúteo.
5. **Core/estabilidad:** plancha o *dead bug*.

**Sobrecarga progresiva segura:** cuando logres completar 3 series de 10–12 repeticiones con técnica limpia y 1–2 repeticiones en reserva (RIR), incrementa ligeramente el peso o la dificultad.

### 3. NEAT (Pasos) y Nutrición sin obsesión
- **El peligro del "sedentario activo":** entrenar 45 min y pasar las otras 15 horas sentado igual afecta la energía. Apuntar a **7,000–8,000+ pasos/día** (caminatas de 10 min después de comer o llamadas caminando) suaviza los picos de glucosa posprandiales y evita el bajón de las 3:00 p.m.
- **Regla del Plato Saludable (Harvard):**
  - 1/2 del plato: vegetales variados y fibra.
  - 1/4 del plato: proteína de calidad (huevo, pollo, pescado, legumbres, tofu, lácteos altos en proteína) para saciedad y mantenimiento muscular.
  - 1/4 del plato: carbohidratos complejos (arroz, papa, avena, quinua, fruta) + grasas saludables (aguacate, aceite de oliva, frutos secos).
- **Hidratación:** empezar el día con agua antes del café y mantener una botella visible en el escritorio.

### 4. Trampas comunes
- **Mentalidad de "todo o nada":** faltar un día y abandonar el mes entero. Una sesión corta de 20 min siempre vence a cero.
- **Almuerzos ultraprocesados altos en harinas refinadas y bajos en proteína:** provocan pico rápido de energía seguido de somnolencia severa a media tarde.`,
          examples: [
            {
              label: "Rutina Full-Body de 35 minutos (3 veces por semana)",
              input:
                "Agenda ocupada de trabajo remoto; acceso a un par de mancuernas o gimnasio básico.",
              output:
                "Calentamiento (5 min movilidad) -> 3×10 Sentadilla copa -> 3×10 Remo con mancuerna -> 3×10 Press inclinado/flexiones -> 3×10 Peso muerto rumano -> 3×30s Plancha. Total: ~35 min, 3 veces por semana (Lun-Mié-Vie).",
              note: "Cubre los 5 patrones motores con volumen sostenible que no destruye tu energía laboral.",
            },
            {
              label: "Ajuste de almuerzo para eliminar el bajón de las 3:00 p.m.",
              input:
                "Almuerzo habitual: plato grande de pasta blanca + bebida azucarada, seguido de 2 horas de somnolencia en reuniones.",
              output:
                "Almuerzo balanceado: porción sólida de proteína (pollo/pescado/lentejas), mitad del plato en ensalada/vegetales, porción moderada de carbohidrato complejo y agua + caminata de 10 minutos al terminar.",
              note: "Combinar proteína + fibra + 10 min de caminata estabiliza drásticamente la curva de energía vespertina.",
            },
          ],
          actionableLab: {
            title: "Bloques fijos de fuerza, pasos y 3 menús base",
            durationMinutes: 25,
            stack: ["Calendario", "Rutina Full-Body", "Plato Saludable"],
            steps: [
              "Bloquea en tu calendario 3 citas inamovibles de 40 minutos esta semana para entrenamiento de fuerza (trátalas como reuniones con un VP).",
              "Identifica 2 momentos fijos del día para sumar 3,000 pasos adicionales (ej. caminata de 10 min tras el almuerzo + 1 llamada de voz caminando).",
              "Define 3 desayunos y 3 almuerzos rápidos que cumplan el Plato Saludable y requieran < 15 minutos de preparación.",
            ],
            deliverable:
              "Calendario con 3 bloques de fuerza + plan de pasos diarios + lista de 6 comidas prácticas.",
          },
          assessmentPrompt:
            "Trabajas 9 horas al día en casa, sientes somnolencia cada tarde a las 3:00 p.m. y llevas 6 meses sin entrenar porque 'no tengo 2 horas para ir al gimnasio'. Diseña un plan realista de 4 semanas con dosis mínima efectiva de fuerza, pasos y alimentación.",
        },
        {
          id: "health-m3-ergonomics-stress",
          title: "Ergonomía Remota, Manejo de Estrés y Recuperación",
          subtitle: "Prevenir lesiones por escritorio y regular el sistema nervioso en jornadas intensas",
          cognitiveLevel: "Práctico",
          objectives: [
            "Configurar un puesto de trabajo remoto ergonómico que reduzca carga cervical, lumbar y fatiga visual.",
            "Aplicar pausas activas (regla 20-20-20 y micro-movilidad) sin interrumpir bloques de trabajo profundo.",
            "Usar herramientas rápidas de regulación del estrés (suspiro fisiológico, descarga mental y desconexión real) para prevenir burnout.",
          ],
          officialResources: [
            {
              title: "OSHA — Computer Workstations Ergonomics Checklist",
              url: "https://www.osha.gov/etools/computer-workstations",
            },
            {
              title: "American Academy of Ophthalmology — 20-20-20 Rule",
              url: "https://www.aao.org/eye-health/tips-prevention/computer-usage",
            },
          ],
          theoryMarkdown: `> **Nota de salud:** Este material es preventivo y educativo; **no sustituye consulta médica, oftalmológica ni psicológica**. Si tienes dolor persistente, hormigueo en manos/brazos o síntomas prolongados de ansiedad/agotamiento, busca atención profesional.

### 1. Ergonomía de escritorio: los 5 ajustes de mayor impacto
Trabajar 8–10 horas encorvado sobre una laptop multiplica la carga mecánica sobre las vértebras cervicales (*tech neck*).
1. **Monitor a altura de ojos:** el borde superior de la pantalla debe quedar a nivel de tus ojos (o ligeramente debajo) a una distancia aproximada de un brazo (50–70 cm). Si usas laptop, un **soporte elevador + teclado y mouse externos** es la inversión de mayor ROI.
2. **Ángulos neutros (~90°):** pies apoyados planos en el suelo (o reposapiés), rodillas y codos cerca de 90°, muñecas rectas sin doblarse hacia arriba.
3. **Soporte lumbar:** pelvis al fondo de la silla respetando la curva natural de la espalda baja.
4. **Regla 20-20-20 para fatiga visual:** cada **20 minutos**, mira un objeto a **20 pies (~6 metros)** durante **20 segundos** y parpadea conscientemente.
5. **La mejor postura es la siguiente postura:** incluso en una silla perfecta, permanecer inmóvil 3 horas genera rigidez. Cambia de postura o levántate 2–3 minutos cada 50–60 minutos.

### 2. Estrés agudo vs. estrés crónico y prevención de burnout
El estrés agudo de un despliegue o entrevista es normal; el problema es mantener el sistema nervioso simpático activado todo el día sin señales de cierre.

Herramientas prácticas de regulación rápida:
- **Suspiro fisiológico (2–3 ciclos):** doble inhalación nasal (una profunda + un pequeño sorbo extra de aire para expandir alvéolos) seguida de una exhalación lenta y larga por la boca. Reduce la activación simpática en menos de 60 segundos.
- **Ritual de cierre de jornada (Shutdown Ritual):** al terminar el día, anota las 3 tareas de mañana, cierra pestañas de trabajo y Slack/correo móvil. Sin ritual de cierre, el cerebro sigue procesando pendientes en segundo plano toda la noche (efecto Zeigarnik).
- **Recuperación activa vs. pasiva:** hacer scroll infinito en redes *no* descansa la corteza prefrontal; caminar sin pantallas, conversar, tocar un instrumento o descansar la vista sí recargan energía mental.

### 3. Checklist rápido de pausa activa (3 minutos cada 90 min)
- [ ] Ponerse de pie y caminar 60 segundos.
- [ ] 5 retracciones escapulares (abrir pecho y bajar hombros) + 5 rotaciones suaves de cuello sin dolor.
- [ ] Estiramiento suave de flexores de muñeca y mirada al horizonte lejano por una ventana.

### 4. Trampas comunes
- **Trabajar en la cama o sofá con la laptop en las piernas:** acelera dolor cervical/lumbar y rompe la asociación mental cama = descanso.
- **Confundir estar disponible 24/7 con alto rendimiento:** la fatiga crónica reduce velocidad de depuración y aumenta errores costosos.`,
          examples: [
            {
              label: "Corrección ergonómica de bajo costo en casa",
              input:
                "Dolor de cuello y muñecas a las 4:00 p.m. trabajando directamente en laptop sobre mesa baja.",
              output:
                "Elevar la laptop a altura de ojos (soporte o pila estable de libros mientras llega el soporte) + conectar teclado y mouse externos + añadir cojín lumbar + alarma suave cada 50 min para ponerse de pie 2 min.",
              note: "Separar pantalla y teclado elimina de raíz la flexión cervical sostenida.",
            },
            {
              label: "Ritual de cierre de 5 minutos para evitar rumiación nocturna",
              input:
                "Terminas el trabajo a las 6:30 p.m., pero sigues pensando en un bug abierto durante la cena y revisas Slack a las 10:00 p.m.",
              output:
                "A las 6:25 p.m.: 1) Escribe en una nota el estado exacto del bug y el primer paso de mañana. 2) Cierra Slack y silencia notificaciones laborales hasta las 8:30 a.m. 3) Haz 3 suspiros fisiológicos y cambia de espacio físico o da una caminata de 10 min.",
              note: "Externalizar los pendientes cierra el bucle abierto en memoria de trabajo.",
            },
          ],
          actionableLab: {
            title: "Auditoría ergonómica de 5 puntos y ritual de cierre",
            durationMinutes: 20,
            stack: ["Ergonomía", "Regla 20-20-20", "Shutdown Ritual"],
            steps: [
              "Tómate una foto de perfil sentado en tu escritorio actual y audita los 5 puntos: altura de monitor, codos/muñecas, soporte lumbar, pies y distancia visual.",
              "Aplica hoy al menos 2 ajustes físicos inmediatos y configura un recordatorio discreto de micro-pausa cada 50–60 minutos.",
              "Escribe tu 'Shutdown Ritual' de 3 pasos (5 minutos) para ejecutar al final de cada jornada laboral durante los próximos 5 días.",
            ],
            deliverable:
              "Lista de ajustes ergonómicos aplicados + ritual escrito de cierre de jornada.",
          },
          assessmentPrompt:
            "Tras 6 meses trabajando 100% remoto en laptop, terminas cada día con dolor cervical, ojos secos y la mente acelerada sin poder desconectarte del trabajo. ¿Qué plan concreto de 3 frentes (ergonomía física, pausas y cierre mental) implementarías desde mañana?",
        },
      ],
    },
  ],
});

export const BACKLOG_CAREER_LIFE_TRACKS: LearningTrack[] = [
  pmbokScrumMasterTrack,
  finanzasImpuestosCoTrack,
  derechoTechPracticoTrack,
  negotiationInfluenceTrack,
  healthSleepEnergyTrack,
];
