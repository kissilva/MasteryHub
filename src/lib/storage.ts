import fs from "fs/promises";
import path from "path";
import { LEARNING_TRACKS, getAllTrackModules } from "@/tracks";
import { CORNELL_SEED_NOTES, EXTERNAL_COURSES_CATALOG } from "@/content";
import type {
  DailyActivity,
  HubProgressState,
  ItemStatus,
  LearningTrack,
  RoutineSettings,
  TrackProgress,
  UserProgressStore,
} from "@/types/learning";

const DATA_DIR = path.join(process.cwd(), "data");
const PROGRESS_FILE = path.join(DATA_DIR, "user-progress.json");

export function getTodayDateKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createDefaultRoutine(): RoutineSettings {
  return {
    dailyGoalMinutes: 25,
    dailySrsGoal: 10,
    dailyEvaluationsGoal: 1,
    preferredMode: "standard",
    streakDays: 0,
    longestStreak: 0,
    lastActiveDate: null,
    activityByDate: {},
  };
}

export function recordDailyActivity(
  routine: RoutineSettings,
  delta: { minutes?: number; srsReviewed?: number; evaluations?: number },
  now: Date = new Date()
): RoutineSettings {
  const todayKey = getTodayDateKey(now);
  const existing: DailyActivity = routine.activityByDate[todayKey] ?? {
    date: todayKey,
    minutes: 0,
    srsReviewed: 0,
    evaluations: 0,
  };

  const updatedToday: DailyActivity = {
    date: todayKey,
    minutes: existing.minutes + (delta.minutes ?? 0),
    srsReviewed: existing.srsReviewed + (delta.srsReviewed ?? 0),
    evaluations: existing.evaluations + (delta.evaluations ?? 0),
  };

  let streakDays = routine.streakDays;
  let longestStreak = routine.longestStreak;

  if (routine.lastActiveDate !== todayKey) {
    if (routine.lastActiveDate) {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = getTodayDateKey(yesterday);
      streakDays = routine.lastActiveDate === yesterdayKey ? streakDays + 1 : 1;
    } else {
      streakDays = 1;
    }
    longestStreak = Math.max(longestStreak, streakDays);
  }

  return {
    ...routine,
    streakDays,
    longestStreak,
    lastActiveDate: todayKey,
    activityByDate: {
      ...routine.activityByDate,
      [todayKey]: updatedToday,
    },
  };
}

export function createDefaultTrackProgress(
  trackId: string,
  allTracks: LearningTrack[] = LEARNING_TRACKS
): TrackProgress {
  const track = allTracks.find((t) => t.id === trackId);
  const firstModuleId = track
    ? getAllTrackModules(track)[0]?.module.id ?? null
    : null;

  return {
    trackId,
    estimatedLevel: null,
    diagnosticCompleted: false,
    diagnosticSummary: null,
    diagnosticScore: null,
    diagnosticLevelBreakdown: [],
    masteredModuleIds: [],
    unlockedModuleIds: firstModuleId ? [firstModuleId] : [],
    activeModuleId: firstModuleId,
    activeRemediation: null,
    srsCards: [],
    gapLog: [],
    attemptHistory: [],
    generatedModules: {},
    lastActivityAt: null,
  };
}

export function createDefaultHubState(): HubProgressState {
  const courseStatus: Record<string, ItemStatus> = {};
  for (const course of EXTERNAL_COURSES_CATALOG) {
    courseStatus[course.id] = course.defaultStatus;
  }

  return {
    programCompletedSessions: [],
    programCheckedItems: {},
    careerTaskStatus: {},
    demoProjectStatus: {},
    expressSprintChecked: {},
    courseStatus,
    customPlaybooks: [],
    languageHabits: {},
    languageMilestones: {},
    languageWeeklyChecks: {},
    languageMonthlyReflection: {
      monthLabel: new Date().toLocaleDateString("es-ES", {
        month: "long",
        year: "numeric",
      }),
      goal: "Consolidar listening B1–B2 y consistencia semanal",
      achieved: "",
      difficulties: "",
      nextFocus: "Speaking + shadowing diario",
    },
    podcastFavorites: [],
    leadershipCheckedItems: {},
    leadershipMonthlyThemeId: "comp-eq",
    leadershipReflections: [],
    cornellNotes: CORNELL_SEED_NOTES,
  };
}

