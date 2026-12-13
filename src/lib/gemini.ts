import { GoogleGenAI } from "@google/genai";

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    throw new Error(
      "GEMINI_API_KEY no está configurada. Crea un archivo .env.local en la raíz con tu clave de Google AI Studio."
    );
  }
  return new GoogleGenAI({ apiKey });
}

export function getGeminiModelName(): string {
  return process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
}

export interface AudioInlineInput {
  base64Data: string;
  mimeType: string;
}

export async function generateStructuredJson<T>(params: {
  systemInstruction: string;
  userPrompt: string;
  audio?: AudioInlineInput | null;
  temperature?: number;
}): Promise<T> {
  const ai = getGeminiClient();
  const model = getGeminiModelName();

  const contents = params.audio
    ? [
        {
          role: "user" as const,
          parts: [
            { text: params.userPrompt },
            {
              inlineData: {
                mimeType: params.audio.mimeType,
                data: params.audio.base64Data,
              },
            },
          ],
        },
      ]
    : params.userPrompt;

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      systemInstruction: params.systemInstruction,
      responseMimeType: "application/json",
      temperature: params.temperature ?? 0.2,
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error("Gemini devolvió una respuesta vacía.");
  }

  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  return JSON.parse(cleaned) as T;
}
