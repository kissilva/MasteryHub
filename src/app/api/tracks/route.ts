import { NextResponse } from "next/server";
import { generateStructuredJson } from "@/lib/gemini";
import {
  createDefaultTrackProgress,
  getAllTracksFromStore,
  readProgressStore,
  writeProgressStore,
} from "@/lib/storage";
import type {
  LearningTrack,
  TrackAccentColor,
  TrackIconName,
} from "@/types/learning";

interface CreateTrackBody {
  title: string;
  subtitle: string;
  goalDescription: string;
  accentColor: TrackAccentColor;
  icon: TrackIconName;
  generateWithAi?: boolean;
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 32) || "custom-track"
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateTrackBody;
    const title = body.title?.trim();
    const subtitle = body.subtitle?.trim() || "Ruta personalizada de dominio";
    const goal = body.goalDescription?.trim() || title;

    if (!title) {
      return NextResponse.json(
        { error: "El título de la ruta es obligatorio." },
        { status: 400 }
      );
    }

    const store = await readProgressStore();
    const baseId = `custom-${slugify(title)}`;
    const existingIds = new Set(getAllTracksFromStore(store).map((t) => t.id));
    let trackId = baseId;
    let suffix = 2;
    while (existingIds.has(trackId)) {
      trackId = `${baseId}-${suffix++}`;
    }

    let newTrack: LearningTrack;

    if (body.generateWithAi) {
      const prompt = `Diseña una ruta de aprendizaje estricta (Zero-Gap 100%) para Mastery Hub.

TÍTULO: ${title}
SUBTÍTULO: ${subtitle}
OBJETIVO / CONTEXTO DEL USUARIO: ${goal}

Devuelve EXCLUSIVAMENTE un objeto JSON válido con esta estructura:
{
  "evaluatorSystemPrompt": "string (prompt de sistema riguroso que defina la rúbrica estricta de 100% dominio para esta disciplina)",
  "diagnosticQuestions": [
    {
      "id": "string (único)",
      "levelCode": "string (ej. N1, N2, N3)",
      "topic": "string",
      "prompt": "string (reto práctico abierto para ubicar el nivel real)"
    }
  ],
  "levels": [
    {
      "id": "string (único)",
      "code": "string (ej. N1, N2, N3)",
      "title": "string",
      "description": "string",
      "modules": [
        {
          "id": "string (único, prefijado con '${trackId}-')",
          "title": "string",
          "subtitle": "string",
          "cognitiveLevel": "string",
          "objectives": ["string", "string"],
          "officialResources": [{ "title": "string", "url": "https://..." }],
          "theoryMarkdown": "string (solo rellena completo el PRIMER módulo del nivel 1; deja vacío \"\" en los demás)",
          "examples": [{ "label": "string", "output": "string" }],
          "assessmentPrompt": "string (rellena el primer módulo; deja vacío \"\" en los demás)",
          "isDraft": boolean (false para el primer módulo del nivel 1, true para los demás)
        }
      ]
    }
  ]
}

Crea 4 preguntas de diagnóstico progresivas y 3 niveles con 2-3 módulos cada uno.`;

      const generated = await generateStructuredJson<
        Pick<
          LearningTrack,
          "evaluatorSystemPrompt" | "diagnosticQuestions" | "levels"
        >
      >({
        systemInstruction:
          "You are a Principal Curriculum Architect designing high-rigor mastery tracks in Spanish.",
        userPrompt: prompt,
        temperature: 0.3,
      });

      newTrack = {
        id: trackId,
        title,
        subtitle,
        icon: body.icon || "sparkles",
        accentColor: body.accentColor || "violet",
        evaluatorSystemPrompt:
          generated.evaluatorSystemPrompt ||
          `You are a strict expert evaluator for ${title}. Score 100 ONLY with zero conceptual or practical gaps.`,
        diagnosticQuestions: Array.isArray(generated.diagnosticQuestions)
          ? generated.diagnosticQuestions.map((q, idx) => ({
              id: `${trackId}-diag-${idx + 1}`,
              levelCode: String(q.levelCode || `N${idx + 1}`),
              topic: String(q.topic || `Reto ${idx + 1}`),
              prompt: String(q.prompt || ""),
            }))
          : [],
        levels: Array.isArray(generated.levels)
          ? generated.levels.map((lvl, lIdx) => ({
              id: `${trackId}-lvl-${lIdx + 1}`,
              code: String(lvl.code || `N${lIdx + 1}`),
              title: String(lvl.title || `Nivel ${lIdx + 1}`),
              description: String(lvl.description || ""),
              modules: Array.isArray(lvl.modules)
                ? lvl.modules.map((m, mIdx) => {
                    const hasFullContent = Boolean(
                      m.theoryMarkdown?.trim() && m.assessmentPrompt?.trim()
                    );
                    return {
                      id: `${trackId}-l${lIdx + 1}-m${mIdx + 1}`,
                      title: String(m.title || `Módulo ${mIdx + 1}`),
                      subtitle: m.subtitle ? String(m.subtitle) : undefined,
                      cognitiveLevel: m.cognitiveLevel
                        ? String(m.cognitiveLevel)
                        : undefined,
                      objectives: Array.isArray(m.objectives)
                        ? m.objectives.map(String)
                        : [],
                      officialResources: Array.isArray(m.officialResources)
                        ? m.officialResources
                            .filter((r) => r?.title && r?.url)
                            .map((r) => ({
                              title: String(r.title),
                              url: String(r.url),
                            }))
                        : [],
                      theoryMarkdown: hasFullContent
                        ? String(m.theoryMarkdown)
                        : "",
                      examples:
                        hasFullContent && Array.isArray(m.examples)
                          ? m.examples.map((ex) => ({
                              label: String(ex.label || "Ejemplo"),
                              input: ex.input ? String(ex.input) : undefined,
                              output: String(ex.output || ""),
                              note: ex.note ? String(ex.note) : undefined,
                            }))
                          : [],
                      assessmentPrompt: hasFullContent
                        ? String(m.assessmentPrompt)
                        : "",
                      isDraft: !hasFullContent,
                    };
                  })
                : [],
            }))
          : [],
        isCustom: true,
      };
    } else {
      newTrack = {
        id: trackId,
        title,
        subtitle,
        icon: body.icon || "layers",
        accentColor: body.accentColor || "violet",
        evaluatorSystemPrompt: `You are a strict Senior Mentor evaluating mastery in "${title}". Goal: ${goal}. Require 100% precision and zero gaps to pass. Respond in Spanish with exact technical terms.`,
        diagnosticQuestions: [
          {
            id: `${trackId}-diag-1`,
            levelCode: "Nivel 1",
            topic: "Fundamentos clave",
            prompt: `Explica los fundamentos esenciales de ${title} aplicados a: ${goal}`,
          },
          {
            id: `${trackId}-diag-2`,
            levelCode: "Nivel 2",
            topic: "Aplicación práctica",
            prompt: `Describe un caso práctico difícil en ${title}, qué decisiones tomarías y qué trade-offs existen.`,
          },
          {
            id: `${trackId}-diag-3`,
            levelCode: "Nivel 3",
            topic: "Criterio Senior & Edge Cases",
            prompt: `¿Cuáles son los 3 errores más costosos que cometen profesionales en ${title} y cómo los previenes?`,
          },
        ],
        levels: [
          {
            id: `${trackId}-lvl-1`,
            code: "Nivel 1",
            title: "Fundamentos y Criterio Base",
            description: goal,
            modules: [
              {
                id: `${trackId}-l1-m1`,
                title: `Fundamentos de ${title}`,
                subtitle: "Módulo base listo para generar con Gemini",
                cognitiveLevel: "Base",
                objectives: [
                  `Dominar los principios clave de ${title}`,
                  `Aplicar el criterio a ${goal}`,
                ],
                officialResources: [],
                theoryMarkdown: "",
                examples: [],
                assessmentPrompt: "",
                isDraft: true,
              },
              {
                id: `${trackId}-l1-m2`,
                title: `Casos Reales y Errores Comunes en ${title}`,
                subtitle: "Módulo práctico listo para generar con Gemini",
                cognitiveLevel: "Aplicado",
                objectives: [
                  "Detectar antipatrones y errores críticos",
                  "Justificar decisiones con rigor",
                ],
                officialResources: [],
                theoryMarkdown: "",
                examples: [],
                assessmentPrompt: "",
                isDraft: true,
              },
            ],
          },
          {
            id: `${trackId}-lvl-2`,
            code: "Nivel 2",
            title: "Dominio Avanzado",
            description: `Escenarios complejos y optimización en ${title}.`,
            modules: [
              {
                id: `${trackId}-l2-m1`,
                title: `Estrategia Avanzada y Trade-offs en ${title}`,
                subtitle: "Módulo avanzado listo para generar con Gemini",
                cognitiveLevel: "Avanzado",
                objectives: [
                  "Diseñar soluciones de alto nivel sin brechas",
                ],
                officialResources: [],
                theoryMarkdown: "",
                examples: [],
                assessmentPrompt: "",
                isDraft: true,
              },
            ],
          },
        ],
        isCustom: true,
      };
    }

    store.customTracks = [...store.customTracks, newTrack];
    const allTracks = getAllTracksFromStore(store);
    store.tracks[newTrack.id] = createDefaultTrackProgress(
      newTrack.id,
      allTracks
    );
    const saved = await writeProgressStore(store);

    return NextResponse.json({ track: newTrack, progress: saved });
  } catch (error) {
    console.error("[POST /api/tracks]", error);
    const message =
      error instanceof Error
        ? error.message
        : "No se pudo crear la nueva ruta.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
