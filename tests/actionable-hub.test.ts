import { describe, expect, it } from "vitest";
import { aiForQaRoadmap, aiForQaTrack } from "@/tracks/ai-for-qa-roadmap";
import { istqbCtflV4Roadmap } from "@/tracks/istqb-ctfl-v4-roadmap";
import { istqbPathTrack } from "@/tracks/istqb-path";
import { LEARNING_TRACKS } from "@/tracks";
import {
  ACTIVE_TRACK_IDS,
  isActiveTrack,
  MAX_ACTIVE_TRACKS,
  WEEKLY_ACTIONABLE_BUDGET,
} from "@/tracks/weekly-plans";
import {
  calculateActiveStreakDays,
  pickTenMinuteAction,
} from "@/lib/ten-minute-mode";
import {
  createDefaultLearningState,
  enqueueMapSrsCard,
  mergeLearningState,
} from "@/lib/mastery-repo";
import type { BookItem } from "@/lib/types";

const sampleBook: BookItem = {
  id: "book-1",
  title: "Designing Data-Intensive Applications",
  author: "Martin Kleppmann",
  area: "Arquitectura",
  format: "Kindle",
  category: "Técnico",
  reason: "Base de sistemas distribuidos",
  action: "Leer 15 min",
  status: "Leyendo",
  source: "Seed",
  priority: "Alta",
  filename: "",
  note: "",
  tags: [],
  isPhysical: false,
};

describe("Actionable Hub · Labs, Rúbricas 100%, Límite 2 Tracks y Modo 10 min", () => {
  it("todos los módulos de ai-for-qa-roadmap e istqb-ctfl-v4-roadmap tienen actionableLab (20-30 min) y rúbricas que suman 100%", () => {
    const allAudited = [...aiForQaRoadmap, ...istqbCtflV4Roadmap];
    expect(allAudited).toHaveLength(10);

    for (const mod of allAudited) {
      expect(mod.actionableLab).toBeDefined();
      expect(mod.actionableLab.title.trim().length).toBeGreaterThan(5);
      expect(mod.actionableLab.durationMinutes).toBeGreaterThanOrEqual(20);
      expect(mod.actionableLab.durationMinutes).toBeLessThanOrEqual(30);
      expect(mod.actionableLab.stack.length).toBeGreaterThanOrEqual(2);
      expect(mod.actionableLab.steps.length).toBeGreaterThanOrEqual(2);
      expect(mod.actionableLab.deliverable.trim().length).toBeGreaterThan(10);

      expect(mod.assessmentPrompt.trim().length).toBeGreaterThan(20);
      expect(mod.rubricCriteria).toHaveLength(3);
      const totalWeight = mod.rubricCriteria.reduce(
        (sum, c) => sum + c.weightPercent,
        0
      );
      expect(totalWeight).toBe(100);
    }

    // Propagado a los tracks renderizados en UI
    expect(
      aiForQaTrack.levels[0].modules.every((m) => Boolean(m.actionableLab))
    ).toBe(true);
    const istqbEvaluatedModules = istqbPathTrack.levels[0].modules.filter(
      (m) => Boolean(m.rubricCriteria)
    );
    expect(istqbEvaluatedModules.length).toBeGreaterThanOrEqual(6);
    expect(
      istqbEvaluatedModules.every((m) => Boolean(m.actionableLab))
    ).toBe(true);
  });

  it("Modo 10 min siempre devuelve una acción válida (SRS pendiente, drill inglés, entrevista o lectura)", () => {
    const todayIso = "2026-12-20";
    const emptyLearning = createDefaultLearningState();

    // Sin SRS ni libros: sigue devolviendo acción válida
    const emptyAction = pickTenMinuteAction({
      learning: emptyLearning,
      books: [],
      todayIso,
    });
    expect(emptyAction.durationMinutes).toBe(10);
    expect(emptyAction.title.length).toBeGreaterThan(5);

    // Con tarjetas SRS vencidas: prioriza hasta 5 tarjetas SRS
    const srsResult = enqueueMapSrsCard(
      [],
      {
        trackId: "english-progressive",
        mapId: "en-b2-daily-bug-triage",
        mapTitle: "Daily Standups",
        front: "Daily update prompt",
        back: "Daily update answer",
      },
      new Date("2026-12-18T12:00:00.000Z")
    );
    const srsAction = pickTenMinuteAction({
      learning: {
        ...emptyLearning,
        trackSrsCards: srsResult.cards,
      },
      books: [sampleBook],
      todayIso,
    });
    expect(srsAction.kind).toBe("srs");
    if (srsAction.kind === "srs") {
      expect(srsAction.cards).toHaveLength(1);
    }

    // Cada tipo explícito devuelve datos completos
    const drillAction = pickTenMinuteAction({
      learning: emptyLearning,
      books: [sampleBook],
      todayIso,
      preferredKind: "english-drill",
    });
    expect(drillAction.kind).toBe("english-drill");

    const interviewAction = pickTenMinuteAction({
      learning: emptyLearning,
      books: [sampleBook],
      todayIso,
      preferredKind: "interview-question",
    });
    expect(interviewAction.kind).toBe("interview-question");

    const readingAction = pickTenMinuteAction({
      learning: emptyLearning,
      books: [sampleBook],
      todayIso,
      preferredKind: "reading",
    });
    expect(readingAction.kind).toBe("reading");
  });

  it("respeta el límite estricto de máx. 2 tracks activos y persiste tenMinuteSessions sin deuda", () => {
    expect(ACTIVE_TRACK_IDS).toHaveLength(MAX_ACTIVE_TRACKS);
    expect(MAX_ACTIVE_TRACKS).toBe(2);
    const active = LEARNING_TRACKS.filter((t) => isActiveTrack(t.id));
    expect(active).toHaveLength(2);
    expect(WEEKLY_ACTIONABLE_BUDGET.length).toBeGreaterThanOrEqual(4);

    const sessions = [
      {
        id: "t1",
        date: "2026-12-20",
        kind: "english-drill" as const,
        title: "Drill",
        minutes: 10 as const,
      },
      {
        id: "t2",
        date: "2026-12-19",
        kind: "srs" as const,
        title: "SRS",
        minutes: 10 as const,
      },
    ];
    expect(calculateActiveStreakDays(sessions, "2026-12-20")).toBe(2);

    const hydrated = mergeLearningState({ tenMinuteSessions: sessions });
    expect(hydrated.tenMinuteSessions).toHaveLength(2);
    expect(mergeLearningState({}).tenMinuteSessions).toEqual([]);
  });
});
