import { NextResponse } from "next/server";
import { generateStructuredJson } from "@/lib/gemini";
import {
  createDefaultTrackProgress,
  findTrackInStore,
  getAllTracksFromStore,
  readProgressStore,
  writeProgressStore,
} from "@/lib/storage";
import { findModuleInTrack } from "@/tracks";
import type { GeneratedModuleContent, ModuleExample } from "@/types/learning";

interface GenerateModuleBody {
  trackId: string;
  moduleId: string;
}

interface GeminiGeneratedModule {
  objectives: string[];
  theoryMarkdown: string;
  examples: ModuleExample[];
  assessmentPrompt: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateModuleBody;
    const store = await readProgressStore();
    const track = findTrackInStore(store, body.trackId);

    if (!track) {
      return NextResponse.json(
        { error: `Track no encontrado: ${body.trackId}` },
        { status: 404 }
      );
    }

    const moduleEntry = findModuleInTrack(track, body.moduleId);
    if (!moduleEntry) {
      return NextResponse.json(
        { error: `Módulo no encontrado: ${body.moduleId}` },
        { status: 404 }
      );
    }

    const prompt = `Genera el contenido completo, riguroso y práctico para el siguiente módulo del roadmap de aprendizaje:

TRACK: ${track.title} (${track.subtitle})
NIVEL: ${moduleEntry.levelCode} — ${moduleEntry.levelTitle}
MÓDULO: ${moduleEntry.module.title}
SUBTÍTULO: ${moduleEntry.module.subtitle ?? ""}
NIVEL COGNITIVO: ${moduleEntry.module.cognitiveLevel ?? "Avanzado"}
OBJETIVOS BASE:
${moduleEntry.module.objectives.map((o) => `- ${o}`).join("\n")}
RECURSOS OFICIALES DE REFERENCIA:
${moduleEntry.module.officialResources.map((r) => `- ${r.title} (${r.url})`).join("\n")}

REQUISITOS DE CALIDAD:
1. "theoryMarkdown": Teoría concisa, directa y de nivel senior en Markdown (250-450 palabras). Usa encabezados ###, viñetas y código inline (\`...\`) donde aporte claridad. Nada de relleno introductorio.
2. "examples": 1 a 2 ejemplos concretos de alto valor aplicados al mundo real del track.
3. "assessmentPrompt": Un reto práctico abierto o escenario realista que exija comprensión profunda y justificación (sin opciones múltiples triviales).
4. Escribe las explicaciones en español claro (manteniendo ejemplos/frases en inglés si es el track de Inglés Progresivo, y terminología oficial en inglés entre paréntesis para disciplinas técnicas).

Devuelve EXCLUSIVAMENTE un JSON válido con esta estructura:
{
  "objectives": ["string", "string", "string"],
  "theoryMarkdown": "string",
  "examples": [
    {
      "label": "string",
      "input": "string (opcional)",
      "output": "string",
      "note": "string (opcional)"
    }
  ],
  "assessmentPrompt": "string"
}`;

    const raw = await generateStructuredJson<GeminiGeneratedModule>({
      systemInstruction: track.evaluatorSystemPrompt,
      userPrompt: prompt,
      temperature: 0.3,
    });

    const generated: GeneratedModuleContent = {
      objectives:
        Array.isArray(raw.objectives) && raw.objectives.length > 0
          ? raw.objectives.map((o) => String(o))
          : moduleEntry.module.objectives,
      theoryMarkdown: String(raw.theoryMarkdown ?? "").trim(),
      examples: Array.isArray(raw.examples)
        ? raw.examples.map((ex) => ({
            label: String(ex.label ?? "Ejemplo"),
            input: ex.input ? String(ex.input) : undefined,
            output: String(ex.output ?? ""),
            note: ex.note ? String(ex.note) : undefined,
          }))
        : [],
      assessmentPrompt: String(raw.assessmentPrompt ?? "").trim(),
      generatedAt: new Date().toISOString(),
    };

    const allTracks = getAllTracksFromStore(store);
    const trackProgress =
      store.tracks[track.id] ?? createDefaultTrackProgress(track.id, allTracks);
    trackProgress.generatedModules[body.moduleId] = generated;
    trackProgress.lastActivityAt = new Date().toISOString();
    store.tracks[track.id] = trackProgress;

    const savedStore = await writeProgressStore(store);

    return NextResponse.json({
      generated,
      progress: savedStore,
    });
  } catch (error) {
    console.error("[POST /api/generate-module]", error);
    const message =
      error instanceof Error
        ? error.message
        : "No se pudo generar el contenido del módulo con Gemini.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
