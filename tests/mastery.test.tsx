import { describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import App from "@/App";
import {
  AUTOMATION_PROGRAM,
  BUILTIN_PLAYBOOKS,
  CAREER_ROADMAP_TASKS,
  CORNELL_SEED_NOTES,
  EXTERNAL_COURSES_CATALOG,
  LEADERSHIP_COMPETENCIES,
} from "@/content";
import { searchMasteryHub } from "@/lib/global-search";
import {
  AI_FOR_QA_PASSING_SCORE,
  aiForQaRoadmap,
  aiForQaTrack,
} from "@/tracks/ai-for-qa-roadmap";
import { LEARNING_TRACKS } from "@/tracks";
import {
  buildRemediationArtifacts,
  calculateWeightedScore,
} from "@/lib/track-evaluation";
import {
  buildHabitExportPayload,
  enforceMaxActiveBooks,
  mergeLegacyHabitBackup,
  parseLegacyHabitJson,
} from "@/lib/habit-import";
import {
  canActivateAnotherBook,
  createDefaultLearningState,
  loadLocalWorkspaceState,
  mergeLearningState,
} from "@/lib/mastery-repo";
import type { BookItem, ReadingRouteItem, ReadingSeedPayload } from "@/lib/types";

const readingSeed = JSON.parse(
  fs.readFileSync(
    path.resolve(process.cwd(), "public/data/reading-seed.json"),
    "utf8"
  )
) as ReadingSeedPayload;

const normalizedRoutes: ReadingRouteItem[] = readingSeed.routes.map(
  (r, index) => ({
    code: r.id,
    sortOrder: index + 1,
    title: r.titulo,
    area: r.area,
    reason: r.motivo,
    action: r.accion,
    moment: r.momento,
    languageNote: r.idioma,
    sourceNote: r.fuente,
    bookExternalId: r.bookId,
  })
);

describe("AI for QA · Evaluación estricta y remediación", () => {
  it("registra el roadmap como primer track activo con umbral de aprobación del 80%", () => {
    expect(LEARNING_TRACKS[0]).toBe(aiForQaTrack);
    expect(aiForQaRoadmap).toHaveLength(5);
    expect(aiForQaTrack.levels[0].modules).toHaveLength(5);
    expect(
      aiForQaTrack.levels[0].modules.every(
        (mod) => Array.isArray(mod.rubricCriteria) && mod.rubricCriteria.length === 3
      )
    ).toBe(true);
    expect(AI_FOR_QA_PASSING_SCORE).toBe(80);
  });

  it("calcula el puntaje ponderado y rechaza rúbricas incompletas", () => {
    const criteria = aiForQaRoadmap[0].rubricCriteria;
    expect(
      calculateWeightedScore(criteria, [
        { criterionId: criteria[0].id, score: 100 },
        { criterionId: criteria[1].id, score: 70 },
        { criterionId: criteria[2].id, score: 100 },
      ])
    ).toBe(90);
    expect(
      calculateWeightedScore(criteria, [
        { criterionId: criteria[0].id, score: 80 },
        { criterionId: criteria[1].id, score: 70 },
        { criterionId: criteria[2].id, score: 80 },
      ])
    ).toBe(77);
    expect(() =>
      calculateWeightedScore(criteria, [
        { criterionId: criteria[0].id, score: 100 },
        { criterionId: criteria[0].id, score: 100 },
        { criterionId: criteria[2].id, score: 100 },
      ])
    ).toThrow(/rúbrica/);
  });

  it("crea GapLogEntry y SrsCard con la primera fecha Leitner al reprobar", () => {
    const gap = {
      concept: "Recall",
      explanation: "No justificó el costo de falsos negativos.",
      correction: "Prioriza Recall para detectar la mayor cantidad de fraude.",
      flashcardFront: "¿Por qué priorizar Recall en alertas de fraude?",
      flashcardBack: "Reduce falsos negativos potencialmente costosos.",
    };
    const artifacts = buildRemediationArtifacts(
      "ai-for-qa-roadmap",
      "ai-qa-m1-nondeterministic",
      "Fundamentos de Testing IA",
      [gap],
      "Respuesta modelo",
      "Aclaración",
      new Date("2026-12-17T12:00:00.000Z")
    );

    expect(artifacts.gapLog).toHaveLength(1);
    expect(artifacts.gapLog[0]).toMatchObject({
      trackId: "ai-for-qa-roadmap",
      moduleId: "ai-qa-m1-nondeterministic",
      concept: "Recall",
      resolved: false,
      polishedResponse: "Respuesta modelo",
    });
    expect(artifacts.srsCards[0]).toMatchObject({
      concept: "Recall",
      front: gap.flashcardFront,
      back: gap.flashcardBack,
      box: 1,
      nextReviewAt: "2026-12-18",
      reviewCount: 0,
      lapses: 0,
    });
    expect(createDefaultLearningState().trackGapLog).toEqual([]);
    expect(createDefaultLearningState().trackSrsCards).toEqual([]);
  });
});

describe("Mastery Hub · Integridad de datos y deduplicación", () => {
  it("mantiene exactamente 8 módulos y 32 sesiones deduplicadas en el Programa de Automatización", () => {
    expect(AUTOMATION_PROGRAM.modules).toHaveLength(8);
    const sessions = AUTOMATION_PROGRAM.modules.flatMap((m) => m.sessions);
    expect(sessions).toHaveLength(32);
    expect(new Set(sessions.map((s) => s.id)).size).toBe(32);
  });

  it("mantiene las 5 competencias de liderazgo deduplicadas", () => {
    expect(LEADERSHIP_COMPETENCIES).toHaveLength(5);
    expect(new Set(LEADERSHIP_COMPETENCIES.map((c) => c.title)).size).toBe(5);
  });

  it("mantiene el catálogo maestro completo (1.140 entradas, 548 obras, 106 rutas, 3 libros de crianza y CR2 resuelto)", () => {
    expect(readingSeed.books).toHaveLength(1140);
    expect(readingSeed.works).toHaveLength(548);
    expect(readingSeed.routes).toHaveLength(106);

    const bookIdSet = new Set(readingSeed.books.map((b) => b.id));
    expect(bookIdSet.size).toBe(1140);

    const cr2 = normalizedRoutes.find((r) => r.code === "CR2");
    expect(cr2).toBeDefined();
    expect(cr2?.bookExternalId).toBe(
      "9a572c8fbd143c426b02a987334dd9b13281c82f44f332e3576916cbb074800f"
    );
    expect(bookIdSet.has(cr2!.bookExternalId)).toBe(true);

    for (const route of normalizedRoutes) {
      expect(bookIdSet.has(route.bookExternalId)).toBe(true);
    }

    const crianzaBooks = readingSeed.books.filter((b) =>
      b.tags.includes("crianza")
    );
    expect(crianzaBooks).toHaveLength(3);
  });

  it("conserva los 8 playbooks sanitizados, 22 tareas de carrera y 33 cursos externos", () => {
    expect(BUILTIN_PLAYBOOKS).toHaveLength(8);
    expect(CAREER_ROADMAP_TASKS).toHaveLength(22);
    expect(EXTERNAL_COURSES_CATALOG).toHaveLength(33);
    expect(CORNELL_SEED_NOTES).toHaveLength(1);
  });
});

describe("Mastery Hub · Auditoría de privacidad y no-ebooks", () => {
  it("no contiene nombres confidenciales de clientes de Seguimientos ni credenciales en los datos exportados", () => {
    const combined = JSON.stringify({
      AUTOMATION_PROGRAM,
      BUILTIN_PLAYBOOKS,
      CAREER_ROADMAP_TASKS,
      EXTERNAL_COURSES_CATALOG,
      LEADERSHIP_COMPETENCIES,
      CORNELL_SEED_NOTES,
    });

    const forbiddenPatterns = [
      /\bRimac\b/i,
      /\bTowerBank\b/i,
      /\bNutresa\b/i,
      /\bLeonisa\b/i,
      /\bArrocha\b/i,
      /\bDavivienda\b/i,
      /USER\s*[:=]/i,
      /PASS\s*[:=]/i,
      /\[INTERNAL\]/i,
    ];

    for (const pattern of forbiddenPatterns) {
      expect(combined).not.toMatch(pattern);
    }
  });

  it("no incluye ningún archivo binario de ebook (.epub, .pdf, .cbr, .cbz, .mobi) en el repositorio", () => {
    const forbiddenExt = new Set([".epub", ".pdf", ".cbr", ".cbz", ".mobi", ".azw3"]);
    const walk = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      const found: string[] = [];
      for (const entry of entries) {
        if (
          entry.name === "node_modules" ||
          entry.name === ".git" ||
          entry.name === "dist"
        ) {
          continue;
        }
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          found.push(...walk(full));
        } else if (forbiddenExt.has(path.extname(entry.name).toLowerCase())) {
          found.push(full);
        }
      }
      return found;
    };
    expect(walk(process.cwd())).toEqual([]);
  });
});

