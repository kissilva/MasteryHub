import type { LearningTrack } from "./types";

export const oratoryVocalPresenceTrack: LearningTrack = {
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
            "Aplicar BLUF: Conclusión → Impacto → Evidencia → Próximo paso",
            "Convertir métricas técnicas (p99, crash rate, flakiness) en impacto comprensible de negocio",
          ],
          officialResources: [
            {
              title: "PlainLanguage.gov — Organize Information Clearly",
              url: "https://www.plainlanguage.gov/guidelines/organize/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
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
            "Desactivar tensión validando el objetivo común antes de presentar el contraargumento",
            "Mantener tono calmado, ritmo pausado y propuestas accionables bajo presión",
          ],
          officialResources: [
            {
              title: "Harvard Business Review — Executive Presence & Difficult Conversations",
              url: "https://hbr.org/",
            },
          ],
          theoryMarkdown: "",
          examples: [],
          assessmentPrompt: "",
          isDraft: true,
        },
      ],
    },
  ],
};
