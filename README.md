# Mastery Hub — Aprender · Leer · Notas Cornell

Plataforma personal unificada que combina aprendizaje técnico/profesional, idiomas, liderazgo, biblioteca y hábito sostenible de lectura (**«Entre páginas»**) y un sistema transversal de **Notas Cornell**.

## Stack

- **Frontend:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + shadcn/ui + Lucide Icons + `vite-plugin-pwa`.
- **Ergonomía Desktop + iPhone:** `viewport-fit=cover`, `env(safe-area-inset-*)`, `min-h-dvh`, targets táctiles ≥ 44px, inputs ≥ 16px en móvil, sidebar en escritorio y bottom bar limpia en iPhone.
- **Backend / Sync:** Supabase (`hgzsqufpxoreazwwppjq`) con esquema dedicado `mastery`, RLS estricto sobre `auth.users` compartido, y vista de solo lectura `mastery.parenting_reading_view` para `Núcleo Familiar`.
- **Privacidad:** Nunca se suben archivos de ebooks (`.epub`, `.pdf`, `.cbr`, `.cbz`); permanecen locales en `/Volumes/Libros` / Calibre. Sin datos ni nombres de clientes.

## Espacios

1. **Aprender:** Programa Corporativo de Automatización QA (M1–M8, 32 sesiones), Plan de Formación Profesional (5 pilares, Sprint Express, 8 demos, 22 tareas, 26 cursos), 7 Rutas de Dominio, 6 Playbooks técnicos sanitizados, Idiomas (EN/DE/IT/PT) + Podcasts + Autodiálogo, y 5 Competencias de Liderazgo.
2. **Leer («Entre páginas»):** Máximo 2 lecturas activas simultáneas, sesiones de 15 min sin deuda por días perdidos, Catálogo Maestro (1.010 entradas / 422 obras), 14 rutas clave, Historia de Colombia y del mundo, Crianza (6 bloques + etiqueta `crianza`), Ideas rescatadas e importador/exportador `mi-habito-de-lectura.json`.
3. **Notas Cornell transversales:** Editor `Recall` / `Notes` / `Summary` vinculable a módulos de estudio o libros, conectado con el buscador global `⌘K`.

## Comandos

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```

## Variables de entorno (`.env.local`)

```env
VITE_SUPABASE_URL=https://hgzsqufpxoreazwwppjq.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```
