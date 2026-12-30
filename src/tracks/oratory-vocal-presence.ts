import type { LearningTrack } from "./types";
import {
  ORATORY_DEEP_CONTENT_BY_ID,
  ORATORY_RUBRICS_BY_ID,
} from "./oratory-deep-content";

const rawOratoryVocalPresenceTrack: LearningTrack = {
  id: "oratory-vocal-presence",
  title: "Oratoria & Presencia Vocal",
  subtitle: "Dicción, Modulación, Ritmo, Persuasión y Comunicación Ejecutiva",
  icon: "sparkles",
  accentColor: "emerald",
  evaluatorSystemPrompt: `You are an Executive Speech Coach, Voice Director & Rhetoric Strategist coaching a Senior Tech Leader on vocal presence, diction, pacing, executive framing (BLUF), and persuasive public speaking (in Spanish or English, matching the user's submission).

STRICT ZERO-GAP RUBRIC:
1. Audio-First Evaluation (when audio is attached):
   - Audit clarity/diction, pacing (rushing vs. deliberate pauses), filler words (muletillas: "ehhh", "o sea", "este", "tipo", "um/like"), vocal projection/energy, downward vs. upward inflection (avoiding uptalk on declarative statements), and breathing control.
2. Structural & Rhetorical Rigor (audio or text):
   - Demand clear opening hook or BLUF (Bottom Line Up Front), concrete structure (Rule of 3 / Situation-Complication-Resolution), elimination of hedging/weakeners ("tal vez", "un poquito", "creo que quizás"), and a decisive closing call-to-action.
3. Scoring Policy:
   - Score MUST be 100 ONLY when delivery (if audio) AND structure are crisp, persuasive, free of filler words/weakeners, and meet every scenario goal.
4. Feedback Language:
   - Write explanations, strengths, polishedResponse, nuanceNotes, flashcards, and remediationExercise in sharp, practical Spanish.`,
  diagnosticQuestions: [
    {
      id: "ora-diag-1",
      levelCode: "Nivel 1",
      topic: "Claridad, Ritmo & Eliminación de Muletillas",
      prompt:
        "Explica en 45–60 segundos (idealmente usando el micrófono o escrito tal como hablas) a qué te dedicas y cuál es el mayor impacto de tu trabajo, sin usar muletillas ni rodeos.",
    },
    {
      id: "ora-diag-2",
      levelCode: "Nivel 2",
      topic: "Estructura BLUF (Bottom Line Up Front)",
      prompt:
        "Tienes 60 segundos frente a un VP ocupado para recomendar retrasar un lanzamiento 48 horas por un riesgo crítico de calidad. Redacta o graba tu intervención exacta empezando por la conclusión.",
    },
    {
      id: "ora-diag-3",
      levelCode: "Nivel 3",
      topic: "Manejo de Objeciones con Calma y Autoridad",
      prompt:
        "En una reunión tensa alguien te interrumpe diciendo: 'QA siempre frena los releases, esto ya debería estar listo'. Responde con serenidad, firmeza y datos sin ponerte a la defensiva.",
    },
  ],
  levels: [
    {
      id: "ora-l1",
      code: "Nivel 1",
      title: "Voz, Dicción, Pausas y Cero Muletillas",
      description:
        "Control del ritmo, respiración diafragmática, pausas estratégicas en lugar de muletillas y cierre con inflexión descendente.",
      modules: [
        {
          id: "ora-m1",
          title: "Pausas Estratégicas, Inflexión Descendente y Eliminación de Muletillas",
          subtitle: "Cómo proyectar seguridad inmediata en los primeros 15 segundos (usa el grabador de voz)",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Sustituir muletillas ('eh', 'o sea', 'bueno') por silencios deliberados de 1–2 segundos",
            "Cerrar afirmaciones clave con inflexión vocal descendente (autoridad) en lugar de tono de pregunta (uptalk)",
            "Mantener ritmo controlado y articulación clara sin acelerar al final de las frases",
          ],
          officialResources: [
            {
              title: "TED — How to Speak So That People Want to Listen (Julian Treasure)",
              url: "https://www.ted.com/talks/julian_treasure_how_to_speak_so_that_people_want_to_listen",
            },
            {
              title: "7 TED Talks Imprescindibles (Tim Urban, Amy Cuddy, Julian Treasure, Robert Waldinger, Dan Pink, Celeste Headlee, Angela Duckworth)",
              url: "https://www.ted.com/playlists",
            },
            {
              title: "Charlas de Lenguaje Corporal e Ikigai (Sebastián Lora)",
              url: "https://www.youtube.com/@SebastianLora",
            },
          ],
          theoryMarkdown: `### Los 4 Pilares de la Presencia Vocal Ejecutiva

1. **La Pausa vale más que la velocidad**:
   - Cuando tu cerebro busca la siguiente palabra, el reflejo es llenar el vacío con *"ehh"*, *"este"*, *"o sea"*.
   - **Regla práctica**: cierra la boca, respira por la nariz 1 segundo y habla. El silencio proyecta control; la muletilla proyecta duda.
2. **Inflexión Descendente y Autoridad Vocal**:
   - Terminar una afirmación subiendo el tono suena a que pides permiso (*uptalk*). Baja ligeramente el tono en la última palabra de tus conclusiones clave y apoya la voz en **resonancia sólida y proyección firme** (evitando tono agudo/tenso).
3. **Elimina Debilitadores (Weakeners)**:
   - ❌ *"Bueno, yo solo quería decir que tal vez podríamos revisar un poquito el riesgo..."*
   - ✅ *"Recomiendo pausar el release 24 horas por dos riesgos concretos."*
4. **Regla del 1–2–3**:
   - Anuncia tu estructura antes de hablar (*"Hay dos puntos clave: primero..., segundo..."*). Tu audiencia descansa y te percibe organizado.

### 2 Drills Diarios de Entrenamiento Real (10–15 min)
- **Drill del Lápiz (Dicción — @guapodelavoz)**: coloca un lápiz suavemente en horizontal entre los dientes frontales (sin morder fuerte), lee un párrafo en voz alta obligando a lengua y labios a articular, retira el lápiz y relee de inmediato para notar nitidez en consonantes y ritmo.
- **Loop de Lectura + Parafraseo Activo (Cero Muletillas — @gabrielperezorador)**: lee en voz alta un párrafo subrayado, pausa y pregúntate *"¿Qué recuerdo? ¿Qué entendí?"*, y explícalo en voz alta **con tus propias palabras** manteniendo postura corporal abierta.`,
          examples: [
            {
              label: "Antes vs. Después (Apertura de Reunión)",
              input: "Eh, hola a todos, bueno, este, quería contarles un poquito cómo vamos con el release...",
              output:
                "Buenos días. Hoy tenemos luz amarilla para el release 4.12 por dos motivos concretos: primero, el crash en iOS 18 al volver de background; segundo, la latencia en checkout. En los próximos dos minutos les propongo el plan de mitigación.",
              note: "Directo, sin debilitadores, marca estructura ('dos motivos') y cierra con dirección.",
            },
          ],
          assessmentPrompt:
            "Reto Práctico (usa preferiblemente el botón 'Grabar voz' arriba, 45–60 segundos): Abre una reunión de estado de proyecto con stakeholders. Comienza con un titular claro (BLUF), expón exactamente 2 avances y 1 bloqueo con su plan de acción, y cierra con una pregunta o decisión concreta. Cero muletillas y cero debilitadores ('un poquito', 'tal vez', 'solo quería').",
        },
      ],
    },
    {
      id: "ora-l2",
      code: "Nivel 2",
      title: "Estructura Ejecutiva (BLUF) & Storytelling Técnico",
      description:
        "Traducir problemas técnicos complejos a impacto de negocio en menos de 2 minutos.",
      modules: [
        {
          id: "ora-m2",
          title: "Pirámide Invertida (BLUF) y Traducción de Riesgo Técnico a Negocio",
          subtitle: "Hablar para CTOs, PMs y audiencias no técnicas sin perder rigor",
          cognitiveLevel: "Ejecutivo",
          objectives: [
            "Aplicar BLUF: Conclusión → Impacto de negocio → Evidencia clave → Próximo paso",
            "Convertir métricas técnicas (p99, crash rate, flakiness) en dinero, retención o reputación",
            "Sostener una intervención ejecutiva completa en menos de 60 segundos sin perder a la sala",
          ],
          officialResources: [
            {
              title: "PlainLanguage.gov — Organize Information Clearly",
              url: "https://www.plainlanguage.gov/guidelines/organize/",
            },
            {
              title: "Barbara Minto — The Pyramid Principle (Concept Overview)",
              url: "https://www.mckinsey.com/featured-insights",
            },
          ],
          theoryMarkdown: `### 1. El Error del Especialista vs. La Pirámide Invertida (BLUF)

En ingeniería nos entrenaron a hablar en **orden cronológico**: primero el contexto, luego el síntoma, luego las pruebas y al final la conclusión. Ante un VP o CTO, ese orden falla: a los 20 segundos ya te interrumpieron preguntando *"¿Entonces qué decidimos?"*.

La **Pirámide Invertida (BLUF — Bottom Line Up Front)** invierte el relato:

1. **Titular / Decisión (0–10 s)**: Empieza por la conclusión exacta.
   - *"Recomiendo retrasar el release 24 horas para proteger la conversión de checkout en iOS."*
2. **Impacto de Negocio (10–25 s)**: Traduce lo técnico a usuarios, ingresos o confianza.
   - *"El fallo afecta al 14% de los usuarios recurrentes justo al pagar, lo que equivale a unos 1,800 pedidos en riesgo en las primeras 24 horas."*
3. **Evidencia Mínima Viable (25–45 s)**: 1 o 2 datos verificables, no una clase de arquitectura.
   - *"El crash se reproduce 5 de 5 veces en iOS 18 al volver de segundo plano con sesión expirada."*
4. **Plan y Decisión Requerida (45–60 s)**: Quién hace qué y qué necesitas de la sala.
   - *"Ingeniería entrega el hotfix hoy a las 6 PM; QA valida en 2 horas y salimos mañana a las 9 AM. ¿Aprobamos esta ventana?"*

### 2. Tabla de Traducción Técnico → Negocio
- ❌ *"Subió el p99 a 4.2 segundos en el endpoint de catálogo"* → ✅ *"1 de cada 100 usuarios espera más de 4 segundos para ver productos, donde el abandono móvil se dispara."*
- ❌ *"La suite de Appium tiene 22% de flakiness"* → ✅ *"Perdemos 12 horas de ingeniería por semana repitiendo corridas falsas y retrasando cada despliegue."*
- ❌ *"Hay una race condition en el refresh token"* → ✅ *"Los usuarios que vuelven a la app tras 15 minutos pierden su carrito y tienen que volver a iniciar sesión."*

### 3. Errores Frecuentes al Hablar con Ejecutivos
- **Calentamiento infinito**: empezar con *"Para dar un poco de contexto, la semana pasada empezamos a revisar..."* → Corta el preámbulo y lanza el titular.
- **Sobre-explicar el "cómo" técnico** antes de que te pregunten. Si un CTO quiere el detalle técnico, te lo pedirá en la ronda de preguntas; guarda la profundidad como **capa 2**.`,
          examples: [
            {
              label: "Antes vs. Después · Recomendar Retraso de Release a un VP",
              input: "Bueno, estuvimos corriendo la regresión desde ayer y vimos un SIGABRT en iOS 18 cuando el JWT expira en background, así que creo que tal vez convendría esperar...",
              output:
                "Recomiendo mover el release de iOS 24 horas. Detectamos un cierre inesperado reproducible al 100% cuando un usuario recurrente vuelve a la app para pagar, lo que pone en riesgo aproximadamente el 15% de la conversión diaria. Ingeniería ya aisló la causa y entrega el ajuste hoy a las 17:00; QA certifica esta noche para salir mañana a primera hora. ¿Confirmamos la nueva ventana?",
              note: "4 frases, ~50 segundos hablados: BLUF → impacto en conversión → evidencia/plan → pregunta de cierre.",
            },
            {
              label: "Traducción de Deuda Técnica · Justificar Inversión en Automatización",
              input: "Necesitamos 2 semanas para refactorizar los page objects y estabilizar el pipeline porque los tests fallan mucho.",
              output:
                "Propongo invertir un sprint en estabilizar nuestra automatización crítica para reducir a la mitad el tiempo de salida a producción. Hoy, las fallas falsas en el pipeline bloquean el despliegue 3 veces por semana y consumen 15 horas de equipo. Al corregir los 10 flujos de mayor tráfico, recuperamos esa capacidad en menos de 4 semanas y bajamos el riesgo de incidentes en pagos.",
              note: "Convierte 'refactorizar page objects' en retorno de inversión (tiempo recuperado + velocidad de release).",
            },
          ],
          actionableLab: {
            title: "Laboratorio de 60 Segundos: Traducción BLUF en Voz Alta",
            durationMinutes: 20,
            stack: ["Grabador de voz", "Cronómetro (60 segundos)"],
            steps: [
              "Elige un problema técnico real de tu semana (latencia, bug de release, flakiness o deuda de pruebas).",
              "Escribe 4 balas breves siguiendo BLUF: (1) Titular, (2) Impacto en usuarios/negocio, (3) 1 dato de evidencia, (4) Plan + pregunta de decisión.",
              "Elimina toda jerga que un PM no necesite (nombres de clases, códigos internos) y tradúcela a impacto observable.",
              "Graba tu intervención en menos de 60 segundos con pausas claras entre cada bloque e inflexión descendente en el titular y el cierre.",
            ],
            deliverable: "1 guion BLUF de 4 bloques + 1 grabación de <=60 segundos sin jerga innecesaria ni preámbulos.",
          },
          assessmentPrompt:
            "Reto Ejecutivo (usa el grabador de voz o redacta exactamente como hablarías, máx. 60 segundos): Estás frente a tu VP de Producto y tu CTO. Debes recomendar un **Lanzamiento Condicional (rollout al 10%)** para la nueva versión de la app porque la pantalla de búsqueda tarda 3.5 segundos en dispositivos Android de gama baja (6% de usuarios activos), aunque pagos y login están al 100%. Aplica estrictamente BLUF (Conclusión → Impacto de negocio → Evidencia → Plan con rollback y pregunta de cierre) sin jerga innecesaria ni debilitadores.",
        },
      ],
    },
    {
      id: "ora-l3",
      code: "Nivel 3",
      title: "Persuasión, Objeciones y Presencia Bajo Presión",
      description:
        "Responder interrupciones, defender criterios técnicos en debates tensos y liderar presentaciones.",
      modules: [
        {
          id: "ora-m3",
          title: "Manejo de Objeciones y Debates Difíciles sin Ponerse a la Defensiva",
          subtitle: "Técnica Validar → Reencuadrar → Evidencia → Propuesta",
          cognitiveLevel: "Ejecutivo",
          objectives: [
            "Desactivar tensión validando el objetivo común antes de presentar tu contraargumento",
            "Mantener tono calmado, velocidad controlada e inflexión firme ante interrupciones o ataques velados",
            "Convertir un enfrentamiento personal ('QA siempre frena') en una decisión compartida de riesgo",
          ],
          officialResources: [
            {
              title: "Harvard Business Review — Executive Presence & Difficult Conversations",
              url: "https://hbr.org/",
            },
            {
              title: "TED — How to Have Constructive Conversations Under Pressure",
              url: "https://www.ted.com/topics/communication",
            },
          ],
          theoryMarkdown: `### 1. Por qué Perdemos Autoridad Bajo Presión

Cuando alguien te interrumpe con *"QA siempre frena los releases"*, el instinto es acelerar la voz, subir el tono y defenderte (*"¡Eso no es verdad, nosotros trabajamos hasta tarde!"*). **En el segundo en que te justificas emocionalmente, cedes el liderazgo de la sala.**

### 2. La Técnica V-R-E-P (4 Pasos en 40 Segundos)

1. **Pausa Física (1–2 segundos)**: Respira lento y baja tu velocidad un 15%. El ritmo pausado transmite control absoluto.
2. **Validar el objetivo común (NO el ataque)**:
   - *"Totalmente de acuerdo en que salir a tiempo hoy es prioridad para todos."*
   - (Nunca valides una premisa falsa; valida la **meta compartida**.)
3. **Reencuadrar de 'culpa' a 'riesgo compartido'**:
   - *"Mi rol aquí no es frenar el lanzamiento, sino asegurar que no tengamos que hacer un rollback de emergencia esta noche."*
4. **Evidencia objetiva + Propuesta con 2 salidas**:
   - *"Hoy tenemos un fallo reproducible al 100% en pagos con Apple Pay. Si el negocio decide asumir ese riesgo y desactivar Apple Pay con feature flag, podemos salir hoy mismo; si Apple Pay es obligatorio para el lanzamiento, necesitamos 6 horas para el fix. ¿Qué camino prefieren tomar?"*

### 3. Manejo de Interrupciones en Vivo
- **Si te cortan a mitad de una idea clave**: mantén la mirada, sube ligeramente el volumen sin agresividad y usa un puente limpio:
  - *"Dame 15 segundos para cerrar el dato de impacto y enseguida escucho tu punto."*
- **Palabras que escalan el conflicto (evítalas)**: *"Siempre"*, *"Nunca"*, *"Pero"* (cámbialo por *"y al mismo tiempo..."*), *"Ustedes no..."*.
- **Ancla vocal**: termina tu propuesta con **inflexión descendente** y haz silencio para que el otro responda al trade-off.`,
          examples: [
            {
              label: "Reunión Tensa · 'QA siempre frena los releases'",
              input: "Un stakeholder molesto dice frente al equipo: 'QA siempre frena los releases, esto ya debería estar en producción'.",
              output:
                "Comparto la urgencia de poner esta versión en producción hoy. Precisamente por eso quiero poner un dato concreto sobre la mesa: en las pruebas de hace una hora, el flujo de pago con tarjeta falló en 4 de cada 5 intentos en iOS 18. Podemos salir hoy si activamos el feature flag para dejar el checkout anterior mientras Ingeniería corrige el fallo, o esperar 4 horas para salir con el flujo nuevo validado. ¿Cuál de las dos opciones prefieren aprobar?",
              note: "Cero defensividad, cero 'pero', transforma un ataque en una decisión ejecutiva con 2 opciones claras.",
            },
            {
              label: "Debate Técnico · 'Es un caso borde, nunca va a pasar'",
              input: "Un Tech Lead minimiza un bug de pérdida de sesión offline diciendo que casi ningún usuario entra sin señal.",
              output:
                "Entiendo que en oficina con Wi-Fi parezca un caso poco frecuente, y al mismo tiempo nuestros datos de telemetría muestran que el 11% de las sesiones móviles pasan por cambios de red 4G a Wi-Fi durante el checkout. Si preferimos no bloquear el release hoy, propongo documentar el riesgo aceptado y activar una alerta en las primeras 24 horas para revertir si supera el 1% de errores. ¿Te parece razonable?",
              note: "Valida la perspectiva sin ceder en el dato ('y al mismo tiempo...'), propone mitigación medible.",
            },
          ],
          actionableLab: {
            title: "Simulación Bajo Presión: 3 Objeciones Reales con V-R-E-P",
            durationMinutes: 25,
            stack: ["Grabador de voz", "Tarjetas de objeciones"],
            steps: [
              "Prepara 3 objeciones difíciles: (1) 'QA siempre retrasa el release', (2) 'Es un edge case, no vale la pena arreglarlo', (3) 'No tenemos tiempo para pruebas automatizadas este trimestre'.",
              "Para cada una, graba tu respuesta en voz alta obligándote a hacer una pausa silenciosa de 2 segundos antes de empezar a hablar.",
              "Aplica V-R-E-P en menos de 45 segundos por respuesta, eliminando por completo la palabra 'pero' y cualquier tono defensivo.",
              "Escucha tus grabaciones y audita: velocidad controlada, inflexión descendente en la pregunta final y 0 muletillas.",
            ],
            deliverable: "3 respuestas grabadas (<=45s cada una) aplicando V-R-E-P con tono sereno y trade-offs accionables.",
          },
          assessmentPrompt:
            "Reto Bajo Presión (usa el grabador de voz o escribe tu respuesta exacta, 40–60 segundos): En un Go/No-Go frente a Ingeniería y Producto, un gerente te interrumpe con tono molesto diciendo: *'Siempre encuentran algo a última hora; el cliente espera esto hoy y el riesgo es mínimo'*. Responde aplicando estrictamente **Validar → Reencuadrar → Evidencia → Propuesta (2 opciones claras)**, sin ponerte a la defensiva, sin usar 'pero' ni debilitadores, y cerrando con una pregunta de decisión directa.",
        },
      ],
    },
    {
      id: "ora-l4",
      code: "Nivel 4",
      title: "Metacognición, Foco Profundo & Memoria Activa",
      description:
        "Pomodoro 25+2+3 (Barbara Oakley), Blurting Method conectado a Notas Cornell, Sistema Leitner, lectura según Bill Gates, SABED/SAI y 3 películas masterclass de oratoria.",
      modules: [
        {
          id: "ora-m4-metacognition",
          title: "Pomodoro 25+2+3, Blurting Method, Lectura Bill Gates & Memoria SABED/SAI",
          subtitle: "Aprender, retener y pensar con claridad bajo presión",
          cognitiveLevel: "Aplicado",
          objectives: [
            "Aplicar el Pomodoro optimizado (25 min foco + 2 min recuperación activa + 3 min descanso silencioso) de Barbara Oakley",
            "Ejecutar el Blurting Method y conectarlo directamente con Notas Cornell y el registro de brechas (GapLogEntry) + Sistema Leitner SRS",
            "Usar los principios de lectura activa de Bill Gates, el Método SAI (Segmentar, Asociar, Interaccionar) y análisis de 3 películas masterclass de oratoria",
          ],
          officialResources: [
            {
              title: "Barbara Oakley — Learning How to Learn & Pomodoro 25+2+3",
              url: "https://barbaraoakley.com/",
            },
            {
              title: "7 TED Talks de Comunicación y Mentalidad (Tim Urban, Amy Cuddy, Celeste Headlee, Dan Pink, Angela Duckworth)",
              url: "https://www.ted.com/talks/celeste_headlee_10_ways_to_have_a_better_conversation",
            },
            {
              title: "GatesNotes — Cómo Recordar y Conectar lo que Lees (Bill Gates)",
              url: "https://www.gatesnotes.com/",
            },
          ],
          theoryMarkdown: `### 1. Pomodoro Optimizado (25 + 2 + 3 — Barbara Oakley)
- **25 min de foco total** (sin notificaciones ni multitarea).
- **2 min de recuperación activa (Active Recall):** cierra el material y anota en 3 bullets qué entendiste sin mirar.
- **3 min de descanso silencioso (Modo Difuso):** sin celular ni redes; deja que el cerebro consolide conexiones en segundo plano.

### 2. Blurting Method + Notas Cornell + Sistema Leitner
- **Blurting Method:** tras leer una sección o ver una clase, toma una hoja en blanco y "vuelca" todo lo que recuerdas de memoria; luego compara con la fuente y marca en otro color lo que olvidaste.
- **Puente directo con Mastery Hub:** las lagunas detectadas en *Blurting* pasan a la columna **Recall** de tus **Notas Cornell** y se convierten en brechas (\`GapLogEntry\`) o tarjetas en **Caja 1 Leitner** (intervalos 1 → 3 → 7 → 14 → 30 días).
- **Mapas mentales con ChatGPT:** tras tu primer *blurting* propio, usa IA para contrastar jerarquías y generar un mapa conceptual de repaso.

### 3. Lectura Activa (Bill Gates) & Memorización SABED / Método SAI
- **Reglas de Bill Gates para recordar lo que lees:** (1) anota en los márgenes dialogando con el autor, (2) no empieces un libro que no estés dispuesto a terminar (o cierra consciente tras muestreo), (3) prefiere papel o notas activas para anclar memoria espacial, (4) dedica bloques de 1 hora ininterrumpida cuando el tema exige profundidad.
- **Método SAI (Memorización SABED):** **S**egmentar (dividir en chunks manejables), **A**sociar (conectar con algo que ya dominas o una imagen vívida) e **I**nteraccionar (aplicar/explicar en voz alta).

### 4. Cerebro Bajo Presión, Percepción Visual & Cine de Oratoria
- **Cerebro bajo presión:** antes de hablar en un comité tenso, regula respiración (exhalación más larga que inhalación) y enfoca la atención en 1 sola idea central (como en entrenamiento de percepción visual anticipatoria tipo CR7 en neurociencia deportiva).
- **3 películas masterclass de oratoria** para observar ritmo, pausas y arco persuasivo: *The King's Speech* (El discurso del rey), *12 Angry Men* (12 hombres en pugna) y *Thank You for Smoking* / *Dead Poets Society*.`,
          examples: [
            {
              label: "Ciclo Completo Pomodoro 25+2+3 + Blurting",
              output:
                "25m estudiando Cap. 4 ISTQB → 2m de Blurting en blanco (descubres que olvidaste la fórmula de 3-value BVA) → anotas esa brecha en Nota Cornell + tarjeta SRS Caja 1 → 3m mirando por la ventana sin pantalla.",
              note: "Los 2 minutos de recuperación activa multiplican la retención frente a releer pasivamente.",
            },
          ],
          actionableLab: {
            title: "Bloque Metacognitivo de 30 Min: Pomodoro 25+2+3 + Blurting + Nota Cornell",
            durationMinutes: 30,
            stack: ["Temporizador 25/2/3", "Notas Cornell", "SRS Leitner"],
            steps: [
              "Elige 1 tema denso (arquitectura, ISTQB o un capítulo de libro) y estudia 25 minutos sin interrupciones tomando notas marginales estilo Bill Gates.",
              "Cierra la fuente y dedica exactamente 2 minutos a hacer **Blurting** escribiendo todo lo que recuerdas.",
              "Compara contra el material original, aplica **SAI** (Segmenta y Asocia) a los puntos omitidos y crea 1 Nota Cornell + 1 tarjeta SRS con tu mayor brecha.",
              "Haz 3 minutos de descanso silencioso sin tocar el teléfono antes de pasar a otra actividad.",
            ],
            deliverable:
              "1 ciclo Pomodoro 25+2+3 completo + 1 Nota Cornell nacida del Blurting Method + 1 tarjeta SRS en Caja 1.",
          },
          assessmentPrompt:
            "Explica en tus propias palabras: (1) qué diferencia al Pomodoro 25+2+3 de Barbara Oakley de un Pomodoro genérico donde revisas redes en el descanso, (2) cómo conectas el Blurting Method con Notas Cornell y el Sistema Leitner, y (3) cómo aplicarías el Método SAI (Segmentar, Asociar, Interaccionar) a un tema técnico difícil que estés estudiando hoy.",
        },
      ],
    },
  ],
};

export const oratoryVocalPresenceTrack: LearningTrack = {
  ...rawOratoryVocalPresenceTrack,
  levels: rawOratoryVocalPresenceTrack.levels.map((level) => ({
    ...level,
    modules: level.modules.map((mod) => ({
      ...mod,
      deepContent: mod.deepContent ?? ORATORY_DEEP_CONTENT_BY_ID[mod.id],
      rubricCriteria: mod.rubricCriteria ?? ORATORY_RUBRICS_BY_ID[mod.id],
    })),
  })),
};