export function createDefaultStore(): UserProgressStore {
  const tracks: Record<string, TrackProgress> = {};
  for (const track of LEARNING_TRACKS) {
    tracks[track.id] = createDefaultTrackProgress(track.id);
  }
  return {
    version: 3,
    updatedAt: new Date().toISOString(),
    routine: createDefaultRoutine(),
    customTracks: [],
    tracks,
    hub: createDefaultHubState(),
  };
}

export function getAllTracksFromStore(store: UserProgressStore): LearningTrack[] {
  return [...LEARNING_TRACKS, ...(store.customTracks ?? [])];
}

export function findTrackInStore(
  store: UserProgressStore,
  trackId: string
): LearningTrack | undefined {
  return getAllTracksFromStore(store).find((t) => t.id === trackId);
}

export function hydrateStore(raw: Partial<UserProgressStore>): UserProgressStore {
  const defaults = createDefaultStore();
  const customTracks = Array.isArray(raw.customTracks) ? raw.customTracks : [];
  const allTracks = [...LEARNING_TRACKS, ...customTracks];

  const mergedTracks: Record<string, TrackProgress> = {};
  for (const track of allTracks) {
    mergedTracks[track.id] = createDefaultTrackProgress(track.id, allTracks);
  }

  if (raw.tracks && typeof raw.tracks === "object") {
    for (const [trackId, saved] of Object.entries(raw.tracks)) {
      const base =
        mergedTracks[trackId] ?? createDefaultTrackProgress(trackId, allTracks);
      mergedTracks[trackId] = {
        ...base,
        ...saved,
        trackId,
        diagnosticScore:
          typeof saved?.diagnosticScore === "number"
            ? saved.diagnosticScore
            : null,
        diagnosticLevelBreakdown: Array.isArray(saved?.diagnosticLevelBreakdown)
          ? saved.diagnosticLevelBreakdown
          : [],
        masteredModuleIds: Array.isArray(saved?.masteredModuleIds)
          ? saved.masteredModuleIds
          : base.masteredModuleIds,
        unlockedModuleIds:
          Array.isArray(saved?.unlockedModuleIds) &&
          saved.unlockedModuleIds.length > 0
            ? saved.unlockedModuleIds
            : base.unlockedModuleIds,
        srsCards: Array.isArray(saved?.srsCards) ? saved.srsCards : [],
        gapLog: Array.isArray(saved?.gapLog) ? saved.gapLog : [],
        attemptHistory: Array.isArray(saved?.attemptHistory)
          ? saved.attemptHistory
          : [],
        generatedModules:
          saved?.generatedModules && typeof saved.generatedModules === "object"
            ? saved.generatedModules
            : {},
      };
    }
  }

  const defaultRoutine = defaults.routine;
  const routine: RoutineSettings = {
    ...defaultRoutine,
    ...(raw.routine ?? {}),
    activityByDate:
      raw.routine?.activityByDate &&
      typeof raw.routine.activityByDate === "object"
        ? raw.routine.activityByDate
        : {},
  };

  const defaultHub = defaults.hub;
  const rawHub = raw.hub && typeof raw.hub === "object" ? raw.hub : undefined;
  const hub: HubProgressState = {
    programCompletedSessions: Array.isArray(rawHub?.programCompletedSessions)
      ? rawHub.programCompletedSessions
      : defaultHub.programCompletedSessions,
    programCheckedItems:
      rawHub?.programCheckedItems &&
      typeof rawHub.programCheckedItems === "object"
        ? rawHub.programCheckedItems
        : defaultHub.programCheckedItems,
    careerTaskStatus:
      rawHub?.careerTaskStatus && typeof rawHub.careerTaskStatus === "object"
        ? rawHub.careerTaskStatus
        : defaultHub.careerTaskStatus,
    demoProjectStatus:
      rawHub?.demoProjectStatus && typeof rawHub.demoProjectStatus === "object"
        ? rawHub.demoProjectStatus
        : defaultHub.demoProjectStatus,
    expressSprintChecked:
      rawHub?.expressSprintChecked &&
      typeof rawHub.expressSprintChecked === "object"
        ? rawHub.expressSprintChecked
        : defaultHub.expressSprintChecked,
    courseStatus: {
      ...defaultHub.courseStatus,
      ...(rawHub?.courseStatus && typeof rawHub.courseStatus === "object"
        ? rawHub.courseStatus
        : {}),
    },
    customPlaybooks: Array.isArray(rawHub?.customPlaybooks)
      ? rawHub.customPlaybooks
      : defaultHub.customPlaybooks,
    languageHabits:
      rawHub?.languageHabits && typeof rawHub.languageHabits === "object"
        ? rawHub.languageHabits
        : defaultHub.languageHabits,
    languageMilestones:
      rawHub?.languageMilestones &&
      typeof rawHub.languageMilestones === "object"
        ? rawHub.languageMilestones
        : defaultHub.languageMilestones,
    languageWeeklyChecks:
      rawHub?.languageWeeklyChecks &&
      typeof rawHub.languageWeeklyChecks === "object"
        ? rawHub.languageWeeklyChecks
        : defaultHub.languageWeeklyChecks,
    languageMonthlyReflection: {
      ...defaultHub.languageMonthlyReflection,
      ...(rawHub?.languageMonthlyReflection &&
      typeof rawHub.languageMonthlyReflection === "object"
        ? rawHub.languageMonthlyReflection
        : {}),
    },
    podcastFavorites: Array.isArray(rawHub?.podcastFavorites)
      ? rawHub.podcastFavorites
      : defaultHub.podcastFavorites,
    leadershipCheckedItems:
      rawHub?.leadershipCheckedItems &&
      typeof rawHub.leadershipCheckedItems === "object"
        ? rawHub.leadershipCheckedItems
        : defaultHub.leadershipCheckedItems,
    leadershipMonthlyThemeId:
      typeof rawHub?.leadershipMonthlyThemeId === "string" &&
      rawHub.leadershipMonthlyThemeId
        ? rawHub.leadershipMonthlyThemeId
        : defaultHub.leadershipMonthlyThemeId,
    leadershipReflections: Array.isArray(rawHub?.leadershipReflections)
      ? rawHub.leadershipReflections
      : defaultHub.leadershipReflections,
    cornellNotes: Array.isArray(rawHub?.cornellNotes)
      ? rawHub.cornellNotes
      : defaultHub.cornellNotes,
  };

  return {
    version: 3,
    updatedAt: raw.updatedAt ?? new Date().toISOString(),
    routine,
    customTracks,
    tracks: mergedTracks,
    hub,
  };
}

export async function readProgressStore(): Promise<UserProgressStore> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const rawText = await fs.readFile(PROGRESS_FILE, "utf-8");
    const parsed = JSON.parse(rawText) as Partial<UserProgressStore>;
    return hydrateStore(parsed);
  } catch (error: unknown) {
    const isNotFound =
      error instanceof Error &&
      "code" in error &&
      (error as NodeJS.ErrnoException).code === "ENOENT";

    const fresh = createDefaultStore();
    if (isNotFound) {
      await writeProgressStore(fresh);
    }
    return fresh;
  }
}

export async function writeProgressStore(
  store: UserProgressStore
): Promise<UserProgressStore> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const nextStore: UserProgressStore = {
    ...store,
    version: 3,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(
    PROGRESS_FILE,
    JSON.stringify(nextStore, null, 2),
    "utf-8"
  );
  return nextStore;
}
