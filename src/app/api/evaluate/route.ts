import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import {
  generateStructuredJson,
  type AudioInlineInput,
} from "@/lib/gemini";
import { createSrsCardsFromGaps } from "@/lib/srs";
import {
  createDefaultTrackProgress,
  findTrackInStore,
  getAllTracksFromStore,
  readProgressStore,
  recordDailyActivity,
  writeProgressStore,
} from "@/lib/storage";
import { findModuleInTrack, getAllTrackModules } from "@/tracks";
import type {
  AttemptRecord,
  DiagnosticLevelAssessment,
  DiagnosticResult,
  EvaluationGap,
  EvaluationResult,
  GapLogEntry,
  LearningMode,
} from "@/types/learning";

interface ModuleEvaluateRequest {
  mode?: "module";
  trackId: string;
  moduleId: string;
  userAnswer: string;
  isRemediation?: boolean;
  learningMode?: LearningMode;
  audio?: AudioInlineInput | null;
}

interface DiagnosticEvaluateRequest {
  mode: "diagnostic";
  trackId: string;
  answers: Array<{ questionId: string; answer: string }>;
}

type EvaluateRequestBody = ModuleEvaluateRequest | DiagnosticEvaluateRequest;

function normalizeGaps(rawGaps: unknown): EvaluationGap[] {
  if (!Array.isArray(rawGaps)) return [];
  return rawGaps
    .filter((g): g is Record<string, unknown> =>
      Boolean(g && typeof g === "object")
    )
    .map((g) => ({
      concept: String(g.concept ?? "Concepto clave").trim(),
      explanation: String(g.explanation ?? "").trim(),
      correction: String(g.correction ?? "").trim(),
      flashcardFront: String(
        g.flashcardFront ?? `Repaso: ${String(g.concept ?? "Concepto")}`
      ).trim(),
      flashcardBack: String(g.flashcardBack ?? g.correction ?? "").trim(),
    }));
}

async function readTransferContext(): Promise<string> {
  try {
    const contextPath = path.join(process.cwd(), "data", "transfer-context.md");
    const content = await fs.readFile(contextPath, "utf-8");
    return content.trim();
  } catch {
    return "";
  }
}

