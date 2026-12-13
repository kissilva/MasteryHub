import assert from "node:assert/strict";
import test from "node:test";
import {
  AUTOMATION_PROGRAM,
  BUILTIN_PLAYBOOKS,
  CAREER_PILLARS,
  CAREER_PRIORITY_ORDER,
  CAREER_ROADMAP_TASKS,
  CORNELL_SEED_NOTES,
  DEMO_PROJECTS,
  EXPRESS_WEEK_SPRINT,
  EXTERNAL_COURSES_CATALOG,
  LANGUAGE_GUIDES,
  LEADERSHIP_COMPETENCIES,
  MULTILINGUAL_MILESTONES,
  MULTILINGUAL_WEEKLY_SCHEDULE,
  PODCAST_LIBRARY,
  SELF_TALK_PHASES,
} from "@/content";
import { hydrateStore } from "@/lib/storage";
import { buildGlobalSearchIndex, searchGlobalIndex } from "@/lib/search";
import { LEARNING_TRACKS } from "@/tracks";

test("Privacy audit: migrated content contains zero client names or credentials", () => {
  const serialized = JSON.stringify({
    AUTOMATION_PROGRAM,
    BUILTIN_PLAYBOOKS,
    CAREER_PILLARS,
    CAREER_PRIORITY_ORDER,
    CAREER_ROADMAP_TASKS,
    CORNELL_SEED_NOTES,
    DEMO_PROJECTS,
    EXPRESS_WEEK_SPRINT,
    EXTERNAL_COURSES_CATALOG,
    LANGUAGE_GUIDES,
    LEADERSHIP_COMPETENCIES,
    MULTILINGUAL_MILESTONES,
    MULTILINGUAL_WEEKLY_SCHEDULE,
    PODCAST_LIBRARY,
    SELF_TALK_PHASES,
  }).toLowerCase();

  const forbiddenTerms = [
    "rimac",
    "towerbank",
    "nutresa",
    "leonisa",
    "arrocha",
    "davivienda",
    "pepeganga",
    "btg",
    "argos",
    "hme center",
    "serenity2023",
    "andres1234",
    "edp7y",
    "asilval@",
    "mkissnew",
    "[internal]",
  ];

  for (const term of forbiddenTerms) {
    assert.equal(
      serialized.includes(term),
      false,
      `Forbidden sensitive term found in migrated content: ${term}`
    );
  }
});

test("Automation Program has 8 modules and 32 unique sessions", () => {
  assert.equal(AUTOMATION_PROGRAM.modules.length, 8);
  const sessions = AUTOMATION_PROGRAM.modules.flatMap((m) => m.sessions);
  assert.equal(sessions.length, 32);

  const sessionIds = new Set(sessions.map((s) => s.id));
  assert.equal(sessionIds.size, 32);
});

test("Deduplication audit: Leadership (5 sections) and Multilingual schedule (7 days, 4 languages)", () => {
  assert.equal(LEADERSHIP_COMPETENCIES.length, 5);
  assert.equal(MULTILINGUAL_WEEKLY_SCHEDULE.length, 7);
  assert.equal(LANGUAGE_GUIDES.length, 4);

  for (const comp of LEADERSHIP_COMPETENCIES) {
    assert.ok(comp.books.length >= 2);
    assert.ok(comp.tedTalks.length >= 1);
    for (const ted of comp.tedTalks) {
      assert.ok(ted.url?.startsWith("https://"));
    }
  }
});

test("Storage hydration migrates v1/v2 store to v3 without losing track progress", () => {
  const legacyV1 = {
    version: 1,
    updatedAt: "2026-12-01T21:14:06.525Z",
    tracks: {
      "english-progressive": {
        trackId: "english-progressive",
        estimatedLevel: "B1",
        diagnosticCompleted: true,
        diagnosticSummary: "Solid B1",
        diagnosticScore: 78,
        diagnosticLevelBreakdown: [],
        masteredModuleIds: ["eng-a2-1"],
        unlockedModuleIds: ["eng-a2-1", "eng-b1-1"],
        activeModuleId: "eng-b1-1",
        activeRemediation: null,
        srsCards: [],
        gapLog: [],
        attemptHistory: [],
        generatedModules: {},
        lastActivityAt: null,
      },
    },
  };

  const hydrated = hydrateStore(legacyV1);
  assert.equal(hydrated.version, 3);
  assert.equal(hydrated.tracks["english-progressive"].estimatedLevel, "B1");
  assert.deepEqual(hydrated.tracks["english-progressive"].masteredModuleIds, [
    "eng-a2-1",
  ]);
  assert.equal(hydrated.hub.cornellNotes.length, CORNELL_SEED_NOTES.length);
  assert.equal(hydrated.hub.courseStatus["course-kobiton-ai"], "done");
  assert.equal(hydrated.hub.courseStatus["course-opsecx-mas"], "in_progress");

  // Respects explicitly empty Cornell notes array
  const withEmptyNotes = hydrateStore({
    ...hydrated,
    hub: { ...hydrated.hub, cornellNotes: [] },
  });
  assert.equal(withEmptyNotes.hub.cornellNotes.length, 0);
});

test("Global search locates migrated playbooks, sessions, leadership, and Cornell notes", () => {
  const index = buildGlobalSearchIndex({
    tracks: LEARNING_TRACKS,
    customPlaybooks: [],
    cornellNotes: CORNELL_SEED_NOTES,
  });

  const relaxedCaps = searchGlobalIndex(index, "relaxed-caps");
  assert.equal(relaxedCaps[0]?.area, "playbooks");
  assert.equal(relaxedCaps[0]?.target?.entityId, "pb-appium-inspector");

  const mobsf = searchGlobalIndex(index, "get-pip.py");
  assert.equal(mobsf[0]?.target?.entityId, "pb-mobsf-python");

  const screenplay = searchGlobalIndex(index, "Screenplay Pattern");
  assert.ok(screenplay.some((r) => r.area === "programs"));

  const goleman = searchGlobalIndex(index, "Daniel Goleman");
  assert.ok(goleman.some((r) => r.area === "leadership"));

  const cornell = searchGlobalIndex(index, "Walter Pauk");
  assert.equal(cornell[0]?.area, "cornell");
});
