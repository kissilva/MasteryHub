# Mastery Hub

Plataforma web local en **Next.js (App Router) + TypeScript + Tailwind CSS** para aprendizaje personal modular con **dominio estricto al 100%**, **repaso espaciado automático (Leitner SRS)** y evaluación estructurada con **Google Gemini**.

## Puesta en marcha

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Crea tu archivo de variables de entorno a partir de `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   Agrega tu `GEMINI_API_KEY` (obtenida en Google AI Studio). Por defecto usa `gemini-2.5-flash`.
3. Inicia el servidor local:
   ```bash
   npm run dev
   ```
   Abre `http://localhost:3001`.

## Arquitectura Extensible

- **`/src/tracks/`**: Cada ruta de aprendizaje es un módulo TypeScript tipado que implementa `LearningTrack`. Para añadir una nueva ruta, crea un archivo en `/src/tracks/` y regístralo en `src/tracks/index.ts`.
- **Motor de Evaluación (`/api/evaluate`)**: Evalúa diagnósticos, módulos y remediaciones con `responseMimeType: "application/json"`, exigiendo `score === 100` y cero brechas para desbloquear el siguiente módulo.
- **Generación bajo demanda (`/api/generate-module`)**: Redacta teoría, ejemplos y reto práctico de módulos futuros del roadmap usando Gemini y los guarda localmente.
- **Persistencia local (`/api/progress`)**: Lee y escribe el estado aislado por Track en `/data/user-progress.json` (se crea automáticamente).