function getLearningModeInstruction(mode: LearningMode): string {
  switch (mode) {
    case "feynman":
      return "MODO FEYNMAN ACTIVO: Además de la precisión técnica/lingüística, verifica que el usuario explique el porqué con claridad y sin jerga vacía ni memorización superficial. Si repite buzzwords sin explicar el mecanismo real, márcalo como brecha.";
    case "active-recall":
      return "MODO ACTIVE RECALL (SIN VER TEORÍA): El usuario respondió a libro cerrado. Audita especialmente precisión de términos clave, límites, preposiciones o fórmulas exactas.";
    case "timed":
      return "MODO DRILL BAJO PRESIÓN (3 MIN): El usuario respondió con límite de tiempo como en un standup, incidente real o examen. Valora concisión, estructura BLUF y cero errores críticos.";
    default:
      return "MODO ESTÁNDAR: Evalúa exhaustivamente todos los requisitos del escenario.";
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EvaluateRequestBody;
    const store = await readProgressStore();
    const track = findTrackInStore(store, body.trackId);

    if (!track) {
      return NextResponse.json(
        { error: `Track desconocido: ${body.trackId}` },
        { status: 404 }
      );
    }

    const allTracks = getAllTracksFromStore(store);
    const trackProgress =
      store.tracks[track.id] ?? createDefaultTrackProgress(track.id, allTracks);
    const transferContext = await readTransferContext();
    const enrichedSystemInstruction = transferContext
      ? `${track.evaluatorSystemPrompt}\n\n---\nPERSISTENT LEARNER PROFILE & MENTORING RULES (Do NOT assume beginner; never fabricate mastery; challenge reasoning rigorously):\n${transferContext}`
      : track.evaluatorSystemPrompt;

    // --- DIAGNOSTIC EVALUATION MODE ---
    if (body.mode === "diagnostic") {
      const allModules = getAllTrackModules(track);
      const formattedAnswers = track.diagnosticQuestions
        .map((q) => {
          const submitted =
            body.answers.find((a) => a.questionId === q.id)?.answer?.trim() ||
            "(Sin respuesta)";
          return `### Pregunta [${q.levelCode}] — ${q.topic}\nPrompt: ${q.prompt}\nRespuesta del usuario:\n${submitted}`;
        })
        .join("\n\n");

      const levelCatalog = track.levels
        .map((lvl) => `- ${lvl.code}: ${lvl.title}`)
        .join("\n");

      const moduleCatalog = allModules
        .map((m) => `- ${m.module.id} [${m.levelCode}]: ${m.module.title}`)
        .join("\n");

      const diagnosticPrompt = `Evalúa el nivel actual del usuario en el track "${track.title}" mediante este diagnóstico inicial.
NO asumas nivel cero: ubica su nivel real, puntúa cada nivel del roadmap y detecta brechas exactas.

Niveles del track (incluye todos en levelBreakdown):
${levelCatalog}

Catálogo de módulos disponibles (elige recommendedStartModuleId exactamente de esta lista):
${moduleCatalog}

Respuestas del usuario:
${formattedAnswers}

Devuelve EXCLUSIVAMENTE un objeto JSON válido con este esquema exacto:
{
  "estimatedLevelCode": "string (código del nivel actual real estimado, ej. B1, CTFL v4.0, Dominios 5–8)",
  "overallScore": number (entero de 0 a 100 que refleje su dominio global actual),
  "summary": "string (resumen ejecutivo en español de 2-3 frases sobre su nivel real, qué ya domina y sus brechas prioritarias)",
  "recommendedStartModuleId": "string (uno de los module.id exactos de la lista anterior)",
  "levelBreakdown": [
    {
      "levelCode": "string (código exacto del nivel)",
      "status": "mastered | gaps | not_reached",
      "score": number (0-100),
      "note": "string (1 frase concreta sobre su desempeño en este nivel)"
    }
  ],
  "strengths": ["string"],
  "gaps": [
    {
      "concept": "string",
      "explanation": "string",
      "correction": "string",
      "flashcardFront": "string",
      "flashcardBack": "string"
    }
  ]
}`;

      const rawDiag = await generateStructuredJson<DiagnosticResult>({
        systemInstruction: enrichedSystemInstruction,
        userPrompt: diagnosticPrompt,
        temperature: 0.2,
      });

      const validModuleIds = new Set(allModules.map((m) => m.module.id));
      const startModuleId = validModuleIds.has(rawDiag.recommendedStartModuleId)
        ? rawDiag.recommendedStartModuleId
        : allModules[0]?.module.id ?? "";

      const gaps = normalizeGaps(rawDiag.gaps);
      const startIndex = Math.max(
        0,
        allModules.findIndex((m) => m.module.id === startModuleId)
      );

      const levelBreakdown: DiagnosticLevelAssessment[] = Array.isArray(
        rawDiag.levelBreakdown
      )
        ? rawDiag.levelBreakdown.map((item) => ({
            levelCode: String(item.levelCode ?? ""),
            status:
              item.status === "mastered" ||
              item.status === "gaps" ||
              item.status === "not_reached"
                ? item.status
                : "gaps",
            score: Math.max(
              0,
              Math.min(100, Math.round(Number(item.score) || 0))
            ),
            note: String(item.note ?? ""),
          }))
        : [];

      const overallScore = Math.max(
        0,
        Math.min(100, Math.round(Number(rawDiag.overallScore) || 0))
      );

      // Unlock all modules up to the recommended starting point so user isn't forced to level 0
      const unlockedSet = new Set(trackProgress.unlockedModuleIds);
      for (let i = 0; i <= startIndex; i++) {
        unlockedSet.add(allModules[i].module.id);
      }

      const now = new Date();
      trackProgress.diagnosticCompleted = true;
      trackProgress.estimatedLevel = String(
        rawDiag.estimatedLevelCode || track.levels[0]?.code || "Inicial"
      );
      trackProgress.diagnosticSummary = String(rawDiag.summary || "");
      trackProgress.diagnosticScore = overallScore;
      trackProgress.diagnosticLevelBreakdown = levelBreakdown;
      trackProgress.unlockedModuleIds = Array.from(unlockedSet);
      trackProgress.activeModuleId =
        startModuleId || trackProgress.activeModuleId;
      trackProgress.srsCards = createSrsCardsFromGaps({
        trackId: track.id,
        moduleId: "diagnostic",
        moduleTitle: "Evaluación de Nivel",
        gaps,
        existingCards: trackProgress.srsCards,
        now,
      });

      if (gaps.length > 0) {
        const newEntries: GapLogEntry[] = gaps.map((g) => ({
          id: crypto.randomUUID(),
          trackId: track.id,
          moduleId: "diagnostic",
          moduleTitle: "Evaluación de Nivel",
          concept: g.concept,
          explanation: g.explanation,
          correction: g.correction,
          polishedResponse: rawDiag.summary || "",
          nuanceNotes: `Detectado en evaluación de nivel (${trackProgress.estimatedLevel})`,
          createdAt: now.toISOString(),
          resolved: false,
        }));
        trackProgress.gapLog = [...newEntries, ...trackProgress.gapLog];
      }

      trackProgress.lastActivityAt = now.toISOString();
      store.tracks[track.id] = trackProgress;
      store.routine = recordDailyActivity(
        store.routine,
        { evaluations: 1 },
        now
      );
      const savedStore = await writeProgressStore(store);

      const diagnostic: DiagnosticResult = {
        estimatedLevelCode: trackProgress.estimatedLevel,
        overallScore,
        summary: trackProgress.diagnosticSummary,
        recommendedStartModuleId: startModuleId,
        levelBreakdown,
        strengths: Array.isArray(rawDiag.strengths) ? rawDiag.strengths : [],
        gaps,
      };

      return NextResponse.json({ diagnostic, progress: savedStore });
    }

    // --- MODULE / REMEDIATION EVALUATION MODE ---
    const moduleEntry = findModuleInTrack(track, body.moduleId);
    if (!moduleEntry) {
      return NextResponse.json(
        { error: `Módulo no encontrado: ${body.moduleId}` },
        { status: 404 }
      );
    }

    const hasAudio = Boolean(body.audio?.base64Data && body.audio?.mimeType);
    const trimmedAnswer = (body.userAnswer ?? "").trim();

    if (!trimmedAnswer && !hasAudio) {
      return NextResponse.json(
        { error: "Debes escribir una respuesta o grabar un audio antes de evaluar." },
        { status: 400 }
      );
    }

    const learningMode: LearningMode = body.learningMode ?? "standard";
    const generatedOverride = trackProgress.generatedModules[body.moduleId];
    const effectiveObjectives =
      generatedOverride?.objectives ?? moduleEntry.module.objectives;
    const effectiveTheory =
      generatedOverride?.theoryMarkdown ?? moduleEntry.module.theoryMarkdown;
    const effectivePrompt =
      generatedOverride?.assessmentPrompt ?? moduleEntry.module.assessmentPrompt;

    const isRemediation =
      Boolean(body.isRemediation) &&
      trackProgress.activeRemediation?.moduleId === body.moduleId;

    const challengeContext = isRemediation
      ? `MODO REMEDIACIÓN (Reintento focalizado SOLO en las brechas previas):
Ejercicio de remediación asignado:
${trackProgress.activeRemediation?.exercise}

Brechas previas que el usuario debía cerrar al 100%:
${JSON.stringify(trackProgress.activeRemediation?.previousGaps ?? [], null, 2)}`
      : `RETO PRÁCTICO DEL MÓDULO:
${effectivePrompt}`;

    const audioInstruction = hasAudio
      ? `\nENTRADA DE AUDIO ADJUNTA: El usuario grabó su respuesta hablada.
1. Transcribe fielmente lo que dijo en el campo "transcript".
2. Evalúa tanto el contenido/gramática/precisión como la claridad oral, fluidez y registro natural (y pronunciación/entonación si es el track de Inglés).
3. Si además incluyó texto escrito abajo, combínalo como contexto complementario.`
      : "";

    const userPrompt = `TRACK: ${track.title} (${track.subtitle})
NIVEL: ${moduleEntry.levelCode} — ${moduleEntry.levelTitle}
MÓDULO: ${moduleEntry.module.title}
${getLearningModeInstruction(learningMode)}${audioInstruction}

OBJETIVOS DEL MÓDULO:
${effectiveObjectives.map((o) => `- ${o}`).join("\n")}

TEORÍA DE REFERENCIA DEL MÓDULO:
${effectiveTheory || "(Evaluar según estándar oficial del track)"}

${challengeContext}

RESPUESTA ESCRITA DEL USUARIO:
${trimmedAnswer || "(El usuario respondió mediante el audio adjunto)"}

REGLAS ESTRICTAS DE SALIDA JSON:
Devuelve EXCLUSIVAMENTE un objeto JSON válido con este esquema exacto:
{
  "score": number (entero de 0 a 100; 100 SOLO si hay CERO brechas y dominio total),
  "passed": boolean (true ÚNICAMENTE si score === 100 y gaps está vacío),
  "transcript": "string | null (transcripción exacta si hubo audio adjunto; si no hubo audio, null)",
  "strengths": ["string"],
  "gaps": [
    {
      "concept": "string (nombre corto y reutilizable del concepto/error)",
      "explanation": "string (por qué es una brecha crítica)",
      "correction": "string (corrección concreta y precisa)",
      "flashcardFront": "string (pregunta o reto breve para repaso espaciado)",
      "flashcardBack": "string (respuesta exacta y concisa para el reverso)"
    }
  ],
  "polishedResponse": "string (versión pulida, natural y de nivel senior de la respuesta)",
  "nuanceNotes": "string (notas de tono, matices, fluidez/pronunciación si hubo audio, trade-offs o precisiones de syllabus)",
  "remediationExercise": "string | null (si passed === false, un ejercicio corto y quirúrgico enfocado ÚNICAMENTE en los gaps detectados; si passed === true, null)"
}`;

    const rawEval = await generateStructuredJson<EvaluationResult>({
      systemInstruction: enrichedSystemInstruction,
      userPrompt,
      audio: hasAudio ? body.audio : null,
      temperature: 0.15,
    });

    const gaps = normalizeGaps(rawEval.gaps);
    const rawScore = Math.max(
      0,
      Math.min(100, Math.round(Number(rawEval.score) || 0))
    );
    const score = gaps.length > 0 && rawScore === 100 ? 95 : rawScore;
    const passed = score === 100 && gaps.length === 0;

    const evaluation: EvaluationResult = {
      score,
      passed,
      transcript: hasAudio ? String(rawEval.transcript ?? "").trim() || null : null,
      strengths: Array.isArray(rawEval.strengths)
        ? rawEval.strengths.map((s) => String(s))
        : [],
      gaps,
      polishedResponse: String(rawEval.polishedResponse ?? "").trim(),
      nuanceNotes: String(rawEval.nuanceNotes ?? "").trim(),
      remediationExercise: passed
        ? null
        : String(
            rawEval.remediationExercise ??
              "Reescribe tu respuesta corrigiendo específicamente las brechas detectadas arriba."
          ).trim(),
    };

    const now = new Date();
    const allModules = getAllTrackModules(track);

    // Record attempt history
    const attempt: AttemptRecord = {
      id: crypto.randomUUID(),
      trackId: track.id,
      moduleId: body.moduleId,
      moduleTitle: moduleEntry.module.title,
      mode: learningMode,
      isRemediation,
      usedAudio: hasAudio,
      score,
      passed,
      gapCount: gaps.length,
      createdAt: now.toISOString(),
    };
    trackProgress.attemptHistory = [
      attempt,
      ...(trackProgress.attemptHistory ?? []),
    ].slice(0, 100);

    if (passed) {
      if (!trackProgress.masteredModuleIds.includes(body.moduleId)) {
        trackProgress.masteredModuleIds.push(body.moduleId);
      }
      if (!trackProgress.unlockedModuleIds.includes(body.moduleId)) {
        trackProgress.unlockedModuleIds.push(body.moduleId);
      }

      trackProgress.gapLog = trackProgress.gapLog.map((entry) =>
        entry.moduleId === body.moduleId ? { ...entry, resolved: true } : entry
      );

      if (trackProgress.activeRemediation?.moduleId === body.moduleId) {
        trackProgress.activeRemediation = null;
      }

      const nextModule = allModules[moduleEntry.flatIndex + 1];
      if (
        nextModule &&
        !trackProgress.unlockedModuleIds.includes(nextModule.module.id)
      ) {
        trackProgress.unlockedModuleIds.push(nextModule.module.id);
      }

      trackProgress.estimatedLevel = moduleEntry.levelCode;
    } else {
      trackProgress.srsCards = createSrsCardsFromGaps({
        trackId: track.id,
        moduleId: body.moduleId,
        moduleTitle: moduleEntry.module.title,
        gaps,
        existingCards: trackProgress.srsCards,
        now,
      });

      const newGapEntries: GapLogEntry[] = gaps.map((gap) => ({
        id: crypto.randomUUID(),
        trackId: track.id,
        moduleId: body.moduleId,
        moduleTitle: moduleEntry.module.title,
        concept: gap.concept,
        explanation: gap.explanation,
        correction: gap.correction,
        polishedResponse: evaluation.polishedResponse,
        nuanceNotes: evaluation.nuanceNotes,
        createdAt: now.toISOString(),
        resolved: false,
      }));
      trackProgress.gapLog = [...newGapEntries, ...trackProgress.gapLog];

      const prevAttempts =
        trackProgress.activeRemediation?.moduleId === body.moduleId
          ? trackProgress.activeRemediation.attempts
          : 0;

      trackProgress.activeRemediation = {
        moduleId: body.moduleId,
        exercise: evaluation.remediationExercise ?? "",
        previousScore: score,
        previousGaps: gaps,
        previousPolishedResponse: evaluation.polishedResponse,
        previousNuanceNotes: evaluation.nuanceNotes,
        attempts: prevAttempts + 1,
        updatedAt: now.toISOString(),
      };
    }

    trackProgress.activeModuleId = body.moduleId;
    trackProgress.lastActivityAt = now.toISOString();
    store.tracks[track.id] = trackProgress;
    store.routine = recordDailyActivity(store.routine, { evaluations: 1 }, now);
    const savedStore = await writeProgressStore(store);

    return NextResponse.json({
      evaluation,
      progress: savedStore,
    });
  } catch (error) {
    console.error("[POST /api/evaluate]", error);
    const message =
      error instanceof Error
        ? error.message
        : "Error inesperado al evaluar con Gemini.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
