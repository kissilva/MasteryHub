import type { EnglishIntensiveLessonPack } from "./english-intensive-content";

export const ENGLISH_INTENSIVE_BATCH4C_BY_ID: Record<
  string,
  EnglishIntensiveLessonPack
> = {
  // ── eng-b2-1: Diplomatic Pushback on Scope & Quality Risks ──────────────────
  "eng-b2-1": {
    moduleId: "eng-b2-1",
    cefrLevel: "B2",
    topicTitle: "Diplomatic Pushback, Conditionals & Trade-Off Framing (B2)",
    rules: [
      "Estructura de pushback diplomático en 3 pasos: (1) Valida la meta compartida ('I share the goal of hitting Friday's launch'), (2) Presenta el riesgo cuantificado con condicional real ('If we ship without X, we risk Y'), (3) Propone 2 opciones con trade-offs claros ('We can either... or...').",
      "Primer condicional (riesgo real): If + Present Simple, will/might + infinitivo ('If we skip regression, checkout errors will reach production').",
      "Segundo condicional (escenario hipotético o propuesta diplomática): If + Past Simple, would/could + infinitivo ('If we gated Apple Pay behind a flag, we could still ship today safely').",
    ],
    exceptions: [
      "En inglés formal y estándar, después de 'If' en el 2º condicional nunca pongas 'would' ('If we shipped...', jamás *If we would ship*).",
      "'Unless' ya es negativo ('Unless we fix the token bug' = 'If we don't fix...'): nunca añadas 'not' después de 'unless'.",
    ],
    comparisons: [
      { conceptA: "1st Conditional (If we ship today, users will hit crashes)", conceptB: "2nd Conditional (If we shipped today, users would hit crashes)", keyDifference: "El 1º presenta el riesgo como consecuencia muy probable; el 2º suaviza la hipótesis para negociar sin sonar confrontativo." },
      { conceptA: "No, we can't ship this (rechazo seco)", conceptB: "Shipping as-is exposes 80% of iOS checkouts; we can either gate Apple Pay today or wait 4 hours for the fix (trade-off ejecutivo)", keyDifference: "Dar opciones convierte a QA en socio estratégico de decisiones en lugar de bloqueador." },
    ],
    spanishSpeakerTraps: [
      { wrong: "If we would skip regression, we would have bugs.", right: "If we skipped regression, we would risk production bugs.", whyEs: "Jamás pongas 'would' dentro de la cláusula 'if'." },
      { wrong: "Unless we don't add retries, the suite will stay flaky.", right: "Unless we fix the root cause (or add proper waits), the suite will stay flaky.", whyEs: "'Unless' ya significa 'si no'; añadir 'don't' crea doble negación." },
      { wrong: "I am agree with the deadline, but is impossible.", right: "I agree with the goal of hitting the deadline; however, shipping untested checkout carries high risk.", whyEs: "Usa 'I agree' (nunca 'I am agree') y sujeto explícito." },
    ],
    explainedExamples: [
      { id: "b2-1-ex1", domain: "professional_qa", sentence: "I share the goal of launching on Friday; however, shipping without checkout verification exposes 100% of users.", explanationEs: "Validación + contraste diplomático + riesgo cuantificado." },
      { id: "b2-1-ex2", domain: "professional_qa", sentence: "If we gate Apple Pay behind a feature flag, we can still hit today's launch window safely.", explanationEs: "1er condicional presentando una salida constructiva." },
      { id: "b2-1-ex3", domain: "professional_qa", sentence: "If we expanded scope mid-sprint, we would have to descope Android performance testing.", explanationEs: "2º condicional explicitando trade-off de capacidad." },
      { id: "b2-1-ex4", domain: "professional_qa", sentence: "Unless we stabilize the staging sandbox today, automated sign-off will slip by 24 hours.", explanationEs: "Uso exacto de 'unless' sin doble negación." },
      { id: "b2-1-ex5", domain: "everyday_life", sentence: "I'd love to host dinner tonight, but if we push it to Sunday, I'll have time to cook properly.", explanationEs: "Social: pushback amable con alternativa concreta." },
      { id: "b2-1-ex6", domain: "everyday_life", sentence: "If we booked the earlier flight, we would avoid the rush-hour transfer downtown.", explanationEs: "Viajes: 2º condicional evaluando trade-off." },
      { id: "b2-1-ex7", domain: "everyday_life", sentence: "Unless the contractor includes a written warranty, we shouldn't sign the agreement.", explanationEs: "Compras/hogar: condición firme con 'unless'." },
      { id: "b2-1-ex8", domain: "professional_qa", sentence: "We can either ship v4.9 today without promo stacking or delay by four hours to verify both flows.", explanationEs: "Estructura 'either ... or ...' para empoderar al stakeholder." },
    ],
    controlledExercises: [
      { id: "b2-1-c1", type: "error_correction", prompt: "Corrige: 'If we would deploy now, checkout would break.'", answer: "If we deployed now, checkout would break.", explanationEs: "Nunca 'would' en la cláusula 'if'." },
      { id: "b2-1-c2", type: "error_correction", prompt: "Corrige: 'Unless we don't fix this P1, we can't release.'", answer: "Unless we fix this P1, we can't release.", explanationEs: "'Unless' ya incluye la negación." },
      { id: "b2-1-c3", type: "fill_blank", prompt: "If we ___ (skip) API contract checks, regressions will reach production.", answer: "skip", explanationEs: "1er condicional: If + Present Simple, will + base." },
      { id: "b2-1-c4", type: "fill_blank", prompt: "If we ___ (add) a feature flag, we could launch safely today.", answer: "added", explanationEs: "2º condicional: If + Past Simple, could + base." },
      { id: "b2-1-c5", type: "error_correction", prompt: "Corrige: 'I am agree that we need speed.'", answer: "I agree that we need speed.", explanationEs: "'Agree' es verbo, no adjetivo." },
      { id: "b2-1-c6", type: "fill_blank", prompt: "We can ___ ship with a 10% rollout ___ wait for the full fix.", answer: "either / or", explanationEs: "Presentación de 2 opciones balanceadas." },
      { id: "b2-1-c7", type: "transformation", prompt: "Suaviza: 'No, that scope change is impossible.'", answer: "If we add that scope today, we'll need to either push the deadline or descope lower-priority checks.", explanationEs: "Cambia 'no' seco por trade-off explícito." },
      { id: "b2-1-c8", type: "fill_blank", prompt: "I share the goal of shipping today; ___, Apple Pay fails 80% of the time.", answer: "however", explanationEs: "Conector de contraste formal B2." },
      { id: "b2-1-c9", type: "contrast", prompt: "Elige: '___ (Unless/If) we get staging access by noon, testing will slip.'", answer: "Unless", explanationEs: "'A menos que obtengamos...' → Unless." },
      { id: "b2-1-c10", type: "fill_blank", prompt: "Shipping without rollback alerts ___ (increase) our blast radius.", answer: "increases / would increase", explanationEs: "Sujeto gerundio ('Shipping') concuerda en singular." },
      { id: "b2-1-c11", type: "error_correction", prompt: "Corrige: 'If it will rain tomorrow, we cancel the picnic.'", answer: "If it rains tomorrow, we will cancel the picnic.", explanationEs: "Present Simple en 'if', 'will' en la principal." },
      { id: "b2-1-c12", type: "fill_blank", prompt: "Rather than ___ (cut) test coverage, let's narrow the release scope.", answer: "cutting", explanationEs: "'Rather than + V-ing' para contraponer opciones." },
      { id: "b2-1-c13", type: "fill_blank", prompt: "What trade-off are we willing to ___ (accept) for Friday's launch?", answer: "accept", explanationEs: "Pregunta ejecutiva calibrada." },
      { id: "b2-1-c14", type: "fill_blank", prompt: "If I ___ (be) in your position, I would gate the new billing flow.", answer: "were", explanationEs: "Subjuntivo estándar: 'If I were...'." },
      { id: "b2-1-c15", type: "error_correction", prompt: "Corrige: 'It depends of how much risk Product accepts.'", answer: "It depends on how much risk Product accepts.", explanationEs: "'Depend on'." },
    ],
    applicationExercises: [
      { id: "b2-1-app1", domain: "professional_qa", scenario: "Un PM pide meter una feature nueva 24h antes de release sin mover la fecha.", task: "Redacta un pushback diplomático de 3 frases validando la meta y dando 2 trade-offs concretos.", modelAnswer: "I share the goal of delivering this feature quickly. However, adding it 24 hours before release leaves zero time for iOS regression. We can either ship it in next week's minor release or move Friday's launch by one day." },
      { id: "b2-1-app2", domain: "professional_qa", scenario: "Backend propone saltar pruebas de contrato para ahorrar 2 horas.", task: "Usa 'unless' y 1er condicional para explicar el riesgo.", modelAnswer: "Unless we run the contract checks before merging, breaking schema changes will reach mobile clients undetected." },
      { id: "b2-1-app3", domain: "everyday_life", scenario: "Un familiar sugiere añadir 3 ciudades más a un viaje de 5 días.", task: "Propón un trade-off amable usando 2º condicional.", modelAnswer: "I'd love to see all those places, too, but if we added three more cities, we would spend half the trip in transit. How about we pick two and actually enjoy them?" },
      { id: "b2-1-app4", domain: "everyday_life", scenario: "Negociación de presupuesto con un proveedor de remodelación.", task: "Rechaza un cargo extra no acordado proponiendo 2 alternativas.", modelAnswer: "I appreciate the extra suggestion; however, that exceeds our agreed budget. We can either stick to the original scope or phase the lighting upgrade for next quarter." },
      { id: "b2-1-app5", domain: "professional_qa", scenario: "Debate de cobertura en PR.", task: "Usa 'Rather than + V-ing' para proponer pruebas API sobre UI E2E.", modelAnswer: "Rather than adding ten brittle UI E2E tests, let's cover these validation rules at the API layer for faster CI feedback." },
    ],
    readingActivities: [
      { id: "b2-1-rd1", domain: "professional_qa", title: "Scope Trade-Off Memo", passage: "Product requested adding promo-code stacking to v5.1 two days before code freeze. QA noted that unless payment regression is extended by 16 hours, untested discount combinations could cause negative totals. Both teams agreed to gate stacking behind a feature flag for v5.2.", question: "How did QA and Product resolve the scope conflict?", answer: "They agreed to gate promo-code stacking behind a feature flag for v5.2 instead of rushing it into v5.1." },
      { id: "b2-1-rd2", domain: "everyday_life", title: "Community Event Planning Email", passage: "While expanding the outdoor concert to two nights sounds exciting, adding a second night would double security costs. We can either keep one high-quality night or seek a local sponsor first.", question: "What is the main trade-off of adding a second night?", answer: "It would double security costs." },
    ],
    listeningActivities: [
      { id: "b2-1-ls1", domain: "professional_qa", accent: "en-US", title: "Release Negotiation Call (US)", audioScript: "I hear the urgency around the marketing campaign. If we ship Apple Pay without fixing the retry crash, four out of five iOS shoppers will hit a dead end. Let's gate Apple Pay today and enable it tomorrow once the hotfix verifies.", question: "What proportion of iOS shoppers would hit the crash?", answer: "Four out of five (80%)." },
      { id: "b2-1-ls2", domain: "everyday_life", accent: "en-GB", title: "Negotiating Delivery Dates (UK)", audioScript: "If we deliver the sofa on Tuesday afternoon instead of Monday morning, we can include free assembly and remove the old packaging.", question: "What benefit is offered for accepting Tuesday delivery?", answer: "Free assembly and removal of the old packaging." },
    ],
    writingActivities: [
      { id: "b2-1-wr1", domain: "professional_qa", title: "Diplomatic Pushback on Untested Scope", prompt: "Write a 50-word response pushing back against skipping mobile regression before launch, validating the goal and proposing two options.", minWords: 40, modelResponse: "I completely share the goal of hitting Friday's marketing launch. However, if we skip mobile checkout regression after a billing refactor, we risk exposing 100% of shoppers to silent failures. We can either run a focused 10% canary rollout behind a feature flag or delay launch by four hours to complete full verification." },
      { id: "b2-1-wr2", domain: "everyday_life", title: "Polite Pushback on Unreasonable Favor", prompt: "Write a 40-word polite message declining an extra weekend commitment while proposing an alternative time.", minWords: 32, modelResponse: "Thanks for thinking of me! I'd love to help with the move, but if I committed to Saturday morning, I would miss my daughter's tournament. Would Sunday afternoon work instead, or could I help pack boxes on Friday evening?" },
    ],
    speakingActivities: [
      { id: "b2-1-sp1", domain: "professional_qa", title: "60-Second Stakeholder Pushback", prompt: "Respond aloud to 'QA is slowing down the launch' using goal alignment, data, and two options.", timeLimitSeconds: 60, spontaneousCue: "Calm downward inflection; zero defensiveness; 'either ... or ...'.", modelResponse: "I share the goal of shipping today. Right now, checkout crashes on 80% of iOS retries after token expiration. We can either gate the new checkout flow behind a feature flag today or wait four hours to verify the hotfix—which trade-off fits the business better?" },
      { id: "b2-1-sp2", domain: "everyday_life", title: "Proposing a Fair Compromise", prompt: "Speak for 35 seconds proposing a compromise for weekend plans when two people want different activities.", timeLimitSeconds: 35, spontaneousCue: "Validate the other idea + 'If we..., we could...'.", modelResponse: "I love the idea of visiting the museum, too. If we go right when it opens at ten, we could grab lunch downtown and still have the afternoon free for the hike." },
    ],
    remediationDrills: [
      "Reescribe 5 condicionales eliminando cualquier 'would' dentro de la cláusula 'if'.",
      "Practica 3 frases con 'Unless + presente afirmativo' sin doble negación.",
    ],
    srsFlashcards: [
      { front: "Corrige: 'If we would skip regression, we would have bugs.'", back: "If we skipped regression, we would risk production bugs." },
      { front: "Estructura de 3 pasos para pushback diplomático B2", back: "1) Validar meta compartida · 2) Cuantificar riesgo (If/Unless) · 3) Proponer 2 opciones (either ... or ...)." },
    ],
  },

  // ── eng-b2-2: Post-Incident & Root Cause Summaries ──────────────────────────
  "eng-b2-2": {
    moduleId: "eng-b2-2",
    cefrLevel: "B2",
    topicTitle: "Blameless Postmortems, Passive Voice & Third Conditionals (B2+)",
    rules: [
      "Postmortem blameless en 4 bloques: (1) Impacto cuantificado (usuarios, duración, tasa de error), (2) Cronología + Root Cause sistémica (nunca culpando individuos), (3) Mitigación aplicada, (4) Acciones preventivas con dueño y fecha.",
      "Voz pasiva técnica para objetividad blameless: 'The misconfigured rule was deployed at 14:05' (foco en el artefacto/proceso, no en 'John broke it').",
      "Tercer condicional / causas contrafactuales: 'If we had monitored p99 latency, we would have detected the bottleneck 30 minutes earlier.'",
    ],
    exceptions: [
      "No abuses de la voz pasiva en las acciones preventivas: en el plan de acción SÍ usa voz activa con dueño explícito ('QA will add contract checks by May 10', no *Contract checks will be added eventually*).",
      "Distingue 'trigger' (detonante inmediato) de 'root cause' (causa sistémica subyacente) y 'contributing factors'.",
    ],
    comparisons: [
      { conceptA: "Blameful ('Alex pushed bad config')", conceptB: "Blameless ('A config change without automated schema validation was rolled out')", keyDifference: "El lenguaje blameless identifica el fallo del proceso que cualquiera podría cometer sin guardrails." },
      { conceptA: "Vague action ('We will be more careful')", conceptB: "Systemic action ('Platform will enforce automated canary rollback on >1% 5xx by Friday')", keyDifference: "Las acciones preventivas efectivas cambian el sistema, no dependen de 'tener más cuidado'." },
    ],
    spanishSpeakerTraps: [
      { wrong: "If we would have added alerts, we wouldn't have missed it.", right: "If we had added alerts, we wouldn't have missed it.", whyEs: "Tercer condicional usa 'If + had + V3', nunca 'If + would have'." },
      { wrong: "The outage was happened at 2 PM.", right: "The outage happened (or occurred) at 2 PM.", whyEs: "'Happen / occur' son intransitivos y JAMÁS llevan voz pasiva (*was happened* es error crítico)." },
      { wrong: "The bug was caused because a timeout.", right: "The bug was caused by a timeout (or occurred because of a timeout).", whyEs: "'Caused by + sustantivo' o 'because of + sustantivo'." },
    ],
    explainedExamples: [
      { id: "b2-2-ex1", domain: "professional_qa", sentence: "Between 14:05 and 14:32 UTC, 18% of iOS checkout requests failed with HTTP 503.", explanationEs: "Impacto cuantificado con ventana temporal exacta." },
      { id: "b2-2-ex2", domain: "professional_qa", sentence: "The outage occurred because a rate-limit change was deployed without staging verification.", explanationEs: "Verbo intransitivo 'occurred' + pasiva blameless 'was deployed'." },
      { id: "b2-2-ex3", domain: "professional_qa", sentence: "If we had alerted on p99 latency rather than mean latency, we would have caught the regression earlier.", explanationEs: "Tercer condicional analizando mejora sistémica." },
      { id: "b2-2-ex4", domain: "professional_qa", sentence: "Action item: QA will add automated contract tests to the checkout pipeline by May 12.", explanationEs: "Voz activa con dueño y fecha concreta." },
      { id: "b2-2-ex5", domain: "everyday_life", sentence: "The flight delay was caused by a storm at the connecting hub, affecting 120 passengers.", explanationEs: "Viajes: 'caused by' + impacto objetivo." },
      { id: "b2-2-ex6", domain: "everyday_life", sentence: "If we had left twenty minutes earlier, we wouldn't have missed the ferry.", explanationEs: "Cotidiano: 3er condicional sobre un hecho pasado." },
      { id: "b2-2-ex7", domain: "everyday_life", sentence: "To prevent future surprises, we set up automatic calendar reminders for all bill due dates.", explanationEs: "Acción preventiva sistémica en vida diaria." },
      { id: "b2-2-ex8", domain: "professional_qa", sentence: "Traffic was rerouted within six minutes, restoring normal checkout conversion.", explanationEs: "Mitigación concisa en voz pasiva técnica." },
    ],
    controlledExercises: [
      { id: "b2-2-c1", type: "error_correction", prompt: "Corrige: 'The incident was happened at 3 PM.'", answer: "The incident happened (or occurred) at 3 PM.", explanationEs: "'Happen' nunca se usa en voz pasiva." },
      { id: "b2-2-c2", type: "error_correction", prompt: "Corrige: 'If we would have run load tests, we would have seen the spike.'", answer: "If we had run load tests, we would have seen the spike.", explanationEs: "3er condicional: If + had + V3." },
      { id: "b2-2-c3", type: "fill_blank", prompt: "The timeout was caused ___ lock contention on the session table.", answer: "by", explanationEs: "'Caused by + sustantivo'." },
      { id: "b2-2-c4", type: "fill_blank", prompt: "The hotfix ___ (roll) out to 10% of users first.", answer: "was rolled", explanationEs: "Pasiva técnica en pasado." },
      { id: "b2-2-c5", type: "transformation", prompt: "Hazlo blameless: 'Maria forgot to run the migration script.'", answer: "The migration script was not executed automatically during deployment due to a missing CI step.", explanationEs: "Foco en el fallo de automatización, no en la persona." },
      { id: "b2-2-c6", type: "fill_blank", prompt: "If we had checked the weather, we ___ (bring) umbrellas.", answer: "would have brought", explanationEs: "Resultado contrafactual del 3er condicional." },
      { id: "b2-2-c7", type: "error_correction", prompt: "Corrige: 'The delay occurred because heavy traffic.'", answer: "The delay occurred because of heavy traffic.", explanationEs: "Ante sustantivo usa 'because of'." },
      { id: "b2-2-c8", type: "fill_blank", prompt: "Mean latency hid the issue, ___ p99 spiked to 4.5 seconds.", answer: "whereas / while", explanationEs: "Contraste de métricas." },
      { id: "b2-2-c9", type: "transformation", prompt: "Hazlo accionable: 'We will be more careful next release.'", answer: "Platform will add an automated schema check to CI before Friday's release.", explanationEs: "Dueño + mecanismo + fecha." },
      { id: "b2-2-c10", type: "fill_blank", prompt: "Normal service was ___ (restore) at 15:10 UTC.", answer: "restored", explanationEs: "Colocación estándar: 'restore service'." },
      { id: "b2-2-c11", type: "contrast", prompt: "Elige: 'The root ___ (cause/reason) was an unindexed query.'", answer: "cause", explanationEs: "Terminología SRE: 'root cause'." },
      { id: "b2-2-c12", type: "fill_blank", prompt: "A contributing ___ (factor) was the lack of synthetic monitoring.", answer: "factor", explanationEs: "'Contributing factor'." },
      { id: "b2-2-c13", type: "error_correction", prompt: "Corrige: 'The bug was appeared after the upgrade.'", answer: "The bug appeared after the upgrade.", explanationEs: "'Appear' es intransitivo (sin pasiva)." },
      { id: "b2-2-c14", type: "fill_blank", prompt: "If QA had received staging access earlier, we ___ (catch) the defect.", answer: "would have caught", explanationEs: "3er condicional completo." },
      { id: "b2-2-c15", type: "fill_blank", prompt: "Service degradation lasted ___ 27 minutes.", answer: "for", explanationEs: "Duración con 'for'." },
    ],
    applicationExercises: [
      { id: "b2-2-app1", domain: "professional_qa", scenario: "Caída de 25 minutos en pagos móviles tras deploy sin canary.", task: "Redacta un mini-postmortem blameless (impacto, root cause, acción preventiva con dueño).", modelAnswer: "Impact: 22% of mobile payments failed for 25 minutes. Root cause: an unvalidated schema change was deployed directly to 100% of traffic. Action: Platform will enforce automated 10% canary rollouts with rollback alerts by June 5." },
      { id: "b2-2-app2", domain: "professional_qa", scenario: "Retrospectiva técnica sobre alertas tardías.", task: "Escribe una frase en 3er condicional explicando cómo alertas p99 habrían acortado el incidente.", modelAnswer: "If we had configured p99 latency alerts per client platform, we would have detected the iOS slowdown 30 minutes earlier." },
      { id: "b2-2-app3", domain: "everyday_life", scenario: "Conexión de vuelo perdida por mal clima y escala corta.", task: "Explica qué pasó sin culpar a nadie y qué harás distinto en el próximo viaje.", modelAnswer: "Our missed connection occurred because of a weather delay on the first leg and a tight 45-minute transfer. Next time, we will book at least a 90-minute layover." },
      { id: "b2-2-app4", domain: "everyday_life", scenario: "Olvido de renovación de documento importante.", task: "Usa 3er condicional + acción preventiva concreta.", modelAnswer: "If I had set a 60-day calendar reminder, I wouldn't have had to pay the rush renewal fee. I've now added recurring alerts for all family documents." },
      { id: "b2-2-app5", domain: "professional_qa", scenario: "Resumen ejecutivo para liderazgo tras cierre de incidente.", task: "Resume mitigación y recuperación en 2 frases limpias sin 'was happened'.", modelAnswer: "The degradation occurred between 10:00 and 10:18 UTC due to cache exhaustion. Traffic was rerouted to a standby cluster and full checkout stability was restored." },
    ],
    readingActivities: [
      { id: "b2-2-rd1", domain: "professional_qa", title: "Blameless Postmortem Excerpt", passage: "The 19-minute login outage was triggered by an expired signing certificate. Although the certificate expired automatically, the root cause was the absence of automated expiry alerts 30 days prior. SRE will deploy automated cert-rotation checks by Friday.", question: "What is the difference between the trigger and the root cause in this excerpt?", answer: "The trigger was the expired certificate; the root cause was the absence of automated expiry alerts 30 days prior." },
      { id: "b2-2-rd2", domain: "everyday_life", title: "Event Debrief Summary", passage: "Check-in lines backed up for 25 minutes because only two QR scanners were charged. If volunteers had tested all six tablets the night before, attendees would have entered smoothly.", question: "What preventive failure caused the long lines?", answer: "Only two of the six QR scanners were charged because they were not tested the night before." },
    ],
    listeningActivities: [
      { id: "b2-2-ls1", domain: "professional_qa", accent: "en-GB", title: "Post-Incident Review Call (UK)", audioScript: "To be clear, this isn't about who merged the PR. The outage occurred because our CI pipeline lacked a contract check on the billing payload. By next Tuesday, QA and Backend will gate every PR with Pact verification.", question: "What systemic guardrail will be added by next Tuesday?", answer: "Gating every PR with Pact contract verification." },
      { id: "b2-2-ls2", domain: "everyday_life", accent: "en-US", title: "Reflecting on a Road Trip Mishap (US)", audioScript: "If we had checked the mountain pass closure before leaving, we would have taken the coastal highway and saved two hours.", question: "How much time would they have saved?", answer: "Two hours." },
    ],
    writingActivities: [
      { id: "b2-2-wr1", domain: "professional_qa", title: "Blameless Postmortem Summary", prompt: "Write a 55-word blameless postmortem covering impact, root cause (passive voice), one 3rd-conditional insight, and one owned action item.", minWords: 45, modelResponse: "Between 09:10 and 09:35 UTC, 15% of Android logins failed due to a misconfigured OAuth redirect that was deployed without staging smoke checks. If we had gated deployments on automated login verification, we would have caught the issue before release. QA will add a mandatory OAuth smoke gate to CI by June 14." },
      { id: "b2-2-wr2", domain: "everyday_life", title: "Lessons Learned From a Travel Delay", prompt: "Write a 40-word reflection explaining why a trip went off schedule using 'caused by' and one 3rd conditional.", minWords: 32, modelResponse: "Our late arrival was caused by a train strike and last-minute bus transfers. If we had checked local transit alerts the evening before, we would have booked a direct shuttle and arrived before dark." },
    ],
    speakingActivities: [
      { id: "b2-2-sp1", domain: "professional_qa", title: "45-Second Postmortem Readout", prompt: "Present an incident readout aloud to leadership focusing on impact, systemic root cause, and owned prevention.", timeLimitSeconds: 45, spontaneousCue: "Zero blame; avoid 'was happened'; end with owner + date.", modelResponse: "Yesterday's 18-minute checkout slowdown affected 12% of mobile users. It occurred because a database index was dropped during migration without load validation. By Friday, SRE and QA will enforce automated migration checks in staging." },
      { id: "b2-2-sp2", domain: "everyday_life", title: "Sharing a Lesson Learned", prompt: "Speak for 30 seconds about a personal scheduling mistake using one 3rd conditional and one concrete habit fix.", timeLimitSeconds: 30, spontaneousCue: "If I had..., I wouldn't have... · Now I...", modelResponse: "Last month I missed an early train because I misread the platform number. If I had arrived fifteen minutes earlier, I would have caught it easily. Now I always double-check departure boards the night before." },
    ],
    remediationDrills: [
      "Elimina 'was happened' y 'was appeared' en 5 frases técnicas (son verbos intransitivos).",
      "Convierte 3 culpas personales en causas sistémicas blameless con acción concreta y dueño.",
    ],
    srsFlashcards: [
      { front: "Corrige el error crítico: 'The outage was happened at 2 PM.'", back: "The outage happened / occurred at 2 PM. ('Happen/occur' nunca llevan voz pasiva)." },
      { front: "Estructura del Tercer Condicional en postmortems", back: "If + Subject + had + V3, Subject + would (not) have + V3." },
    ],
  },

  // ── eng-c1-1: Executive Go/No-Go Release Readiness Briefs ───────────────────
  "eng-c1-1": {
    moduleId: "eng-c1-1",
    cefrLevel: "C1",
    topicTitle: "Executive Go/No-Go Briefs, BLUF, Inversion & Hedging Calibration (C1)",
    rules: [
      "Estructura BLUF (Bottom Line Up Front): Primera línea = decisión explícita ('Recommendation: Go / Conditional Go / No-Go'), seguida de 3 señales cuantificadas, riesgo residual y gatillo numérico de rollback.",
      "Inversión formal C1 para concisión ejecutiva: 'Had we shipped without canary gating, error rates would have exceeded SLA.' / 'Should error rates exceed 1%, rollback triggers automatically.'",
      "Calibración de hedging C1: usa evidencia precisa ('telemetry indicates', 'current beta data shows') en lugar de dudas vagas ('I think maybe').",
    ],
    exceptions: [
      "No sobreuses inversión formal en Slack informal con pares; resérvala para briefs ejecutivos, RFCs y decisiones de alto impacto.",
      "Un 'Conditional Go' SIN gatillo de rollback numérico ni ventana de monitoreo es un riesgo mal gobernado.",
    ],
    comparisons: [
      { conceptA: "Buried lead (3 párrafos de historia y al final 'so maybe we can ship')", conceptB: "BLUF ('Recommendation: Conditional Go for v5.0 via 10% phased rollout. Automatic rollback triggers at >1% 5xx within 24h.')", keyDifference: "Los ejecutivos deciden en 15 segundos; la recomendación y los guardrails van arriba." },
      { conceptA: "If error rates exceed 1% (estándar)", conceptB: "Should error rates exceed 1% (C1 conciso y formal)", keyDifference: "'Should + sujeto + base' eleva el registro en criterios formales de Go/No-Go." },
    ],
    spanishSpeakerTraps: [
      { wrong: "In my opinion, I think maybe we could do a Go if nothing goes wrong.", right: "Recommendation: Conditional Go via 10% phased rollout, gated by an automated rollback if 5xx exceeds 1%.", whyEs: "Elimina redundancias ('In my opinion, I think') y dudas subjetivas." },
      { wrong: "Had we would have monitored p99, we would have caught it.", right: "Had we monitored p99, we would have caught it.", whyEs: "Inversión C1 sustituye 'If we had' por 'Had we + V3' (sin 'would')." },
      { wrong: "Actually we have 99.8% crash-free sessions.", right: "Currently we are observing 99.8% crash-free sessions.", whyEs: "'Actually' significa 'en realidad', NO 'actualmente' ('currently')." },
    ],
    explainedExamples: [
      { id: "c1-1-ex1", domain: "professional_qa", sentence: "Recommendation: Conditional Go for mobile v5.0 via a 10% phased rollout.", explanationEs: "BLUF inequívoco en la primera línea." },
      { id: "c1-1-ex2", domain: "professional_qa", sentence: "Should checkout 5xx errors exceed 1% within 24 hours, automated rollback will trigger immediately.", explanationEs: "Inversión C1 ('Should + sujeto + base') para gatillo de rollback." },
      { id: "c1-1-ex3", domain: "professional_qa", sentence: "Had we skipped contract verification on the billing endpoint, we would have missed a breaking field rename.", explanationEs: "Inversión C1 del 3er condicional ('Had we + V3')." },
      { id: "c1-1-ex4", domain: "professional_qa", sentence: "Residual risk is confined to a 3% push-notification delay on low-end Android devices, with zero revenue impact.", explanationEs: "Cuantificación limpia del riesgo residual." },
      { id: "c1-1-ex5", domain: "everyday_life", sentence: "Bottom line: let's book the refundable hotel rate—it costs $18 more per night but protects us if flights shift.", explanationEs: "Viajes: BLUF + trade-off numérico en decisión familiar." },
      { id: "c1-1-ex6", domain: "everyday_life", sentence: "Should the weather deteriorate on Saturday morning, we will move the celebration indoors.", explanationEs: "Cotidiano formal: inversión condicional limpia." },
      { id: "c1-1-ex7", domain: "everyday_life", sentence: "Had we compared the total financing cost upfront, we would have chosen the shorter loan term.", explanationEs: "Finanzas personales: inversión C1 contrafactual." },
      { id: "c1-1-ex8", domain: "professional_qa", sentence: "Currently, beta telemetry confirms 99.85% crash-free sessions across 14,000 active devices.", explanationEs: "Uso exacto de 'currently' + evidencia cuantificada." },
    ],
    controlledExercises: [
      { id: "c1-1-c1", type: "transformation", prompt: "Aplica inversión C1: 'If error rates exceed 1%, rollback will trigger.'", answer: "Should error rates exceed 1%, rollback will trigger.", explanationEs: "Elimina 'if' e invierte con 'Should'." },
      { id: "c1-1-c2", type: "transformation", prompt: "Aplica inversión C1: 'If we had run soak tests, we would have caught the leak.'", answer: "Had we run soak tests, we would have caught the leak.", explanationEs: "'Had + sujeto + V3'." },
      { id: "c1-1-c3", type: "error_correction", prompt: "Corrige falso amigo: 'Actually our crash-free rate is 99.8%.'", answer: "Currently, our crash-free rate is 99.8%.", explanationEs: "'Actualmente' = currently." },
      { id: "c1-1-c4", type: "error_correction", prompt: "Elimina relleno: 'In my opinion, I think maybe we should do a Conditional Go.'", answer: "Recommendation: Conditional Go via a 10% phased rollout.", explanationEs: "BLUF ejecutivo directo." },
      { id: "c1-1-c5", type: "fill_blank", prompt: "___ (Should/Would) latency breach 2s at p99, we will halt the rollout.", answer: "Should", explanationEs: "Inversión condicional formal." },
      { id: "c1-1-c6", type: "fill_blank", prompt: "Residual risk is ___ (confine) to legacy Android 11 devices.", answer: "confined", explanationEs: "Precisión léxica C1." },
      { id: "c1-1-c7", type: "fill_blank", prompt: "___ (Had/Have) we gated billing earlier, blast radius would have been minimal.", answer: "Had", explanationEs: "Inversión del 3er condicional." },
      { id: "c1-1-c8", type: "contrast", prompt: "Elige el más ejecutivo: (A) 'Things look kinda good' vs (B) 'Beta telemetry confirms 99.8% crash-free sessions'.", answer: "(B) Beta telemetry confirms 99.8% crash-free sessions.", explanationEs: "Evidencia verificable vs. vaguedad." },
      { id: "c1-1-c9", type: "fill_blank", prompt: "Rollback triggers automatically if error rate ___ (exceed) 1%.", answer: "exceeds", explanationEs: "Concordancia 3ª singular." },
      { id: "c1-1-c10", type: "fill_blank", prompt: "We will expand from 10% to 50% ___ (provide) crash-free rate stays above 99.7%.", answer: "provided (or providing)", explanationEs: "'Provided (that)' = siempre y cuando." },
      { id: "c1-1-c11", type: "error_correction", prompt: "Corrige: 'Had we would checked the logs, we would have seen it.'", answer: "Had we checked the logs, we would have seen it.", explanationEs: "Sin 'would' en la cláusula invertida." },
      { id: "c1-1-c12", type: "fill_blank", prompt: "The launch carries zero revenue impact ___ (give) the feature flag isolation.", answer: "given", explanationEs: "'Given + sustantivo' = dado/considerando." },
      { id: "c1-1-c13", type: "fill_blank", prompt: "Not only ___ (do) contract tests catch the bug, they also cut CI time by 40%.", answer: "did", explanationEs: "Inversión negativa C1: 'Not only did...'." },
      { id: "c1-1-c14", type: "fill_blank", prompt: "Bottom ___: we recommend a 24-hour hold until payment retries stabilize.", answer: "line", explanationEs: "'Bottom line' = conclusión clave." },
      { id: "c1-1-c15", type: "fill_blank", prompt: "Should the flight be canceled, travel insurance ___ (cover) the rebooking.", answer: "will cover", explanationEs: "Aplicación cotidiana de inversión formal." },
    ],
    applicationExercises: [
      { id: "c1-1-app1", domain: "professional_qa", scenario: "Go/No-Go v5.0 con 99.8% crash-free y 3% delay en push de Android gama baja.", task: "Redacta un brief BLUF <= 100 palabras con Conditional Go, riesgo residual y rollback numérico usando 'Should...'.", modelAnswer: "Recommendation: Conditional Go for v5.0 via 10% phased rollout. Beta telemetry confirms 99.8% crash-free sessions across iOS and Android. Residual risk is confined to a 3% push-notification delay on low-end Android with zero checkout impact. Should error rates exceed 1% within 24 hours, automated rollback will trigger immediately." },
      { id: "c1-1-app2", domain: "professional_qa", scenario: "No-Go por fuga de memoria P0 en iOS.", task: "Redacta un No-Go ejecutivo en 3 frases con criterio de re-evaluación.", modelAnswer: "Recommendation: No-Go for v5.1. iOS memory usage climbs 400MB during checkout, causing OOM crashes on 30% of sessions. We will reconvene for Go/No-Go once the patch passes a 2-hour soak test with flat memory." },
      { id: "c1-1-app3", domain: "everyday_life", scenario: "Decisión familiar de compra de auto o vivienda.", task: "Resume tu recomendación en formato BLUF con riesgo residual y condición de salida.", modelAnswer: "Bottom line: let's make an offer on Option B contingent on the inspection report. Monthly costs stay 15% under budget; should inspection reveal roof repairs above $5,000, we will renegotiate or walk away." },
      { id: "c1-1-app4", domain: "everyday_life", scenario: "Plan de contingencia para evento al aire libre.", task: "Usa 'Should...' y 'provided that' para fijar criterios claros.", modelAnswer: "We will hold the dinner on the terrace provided that rain probability stays below 20%; should storms develop by 4 PM, we will shift indoors." },
      { id: "c1-1-app5", domain: "professional_qa", scenario: "Resumen post-lanzamiento exitoso.", task: "Usa 'Not only did...' para destacar dos resultados positivos.", modelAnswer: "Not only did the phased rollout protect checkout conversion, it also surfaced a minor caching issue at 10% traffic before wider impact." },
    ],
    readingActivities: [
      { id: "c1-1-rd1", domain: "professional_qa", title: "VP Engineering Go/No-Go Brief", passage: "Recommendation: Conditional Go for v6.0 (10% canary for 24h). Crash-free rate sits at 99.9% and p99 checkout latency is 680ms. Residual risk: offline receipt sync retries twice on older Android builds. Should 5xx exceed 0.5%, rollback triggers automatically.", question: "What exact threshold triggers an automatic rollback?", answer: "HTTP 5xx error rate exceeding 0.5%." },
      { id: "c1-1-rd2", domain: "everyday_life", title: "Travel Advisory Decision Note", passage: "Bottom line: proceed with Friday's departure provided that rail service resumes by 7 AM. Should strikes extend past noon, switch to the refundable afternoon flight.", question: "Under what condition should the traveler switch to the afternoon flight?", answer: "If rail strikes extend past noon." },
    ],
    listeningActivities: [
      { id: "c1-1-ls1", domain: "professional_qa", accent: "en-US", title: "Executive Release Readiness Call (US)", audioScript: "Bottom line up front: we recommend a Conditional Go for v5.2 at ten percent traffic. Checkout conversion and crash-free metrics are green, and should error rates cross one percent, automated rollback fires in under two minutes.", question: "How fast does automated rollback fire if error rates cross 1%?", answer: "In under two minutes." },
      { id: "c1-1-ls2", domain: "everyday_life", accent: "en-GB", title: "Financial Advisor Summary (UK)", audioScript: "Provided that you keep six months of liquid savings untouched, allocating the surplus to low-cost index funds balances growth and risk.", question: "What prerequisite must remain untouched before investing the surplus?", answer: "Six months of liquid savings." },
    ],
    writingActivities: [
      { id: "c1-1-wr1", domain: "professional_qa", title: "120-Word Executive Go/No-Go Brief", prompt: "Write an executive Conditional Go brief for mobile v5.0 using BLUF, quantified telemetry, residual risk, and one C1 inversion ('Should...').", minWords: 50, modelResponse: "Recommendation: Conditional Go for mobile v5.0 via a 10% phased rollout. Currently, beta telemetry confirms 99.85% crash-free sessions and p99 checkout latency under 750ms across iOS and Android. Residual risk is confined to minor push delays on legacy Android devices with zero payment impact. Should 5xx errors exceed 1% within 24 hours, automated rollback will trigger immediately." },
      { id: "c1-1-wr2", domain: "everyday_life", title: "BLUF Recommendation to Family/Group", prompt: "Write a 45-word BLUF recommendation choosing between two vacation itineraries, stating cost trade-off and a clear contingency.", minWords: 35, modelResponse: "Bottom line: let's choose the coastal itinerary over the mountain loop. It cuts driving time by four hours and stays $300 under budget. Should rain hit on Saturday, we have three indoor museums and a great food market five minutes from the hotel." },
    ],
    speakingActivities: [
      { id: "c1-1-sp1", domain: "professional_qa", title: "30-Second Executive Readout", prompt: "Deliver a Go/No-Go headline, telemetry, and rollback trigger aloud in under 30 seconds without hedging weakeners.", timeLimitSeconds: 30, spontaneousCue: "BLUF first sentence → 2 numbers → 'Should..., rollback triggers'.", modelResponse: "Recommendation: Conditional Go for v5.0 via 10% canary rollout. Beta holds at 99.8% crash-free with zero P1s. Should 5xx errors exceed 1% in the first 24 hours, automated rollback triggers immediately." },
      { id: "c1-1-sp2", domain: "everyday_life", title: "Decisive Group Recommendation", prompt: "Speak for 30 seconds giving a clear BLUF recommendation for a group trip or purchase with one contingency.", timeLimitSeconds: 30, spontaneousCue: "Bottom line + 2 reasons + 'Should...'.", modelResponse: "Bottom line: let's book the direct morning train. It saves two hours and includes free luggage. Should the return schedule change, tickets are fully exchangeable up to an hour before departure." },
    ],
    remediationDrills: [
      "Convierte 4 condicionales estándar en inversión C1 ('Should...', 'Had we...').",
      "Reescribe un mensaje largo poniendo la recomendación y el gatillo de rollback en las primeras 2 líneas (BLUF).",
    ],
    srsFlashcards: [
      { front: "Inversión C1 para gatillos de rollback ('If error rates exceed 1%...')", back: "Should error rates exceed 1%, automated rollback will trigger immediately." },
      { front: "Falso amigo crítico: 'Actually' vs. 'Currently'", back: "Currently = actualmente (en este momento) | Actually = en realidad / de hecho." },
    ],
  },

  // ── eng-c1-2: Architectural RFCs & Cross-Org Alignment ──────────────────────
  "eng-c1-2": {
    moduleId: "eng-c1-2",
    cefrLevel: "C1",
    topicTitle: "Architectural RFCs, Trade-Off Synthesis & Cross-Org Persuasion (C1)",
    rules: [
      "Estructura de un RFC persuasivo C1: (1) Problem Statement cuantificado, (2) Proposal (arquitectura concreta), (3) Alternatives Considered & Trade-Offs ('Rather than..., in exchange for...'), (4) Rollout Plan & Success Metrics.",
      "Léxico de arquitectura de calidad: 'decouple', 'amortize', 'blast radius', 'contract boundary', 'idempotent', 'deterministic fixtures', 'shift left'.",
      "Alineación cross-org (iOS + Android + Backend): enmarca los estándares de testabilidad por el beneficio directo de cada equipo (PRs más rápidos, menos hotfixes de fin de semana), nunca como 'regla burocrática de QA'.",
    ],
    exceptions: [
      "En un RFC, omitir la sección 'Non-Goals / Trade-offs' reduce la credibilidad: reconocer explícitamente el costo inicial ('trading 2 days of setup for 60% faster CI') genera confianza ejecutiva.",
      "Evita jerga vacía sin métrica: cada adjetivo ('scalable', 'maintainable') debe respaldarse con un número observable (tiempo de feedback, tasa de flakiness).",
    ],
    comparisons: [
      { conceptA: "QA-centric pitch ('Devs must add accessibility IDs for QA')", conceptB: "Value-centric pitch ('Stable test IDs cut PR wait time by 45% and eliminate false CI blocks for iOS and Android devs')", keyDifference: "Alinear incentivos por equipo logra adopción voluntaria cross-org." },
      { conceptA: "UI E2E for every scenario", conceptB: "Consumer-driven contract tests + API fixtures + thin E2E smoke layer", keyDifference: "Desacoplar datos y contratos reduce flakiness y acelera feedback en CI." },
    ],
    spanishSpeakerTraps: [
      { wrong: "We pretend to migrate all tests to Pact next quarter.", right: "We intend (or propose) to migrate schema checks to Pact next quarter.", whyEs: "'Pretend' significa fingir; 'pretender/proponer' es 'intend / propose'." },
      { wrong: "This architecture will make our CI more faster and less flaky.", right: "This architecture will make our CI significantly faster and far less flaky.", whyEs: "Nunca 'more faster' (doble comparativo); usa 'significantly/far faster'." },
      { wrong: "Rather than to run UI E2E, we should use contracts.", right: "Rather than running UI E2E, we should use contract tests.", whyEs: "'Rather than' seguido de gerundio ('running') o infinitivo sin 'to'." },
    ],
    explainedExamples: [
      { id: "c1-2-ex1", domain: "professional_qa", sentence: "Rather than expanding brittle UI E2E suites, we propose enforcing consumer-driven contract tests in CI.", explanationEs: "Contraste arquitectónico limpio con 'Rather than + V-ing'." },
      { id: "c1-2-ex2", domain: "professional_qa", sentence: "In exchange for two days of initial fixture setup, mobile PR feedback drops from 45 minutes to under 12.", explanationEs: "Trade-off honesto y cuantificado ('In exchange for...')." },
      { id: "c1-2-ex3", domain: "professional_qa", sentence: "Decoupling test data provisioning from UI flows amortizes setup cost and isolates failure blast radius.", explanationEs: "Léxico arquitectónico C1 preciso y denso." },
      { id: "c1-2-ex4", domain: "professional_qa", sentence: "Standardizing deterministic accessibility IDs across iOS and Android eliminates 70% of locator maintenance.", explanationEs: "Alineación cross-org basada en ahorro directo para ingeniería móvil." },
      { id: "c1-2-ex5", domain: "everyday_life", sentence: "Rather than renting two separate cars, pooling into one minivan cuts costs by 40% and simplifies parking.", explanationEs: "Viajes: framing de trade-off y alineación de grupo." },
      { id: "c1-2-ex6", domain: "everyday_life", sentence: "In exchange for a slightly longer commute, the new neighborhood offers walkable parks and better schools.", explanationEs: "Vida diaria: análisis equilibrado de trade-offs." },
      { id: "c1-2-ex7", domain: "everyday_life", sentence: "We intend to phase the home renovation over two seasons so our daily routine stays undisrupted.", explanationEs: "Hogar: uso correcto de 'intend' (no 'pretend') + plan por fases." },
      { id: "c1-2-ex8", domain: "professional_qa", sentence: "Success metrics: flakiness below 1%, PR turnaround under 15 minutes, and zero schema-mismatch incidents.", explanationEs: "Criterios objetivos de éxito en RFC." },
    ],
    controlledExercises: [
      { id: "c1-2-c1", type: "error_correction", prompt: "Corrige falso amigo: 'We pretend to adopt contract testing in Q3.'", answer: "We intend (or propose) to adopt contract testing in Q3.", explanationEs: "'Pretend' = fingir; usa 'intend/propose'." },
      { id: "c1-2-c2", type: "error_correction", prompt: "Corrige: 'API fixtures make CI more faster.'", answer: "API fixtures make CI significantly faster.", explanationEs: "Elimina doble comparativo 'more faster'." },
      { id: "c1-2-c3", type: "fill_blank", prompt: "Rather than ___ (rely) solely on UI E2E, let's shift schema checks left.", answer: "relying", explanationEs: "'Rather than + V-ing'." },
      { id: "c1-2-c4", type: "fill_blank", prompt: "In ___ (exchange) for minor upfront setup, CI stability improves dramatically.", answer: "exchange", explanationEs: "'In exchange for...' para trade-offs." },
      { id: "c1-2-c5", type: "fill_blank", prompt: "We should ___ (decouple) test data creation from UI navigation.", answer: "decouple", explanationEs: "Verbo arquitectónico C1." },
      { id: "c1-2-c6", type: "contrast", prompt: "Elige: 'Isolating checkout reduces failure ___ (blast/boom) radius.'", answer: "blast", explanationEs: "Término SRE estándar: 'blast radius'." },
      { id: "c1-2-c7", type: "fill_blank", prompt: "Non-goal: this RFC does not ___ (replace) manual exploratory testing.", answer: "replace", explanationEs: "Delimitar alcance fortalece un RFC." },
      { id: "c1-2-c8", type: "fill_blank", prompt: "Deterministic API fixtures ___ (amortize) setup cost across 200 specs.", answer: "amortize", explanationEs: "Vocabulario de ingeniería C1." },
      { id: "c1-2-c9", type: "transformation", prompt: "Re-enmarca por valor para devs: 'Devs must add test IDs so QA is happy.'", answer: "Adding stable test IDs cuts false CI failures for iOS and Android PRs by 70%.", explanationEs: "Alineación por incentivos compartidos." },
      { id: "c1-2-c10", type: "error_correction", prompt: "Corrige: 'Rather than to wait 45 minutes, we run contracts in 2 minutes.'", answer: "Rather than waiting 45 minutes, we run contract checks in 2 minutes.", explanationEs: "Sin 'to' tras 'rather than'." },
      { id: "c1-2-c11", type: "fill_blank", prompt: "We will pilot this standard with one squad before rolling it ___ org-wide.", answer: "out", explanationEs: "'Roll out' = desplegar progresivamente." },
      { id: "c1-2-c12", type: "fill_blank", prompt: "Every test fixture must be ___ (idempotent) so retries never pollute state.", answer: "idempotent", explanationEs: "Propiedad clave de estabilidad en CI." },
      { id: "c1-2-c13", type: "fill_blank", prompt: "___ (Albeit/Although) slightly slower initially, contract tests eliminate weekend hotfixes.", answer: "Albeit", explanationEs: "Conector concesivo conciso C1 ('Albeit + adjetivo')." },
      { id: "c1-2-c14", type: "fill_blank", prompt: "We aim to ___ (align) iOS, Android, and Backend on one contract schema.", answer: "align", explanationEs: "Verbo de liderazgo cross-org." },
      { id: "c1-2-c15", type: "fill_blank", prompt: "To ___ (mitigate) adoption friction, we provide a starter template and pairing sessions.", answer: "mitigate", explanationEs: "'Mitigate friction/risk'." },
    ],
    applicationExercises: [
      { id: "c1-2-app1", domain: "professional_qa", scenario: "RFC para reemplazar 60% de UI E2E por Contract Tests (Pact) + API fixtures.", task: "Redacta un pitch de 4 frases con Problem, Proposal, Trade-off y Success Metric.", modelAnswer: "Our mobile UI E2E suite currently takes 45 minutes with 16% flakiness. Rather than expanding brittle UI checks, we propose enforcing Pact contract tests and API data fixtures in CI. In exchange for three days of initial setup, PR feedback drops under 12 minutes with flakiness below 1%." },
      { id: "c1-2-app2", domain: "professional_qa", scenario: "Convencer a iOS y Android de adoptar accessibility IDs estandarizados.", task: "Enmarca el estándar por valor directo para desarrolladores móviles (no burocracia QA).", modelAnswer: "Standardizing deterministic accessibility IDs across iOS and Android eliminates 70% of false CI blocks on mobile PRs, letting developers merge faster without waiting on locator fixes." },
      { id: "c1-2-app3", domain: "everyday_life", scenario: "Proponer a un grupo cambiar de hotel céntrico caro a apartamento bien conectado.", task: "Usa 'Rather than...' e 'In exchange for...' para alinear al grupo.", modelAnswer: "Rather than booking four separate downtown hotel rooms, renting a spacious apartment near the metro cuts our budget by 35%. In exchange for a 10-minute ride, we get a shared kitchen and common area." },
      { id: "c1-2-app4", domain: "everyday_life", scenario: "Presentar una mejora en la junta de tu edificio o comunidad.", task: "Expón problema, propuesta por fases y métrica de éxito sin jerga innecesaria.", modelAnswer: "Package theft has increased over the last quarter. We propose piloting smart lockers in Tower A for 60 days; if lost-package reports drop to zero, we roll them out building-wide." },
      { id: "c1-2-app5", domain: "professional_qa", scenario: "Sección de Non-Goals de un RFC.", task: "Aclara en 2 frases qué NO cubre el RFC para evitar scope creep.", modelAnswer: "Non-goals: this RFC does not replace exploratory testing or visual regression checks. Its scope is strictly limited to API contract stability and deterministic test data setup." },
    ],
    readingActivities: [
      { id: "c1-2-rd1", domain: "professional_qa", title: "RFC-019 · Mobile Testability Standards", passage: "Problem: 68% of Appium failures stem from dynamic text locators and shared staging accounts. Proposal: enforce static test IDs and idempotent API fixtures. Trade-off: requires 15 minutes per new screen, amortizing into 60% faster CI cycles across iOS and Android.", question: "What upfront cost does the RFC acknowledge, and what return does it deliver?", answer: "It acknowledges 15 minutes per new screen upfront, in exchange for 60% faster CI cycles across iOS and Android." },
      { id: "c1-2-rd2", domain: "everyday_life", title: "City Bike-Lane Pilot Proposal", passage: "Rather than rebuilding the entire avenue immediately, the city intends to pilot protected bike lanes along three blocks for 90 days, measuring commuter adoption and traffic flow before permanent investment.", question: "Why does the city propose a 90-day pilot instead of an immediate full rebuild?", answer: "To measure commuter adoption and traffic flow before committing to a permanent investment." },
    ],
    listeningActivities: [
      { id: "c1-2-ls1", domain: "professional_qa", accent: "en-GB", title: "Architecture Review Defense (UK)", audioScript: "Rather than treating contract testing as extra QA overhead, look at the PR cycle time: Backend catches breaking schema changes in ninety seconds locally instead of discovering them after a forty-minute mobile build fails.", question: "How fast does Backend catch breaking schema changes with contract testing?", answer: "In 90 seconds locally." },
      { id: "c1-2-ls2", domain: "everyday_life", accent: "en-US", title: "Evaluating a Career Trade-Off (US)", audioScript: "In exchange for taking on cross-team architecture ownership, I'll delegate day-to-day manual regression so I can focus on long-term reliability standards.", question: "What will the speaker delegate to make room for architecture ownership?", answer: "Day-to-day manual regression." },
    ],
    writingActivities: [
      { id: "c1-2-wr1", domain: "professional_qa", title: "Executive RFC Abstract", prompt: "Write a 60-word RFC abstract proposing API contract testing and deterministic fixtures across iOS, Android, and Backend, including trade-off and success metrics.", minWords: 45, modelResponse: "Problem: brittle mobile UI E2E suites currently delay PR merges by 40 minutes with 15% flakiness. Proposal: rather than expanding UI scripts, we intend to decouple data provisioning via idempotent API fixtures and enforce Pact contract tests in CI. In exchange for three days of onboarding, PR feedback drops under 12 minutes with flakiness below 1%." },
      { id: "c1-2-wr2", domain: "everyday_life", title: "Persuasive Group Proposal", prompt: "Write a 45-word persuasive proposal to reorganize a recurring family or community budget using 'Rather than...' and 'In exchange for...'.", minWords: 35, modelResponse: "Rather than splitting expenses ad hoc after every trip, we propose a shared monthly travel fund. In exchange for automating a small monthly transfer, we eliminate reimbursement friction and lock in early-bird flight discounts." },
    ],
    speakingActivities: [
      { id: "c1-2-sp1", domain: "professional_qa", title: "60-Second Architecture Review Pitch", prompt: "Defend shifting schema validation from UI E2E to contract tests aloud in 60 seconds using 'Rather than...' and 'In exchange for...'.", timeLimitSeconds: 60, spontaneousCue: "Quantify current pain → Proposal → Honest trade-off → Value for iOS/Android/Backend.", modelResponse: "Right now our mobile E2E suite blocks PRs for 45 minutes with 15% flakiness. Rather than adding more brittle UI scripts, let's move schema checks to Pact contract tests and decouple data setup through API fixtures. In exchange for two days of setup, every squad gets 10-minute CI feedback and zero surprise contract breaks." },
      { id: "c1-2-sp2", domain: "everyday_life", title: "Aligning Stakeholders on a Personal Project", prompt: "Speak for 40 seconds persuading a group to adopt a phased plan instead of an all-at-once approach.", timeLimitSeconds: 40, spontaneousCue: "Problem → Phased pilot → Success metric.", modelResponse: "Rather than remodeling the entire house at once, let's pilot the kitchen upgrade first for four weeks. In exchange for a slightly longer timeline, we keep daily life stress-free and verify the contractor's quality before committing to phase two." },
    ],
    remediationDrills: [
      "Reemplaza siempre 'pretend' por 'intend/propose' y 'more faster' por 'significantly faster'.",
      "Practica en voz alta 3 trade-offs arquitectónicos usando 'Rather than + V-ing..., in exchange for...'.",
    ],
    srsFlashcards: [
      { front: "Falso amigo C1: 'We pretend to migrate to Pact'", back: "We intend / propose to migrate to Pact. ('Pretend' = fingir)." },
      { front: "Fórmula C1 de trade-off arquitectónico", back: "Rather than [V-ing opción frágil], we propose [solución]. In exchange for [costo inicial], we gain [métrica concreta]." },
    ],
  },
};
