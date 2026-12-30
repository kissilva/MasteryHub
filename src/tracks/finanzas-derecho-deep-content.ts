import type { DeepEducationalContent, RubricCriterion } from "../types/learning";

export const FINANZAS_DERECHO_DEEP_BY_ID: Record<
  string,
  DeepEducationalContent
> = {
  "fin-flujo-fondo": {
    learningObjectiveId: "FIN-M1-LO1",
    cognitiveLevel: "Apply",
    officialSyllabusSource:
      "Bogleheads Personal Finance Principles & Banco de la República Educación Económica",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Ganar un buen salario en tech no garantiza tranquilidad si sufres lifestyle creep o pagas intereses al 26–28% EA en tarjetas de crédito. Estabilizar flujo de caja, deuda cara y fondo de emergencia es la base anti-estrés previa a cualquier inversión.",
      problemItSolves:
        "Elimina decisiones impulsivas de deuda/inversión y el desbalance por gastos anuales no prorrateados (renta, predial, seguros).",
      prerequisites: [
        "Acceso a tus extractos bancarios de los últimos 2 meses.",
      ],
      expectedCompetencies: [
        "Calcular tasa de ahorro neta, gastos esenciales y runway real en meses.",
        "Aplicar la regla matemática deuda cara (26–28% EA) vs. inversión y el método Avalancha vs. Bola de Nieve.",
        "Estructurar un fondo de emergencia líquido de 6 meses (6–9m si eres contractor USD) y Sinking Funds mensuales.",
      ],
    },
    foundations: {
      formalDefinition:
        "La arquitectura financiera personal base ordena el capital en tres capas secuenciales: control de flujo de caja y provisiones anuales (sinking funds), eliminación de deuda de alto interés y consolidación de un fondo de emergencia líquido equivalente a 6 meses de gastos esenciales.",
      pedagogicalExplanation:
        "Pagar una deuda de tarjeta de crédito al 26% EA equivale a ganar un 26% anual garantizado y libre de impuestos: ningún ETF del planeta te ofrece eso sin riesgo. Por eso, antes de invertir en bolsa, apagas el incendio de la deuda cara manteniendo al menos 1–2 meses de liquidez de seguridad, y luego completas tu colchón de 6 meses.",
      analogyOrMentalModel:
        "Invertir en acciones mientras tienes deuda de tarjeta al 28% EA es llenar un balde con una manguera mientras tiene un hueco enorme en el fondo.",
      corePrinciples: [
        "Tasa de ahorro neta = `(Ingreso neto - Gasto total) / Ingreso neto`.",
        "Fondo de emergencia = `6 × gastos esenciales` (6–9 meses para contractors USD) en liquidez segura (cuentas vigiladas con Fogafín / FIC conservador a la vista).",
        "Avalancha (mayor tasa EA primero) es óptimo matemático; Bola de Nieve (menor saldo) es óptimo conductual.",
        "Prorratea gastos anuales (renta, predial, SOAT, seguros ÷ 12) en Sinking Funds y evita compras a cuotas con interés en tarjeta.",
      ],
      bilingualTerminology: [
        {
          en: "Lifestyle Creep",
          es: "Inflación del Estilo de Vida",
          definition:
            "Aumento automático del gasto discrecional cada vez que sube el ingreso, impidiendo acumular patrimonio.",
        },
        {
          en: "Sinking Fund",
          es: "Fondo de Provisión Mensual",
          definition:
            "Apartado mensual (`Gasto anual / 12`) para cubrir impuestos, seguros y mantenimientos previsibles sin endeudarse.",
        },
        {
          en: "Debt Avalanche vs. Snowball",
          es: "Método Avalancha vs. Bola de Nieve",
          definition:
            "Avalancha ataca primero la mayor tasa EA (ahorra más intereses); Bola de Nieve ataca el saldo menor (impulso psicológico).",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Clasifica tus gastos de 2 meses en Esenciales, Discrecionales y Sinking Funds (anuales ÷ 12).",
        "2. Verifica liquidez mínima de contingencia (1–2 meses esenciales) para no volver a usar la tarjeta ante un imprevisto.",
        "3. Envía el 100% del excedente disponible a liquidar deudas de alto interés (>15–20% EA) por Método Avalancha.",
        "4. Completa tu fondo de emergencia de 6 meses esenciales en instrumento líquido separado de la cuenta diaria.",
        "5. Automatiza el ahorro el día 1 tras recibir salario ('págate primero') y pasa compras de tarjeta a 1 cuota.",
      ],
      internalMechanisms:
        "El interés compuesto funciona igual a favor que en contra: una deuda rotativa al 26–28% EA duplica su costo en ~3 años si solo pagas mínimos.",
      formulasOrRules: [
        "Runway (meses) = Liquidez disponible / Gastos esenciales mensuales",
        "Retorno garantizado de pagar deuda = Tasa EA de la deuda (libre de impuestos y riesgo)",
      ],
      conceptRelationships: [
        "Habilita la inversión indexada de largo plazo en `fin-inversion-etfs-compuesto` sin riesgo de vender en caída.",
      ],
      limitationsAndExceptions: [
        "Deudas con tasa muy baja (ej. crédito hipotecario subsidiado por debajo de inflación + retorno conservador) no requieren liquidación acelerada antes de invertir.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Tienes COP 12M disponibles, 2 meses de fondo de emergencia y una tarjeta de crédito de COP 8M al 26% EA.",
        reasoning:
          "Ya tienes 2 meses de colchón de seguridad; liquidar la tarjeta ahorra 26% EA garantizado.",
        solution:
          "1) Destinar COP 8M hoy para dejar la tarjeta en $0; 2) Enviar los COP 4M restantes al fondo de emergencia para acercarlo a 6 meses; 3) Crear Sinking Funds mensuales y usar tarjeta solo a 1 cuota.",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Ingreso neto COP 12M, esenciales COP 5M, discrecionales COP 3M, ahorro COP 4M.",
        reasoning:
          "Cuantificar la meta exacta en meses convierte un deseo en un cronograma.",
        solution:
          "Meta 6 meses = `6 × 5M = COP 30M`. Tasa de ahorro = `33.3%`. Tiempo estimado = `30M / 4M = 7.5 meses` con débito automático el día 1.",
      },
      {
        level: "advanced",
        domain: "banking_fintech",
        scenario:
          "Contractor USD con ingresos variables sufre cada agosto porque no provisionó renta ni predial y termina financiando impuestos con tarjeta.",
        reasoning:
          "Un impuesto anual previsible nunca debe tratarse como emergencia.",
        solution:
          "Crear Sinking Fund fiscal automático (ej. 15–20% de cada ingreso en cuenta remunerada separada) + fondo de emergencia de 9 meses esenciales.",
      },
    ],
    misconceptions: [
      {
        mistake: "Invertir en acciones o cripto mientras cargas saldo en tarjeta de crédito al 26% EA.",
        whyItHappens:
          "Atractivo emocional de invertir y subestimar el costo compuesto de la deuda.",
        incorrectExample:
          "Meter COP 10M en un ETF esperando 10% anual mientras pagas 28% anual en tarjeta.",
        correctedExample:
          "Liquidar primero el 100% de la deuda cara (retorno seguro +28% EA) manteniendo 1–2 meses de liquidez.",
      },
      {
        mistake: "Dejar el fondo de emergencia en la misma cuenta de débito de gastos diarios.",
        whyItHappens:
          "Comodidad operativa.",
        incorrectExample:
          "Ver un saldo alto en cuenta corriente y gastarlo en vacaciones o compras impulsivas.",
        correctedExample:
          "Separar el fondo en una cuenta de alto rendimiento o FIC conservador independiente.",
      },
    ],
    comparisonOrVisualMarkdown: `| Prioridad | Destino del Capital | Objetivo | Instrumento Típico (CO) |
| :--- | :--- | :--- | :--- |
| **1** | Liquidez mínima (1–2 meses) | Evitar nueva deuda ante imprevisto | Cuenta remunerada vigilada (Fogafín) |
| **2** | Deuda cara (>15–20% EA) | Retorno garantizado igual a tasa EA | Método Avalancha (tarjetas/libre inversión) |
| **3** | Fondo Emergencia (6–9 meses) | Proteger inversiones y paz mental | Cuenta alto rendimiento / FIC conservador |
| **4** | Sinking Funds + Inversión | Prever gastos anuales y crecer patrimonio | Provisiones mensuales + ETFs largo plazo |`,
    practicalApplication: {
      title: "Auditoría de Flujo de Caja, Plan Avalancha y Sinking Funds",
      environmentSetup: "Hoja de cálculo + extractos de 2 meses.",
      prerequisites: ["Saldo y tasa EA de todas tus deudas vigentes"],
      commandsOrCode: `Fórmulas hoja de cálculo:
- Tasa_Ahorro = (Ingreso_Neto - Gasto_Total) / Ingreso_Neto
- Meta_Fondo = 6 * Gastos_Esenciales
- Sinking_Mensual = (Renta_Est + Predial + Seguros + SOAT) / 12`,
      expectedOutputs:
        "Flujo de caja clasificado + orden Avalancha + transferencia automática mensual configurada.",
      verificationSteps: [
        "Confirmar que tus gastos anuales previsibles están divididos entre 12 dentro del presupuesto mensual.",
      ],
      troubleshooting: [
        "Si tu tasa de ahorro es < 10%, audita primero los 3 gastos fijos más grandes (vivienda, transporte, suscripciones/alimentación fuera) antes de obsesionarte con cafés pequeños.",
      ],
      deliverables: [
        "Hoja de flujo de caja + plan de liquidación + meta numérica de fondo de emergencia.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué pagar una deuda al 26% EA supera financieramente a invertir en un ETF con retorno histórico del 10% anual?",
        hint: "Compara certeza, riesgo e impuestos.",
        hiddenSolution:
          "Liquidar una deuda al 26% EA entrega un ahorro garantizado, libre de riesgo y libre de impuestos del 26% anual; el ETF ofrece un 10% promedio variable, con años negativos y sujeto a impuestos.",
        specificFeedback: "Es el retorno ajustado por riesgo más alto disponible.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Explica qué es un Sinking Fund y da 3 ejemplos concretos de gastos en Colombia que deben cubrirse con él.",
        hint: "Gastos anuales que sabes que llegarán.",
        hiddenSolution:
          "Es un fondo de provisión mensual (`Gasto anual / 12`) para gastos irregulares previsibles: declaración de renta, impuesto predial/vehicular, SOAT/seguro todo riesgo o vacaciones.",
        specificFeedback: "Evita que gastos previsibles disparen deuda de tarjeta.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tienes COP 12M disponibles, 2 meses de fondo de emergencia y una tarjeta de COP 8M al 26% EA. ¿Qué haces exactamente con los COP 12M y cómo estructuras tu presupuesto para no recaer?",
        hint: "Liquida tarjeta + fortalece fondo + sinking funds + 1 cuota + ahorro automático.",
        hiddenSolution:
          "1) Pagar los COP 8M completos de la tarjeta hoy (ahorro garantizado 26% EA); 2) Sumar los COP 4M restantes al fondo de emergencia hasta completar 6 meses de gastos esenciales; 3) Estructurar presupuesto con Sinking Funds (anuales ÷ 12), débito automático de ahorro el día 1 y uso de tarjeta estrictamente a 1 cuota.",
        specificFeedback: "Secuencia óptima matemática y conductual.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Cambio a Contractor] Pasas de empleo local estable a contractor remoto en USD con contrato at-will. ¿Por qué tu fondo de emergencia debe subir de 3–6 meses a 6–9 meses esenciales?",
        hint: "Analiza indemnización, riesgo cambiario y variabilidad de ingresos.",
        hiddenSolution:
          "En B2B no tienes indemnización por despido sin justa causa, cesantías ni vacaciones pagas, y además estás expuesto a volatilidad de TRM y posible terminación con 15–30 días de preaviso; un fondo de 6–9 meses esenciales protege tu estabilidad y fortalece tu BATNA.",
        specificFeedback: "Conecta finanzas personales directamente con contratos B2B y negociación.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo deuda vs. ETF y Sinking Funds.",
      masteryEvaluation: "Asignación óptima de COP 12M con tarjeta al 26% EA (`fin-flujo-fondo`).",
      certificationSimulation: "Redimensionamiento de fondo de emergencia al migrar a contractor USD.",
    },
    consolidation: {
      essentialSummary: [
        "Orden secuencial: liquidez mínima (1–2m) → liquidar deuda cara (>15–20% EA) → fondo de emergencia (6–9m) → inversión.",
        "Usa Sinking Funds para gastos anuales previsibles y automatiza el ahorro el día 1.",
      ],
      activeRecallQuestions: [
        "¿Qué diferencia hay entre Método Avalancha y Método Bola de Nieve?",
        "¿Sobre qué base se calcula el fondo de emergencia (gasto total o gastos esenciales)?",
        "¿Qué problema resuelven los Sinking Funds?",
      ],
      srsCandidates: [
        {
          front: "Finanzas Base: ¿Por qué se liquida una deuda al 26% EA antes de invertir en ETFs?",
          back: "Porque pagar esa deuda equivale a un retorno garantizado, libre de riesgo y libre de impuestos del 26% EA, imposible de superar consistentemente sin riesgo en renta variable.",
        },
      ],
      connectionsToPrevious: [
        "Establece la base de liquidez para invertir a largo plazo en `fin-inversion-etfs-compuesto`.",
      ],
      suggestedNextLessonId: "fin-inversion-etfs-compuesto",
    },
    structuredResources: [
      {
        source: "Bogleheads — Getting Started",
        author: "Bogleheads Wiki",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 25,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.bogleheads.org/wiki/Getting_started",
        associatedActivity: "Revisar los 10 principios base de finanzas personales e inversión disciplinada.",
        recommendationReason: "Guía comunitaria de referencia mundial basada en evidencia.",
      },
      {
        source: "Banco de la República — Educación Económica",
        author: "Banco de la República (CO)",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.banrep.gov.co/es/educacion-economica",
        associatedActivity: "Consultar conceptos de tasas EA, inflación y sistema financiero colombiano.",
        recommendationReason: "Fuente institucional oficial en Colombia.",
      },
    ],
  },

  "fin-inversion-etfs-compuesto": {
    learningObjectiveId: "FIN-M2-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Bogleheads Three-Fund Portfolio & SEC Investor.gov Compounding Principles",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Pagar comisiones del 2% anual en fondos tradicionales o invertir dinero de corto plazo (<3 años) en acciones destruye décadas de esfuerzo de ahorro. Los ETFs indexados de bajo costo con una IPS escrita alinean tu patrimonio al crecimiento global.",
      problemItSolves:
        "Elimina el market timing emocional, las comisiones ocultas (TER alto) y el descalce de horizonte de inversión.",
      prerequisites: [
        "Fondo de emergencia completo y cero deuda cara (`fin-flujo-fondo`).",
      ],
      expectedCompetencies: [
        "Cuantificar el impacto del TER (0.07% vs. 2.0%) sobre el interés compuesto a 20 años.",
        "Emparejar horizonte temporal con tipo de activo (corto plazo <3–5 años → renta fija/liquidez; largo plazo >7 años → ETFs globales).",
        "Redactar un Investment Policy Statement (IPS) con DCA, rebalanceo anual y criterio fiscal UCITS/Irlanda vs. US.",
      ],
    },
    foundations: {
      formalDefinition:
        "La inversión indexada pasiva acumula patrimonio a largo plazo replicando índices amplios del mercado mediante ETFs de mínimo costo (TER < 0.20%), aportes periódicos constantes (DCA) y una asignación de activos gobernada por horizonte temporal y tolerancia al riesgo.",
      pedagogicalExplanation:
        "Invertir dinero que necesitas en 18 meses para una maestría en acciones es como meter tu matrícula en una montaña rusa: a 20 años la montaña rusa termina muy arriba, pero justo en el mes 18 puede estar en un valle del -30% obligándote a vender con pérdida. Para metas cortas usas estabilidad (renta fija/CDT/cuenta remunerada); para metas de 10–20 años usas ETFs globales baratos.",
      analogyOrMentalModel:
        "Comisión anual (TER) = fricción constante en un avión: un 2% extra de fricción cada año te hace perder ~30% de la distancia recorrida en 25 años.",
      corePrinciples: [
        "Time in the market beats timing the market: usa DCA mensual automático.",
        "Controla lo controlable: tasa de ahorro, diversificación global y comisiones mínimas (TER).",
        "Regla de horizonte: dinero necesario en < 3–5 años NUNCA va a 100% renta variable.",
        "Para residentes en Colombia: evalúa ETFs UCITS domiciliados en Irlanda (15% retención dividendos US vs. 30% y sin riesgo US Estate Tax > USD 60k; validar siempre con contador).",
      ],
      bilingualTerminology: [
        {
          en: "Total Expense Ratio (TER)",
          es: "Comisión Anual Total del Fondo",
          definition:
            "Porcentaje anual cobrado sobre el capital invertido; diferencias de 1.5–2% destruyen cientos de miles de dólares en 20–30 años.",
        },
        {
          en: "Dollar-Cost Averaging (DCA)",
          es: "Inversión Periódica Constante",
          definition:
            "Aportar una suma fija en intervalos regulares sin intentar predecir techos ni pisos del mercado.",
        },
        {
          en: "Investment Policy Statement (IPS)",
          es: "Política Personal de Inversión",
          definition:
            "Documento breve escrito en frío que fija objetivo, asignación de activos, regla de rebalanceo y disciplina anti-pánico.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Separa cada meta por horizonte: < 3 años (liquidez/renta fija), 3–7 años (mixto conservador), > 7–10 años (ETFs de renta variable global).",
        "2. Compara comisiones: prefiere ETFs indexados amplios con TER <= 0.20% (ej. FTSE All-World / MSCI ACWI / S&P 500) frente a fondos activos caros (2%+).",
        "3. Verifica eficiencia fiscal según tu residencia (en Colombia, analiza UCITS Irlanda de acumulación vs. US-domiciled con tu contador).",
        "4. Redacta tu IPS de 1 página: asignación objetivo (ej. 85% renta variable / 15% renta fija), día fijo de aporte mensual (DCA) y rebalanceo anual si la desviación supera 5 pp.",
        "5. Descarta inmediatamente cualquier plataforma no regulada o promesa de '2% mensual garantizado'.",
      ],
      internalMechanisms:
        "A 20 años con $500/mes y 8% bruto, un TER de 0.10% acumula ~$289,000 mientras un fondo del 2.10% acumula ~$226,000: ~$63,000 perdidos únicamente en comisiones compuestas.",
      formulasOrRules: [
        "VF (DCA) = P × ((1 + r)^n - 1) / r",
        "Regla de Horizonte: < 3–5 años = Renta Fija / Liquidez | > 7 años = ETFs Renta Variable Global",
      ],
      conceptRelationships: [
        "Construye sobre el fondo de emergencia de `fin-flujo-fondo` y se coordina con la higiene fiscal de `fin-impuestos-co-usd`.",
      ],
      limitationsAndExceptions: [
        "La diversificación reduce riesgo específico de empresa/país, pero no elimina caídas temporales del mercado global (-20% a -35%): por eso nunca se invierte el fondo de emergencia ni metas de corto plazo en bolsa.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Un amigo recomienda poner tus ahorros de los próximos 18 meses (para una maestría) en un ETF 100% S&P 500.",
        reasoning:
          "Horizonte de 18 meses es demasiado corto para renta variable: una caída del 25% te obligaría a vender en pérdida y comprometer la matrícula.",
        solution:
          "Rechazar 100% acciones para 18 meses; asignar ese capital a instrumentos de preservación y liquidez acordes a la moneda de la maestría (CDT escalonado, cuenta remunerada regulada o T-Bills/fondos de mercado monetario en USD).",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Comparar ETF indexado (TER 0.10%) vs. fondo tradicional (TER 2.10%) aportando USD 500/mes durante 20 años al 8% bruto.",
        reasoning:
          "Muestra cómo una diferencia aparentemente pequeña (2%) se compone masivamente.",
        solution:
          "ETF barato: ~USD 289,000 vs. fondo caro: ~USD 226,000 → ~USD 63,000 extra retenidos simplemente evitando comisiones altas.",
      },
      {
        level: "advanced",
        domain: "banking_fintech",
        scenario:
          "Profesional tech en Colombia construye cartera de largo plazo en USD superando USD 60,000.",
        reasoning:
          "Residentes no-US con activos domiciliados en EE. UU. enfrentan retención 30% en dividendos y exposición a US Estate Tax > USD 60k.",
        solution:
          "Evaluar con contador ETFs UCITS domiciliados en Irlanda de acumulación (ej. índice global), documentando asignación en IPS con DCA mensual y rebalanceo anual.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que 'el S&P 500 siempre sube' implica que es seguro para dinero que necesitas en 1–2 años.",
        whyItHappens:
          "Confundir tendencia histórica de 15–30 años con volatilidad de corto plazo.",
        incorrectExample:
          "Invertir el dinero de la cuota inicial o maestría del próximo año en 100% renta variable.",
        correctedExample:
          "Usar renta variable únicamente para horizontes >= 7–10 años; corto plazo va a renta fija/liquidez.",
      },
      {
        mistake: "Creer en esquemas de '2% mensual garantizado sin riesgo'.",
        whyItHappens:
          "Falta de referencia de tasas soberanas y sesgo de codicia.",
        incorrectExample:
          "Depositar ahorros en plataformas no vigiladas prometiendo 24–30% anual fijo en USD.",
        correctedExample:
          "Verificar regulación oficial y desconfiar de cualquier retorno garantizado muy por encima de tasas libres de riesgo.",
      },
    ],
    comparisonOrVisualMarkdown: `| Horizonte | Riesgo Aceptable | Instrumentos Adecuados | Error Fatal |
| :--- | :--- | :--- | :--- |
| **0–12 meses** | Mínimo | Cuenta remunerada vigilada / FIC a la vista | Meterlo en acciones o cripto |
| **1–3 años (Maestría)** | Bajo | CDTs escalonados / T-Bills / Renta fija corta | "El S&P 500 siempre sube" |
| **> 7–10 años** | Alto (volatilidad temporal) | ETFs globales bajo TER (DCA + Rebalanceo) | Vender en pánico en caídas -25% |`,
    practicalApplication: {
      title: "Simulación de Interés Compuesto + Redacción de tu IPS (1 Página)",
      environmentSetup: "Calculadora Investor.gov + documento IPS.",
      prerequisites: ["Aporte mensual realista tras completar fondo de emergencia"],
      commandsOrCode: `IPS Personal (5 reglas):
1. Objetivo y horizonte (> 10 años)
2. Asset Allocation: ___% Renta Variable Global / ___% Renta Fija
3. Aporte DCA: $___ el día ___ de cada mes
4. Rebalanceo: anual si desvío > 5 pp
5. Regla anti-pánico: 0 ventas por noticias o caídas temporales`,
      expectedOutputs:
        "IPS personal de 1 página + tabla comparativa 10/15/20 años (TER 0.1% vs. 2.0%).",
      verificationSteps: [
        "Confirmar que todas tus metas de < 3 años están asignadas fuera de renta variable.",
      ],
      troubleshooting: [
        "Si sientes tentación de revisar el portafolio todos los días, automatiza el aporte mensual y revisa saldos únicamente una vez por trimestre o año.",
      ],
      deliverables: [
        "Documento IPS de 1 página + simulación patrimonial.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué es el TER (Total Expense Ratio) y por qué importa tanto en horizontes de 20 años?",
        hint: "Se cobra todos los años sobre todo tu capital acumulado, gane o pierda el mercado.",
        hiddenSolution:
          "Es la comisión anual del fondo expresada como porcentaje del patrimonio. Una diferencia de 2% anual se compone año tras año y puede consumir más del 30% de tu patrimonio final en 25–30 años.",
        specificFeedback: "Las comisiones son el único factor 100% predecible de tu retorno futuro.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Qué dos ventajas fiscales suelen ofrecer los ETFs UCITS domiciliados en Irlanda frente a ETFs domiciliados en EE. UU. para un residente fiscal en Colombia?",
        hint: "Retención de dividendos y patrimonio > USD 60k.",
        hiddenSolution:
          "1) Reducen la retención sobre dividendos de acciones US del 30% al 15% (y existen versiones de acumulación); 2) Evitan la exposición al US Estate Tax aplicable a activos domiciliados en EE. UU. por encima de USD 60,000 (siempre validar con contador).",
        specificFeedback: "Detalle estructural de alto impacto para inversionistas LATAM.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tu amigo quiere invertir sus ahorros de 18 meses para una maestría en un ETF 100% acciones porque 'el S&P 500 siempre sube'. Señala los riesgos concretos y recomienda una alternativa estructurada.",
        hint: "Descalce de horizonte, riesgo de secuencia/drawdown y riesgo cambiario.",
        hiddenSolution:
          "Riesgos: 1) Horizonte de 18 meses es muy corto para renta variable: una caída histórica normal (-20% a -35%) lo obligaría a vender en pérdida justo al pagar matrícula; 2) Riesgo cambiario si la maestría es en otra moneda. Alternativa: instrumentos líquidos/renta fija de bajo riesgo alineados a la moneda de la maestría (CDTs escalonados a 6–12m, cuenta remunerada vigilada o T-Bills/money market en USD).",
        specificFeedback: "Protege metas de corto plazo sin frenar la inversión de largo plazo.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Disciplina en Crisis] Llevas 3 años invirtiendo en tu ETF global (horizonte 15 años) y el mercado cae -25% por una recesión. Tu IPS dice 'DCA mensual y rebalanceo anual'. ¿Qué haces exactamente?",
        hint: "Recuerda para qué escribiste el IPS en frío.",
        hiddenSolution:
          "Seguir el IPS al pie de la letra: NO vender en pánico, mantener el aporte DCA mensual (comprando participaciones más baratas) y, si corresponde en la fecha anual, rebalancear dirigiendo nuevos aportes hacia la renta variable que quedó por debajo de su peso objetivo.",
        specificFeedback: "El IPS existe justamente para ese día.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Impacto de TER, DCA y ventaja UCITS Irlanda.",
      masteryEvaluation: "Respuesta estructurada al amigo con horizonte de 18 meses para maestría (`fin-inversion-etfs-compuesto`).",
      certificationSimulation: "Ejecución disciplinada del IPS durante una caída de mercado del -25%.",
    },
    consolidation: {
      essentialSummary: [
        "Invierte a largo plazo (>7 años) en ETFs globales de bajo TER mediante DCA y un IPS escrito.",
        "Protege metas de < 3–5 años en liquidez/renta fija; nunca vendas en pánico ni confíes en retornos 'garantizados' irreales.",
      ],
      activeRecallQuestions: [
        "¿Por qué un horizonte de 18 meses es incompatible con 100% renta variable?",
        "¿Qué significa DCA y qué sesgo emocional ayuda a eliminar?",
        "¿Qué elementos mínimos debe incluir tu IPS personal?",
      ],
      srsCandidates: [
        {
          front: "Inversión Indexada: ¿Por qué nunca se invierte en 100% acciones dinero que necesitas en menos de 3–5 años?",
          back: "Porque las caídas normales del mercado (-20% a -35%) pueden coincidir con la fecha de tu meta y obligarte a cristalizar pérdidas irreversibles.",
        },
      ],
      connectionsToPrevious: [
        "Construye patrimonio sobre `fin-flujo-fondo` y se integra con la planeación tributaria en `fin-impuestos-co-usd`.",
      ],
      suggestedNextLessonId: "fin-impuestos-co-usd",
    },
    structuredResources: [
      {
        source: "Bogleheads — Three-Fund Portfolio",
        author: "Bogleheads Wiki",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.bogleheads.org/wiki/Three-fund_portfolio",
        associatedActivity: "Revisar cómo construir diversificación global máxima con 1–3 fondos baratos.",
        recommendationReason: "Modelo de referencia en inversión indexada de bajo costo.",
      },
      {
        source: "Investor.gov — Compound Interest Calculator",
        author: "U.S. SEC",
        resourceType: "tool",
        authorityLevel: "official_standard",
        language: "en",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator",
        associatedActivity: "Modelar escenarios a 10, 15 y 20 años variando aporte mensual y comisión.",
        recommendationReason: "Calculadora oficial clara para visualizar interés compuesto.",
      },
    ],
  },

  "fin-impuestos-co-usd": {
    learningObjectiveId: "FIN-M3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "DIAN Colombia & UGPP Normativa de Seguridad Social para Independientes (Educativo — validar con contador)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Muchos ingenieros en Colombia pasan a ganar en USD como contractors y cometen dos errores carísimos: cotizar seguridad social sobre 1 SMMLV (riesgo de sanción UGPP) y no guardar soportes de exportación de servicios/monetización antes del 31 de diciembre.",
      problemItSolves:
        "Da alfabetización fiscal práctica (UVT, IBC 40%, UGPP, exportación de servicios, pre-cierre fiscal en noviembre) para trabajar estratégicamente con un contador público certificado.",
      prerequisites: [
        "Control de flujo de caja y Sinking Funds (`fin-flujo-fondo`).",
      ],
      expectedCompetencies: [
        "Calcular el IBC mínimo de independientes (40% de ingresos netos, piso 1 SMMLV, tope 25 SMMLV) y reconocer el riesgo de cruce DIAN–UGPP.",
        "Identificar requisitos documentales de ingresos en USD (contrato, factura electrónica, Swift/monetización, TRM y exención IVA en exportación de servicios).",
        "Preparar un pre-cierre fiscal en octubre/noviembre con contador comparando Régimen Ordinario vs. Régimen Simple (RST).",
      ],
    },
    foundations: {
      formalDefinition:
        "La alfabetización fiscal para profesionales tech en Colombia integra el cumplimiento mensual de seguridad social (PILA sobre IBC real vigilado por UGPP), la trazabilidad documental de ingresos locales/USD ante la DIAN y la planeación tributaria legal antes del cierre anual del 31 de diciembre.",
      pedagogicalExplanation:
        "En Colombia la DIAN y la UGPP cruzan datos automáticamente. Si declaras ingresos de USD 5,000/mes pero pagas salud y pensión sobre 1 salario mínimo, en 2 años te llega un requerimiento de la UGPP con intereses y sanciones enormes. Además, en agosto cuando presentas renta ya es tarde para optimizar: las decisiones legales de deducciones o régimen se planifican en noviembre antes de cerrar el año (siempre de la mano de un contador público).",
      analogyOrMentalModel:
        "Agosto es la radiografía del año pasado; noviembre es el chequeo preventivo cuando todavía puedes corregir hábitos antes del 31 de diciembre.",
      corePrinciples: [
        "Educativo, no asesoría tributaria: valida siempre topes UVT y normativa vigente con contador público certificado.",
        "IBC independientes: mínimo **40% de ingresos netos mensualizados** (piso 1 SMMLV, tope 25 SMMLV) → Salud 12.5%, Pensión 16%, ARL (~0.522% riesgo I).",
        "Ingresos USD: conserva contrato escrito, factura electrónica/soporte, Swift/wire, comprobante de monetización y TRM.",
        "Pre-cierre fiscal en octubre/noviembre: evalúa topes UVT, deducciones vigentes, activos en el exterior y Ordinario vs. RST.",
      ],
      bilingualTerminology: [
        {
          en: "Contribution Base Income (IBC / PILA)",
          es: "Ingreso Base de Cotización (IBC)",
          definition:
            "Base mínima (40% de ingresos netos en independientes, entre 1 y 25 SMMLV) sobre la que se liquidan salud, pensión y ARL.",
        },
        {
          en: "Tax Residency (183-Day Rule)",
          es: "Residencia Fiscal (Regla de 183 Días)",
          definition:
            "Criterio general por el cual permanecer >183 días en 365 continuos en Colombia implica declarar ingresos y patrimonio mundial.",
        },
        {
          en: "Service Export Documentation & FX Difference",
          es: "Soportes de Exportación de Servicios y Diferencia en Cambio",
          definition:
            "Trazabilidad documental (contrato, invoice/factura electrónica, Swift, TRM de monetización) exigida para respaldo tributario.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Calcula tu IBC real mensual si recibes ingresos como independiente/contractor (`40% × ingreso neto`, respetando tope 25 SMMLV) y paga PILA mensualmente.",
        "2. Organiza tu carpeta fiscal anual mensualizada (`01-Ingresos-Facturas`, `02-PILA`, `03-Deducciones`, `04-Extractos-Brokers`, `05-Declaraciones`).",
        "3. Para ingresos USD, archiva contrato escrito, factura electrónica (si obligado), comprobante Swift/monetización y TRM aplicada.",
        "4. Agenda reunión de pre-cierre en octubre/noviembre con contador público para revisar: topes UVT, Declaración de Activos en el Exterior, cupo de deducciones legales antes del 31 de diciembre y simulación Ordinario vs. RST.",
      ],
      internalMechanisms:
        "La UGPP cruza los ingresos reportados en la declaración de renta de la DIAN contra las planillas PILA pagadas mes a mes; cualquier subcotización sistemática (ej. pagar sobre 1 SMMLV ganando $20M/mes) genera cobro retroactivo más intereses moratorios y sanción.",
      formulasOrRules: [
        "IBC mínimo independiente = clamp(0.40 × Ingreso_Neto_Mensual, 1 SMMLV, 25 SMMLV)",
        "Aportes aproximados sobre IBC: Salud 12.5% + Pensión 16% + ARL Riesgo I (~0.522%) ≈ 29.02%",
      ],
      conceptRelationships: [
        "Cierra al 100% `finanzas-impuestos-co` (3/3 COMPLETE) y se conecta con contratos B2B en `der-contratos-b2b`.",
      ],
      limitationsAndExceptions: [
        "Las reglas de retención, topes en UVT, tarifas del RST y requisitos de facturación cambian con reformas tributarias: nunca tomes decisiones fiscales finales sin validación anual de contador público.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Contractor de software en Colombia con ingreso neto equivalente a COP 20,000,000/mes.",
        reasoning:
          "Aplica la regla del 40% para calcular el IBC legal mínimo.",
        solution:
          "IBC = `40% × 20M = COP 8,000,000`. PILA aprox.: Salud (12.5%) = COP 1,000,000; Pensión (16%) = COP 1,280,000; ARL I (~0.522%) ≈ COP 41,800 → Total ≈ COP 2,321,800/mes.",
      },
      {
        level: "intermediate",
        domain: "banking_fintech",
        scenario:
          "Desarrollador gana USD 5,000/mes (~COP 20M) como contractor pero sigue cotizando PILA sobre 1 SMMLV y no guarda soportes de transferencias.",
        reasoning:
          "Expone 3 frentes críticos: UGPP, DIAN (ingresos/IVA exportación sin soporte) y conciliación bancaria/cambiaria.",
        solution:
          "1) Regularizar IBC real al 40% con contador; 2) Reunir contrato escrito, facturación electrónica aplicable y soportes Swift/TRM; 3) Revisar obligación de renta, activos en el exterior y conveniencia Ordinario vs. RST.",
      },
      {
        level: "advanced",
        domain: "banking_fintech",
        scenario:
          "Agenda de pre-cierre fiscal en noviembre para tech con salario local + freelance USD + ETFs internacionales.",
        reasoning:
          "Actuar antes del 31 de diciembre permite planeación legal real.",
        solution:
          "Revisar con contador: 1) Topes UVT y Declaración de Activos en el Exterior; 2) Cupo legal de deducciones/rentas exentas vigentes antes de cierre de año; 3) Conciliación de diferencia en cambio y dividendos del broker; 4) Simulación de carga fiscal para el año siguiente.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que si el dinero entra por plataformas extranjeras o billeteras USD no hay obligación ante la DIAN ni la UGPP.",
        whyItHappens:
          "Mitos informales en foros de trabajo remoto.",
        incorrectExample:
          "No declarar ingresos remotos siendo residente fiscal en Colombia (>183 días).",
        correctedExample:
          "Un residente fiscal tributa por renta mundial y existen acuerdos internacionales de intercambio de información (CRS/FATCA); declarar con soporte y contador evita sanciones graves.",
      },
      {
        mistake: "Esperar a agosto para buscar contador cuando ya cerró el año fiscal anterior.",
        whyItHappens:
          "Asociar impuestos solo con la fecha de vencimiento de declaración.",
        incorrectExample:
          "Preguntar en agosto cómo bajar el impuesto del año pasado.",
        correctedExample:
          "Hacer pre-cierre fiscal en octubre/noviembre mientras aún se pueden tomar decisiones legales para el año en curso.",
      },
    ],
    comparisonOrVisualMarkdown: `| Tema Fiscal (CO) | Error Común en Tech | Práctica Preventiva (Validar con Contador) |
| :--- | :--- | :--- |
| **Seguridad Social (PILA)** | Pagar sobre 1 SMMLV ganando en USD | Cotizar sobre IBC real (40% ingresos netos, tope 25 SMMLV) |
| **Ingresos USD** | Solo tener capturas de pantalla | Contrato escrito + factura electrónica aplicable + Swift/TRM |
| **Planeación Anual** | Buscar contador en agosto | Pre-cierre en octubre/noviembre antes del 31 de diciembre |
| **Régimen Tributario** | Elegir a ciegas Ordinario o RST | Simular con contador según margen real de costos/deducciones |`,
    practicalApplication: {
      title: "Carpeta Fiscal Anual + Cuestionario de Pre-Cierre para Contador",
      environmentSetup: "Estructura de carpetas en Drive/Mac + agenda de noviembre.",
      prerequisites: ["Extractos, planillas PILA y contratos vigentes"],
      commandsOrCode: `Estructura anual:
/Impuestos-2026/
  01-Ingresos-Facturas/
  02-Seguridad-Social-PILA/
  03-Deducciones-Certificados/
  04-Extractos-Inversiones/
  05-Declaraciones/`,
      expectedOutputs:
        "Carpeta fiscal mensualizada + cuestionario de 5 preguntas para reunión con contador público.",
      verificationSteps: [
        "Verificar que cada ingreso mensual en USD tiene su trío documental: invoice/factura + comprobante de transferencia + soporte de monetización/TRM.",
      ],
      troubleshooting: [
        "Si ya cotizaste por debajo del IBC algunos meses, no ignores el tema: consulta cuanto antes con un contador especialista en independientes para regularizar y reducir exposición ante UGPP.",
      ],
      deliverables: [
        "Carpeta fiscal organizada + cuestionario de 5 puntos para contador.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "Si un contractor independiente en Colombia tiene ingresos netos equivalentes a COP 15,000,000/mes, ¿cuál es su IBC mínimo legal?",
        hint: "`40% × 15,000,000`.",
        hiddenSolution:
          "`0.40 × 15,000,000 = COP 6,000,000` (siempre verificando piso 1 SMMLV y tope 25 SMMLV).",
        specificFeedback: "Cálculo básico indispensable para presupuestar tarifas B2B.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué la planeación tributaria se hace en octubre/noviembre y no en agosto?",
        hint: "¿Cuándo cierra el año gravable en Colombia?",
        hiddenSolution:
          "El año gravable cierra el 31 de diciembre; en agosto–octubre del año siguiente solo se reporta lo ya ocurrido. Las optimizaciones legales (deducciones, aportes, soportes, análisis de régimen) deben ejecutarse antes del 31 de diciembre con asesoría de contador.",
        specificFeedback: "Pre-cierre anual evita sorpresas de caja en agosto.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Un dev en Colombia pasa a contractor USD 5,000/mes, sigue pagando PILA sobre 1 SMMLV y no guarda soportes de transferencias. Identifica los 3 riesgos y los pasos inmediatos a validar con su contador.",
        hint: "UGPP, DIAN/exportación de servicios y conciliación cambiaria/régimen.",
        hiddenSolution:
          "Riesgos: 1) Requerimiento y sanción de la UGPP por subcotización de IBC al cruzar con DIAN; 2) Riesgo DIAN por falta de soportes formales (contrato, facturación electrónica, exención IVA en exportación de servicios); 3) Problemas de conciliación de ingresos/diferencia en cambio y omisión de activos en exterior. Pasos con contador: ajustar IBC al 40% real, formalizar facturación/soportes Swift+TRM, evaluar Ordinario vs. RST y revisar obligaciones vigentes.",
        specificFeedback: "Criterio preventivo completo recordando validación profesional con contador.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Evaluación de Régimen] ¿Cuál es la diferencia fundamental de base gravable entre Régimen Ordinario y Régimen Simple (RST) y por qué debes simularlo con contador?",
        hint: "Renta líquida (con costos/deducciones) vs. ingresos brutos.",
        hiddenSolution:
          "El Régimen Ordinario tributa sobre renta líquida (permite restar costos y deducciones procedentes), mientras el RST tributa sobre ingresos brutos con tarifas más bajas según actividad. Según tu margen de costos/deducciones reales y topes anuales, uno puede resultar mucho más eficiente que el otro: siempre debe simularse con contador antes del plazo de inscripción.",
        specificFeedback: "Evita elegir régimen por moda en redes sociales.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo IBC 40% y propósito del pre-cierre fiscal.",
      masteryEvaluation: "Diagnóstico de 3 riesgos y plan con contador para contractor USD 5,000/mes (`fin-impuestos-co-usd`).",
      certificationSimulation: "Contraste de base gravable entre Régimen Ordinario y RST.",
    },
    consolidation: {
      essentialSummary: [
        "Calcula IBC real (40% ingresos netos, tope 25 SMMLV) para prevenir sanciones UGPP.",
        "Archiva soportes completos de ingresos USD y haz pre-cierre fiscal en octubre/noviembre siempre validado con contador público.",
      ],
      activeRecallQuestions: [
        "¿Qué entidad vigila la correcta cotización de seguridad social en Colombia y cómo detecta subcotización?",
        "¿Qué 3 soportes mínimos debes archivar por cada pago recibido en USD?",
        "¿Por qué este módulo nunca sustituye la validación anual con un contador público?",
      ],
      srsCandidates: [
        {
          front: "Impuestos CO (Independientes): ¿Cómo se calcula el IBC mínimo legal y qué entidad audita subcotización?",
          back: "Mínimo 40% de los ingresos netos mensualizados (piso 1 SMMLV, tope 25 SMMLV); la UGPP cruza información con la DIAN para auditar aportes.",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% `finanzas-impuestos-co` (3/3 COMPLETE) y enlaza con contratos B2B en `der-contratos-b2b`.",
      ],
    },
    structuredResources: [
      {
        source: "DIAN Colombia — Portal Oficial",
        author: "DIAN",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 25,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.dian.gov.co/",
        associatedActivity: "Consultar valor anual de UVT, calendarios tributarios y requisitos de facturación.",
        recommendationReason: "Autoridad tributaria oficial en Colombia.",
      },
      {
        source: "UGPP Colombia — Aportes de Independientes",
        author: "UGPP",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.ugpp.gov.co/",
        associatedActivity: "Verificar esquema oficial de liquidación de IBC para trabajadores independientes.",
        recommendationReason: "Fuente normativa oficial en aportes parafiscales y seguridad social.",
      },
    ],
  },

  "der-contratos-b2b": {
    learningObjectiveId: "DER-M1-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Código Sustantivo del Trabajo (CO) & International B2B Contractor Standards (Educativo — validar con abogado)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Comparar un salario laboral en COP 1:1 contra una tarifa contractor en USD o firmar contratos B2B con responsabilidad ilimitada, Net-45 y terminación unilateral sin preaviso puede costarte miles de dólares y exposición legal severa.",
      problemItSolves:
        "Enseña a calcular la equivalencia financiera real (1.35x–1.50x) y auditar/negociar las 6 cláusulas críticas antes de firmar cualquier contrato tech.",
      prerequisites: [
        "Cálculo de IBC y costos independientes (`fin-impuestos-co-usd`).",
      ],
      expectedCompetencies: [
        "Calcular equivalencia anualizada real entre contrato laboral CO (prestaciones) y contractor B2B en USD.",
        "Auditar las 6 cláusulas críticas: pagos/Net Terms, terminación recíproca, jurisdicción, limitación de responsabilidad, exclusividad y PTO/equipo.",
        "Negociar ajustes contractuales profesionales mediante Addendum/Exhibit sin generar fricción.",
      ],
    },
    foundations: {
      formalDefinition:
        "La lectura preventiva de contratos tech distingue relaciones laborales subordinadas (con carga prestacional legal en Colombia) de contratos comerciales B2B/Independent Contractor, equilibrando compensación, riesgo financiero y reciprocidad de cláusulas.",
      pedagogicalExplanation:
        "Una oferta B2B de USD 3,500 (~COP 14M) suena mayor que un salario laboral de COP 12M, pero cuando sumas prima, cesantías, intereses, vacaciones pagas y aportes patronales del empleo local, y restas tu PILA y riesgo cambiario en el B2B, el contrato B2B en realidad paga menos. Y además si dice 'responsabilidad ilimitada', un solo error en producción podría exponerte patrimonialmente sin tope.",
      analogyOrMentalModel:
        "Multiplicador 1.35x–1.50x = traductor honesto entre salario laboral CO y tarifa contractor USD.",
      corePrinciples: [
        "Educativo preventivo: para contratos de alto valor o equity complejo, valida siempre con un abogado habilitado.",
        "Equivalencia laboral CO vs. B2B USD: típicamente requiere **1.35× a 1.50×** para cubrir prestaciones, PILA, PTO no pago y riesgo cambiario.",
        "6 cláusulas críticas: Net Terms (<= Net-15/30), Terminación recíproca, Jurisdicción, Limitation of Liability (tope 3–6 meses de honorarios, excluir daños indirectos), Exclusividad y PTO/equipo por escrito.",
        "Todo acuerdo verbal (bono, PTO) que no está en el contrato o SOW legalmente no existe.",
      ],
      bilingualTerminology: [
        {
          en: "Limitation of Liability (Cap)",
          es: "Limitación de Responsabilidad",
          definition:
            "Cláusula que fija un tope máximo de indemnización (ej. honorarios de últimos 3–6 meses) y excluye daños indirectos o lucro cesante.",
        },
        {
          en: "Net Terms (Net-15 / Net-30 / Net-45)",
          es: "Plazo de Pago de Factura",
          definition:
            "Días calendario tras emitir la factura en que el cliente debe pagar; Net-45 te obliga a financiar 2.5 meses de trabajo.",
        },
        {
          en: "Reciprocal Termination Notice",
          es: "Preaviso Recíproco de Terminación",
          definition:
            "Equilibrio contractual donde ambas partes dan el mismo preaviso escrito (ej. 15–30 días) para terminar sin justa causa.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Convierte ambas ofertas a compensación anual neta real: suma prima, cesantías, intereses, vacaciones y aportes patronales en laboral; resta PILA, 15 días de descanso y colchón TRM en B2B.",
        "2. Revisa **Net Terms**: negocia bajar Net-45 a Net-15/Net-30 (o facturación quincenal) para acotar exposición de impago.",
        "3. Revisa **Limitation of Liability**: solicita excluir daños indirectos/consecuenciales y fijar tope en honorarios cobrados en los últimos 3–6 meses.",
        "4. Revisa **Terminación**: pide reciprocidad (15–30 días para ambas partes en terminación sin causa, manteniendo inmediata solo *for cause*).",
        "5. Asegura que PTO, feriados, equipo y bonos queden escritos en el contrato o SOW.",
      ],
      internalMechanisms:
        "Con pago `Net-45` mensual, trabajas 30 días del mes 1 + esperas 45 días de pago = acumulas hasta 75 días de trabajo impago si el cliente quiebra o entra en disputa en jurisdicción extranjera.",
      formulasOrRules: [
        "Tarifa B2B equivalente ≈ 1.35× a 1.50× Salario Laboral Ordinario CO (ajustado por PTO y riesgo)",
        "Exposición máxima impago = Ciclo_Facturación (30d) + Net_Terms",
      ],
      conceptRelationships: [
        "Complementa la carga fiscal B2B (`fin-impuestos-co-usd`) y prepara Propiedad Intelectual/NDA en `der-ip-nda-noncompete`.",
      ],
      limitationsAndExceptions: [
        "En Colombia, el salario integral (>= 13 SMMLV) ya incluye factor prestacional del 30% (prima y cesantías), pero NO incluye vacaciones.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "banking_fintech",
        scenario:
          "Comparar Laboral indefinido COP 12M/mes vs. Contractor USD 3,500/mes (TRM 4,000 = COP 14M) sin PTO.",
        reasoning:
          "El monto nominal confunde si no anualizas prestaciones, PILA y vacaciones.",
        solution:
          "Laboral COP 12M equivale a ~COP 16–17M/mes en paquete total + estabilidad; B2B de COP 14M menos PILA (~1.6M) y vacaciones no pagas rinde menos neto con mayor riesgo.",
      },
      {
        level: "intermediate",
        domain: "apis_microservices",
        scenario:
          "Cláusula asimétrica: contratista da 30 días de preaviso pero la empresa termina inmediatamente sin pago.",
        reasoning:
          "Pedir reciprocidad es estándar comercial profesional.",
        solution:
          "'Solicito alinear la terminación sin causa para que sea recíproca (15 o 30 días por escrito para ambas partes), manteniendo terminación inmediata únicamente *for cause*.'",
      },
      {
        level: "advanced",
        domain: "apis_microservices",
        scenario:
          "Oferta B2B USD con Net-45, responsabilidad ilimitada por daños indirectos y terminación inmediata sin preaviso.",
        reasoning:
          "Los 3 riesgos combinados exponen 75 días de caja impaga, riesgo patrimonial ilimitado y despido sin colchón.",
        solution:
          "Proponer 3 ajustes en tono colaborativo (Addendum): 1) Pasar de Net-45 a Net-15/30 (o quincenal); 2) Excluir daños indirectos y fijar cap en honorarios de los últimos 3 meses; 3) Reciprocidad de preaviso de 15–30 días sin causa.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que 'es nuestro contrato estándar, nadie lo cambia' significa que no puedes negociar cláusulas.",
        whyItHappens:
          "Presión de cierre o falta de experiencia en contratos comerciales.",
        incorrectExample:
          "Firmar responsabilidad ilimitada sin siquiera preguntar si se puede acotar en un Addendum.",
        correctedExample:
          "Solicitar ajustes razonables y estándar de mercado (cap de responsabilidad, reciprocidad) con tono profesional.",
      },
      {
        mistake: "Confiar en promesas verbales de 'aquí siempre damos 15 días de vacaciones pagas' fuera del contrato B2B.",
        whyItHappens:
          "Confianza en el recruiter o manager inicial.",
        incorrectExample:
          "Firmar un SOW que no menciona PTO porque 'luego lo cuadramos'.",
        correctedExample:
          "Incluir explícitamente los días pagos y feriados dentro del contrato o SOW antes de firmar.",
      },
    ],
    comparisonOrVisualMarkdown: `| Cláusula Crítica | Red Flag | Estándar Equilibrado B2B |
| :--- | :--- | :--- |
| **Pagos / Net Terms** | Net-45 / Net-60 (75–90d expuestos) | Net-15 o Net-30 / facturación quincenal |
| **Responsabilidad** | Ilimitada incluyendo daños indirectos | Excluir indirectos + cap 3–6 meses de honorarios |
| **Terminación** | 30d contratista vs. 0d empresa | Preaviso recíproco 15–30d (inmediata solo *for cause*) |
| **PTO / Bonos** | Solo prometido en llamada | Escrito explícitamente en Contrato o SOW |`,
    practicalApplication: {
      title: "Calculadora Laboral vs. B2B + Checklist de 6 Cláusulas Críticas",
      environmentSetup: "Hoja de cálculo + borrador de contrato B2B.",
      prerequisites: ["Tu salario laboral actual o meta"],
      commandsOrCode: `Equivalencia B2B rápida:
Paquete_Laboral_Anual = (Salario * 14.12) + Aportes_Patronales
Tarifa_B2B_Minima_Mes = (Paquete_Laboral_Anual / 11.5) * 1.10 (margen TRM/riesgo)`,
      expectedOutputs:
        "Checklist de 10 puntos + calculadora personal Laboral vs. B2B + 2 plantillas de correo de negociación contractual.",
      verificationSteps: [
        "Verificar que tus correos proponen lenguaje concreto (Addendum) en tono colaborativo.",
      ],
      troubleshooting: [
        "Si el cliente se niega a reducir Net-45 por política contable, negocia un anticipo inicial o facturación quincenal para acotar el riesgo de caja.",
      ],
      deliverables: [
        "Checklist contractual + calculadora + 2 correos modelo.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Cuántos días de trabajo acumulado puedes llegar a tener sin cobrar en un contrato mensual con pago `Net-45`?",
        hint: "30 días trabajados del mes + 45 días de plazo de pago.",
        hiddenSolution:
          "Hasta **75 días** (dos meses y medio de trabajo impago si ocurre un default al día 44).",
        specificFeedback: "Por eso reducir Net Terms protege directamente tu flujo de caja.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Por qué una oferta B2B de COP 14M equivalentes puede pagar menos en términos reales que un contrato laboral ordinario en Colombia de COP 12M?",
        hint: "Suma prestaciones laborales y resta PILA + vacaciones no pagas + riesgo cambiario.",
        hiddenSolution:
          "El contrato laboral incluye prima, cesantías, intereses, vacaciones pagas, aportes patronales e indemnización (~COP 16–17M equivalentes); en B2B asumes 100% de PILA, descanso sin pago y riesgo TRM, por lo que suele requerirse un factor de 1.35×–1.50×.",
        specificFeedback: "Nunca compares salario laboral y tarifa B2B 1:1.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Tu oferta contractor USD tiene Net-45, responsabilidad ilimitada por daños indirectos y terminación inmediata unilateral. Identifica los 3 riesgos y redacta tus propuestas de ajuste sin sonar conflictivo.",
        hint: "Caja (75d), patrimonio ilimitado y asimetría de preaviso.",
        hiddenSolution:
          "1) Net-45 (hasta 75d sin cobrar) → proponer Net-15/Net-30 o facturación quincenal; 2) Responsabilidad ilimitada por daños indirectos (riesgo patrimonial desproporcionado) → excluir daños indirectos/lucro cesante y fijar cap en honorarios de últimos 3–6 meses; 3) Terminación unilateral → proponer reciprocidad de 15–30 días sin causa, manteniendo inmediata solo *for cause* (todo vía Addendum respetuoso y validando con abogado).",
        specificFeedback: "Negociación comercial madura y preventiva.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Jurisdicción Internacional] Un contrato con una startup en Delaware fija arbitraje en Nueva York y pago Net-60. ¿Qué riesgo práctico existe si dejan de pagarte 2 facturas y qué medida preventiva tomas antes de firmar?",
        hint: "Costo de litigar en EE. UU. vs. monto de 2 facturas.",
        hiddenSolution:
          "Litigar o ir a arbitraje en Nueva York cuesta mucho más que el valor de 2 facturas, volviendo inviable el cobro legal. Mitigación preventiva: exigir pagos quincenales o Net-15, verificar solidez/funding del cliente y fijar cláusula de suspensión inmediata de servicios ante mora > 10 días.",
        specificFeedback: "La mejor defensa ante jurisdicción lejana es limitar el saldo expuesto en todo momento.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Cálculo exposición Net-45 y equivalencia 1.35x–1.50x.",
      masteryEvaluation: "Auditoría y propuesta de ajuste de Net-45, responsabilidad ilimitada y terminación asimétrica (`der-contratos-b2b`).",
      certificationSimulation: "Mitigación práctica de riesgo de impago en jurisdicción extranjera.",
    },
    consolidation: {
      essentialSummary: [
        "Compara siempre compensación anualizada neta (factor 1.35×–1.50× en B2B frente a laboral CO).",
        "Audita y negocia Net Terms, Limitation of Liability, terminación recíproca y beneficios por escrito antes de firmar.",
      ],
      activeRecallQuestions: [
        "¿Qué prestaciones incluye un contrato laboral ordinario en Colombia que no existen en B2B?",
        "¿Qué debe incluir una cláusula razonable de Limitation of Liability?",
        "¿Por qué todo acuerdo de PTO o bono debe quedar en el contrato o SOW?",
      ],
      srsCandidates: [
        {
          front: "Derecho Tech (Contratos B2B): ¿Cuál es el multiplicador aproximado para igualar un salario laboral CO en tarifa B2B USD?",
          back: "Entre 1.35× y 1.50× (cubriendo prima, cesantías, intereses, vacaciones pagas, aportes patronales, riesgo cambiario y ausencia de indemnización).",
        },
      ],
      connectionsToPrevious: [
        "Se complementa con `fin-impuestos-co-usd` y da paso a Propiedad Intelectual y NDA en `der-ip-nda-noncompete`.",
      ],
      suggestedNextLessonId: "der-ip-nda-noncompete",
    },
    structuredResources: [
      {
        source: "Función Pública — Código Sustantivo del Trabajo (CO)",
        author: "República de Colombia",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 30,
        version: "Vigente",
        validatedAt: "2026-12-30",
        url: "https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=33104",
        associatedActivity: "Verificar normas base de prestaciones sociales, vacaciones y salario integral.",
        recommendationReason: "Texto legal oficial laboral en Colombia.",
      },
      {
        source: "Ministerio del Trabajo Colombia",
        author: "MinTrabajo",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 15,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.mintrabajo.gov.co/",
        associatedActivity: "Consultar guías laborales y criterios de contrato realidad / subordinación.",
        recommendationReason: "Autoridad oficial del trabajo en Colombia.",
      },
    ],
  },

  "der-ip-nda-noncompete": {
    learningObjectiveId: "DER-M2-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "OMPI / WIPO Software Copyright & Dirección Nacional de Derecho de Autor CO (Educativo — validar con abogado)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Una cláusula de IP mal acotada puede darle a tu empleador o cliente derechos sobre tus side projects o contribuciones open-source, y un Non-Compete global de 2 años en 'tecnología' puede bloquear tu carrera.",
      problemItSolves:
        "Enseña a acotar la cesión de IP, blindar proyectos previos con un Exhibit A de Prior Inventions y negociar NDA / Non-Solicitation / Non-Compete.",
      prerequisites: [
        "Lectura de contratos B2B (`der-contratos-b2b`).",
      ],
      expectedCompetencies: [
        "Acotar cláusulas de IP Assignment al alcance del rol, horario y recursos de la empresa.",
        "Redactar un anexo de Prior Inventions (Exhibit A) y mantener higiene operativa estricta de dispositivos/cuentas.",
        "Distinguir NDA, Non-Solicitation y Non-Compete, negociando límites razonables antes de firmar.",
      ],
    },
    foundations: {
      formalDefinition:
        "La gestión preventiva de propiedad intelectual y confidencialidad delimita qué obras pertenecen al cliente/empleador (IP Assignment acotada), qué obras previas y personales quedan excluidas (Prior Inventions) y qué restricciones post-contractuales (NDA, Non-Solicitation, Non-Compete) son proporcionales.",
      pedagogicalExplanation:
        "Es totalmente justo que el código que escribes para tu empresa sea 100% de tu empresa. El problema es cuando un contrato mal redactado dice 'todo software que escribas durante el contrato, incluso en tu casa el domingo, nos pertenece'. Para evitar ese riesgo pones 3 candados: acotas la cláusula al negocio/recursos de la empresa, adjuntas una lista de tus proyectos previos (**Prior Inventions**) y jamás mezclas laptop o cuentas corporativas con proyectos personales.",
      analogyOrMentalModel:
        "Exhibit A de Prior Inventions = inventario firmado al alquilar un apartamento: deja constancia clara de qué muebles ya eran tuyos antes de entrar.",
      corePrinciples: [
        "3 candados de IP: (1) alcance acotado a entregables/recursos/negocio del cliente, (2) Exhibit A de Prior Inventions, (3) higiene estricta (0 código personal en laptop corporativa).",
        "NDA razonable: duración 2–5 años + exclusiones estándar (información pública, conocida previamente o desarrollo independiente).",
        "Non-Solicitation (6–12m) suele ser razonable; Non-Compete amplio ('tecnología y software 2 años global') es inaceptable y debe eliminarse o acotarse estrictamente con compensación.",
        "Subir código propietario de la empresa a cuentas personales de IA viola el NDA y es causal de terminación *for cause*.",
      ],
      bilingualTerminology: [
        {
          en: "IP Assignment / Work Made for Hire",
          es: "Cesión de Propiedad Intelectual",
          definition:
            "Transferencia de titularidad patrimonial del software creado bajo un contrato laboral o de servicios.",
        },
        {
          en: "Prior Inventions Exhibit (Exhibit A)",
          es: "Anexo de Invenciones Previas",
          definition:
            "Lista adjunta al contrato que excluye expresamente proyectos, repositorios y librerías creados antes de iniciar la relación.",
        },
        {
          en: "Non-Compete vs. Non-Solicitation",
          es: "No Competencia vs. No Captación",
          definition:
            "Non-Compete restringe trabajar para competidores; Non-Solicitation prohíbe llevarse clientes o empleados del cliente por un plazo acotado.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Lee la cláusula de IP buscando la red flag 'todo software creado durante la vigencia, dentro o fuera de horario'.",
        "2. Solicita acotar la cesión a entregables del contrato, creados con recursos de la empresa o directamente relacionados con su negocio.",
        "3. Adjunta tu **Exhibit A — Prior Inventions** nombrando tus proyectos previos (ej. LearningOS, open-source) sin revelar secretos comerciales.",
        "4. Revisa el NDA confirmando las 4 exclusiones estándar y duración razonable (2–5 años).",
        "5. Ante un Non-Compete global de 2 años en 'tecnología', solicita eliminarlo (dejando NDA + Non-Solicitation de 6–12m) o restringirlo a competidores directos nombrados, <=6 meses y con compensación económica.",
      ],
      internalMechanisms:
        "En disputas de IP, usar la laptop corporativa, el GitHub corporativo o el horario laboral contamina la prueba de 'desarrollo independiente' incluso si el proyecto no compite con la empresa.",
      formulasOrRules: [
        "Protección IP = Cláusula Acotada + Exhibit A (Prior Inventions) + Separación Física (Laptop/Cuentas/Horario)",
      ],
      conceptRelationships: [
        "Complementa los contratos B2B de `der-contratos-b2b` y enlaza con privacidad y NDA en ingeniería en `der-datos-consumidor`.",
      ],
      limitationsAndExceptions: [
        "La exigibilidad de cláusulas de Non-Compete varía drásticamente entre jurisdicciones (ej. California las prohíbe casi totalmente; Colombia restringe post-contractuales laborales sin compensación; en B2B internacional consulta con abogado local).",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "apis_microservices",
        scenario:
          "Redacción de Exhibit A de Prior Inventions para un ingeniero con plataforma educativa personal antes de entrar a una fintech.",
        reasoning:
          "Establece fecha y separación limpia sin revelar secretos personales.",
        solution:
          "'Exhibit A — Prior & Personal Projects: LearningOS (plataforma personal de estudio y gestión de hábitos, repositorio personal previo a la fecha de inicio) y contribuciones open-source no relacionadas con servicios financieros ni desarrolladas con recursos o información confidencial de la Empresa.'",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "Contrato B2B incluye cesión de todo software escrito durante el contrato y Non-Compete global de 2 años en 'tecnología y software'.",
        reasoning:
          "Ambas cláusulas son desproporcionadas y bloquearían tanto proyectos personales como tu carrera por 2 años.",
        solution:
          "Proponer 3 cambios: 1) Acotar IP a entregables del SOW y recursos/negocio del cliente; 2) Adjuntar Exhibit A de Prior Inventions; 3) Eliminar el Non-Compete global reemplazándolo por NDA + Non-Solicitation acotado (6–12m) — o si insisten, limitar a 3–5 competidores nombrados, <=6m y remunerado.",
      },
      {
        level: "advanced",
        domain: "security",
        scenario:
          "Un desarrollador pega un módulo propietario de su cliente en una cuenta gratuita personal de IA para depurarlo.",
        reasoning:
          "Viola el NDA y la política de confidencialidad exponiendo código propietario a entrenamiento externo.",
        solution:
          "Usar únicamente herramientas de IA corporativas con política zero-data-retention aprobada por el cliente y nunca mezclar código de trabajo en cuentas o equipos personales.",
      },
    ],
    misconceptions: [
      {
        mistake: "Dejar el anexo de Prior Inventions en blanco para 'firmar rápido'.",
        whyItHappens:
          "Prisa o pensar que nadie reclamaría un proyecto pequeño.",
        incorrectExample:
          "Firmar con Exhibit A vacío teniendo un repo personal activo hace 2 años.",
        correctedExample:
          "Llenar siempre el Exhibit A con una descripción clara y concisa de todos tus proyectos previos.",
      },
      {
        mistake: "Creer que Non-Compete y Non-Solicitation son lo mismo.",
        whyItHappens:
          "Suelen aparecer en la misma sección de cláusulas restrictivas.",
        incorrectExample:
          "Aceptar un Non-Compete de 2 años creyendo que solo impide robar clientes.",
        correctedExample:
          "Diferenciar ambos: Non-Solicitation (no llevarte clientes/empleados) suele ser aceptable; Non-Compete amplio restringe tu derecho a trabajar y debe negociarse.",
      },
    ],
    comparisonOrVisualMarkdown: `| Cláusula | Propósito Legítimo | Red Flag Abusiva | Negociación Razonable |
| :--- | :--- | :--- | :--- |
| **IP Assignment** | Proteger código pagado por el cliente | "Todo software creado 24/7" | Acotar a SOW/recursos + Exhibit A Prior Inventions |
| **NDA** | Proteger secretos/código/pricing | Perpetuo sobre todo sin exclusiones | 2–5 años + 4 exclusiones estándar |
| **Non-Solicitation** | Evitar robo de clientes/equipo | Plazos > 24 meses | 6–12 meses sobre contactos directos |
| **Non-Compete** | Proteger ventaja crítica específica | "Tecnología global 2 años sin pago" | Eliminar o acotar a competidores nombrados <=6m con pago |`,
    practicalApplication: {
      title: "Tu Exhibit A de Prior Inventions + Checklist de Higiene IP",
      environmentSetup: "Documento reutilizable en Markdown/PDF.",
      prerequisites: ["Lista de tus repos personales y proyectos open-source"],
      commandsOrCode: `Checklist Higiene IP:
[ ] Laptop y cuentas Git/SSH personales 100% separadas del trabajo
[ ] 0 commits personales en horario laboral
[ ] 0 código del cliente en herramientas de IA personales
[ ] Exhibit A de Prior Inventions listo para adjuntar a ofertas`,
      expectedOutputs:
        "Exhibit A personal redactado + plantilla de 4 líneas para negociar IP/Non-Compete.",
      verificationSteps: [
        "Verificar `git config user.email` por repositorio para asegurar que no mezclas identidad personal y corporativa.",
      ],
      troubleshooting: [
        "Si un cliente duda de aceptar un Exhibit A, explícale que también lo protege a él (evita contaminación de código ajeno dentro de su repositorio).",
      ],
      deliverables: [
        "Exhibit A reutilizable + checklist de higiene IP.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Cuáles son los 3 candados para proteger tus side projects al firmar un contrato tech?",
        hint: "Cláusula, anexo y disciplina diaria.",
        hiddenSolution:
          "1) Acotar la cláusula de IP a entregables/recursos/negocio del cliente; 2) Adjuntar el Exhibit A de Prior Inventions; 3) Higiene operativa estricta (nunca usar laptop, cuentas ni horario de la empresa).",
        specificFeedback: "Los 3 candados deben operar juntos; fallar en uno debilita los demás.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "Nombra las 4 exclusiones estándar que debe contener un NDA equilibrado.",
        hint: "Información pública, previa, de terceros y desarrollo independiente.",
        hiddenSolution:
          "1) Información ya pública sin culpa del receptor; 2) Información que ya conocías previamente; 3) Información recibida legítimamente de un tercero sin deber de reserva; 4) Información desarrollada independientemente sin usar información confidencial.",
        specificFeedback: "Sin estas exclusiones, un NDA puede volverse una trampa operativa.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Un contrato B2B incluye cesión de todo software que escribas durante el contrato y un Non-Compete global de 2 años en 'tecnología y software'. Identifica los riesgos y propone 3 cambios exactos.",
        hint: "Acotar IP + Exhibit A + reemplazar/acotar Non-Compete.",
        hiddenSolution:
          "Riesgos: pérdida de titularidad sobre side projects/open-source y bloqueo laboral global por 2 años. Cambios: 1) Acotar IP Assignment exclusivamente a entregables del SOW y recursos/negocio directo del cliente; 2) Adjuntar Exhibit A de Prior Inventions; 3) Eliminar el Non-Compete global dejando NDA + Non-Solicitation de 6–12m (o limitar a competidores directos nombrados, <=6m y compensado), validando el texto final con abogado.",
        specificFeedback: "Protección completa de tu propiedad intelectual y movilidad profesional.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[Higiene IA y NDA] Tu cliente prohíbe subir código a herramientas de IA externas no aprobadas, pero un compañero sugiere usar su cuenta personal de ChatGPT 'solo para refactorizar una función'. ¿Por qué lo detienes?",
        hint: "Incumplimiento de NDA y causal *for cause*.",
        hiddenSolution:
          "Subir código propietario a una cuenta personal no autorizada constituye divulgación no autorizada bajo el NDA (riesgo de filtración de propiedad intelectual) y es causal de terminación inmediata *for cause* e incluso reclamo de daños. Debe solicitarse acceso corporativo aprobado con zero-data-retention.",
        specificFeedback: "La higiene de NDA aplica hoy en primer lugar al uso de LLMs.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "3 candados de IP y 4 exclusiones de NDA.",
      masteryEvaluation: "Propuesta de 3 cambios ante IP sobre-amplia y Non-Compete global de 2 años (`der-ip-nda-noncompete`).",
      certificationSimulation: "Prevención de violación de NDA con herramientas de IA no autorizadas.",
    },
    consolidation: {
      essentialSummary: [
        "Protege tus proyectos con IP acotada, Exhibit A de Prior Inventions y separación estricta de equipos/cuentas.",
        "Exige exclusiones estándar en NDAs y negocia siempre cláusulas de Non-Compete amplias.",
      ],
      activeRecallQuestions: [
        "¿Por qué desarrollar un side project en la laptop de la empresa pone en riesgo su titularidad?",
        "¿Qué diferencia hay entre Non-Solicitation y Non-Compete?",
        "¿Qué 4 exclusiones estándar protegen a quien firma un NDA?",
      ],
      srsCandidates: [
        {
          front: "Derecho Tech (IP): ¿Cuáles son los 3 candados para blindar tus side projects al firmar un contrato?",
          back: "1) Acotar IP Assignment al alcance/recursos del cliente, 2) Adjuntar Exhibit A de Prior Inventions, 3) Higiene operativa (0 código personal en laptop, cuentas u horario laboral).",
        },
      ],
      connectionsToPrevious: [
        "Complementa `der-contratos-b2b` y enlaza con privacidad de datos en `der-datos-consumidor`.",
      ],
      suggestedNextLessonId: "der-datos-consumidor",
    },
    structuredResources: [
      {
        source: "OMPI / WIPO — Propiedad Intelectual y Software",
        author: "WIPO",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 25,
        version: "2024",
        validatedAt: "2026-12-30",
        url: "https://www.wipo.int/copyright/en/",
        associatedActivity: "Revisar principios internacionales de derechos de autor en software.",
        recommendationReason: "Organismo internacional de referencia en propiedad intelectual.",
      },
      {
        source: "Dirección Nacional de Derecho de Autor (Colombia)",
        author: "DNDA Colombia",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 20,
        version: "2025",
        validatedAt: "2026-12-30",
        url: "https://www.derechodeautor.gov.co/",
        associatedActivity: "Conocer el registro oficial de soporte lógico (software) en Colombia.",
        recommendationReason: "Autoridad oficial de registro y derechos de autor en Colombia.",
      },
    ],
  },

  "der-datos-consumidor": {
    learningObjectiveId: "DER-M3-LO1",
    cognitiveLevel: "Evaluate",
    officialSyllabusSource:
      "Ley 1581 de 2012 (SIC Colombia), GDPR (UE) & Ley 1480 Estatuto del Consumidor (Educativo)",
    isOfficialSyllabusRequirement: false,
    learningContext: {
      whyItMatters:
        "Clonar bases de producción a QA o laptops locales y registrar PII/tokens en logs son algunas de las causas #1 de brechas sancionadas bajo Ley 1581 (SIC) y GDPR. Además, conocer Habeas Data y el Estatuto del Consumidor te da herramientas legales inmediatas en tu vida diaria.",
      problemItSolves:
        "Aplica privacidad por diseño en entornos de ingeniería/QA (datos sintéticos, scrubbing de logs, borrado real) y estructura reclamaciones formales con radicado.",
      prerequisites: [
        "Conceptos básicos de seguridad de logs (`sys-d9`, `sys-d12`).",
      ],
      expectedCompetencies: [
        "Identificar violaciones de finalidad, minimización y seguridad al usar datos reales de producción en QA/local.",
        "Diseñar alternativas técnicas seguras: datos sintéticos (Faker), anonimización irreversible y redacción en logs.",
        "Ejercer Habeas Data (Ley 1581) y derechos del Estatuto del Consumidor (retracto 5 días hábiles, reversión de pago, garantía y PQRS con radicado).",
      ],
    },
    foundations: {
      formalDefinition:
        "La protección de datos personales (Ley 1581 de 2012 en Colombia y GDPR en la UE) somete el tratamiento de cualquier dato identificable (PII) a los principios de finalidad, autorización, minimización, seguridad y derechos del titular (conocer, actualizar, rectificar y suprimir).",
      pedagogicalExplanation:
        "Cuando un cliente te da su cédula y correo para comprar un producto, te autorizó para procesar su compra, NO para copiar sus datos en la laptop de un desarrollador ni subirlos a un ticket de Jira. Usar datos sintéticos o anonimización irreversible reproduce los mismos bugs sin arriesgar multas ni exponer a personas reales.",
      analogyOrMentalModel:
        "Datos de producción en QA = practicar cirugía con un paciente real en lugar de un maniquí realista (datos sintéticos).",
      corePrinciples: [
        "Principios Ley 1581 / GDPR: finalidad, autorización previa, minimización, seguridad y protección reforzada de datos sensibles.",
        "En QA/Ingeniería: prohibido clonar producción sin anonimización irreversible; 0 PII/tokens en logs, Crashlytics y capturas de Jira.",
        "Habeas Data: derecho a conocer, actualizar, rectificar y suprimir datos (incluyendo RNE de la CRC contra spam).",
        "Estatuto del Consumidor CO (Ley 1480): retracto general de 5 días hábiles en compras a distancia, reversión de pago por fraude/incumplimiento y PQRS siempre por escrito con número de radicado.",
      ],
      bilingualTerminology: [
        {
          en: "Personally Identifiable Information (PII)",
          es: "Datos Personales Identificables",
          definition:
            "Cualquier dato que identifica o hace identificable a una persona (nombre, cédula, correo, teléfono, IP, biometría).",
        },
        {
          en: "Data Minimization & Purpose Limitation",
          es: "Minimización y Limitación de Finalidad",
          definition:
            "Principios que prohíben recolectar datos innecesarios o usarlos para fines distintos al autorizado (como pruebas locales).",
        },
        {
          en: "Habeas Data & Right to Erasure",
          es: "Habeas Data y Derecho de Supresión",
          definition:
            "Derecho legal del titular a consultar, rectificar y solicitar la eliminación de sus datos personales de bases comerciales.",
        },
      ],
    },
    detailedInstruction: {
      stepByStep: [
        "1. Rechaza cualquier descarga de backups productivos a laptops o entornos QA/staging.",
        "2. Implementa alternativa técnica segura: reproducción con **datos sintéticos** (Faker + `@example.com`) o pipeline automatizado de **anonimización irreversible** antes de salir del entorno productivo, reproduciendo el fallo con logs sanitizados (`requestId`, `userIdHash`).",
        "3. Audita logs, Crashlytics, Analytics y capturas de tickets para garantizar cero PII/tokens en texto plano.",
        "4. Verifica en QA que el flujo 'Eliminar cuenta' ejecute borrado/anonimización real en tablas relacionadas.",
        "5. Para reclamaciones personales (Habeas Data o Consumidor), radica siempre por escrito guardando fecha, número de radicado y evidencia; escala a SIC si incumplen plazo legal.",
      ],
      internalMechanisms:
        "Un dump local en una laptop carece de cifrado gestionado, auditoría de acceso y políticas de retención; si el equipo se pierde o sufre malware, constituye una brecha reportable ante la autoridad (SIC / DPA europea).",
      formulasOrRules: [
        "QA Seguro = Datos Sintéticos (Faker) || Anonimización Irreversible + Logs con userIdHash/requestId (0 PII)",
        "Retracto general e-commerce CO = 5 días hábiles desde entrega/contrato (con excepciones legales)",
      ],
      conceptRelationships: [
        "Cierra al 100% `derecho-tech-practico` (3/3 COMPLETE) y refuerza la higiene de logs/DLP de `sys-d9` y `aiq-p6`.",
      ],
      limitationsAndExceptions: [
        "El derecho de retracto de 5 días hábiles tiene excepciones legales (bienes perecederos, de uso personal o confeccionados a medida); verifica siempre las excepciones aplicables de la Ley 1480.",
      ],
    },
    workedExamples: [
      {
        level: "basic",
        domain: "security",
        scenario:
          "Log en QA imprime `POST /api/login failed for user juan.perez@mail.com, doc=1020304050, token=eyJ...`.",
        reasoning:
          "Expone correo, cédula y JWT activo en texto plano.",
        solution:
          "Reemplazar por `POST /api/login failed [errorCode=AUTH_INVALID_CREDENTIALS, userIdHash=8f3a9c, requestId=req_9182]` mediante redacción en el logger central.",
      },
      {
        level: "intermediate",
        domain: "security",
        scenario:
          "Un dev propone descargar un backup de producción a las laptops del equipo para depurar un bug de checkout más rápido.",
        reasoning:
          "Viola finalidad, minimización y seguridad bajo Ley 1581 y GDPR.",
        solution:
          "Bloquear la descarga; extraer solo los metadatos estructurales del bug (estado del carrito, códigos de error, `requestId`), recrear el escenario con datos sintéticos (Faker) o usar un staging alimentado por pipeline de anonimización irreversible.",
      },
      {
        level: "advanced",
        domain: "general_english",
        scenario:
          "Una empresa ignora llamadas pidiendo dejar de enviar SMS comerciales.",
        reasoning:
          "Sin radicado escrito no hay trazabilidad legal exigible.",
        solution:
          "Enviar PQRS escrita citando Ley 1581 de 2012 solicitando supresión inmediata, inscribir número en el RNE de la CRC y guardar radicado/capturas para escalar ante la SIC si incumplen.",
      },
    ],
    misconceptions: [
      {
        mistake: "Creer que cambiar solo el nombre del usuario dejando cédula y correo real cuenta como anonimización.",
        whyItHappens:
          "Se confunde enmascaramiento parcial con anonimización irreversible.",
        incorrectExample:
          "Reemplazar `name = 'Test User'` dejando el correo y documento reales en staging.",
        correctedExample:
          "Sustituir todos los identificadores directos e indirectos por datos sintéticos irreversibles (`@example.com`, IDs sintéticos).",
      },
      {
        mistake: "Reclamar garantías o spam únicamente por llamada telefónica.",
        whyItHappens:
          "Parece más rápido que escribir un correo.",
        incorrectExample:
          "Llamar 3 veces a call center sin número de radicado ni copia escrita.",
        correctedExample:
          "Radicar siempre por escrito (PQRS/correo oficial) guardando fecha, número de radicado y evidencia.",
      },
    ],
    comparisonOrVisualMarkdown: `| Superficie | Práctica que Viola Ley 1581 / GDPR | Práctica Segura (Privacy by Design) |
| :--- | :--- | :--- |
| **Ambientes QA / Local** | Descargar backup real de producción | Datos sintéticos (Faker) o anonimización irreversible |
| **Logs & Crashlytics** | Loguear email, cédula, JWT | Logger con scrubber + \`userIdHash\` y \`requestId\` |
| **Eliminación de Cuenta** | Solo \`is_active = false\` oculto | Borrado / anonimización real verificada en QA |
| **Reclamos Personales** | Llamada sin evidencia | PQRS escrita con radicado -> SIC si incumplen |`,
    practicalApplication: {
      title: "Política de Datos Sintéticos QA + Plantilla de Solicitud Habeas Data",
      environmentSetup: "Documento de equipo + plantilla personal PQRS.",
      prerequisites: ["Revisión de 3 superficies: logs, staging y tickets Jira"],
      commandsOrCode: `4 Reglas de Privacidad QA:
1. 0 backups de producción en laptops o staging sin anonimización irreversible.
2. Dominios sintéticos exclusivamente (@example.com) y generadores Faker.
3. Logger con scrubber automático de PII/tokens.
4. Enmascarar datos reales en capturas/videos adjuntos a Jira.`,
      expectedOutputs:
        "Mini-política de 4 reglas QA + plantilla reutilizable de solicitud Habeas Data (Ley 1581).",
      verificationSteps: [
        "Revisar los últimos 5 tickets de bugs del equipo verificando que ninguna captura muestre correos o documentos de clientes reales.",
      ],
      troubleshooting: [
        "Si un bug solo ocurre por un dato corrupto específico en producción, pide a un ingeniero con acceso auditado extraer únicamente la *forma* del dato (ej. longitud, caracteres Unicode, null) sin copiar la PII real.",
      ],
      deliverables: [
        "Política de 4 reglas QA + plantilla Habeas Data.",
      ],
    },
    progressiveExercises: [
      {
        tier: "beginner",
        assessmentRole: "formative_practice",
        prompt: "¿Qué 3 principios de Ley 1581 y GDPR se vulneran al copiar datos reales de producción a una laptop para pruebas?",
        hint: "Para qué se recolectaron, cuánto se toma y cómo se protege.",
        hiddenSolution:
          "1) **Finalidad** (el usuario no autorizó pruebas en laptops locales); 2) **Minimización** (se copia toda la base en vez de lo estrictamente necesario); 3) **Seguridad y confidencialidad** (un equipo local carece de controles equivalentes a producción).",
        specificFeedback: "Estos 3 principios guían cualquier decisión de privacidad en ingeniería.",
      },
      {
        tier: "intermediate",
        assessmentRole: "formative_practice",
        prompt: "¿Cuál es el plazo general del Derecho de Retracto en compras electrónicas en Colombia y qué requisito nunca debes omitir al presentar una reclamación?",
        hint: "Días hábiles + prueba documental.",
        hiddenSolution:
          "5 días hábiles desde la entrega del bien o celebración del contrato de servicios (con excepciones legales). Nunca omitas radicarla **por escrito** guardando fecha y número de radicado.",
        specificFeedback: "El radicado escrito habilita acciones ante la SIC si el comercio incumple.",
      },
      {
        tier: "advanced",
        assessmentRole: "mastery_check",
        prompt: "Un dev propone descargar un backup de producción a las laptops del equipo para depurar un bug de checkout más rápido. Explica qué principios de Ley 1581/GDPR se vulneran y qué alternativa técnica segura propones.",
        hint: "Finalidad, minimización, seguridad + logs sanitizados + datos sintéticos/anonimización.",
        hiddenSolution:
          "Vulneraciones: finalidad, autorización, minimización y seguridad/confidencialidad (riesgo de brecha en dispositivos locales). Alternativa segura: diagnosticar mediante trazas/logs sanitizados (`requestId`, códigos de error, forma del payload sin PII), reproducir el caso en local/staging usando datos sintéticos (Faker) o un entorno staging alimentado por un pipeline automatizado de anonimización irreversible.",
        specificFeedback: "Equilibra velocidad de debugging con cumplimiento legal y seguridad real.",
      },
      {
        tier: "transfer",
        assessmentRole: "exam_simulation",
        prompt: "[QA de Privacidad] Tu equipo lanzó el botón 'Eliminar mi cuenta', pero al auditar la DB ves que solo cambia `deleted_at = NOW()` manteniendo nombre, cédula y correo intactos indefinidamente. ¿Qué riesgo legal implica y qué pruebas QA exigirías?",
        hint: "Derecho de supresión y retención mínima legal.",
        hiddenSolution:
          "Un soft-delete que conserva PII indefinidamente sin obligación legal de retención incumple el derecho de supresión (Ley 1581/GDPR). Pruebas QA exigidas: verificar que tras la eliminación (o ventana de gracia documentada) se borren o anonimicen irreversiblemente los campos PII en todas las tablas y eventos derivados, conservando únicamente registros fiscales/contables mínimos exigidos por ley de forma aislada.",
        specificFeedback: "QA es pieza clave para verificar el cumplimiento real del derecho de supresión.",
      },
    ],
    assessmentSeparation: {
      formativeCheck: "Principios Ley 1581/GDPR y retracto/radicado escrito.",
      masteryEvaluation: "Respuesta técnica y legal ante descarga de backup productivo a laptops (`der-datos-consumidor`).",
      certificationSimulation: "Auditoría QA de cumplimiento real en flujo 'Eliminar cuenta'.",
    },
    consolidation: {
      essentialSummary: [
        "Protege PII en ingeniería y QA: 0 backups productivos en local/staging sin anonimización irreversible y 0 secretos/PII en logs.",
        "Ejerce Habeas Data y Estatuto del Consumidor siempre por escrito con número de radicado.",
      ],
      activeRecallQuestions: [
        "¿Qué 4 principios comparten Ley 1581 de 2012 y GDPR?",
        "¿Cómo depuras un bug de producción sin descargar PII a tu laptop?",
        "¿Qué derechos protege el Habeas Data?",
      ],
      srsCandidates: [
        {
          front: "Privacidad en QA (Ley 1581 / GDPR): ¿Por qué está prohibido clonar producción a QA/local sin anonimización?",
          back: "Viola los principios de finalidad, minimización y seguridad; debe usarse datos sintéticos (Faker) o anonimización irreversible más logs sanitizados sin PII.",
        },
      ],
      connectionsToPrevious: [
        "Cierra al 100% el track `derecho-tech-practico` (3/3 COMPLETE).",
      ],
    },
    structuredResources: [
      {
        source: "SIC Colombia — Protección de Datos Personales",
        author: "Superintendencia de Industria y Comercio",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "es",
        estimatedMinutes: 25,
        version: "Ley 1581 / 2012",
        validatedAt: "2026-12-30",
        url: "https://www.sic.gov.co/proteccion-de-datos-personales",
        associatedActivity: "Revisar derechos de titulares, guías de responsabilidad demostrada y quejas.",
        recommendationReason: "Autoridad oficial de protección de datos y consumidor en Colombia.",
      },
      {
        source: "GDPR Official Legal Text (EUR-Lex)",
        author: "European Union",
        resourceType: "documentation",
        authorityLevel: "official_standard",
        language: "en/es",
        estimatedMinutes: 30,
        version: "Reg. 2016/679",
        validatedAt: "2026-12-30",
        url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
        associatedActivity: "Consultar Art. 5 (principios) y Art. 17 (derecho de supresión).",
        recommendationReason: "Estándar internacional de referencia en privacidad de datos.",
      },
    ],
  },
};

export const FINANZAS_DERECHO_RUBRICS_BY_ID: Record<
  string,
  RubricCriterion[]
> = {
  "fin-flujo-fondo": [
    {
      id: "fin-m1-r1",
      label: "Asignación matemática óptima de COP 12M (deuda 26% EA primero)",
      weightPercent: 40,
      passingStandard:
        "Liquida primero los COP 8M de tarjeta al 26% EA (retorno garantizado) y destina COP 4M a fortalecer el fondo de emergencia.",
      source: "Bogleheads & Personal Finance Math",
    },
    {
      id: "fin-m1-r2",
      label: "Meta de fondo de emergencia sobre gastos esenciales",
      weightPercent: 30,
      passingStandard:
        "Completa 6 meses esenciales en liquidez separada y segura antes de invertir en renta variable.",
      source: "Banco de la República Educación Económica",
    },
    {
      id: "fin-m1-r3",
      label: "Estructura anti-recaída (Sinking Funds + 1 cuota + ahorro automático)",
      weightPercent: 30,
      passingStandard:
        "Prorratea gastos anuales (÷12), automatiza ahorro el día 1 y elimina cuotas con interés.",
      source: "Personal Cash Flow Engineering",
    },
  ],
  "fin-inversion-etfs-compuesto": [
    {
      id: "fin-m2-r1",
      label: "Diagnóstico de descalce de horizonte (18 meses vs. renta variable)",
      weightPercent: 40,
      passingStandard:
        "Explica el riesgo de caída (-20% a -35%) en corto plazo y cristalización de pérdidas antes de pagar matrícula.",
      source: "Bogleheads Asset Allocation Principles",
    },
    {
      id: "fin-m2-r2",
      label: "Alternativa conservadora alineada a moneda y plazo",
      weightPercent: 35,
      passingStandard:
        "Propone instrumentos líquidos/renta fija regulados (CDTs escalonados, cuenta remunerada, T-Bills) en la moneda de la meta.",
      source: "SEC Investor.gov & Fixed Income Basics",
    },
    {
      id: "fin-m2-r3",
      label: "Criterio de largo plazo (ETFs bajo TER, DCA e IPS)",
      weightPercent: 25,
      passingStandard:
        "Reserva ETFs globales de bajo costo exclusivamente para horizontes > 7 años con disciplina escrita.",
      source: "Bogleheads Three-Fund Portfolio",
    },
  ],
  "fin-impuestos-co-usd": [
    {
      id: "fin-m3-r1",
      label: "Identificación del riesgo UGPP y cálculo real de IBC (40%)",
      weightPercent: 40,
      passingStandard:
        "Detecta el riesgo de cruce DIAN–UGPP al pagar 1 SMMLV y calcula IBC mínimo al 40% de ingresos netos.",
      source: "UGPP Colombia — Aportes de Independientes",
    },
    {
      id: "fin-m3-r2",
      label: "Trazabilidad documental de ingresos USD y exportación de servicios",
      weightPercent: 35,
      passingStandard:
        "Exige contrato escrito, facturación electrónica aplicable, Swift/monetización y TRM aplicada.",
      source: "DIAN Colombia Normativa Tributaria",
    },
    {
      id: "fin-m3-r3",
      label: "Validación con contador público y pre-cierre fiscal",
      weightPercent: 25,
      passingStandard:
        "Incluye revisión de topes UVT, activos en el exterior, Ordinario vs. RST y validación obligatoria con contador.",
      source: "Buenas Prácticas Fiscales CO",
    },
  ],
  "der-contratos-b2b": [
    {
      id: "der-m1-r1",
      label: "Diagnóstico de los 3 riesgos (Net-45, responsabilidad ilimitada, asimetría)",
      weightPercent: 40,
      passingStandard:
        "Cuantifica exposición de 75 días sin cobrar, riesgo patrimonial sin cap y desbalance de preaviso.",
      source: "B2B Contractor Legal Literacy",
    },
    {
      id: "der-m1-r2",
      label: "Propuestas concretas de ajuste equilibrado",
      weightPercent: 35,
      passingStandard:
        "Propone Net-15/30, exclusión de daños indirectos + cap 3–6 meses y reciprocidad de preaviso (15–30d).",
      source: "Commercial Contract Standards",
    },
    {
      id: "der-m1-r3",
      label: "Tono profesional no conflictivo y validación legal",
      weightPercent: 25,
      passingStandard:
        "Plantea cambios vía Addendum colaborativo y recuerda validar contratos de alto valor con abogado.",
      source: "Preventive Legal Negotiation",
    },
  ],
  "der-ip-nda-noncompete": [
    {
      id: "der-m2-r1",
      label: "Identificación de riesgos en IP sobre-amplia y Non-Compete global",
      weightPercent: 35,
      passingStandard:
        "Explica riesgo sobre side projects/open-source y restricción desproporcionada de movilidad laboral.",
      source: "WIPO & DNDA Software Copyright Principles",
    },
    {
      id: "der-m2-r2",
      label: "3 cambios exactos antes de firmar",
      weightPercent: 45,
      passingStandard:
        "Propone acotar IP a entregables/recursos del cliente, adjuntar Exhibit A Prior Inventions y eliminar/acotar Non-Compete.",
      source: "Tech IP & Restrictive Covenants Best Practices",
    },
    {
      id: "der-m2-r3",
      label: "Higiene operativa y validación profesional",
      weightPercent: 20,
      passingStandard:
        "Separa equipos/cuentas personales de corporativas y recomienda revisión legal en cláusulas restrictivas.",
      source: "IP Hygiene Standards",
    },
  ],
  "der-datos-consumidor": [
    {
      id: "der-m3-r1",
      label: "Principios vulnerados bajo Ley 1581 / GDPR",
      weightPercent: 40,
      passingStandard:
        "Identifica violación de finalidad, autorización, minimización y seguridad/confidencialidad.",
      source: "SIC Colombia (Ley 1581) & GDPR Art. 5",
    },
    {
      id: "der-m3-r2",
      label: "Alternativa técnica segura para depuración",
      weightPercent: 40,
      passingStandard:
        "Propone datos sintéticos (Faker), anonimización irreversible en staging y logs/trazas sanitizados sin PII.",
      source: "Privacy by Design in QA & Engineering",
    },
    {
      id: "der-m3-r3",
      label: "Control de fugas en logs/tickets y cumplimiento continuo",
      weightPercent: 20,
      passingStandard:
        "Evita PII en Crashlytics/Jira y verifica borrado/anonimización real.",
      source: "Data Protection Engineering",
    },
  ],
};