describe("Entre páginas · Regla de máx. 2 lecturas activas e importador JSON", () => {
  const sampleBooks: BookItem[] = readingSeed.books.slice(0, 5).map((b) => ({
    ...b,
    status: "Pendiente",
  }));

  it("impide activar un tercer libro simultáneamente", () => {
    const twoActive = sampleBooks.map((b, i) =>
      i < 2 ? { ...b, status: "Leyendo" } : b
    );
    expect(canActivateAnotherBook(twoActive, twoActive[2].id).allowed).toBe(
      false
    );
    expect(canActivateAnotherBook(twoActive, twoActive[0].id).allowed).toBe(
      true
    );

    const threeActive = sampleBooks.map((b, i) =>
      i < 3 ? { ...b, status: "Leyendo" } : b
    );
    const enforced = enforceMaxActiveBooks(threeActive);
    expect(enforced.books.filter((b) => b.status === "Leyendo")).toHaveLength(2);
    expect(enforced.demotedTitles).toHaveLength(1);
  });

  it("importa mi-habito-de-lectura.json de forma idempotente sin duplicar sesiones ni libros", () => {
    const rawJson = JSON.stringify({
      exportedAt: "2026-12-10T20:00:00Z",
      states: {
        [sampleBooks[0].id]: "Leyendo",
        [sampleBooks[1].id]: "Leyendo",
        [sampleBooks[2].id]: "Leyendo",
      },
      addedBooks: [
        {
          id: "manual-fisico-1",
          title: "Satanás (edición física)",
          author: "Mario Mendoza",
          area: "Disfrute",
          format: "Físico",
          status: "Leído",
          note: "Ejemplar en estantería",
        },
      ],
      sessions: [
        {
          id: "ses-1",
          bookId: sampleBooks[0].id,
          bookTitle: sampleBooks[0].title,
          date: "2026-12-09",
          minutes: 15,
          note: "Primer bloque",
        },
      ],
    });

    const parsed = parseLegacyHabitJson(rawJson);
    const first = mergeLegacyHabitBackup(sampleBooks, [], parsed);
    expect(first.summary.booksAdded).toBe(1);
    expect(first.summary.sessionsAdded).toBe(1);
    expect(first.summary.demotedActiveTitles).toHaveLength(1);
    expect(
      first.nextBooks.filter((b) => b.status === "Leyendo")
    ).toHaveLength(2);

    const second = mergeLegacyHabitBackup(
      first.nextBooks,
      first.nextSessions,
      parsed
    );
    expect(second.summary.booksAdded).toBe(0);
    expect(second.summary.sessionsAdded).toBe(0);
    expect(second.summary.sessionsSkippedAsDuplicate).toBe(1);
    expect(second.nextSessions).toHaveLength(1);

    const exported = buildHabitExportPayload(
      first.nextBooks,
      first.nextSessions
    );
    expect(exported.sessions).toHaveLength(1);
    expect(exported.addedBooks?.some((b) => b.id === "manual-fisico-1")).toBe(
      true
    );
  });
});

describe("Buscador global ⌘K · Resultados transversales", () => {
  const ctx = {
    books: readingSeed.books,
    works: readingSeed.works,
    routes: normalizedRoutes,
    playbooks: BUILTIN_PLAYBOOKS,
    cornellNotes: CORNELL_SEED_NOTES,
  };

  it("encuentra resultados en Aprender (Appium), Leer (crianza/Bushnell) y Cornell", () => {
    const appiumHits = searchMasteryHub("Appium", ctx);
    expect(appiumHits.some((h) => h.space === "learn")).toBe(true);

    const crianzaHits = searchMasteryHub("Disciplina sin lágrimas", ctx);
    expect(crianzaHits.some((h) => h.space === "read")).toBe(true);

    const cornellHits = searchMasteryHub("Walter Pauk", ctx);
    expect(cornellHits.some((h) => h.space === "cornell")).toBe(true);
  });
});

describe("Estándar Editorial de Estudio Minimalista · Ergonomía Desktop + iPhone", () => {
  it("carga tipografías editoriales, paleta WCAG 2.2 AA, tema Sepia/Dark y safe-area móvil", () => {
    const html = fs.readFileSync(
      path.resolve(process.cwd(), "index.html"),
      "utf8"
    );
    const css = fs.readFileSync(
      path.resolve(process.cwd(), "src/index.css"),
      "utf8"
    );

    expect(html).toContain("viewport-fit=cover");
    expect(html).toContain("Newsreader");
    expect(html).toContain("Inter");
    expect(html).toContain("JetBrains+Mono");

    // Paleta WCAG 2.2 AA + Sepia
    expect(css).toContain("#FBFBF9");
    expect(css).toContain("#F4ECD8");
    expect(css).toContain("#3730A3");
    expect(css).toContain("#0F766E");
    expect(css).toContain("#B45309");
    expect(css).toContain("#15803D");
    expect(css).toContain("env(safe-area-inset-top");
    expect(css).toContain("env(safe-area-inset-bottom");
    expect(css).toContain("min-height: 100dvh");
    expect(css).toContain("font-size: 16px");
    expect(css).toContain("max-width: 66ch");
  });

  it("renderiza 4 tabs (Hoy | Leer | Aprender | Notas), catálogo con máx. 2 badges, temas y Cornell ≤ 300 chars", async () => {
    window.localStorage.clear();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => readingSeed,
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<App />);

    // Starts on Hoy home
    await waitFor(() => {
      expect(screen.getByText(/Lecturas activas/)).toBeInTheDocument();
    });

    const mobileNav = screen.getByRole("navigation", {
      name: "Navegación principal móvil",
    });
    const mobileTabs = within(mobileNav).getAllByRole("button");
    expect(mobileTabs).toHaveLength(4);
    expect(mobileTabs.map((b) => b.textContent)).toEqual([
      "Hoy",
      "Leer",
      "Aprender",
      "Notas",
    ]);

    // Theme switching to Sepia updates data-theme
    fireEvent.click(screen.getByRole("button", { name: "Sepia" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("sepia");

    // Switch to Leer -> Catálogo
    fireEvent.click(within(mobileNav).getByText("Leer"));
    expect(screen.getByText("Hábito de lectura")).toBeInTheDocument();
    expect(screen.getByText("Importar JSON")).toBeInTheDocument();

    const catalogButtons = screen.getAllByText("Catálogo");
    fireEvent.click(catalogButtons[0]);
    expect(screen.getByText(/Entradas \(1140\)/)).toBeInTheDocument();
    expect(screen.getByText(/Obras \(548\)/)).toBeInTheDocument();

    // Every catalog card has at most 2 badges
    const catalogCards = screen.getAllByTestId("catalog-card");
    expect(catalogCards.length).toBeGreaterThan(0);
    for (const card of catalogCards.slice(0, 6)) {
      const badges = card.querySelectorAll("span.rounded-full");
      expect(badges.length).toBeLessThanOrEqual(2);
    }

    // Crianza filter preserves all 3 shared books
    fireEvent.click(screen.getByRole("button", { name: /Crianza \(3\)/ }));
    expect(screen.getByText("Disciplina sin lágrimas")).toBeInTheDocument();
    expect(screen.getByText("El cerebro del niño")).toBeInTheDocument();
    expect(screen.getByText("Duérmete, niño")).toBeInTheDocument();

    // Switch to Aprender (defaults to Rutas de Dominio)
    fireEvent.click(within(mobileNav).getByText("Aprender"));
    expect(screen.getByText("Rutas de Dominio")).toBeInTheDocument();

    // Switch to Notas Cornell and verify 300-char Summary limit + mobile tabs
    fireEvent.click(within(mobileNav).getByText("Notas"));
    expect(
      screen.getByDisplayValue(
        "Guía del Sistema Cornell (Walter Pauk) — Ejemplo Propaganda"
      )
    ).toBeInTheDocument();
    const summaryInput = screen.getByLabelText(/Summary/) as HTMLTextAreaElement;
    expect(summaryInput.maxLength).toBe(300);
    expect(
      screen.getByRole("tablist", { name: "Secciones de la nota Cornell" })
    ).toBeInTheDocument();

    vi.unstubAllGlobals();
  });

  it("hace merge de catálogo estático y progreso viejo en localStorage sin vaciar tracks ni cursos", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: async () => readingSeed,
      }))
    );

    const legacySaved = {
      books: [],
      works: [],
      routes: [],
      playbooks: [
        {
          id: "pb-custom-user",
          title: "Playbook personal",
          subtitle: "Guardado antes de nuevos tracks",
          category: "tooling",
          tags: ["personal"],
          contentMarkdown: "# Mi guía",
          commands: [],
          isCustom: true,
          updatedAt: "2026-12-01T00:00:00.000Z",
        },
      ],
      learning: {
        programCompletedSessions: ["m1-s1"],
        courseStatus: { [EXTERNAL_COURSES_CATALOG[0].id]: "done" },
        masteredTrackModules: {
          "istqb-path": ["istqb-ctfl-1"],
        },
      },
    };
    window.localStorage.setItem(
      "mastery_hub_unified_state_v2",
      JSON.stringify(legacySaved)
    );

    const hydrated = await loadLocalWorkspaceState();

    // Preserves saved progress & custom playbook
    expect(hydrated.learning.programCompletedSessions).toEqual(["m1-s1"]);
    expect(hydrated.learning.masteredTrackModules["istqb-path"]).toEqual([
      "istqb-ctfl-1",
    ]);
    expect(hydrated.learning.courseStatus[EXTERNAL_COURSES_CATALOG[0].id]).toBe(
      "done"
    );
    expect(hydrated.playbooks.some((pb) => pb.id === "pb-custom-user")).toBe(
      true
    );

    // Ensures static catalog items & new tracks are always present
    for (const track of LEARNING_TRACKS) {
      expect(Array.isArray(hydrated.learning.masteredTrackModules[track.id])).toBe(
        true
      );
    }
    expect(Object.keys(hydrated.learning.courseStatus).length).toBe(
      EXTERNAL_COURSES_CATALOG.length
    );
    expect(hydrated.playbooks.length).toBeGreaterThanOrEqual(
      BUILTIN_PLAYBOOKS.length + 1
    );
    expect(hydrated.books.length).toBe(readingSeed.books.length);
    expect(hydrated.routes.length).toBe(readingSeed.routes.length);

    // Defensive merge when nested fields are null/missing
    const defensivelyMerged = mergeLearningState({
      masteredTrackModules: undefined,
      courseStatus: undefined,
      trackGapLog: undefined,
      trackSrsCards: undefined,
    });
    expect(defensivelyMerged.masteredTrackModules["ai-for-qa-roadmap"]).toEqual(
      []
    );
    expect(defensivelyMerged.trackGapLog).toEqual([]);
    expect(defensivelyMerged.trackSrsCards).toEqual([]);

    window.localStorage.removeItem("mastery_hub_unified_state_v2");
    vi.unstubAllGlobals();
  });
});
