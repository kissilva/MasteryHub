import type {
  CornellLinkType,
  CornellNote,
  ItemStatus,
  LanguageMonthlyReflection,
  LeadershipReflection,
  GapLogEntry,
  PlaybookEntry,
  SrsCard,
  TrackCompetencyState,
} from "@/types/learning";
import type { EnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import type { TrackCompetency3dState } from "@/types/competency-3d";

export type AppSpace = "today" | "read" | "learn" | "cornell";

export type ReadingTheme = "light" | "sepia" | "dark";

export type LearnSection =
  | "programs"
  | "tracks"
  | "srs"
  | "playbooks"
  | "languages"
  | "leadership"
  | "philosophy";

export type ReadSection = "today" | "catalog" | "routes";

export const BOOK_STATUSES = [
  "Leyendo",
  "Pendiente",
  "Pausado",
  "Leído",
  "Por conseguir",
  "Por identificar",
  "Descartado",
] as const;

export type BookStatus = (typeof BOOK_STATUSES)[number] | (string & {});

export interface BookItem {
  id: string; // external_id in Supabase mastery.books
  title: string;
  author: string;
  area: string;
  format: string;
  category: string;
  reason: string;
  action: string;
  status: BookStatus;
  source: "digital" | "guardado" | "manual" | string;
  priority: string;
  filename: string;
  note: string;
  tags: string[];
  isPhysical: boolean;
  updatedAt?: string;
}

export interface WorkItem {
  id: string; // external_id in Supabase mastery.works
  title: string;
  author: string;
  area: string;
  contentType: string;
  langAvailable: string;
  langPreferred: string;
  edition: string;
  formats: string;
  fileCount: number;
  inCalibre: string;
  physicalConfirmed: string;
  bucket: string;
  category: string;
  status: string;
  priority: string;
  reason: string;
  action: string;
  tags: string[];
}

export interface ReadingRouteItem {
  code: string; // route_code (e.g. A1, A2, Q1, CR1...)
  sortOrder: number;
  title: string;
  area: string;
  reason: string;
  action: string;
  moment: string;
  languageNote: string;
  sourceNote: string;
  bookExternalId: string;
}

export interface ReadingSession {
  id: string;
  bookExternalId: string;
  bookTitle: string;
  date: string; // YYYY-MM-DD (column `day` in Supabase)
  minutes: number;
  note: string;
  createdAt?: string;
}

export interface RawSeedRoute {
  id: string;
  titulo: string;
  area: string;
  motivo: string;
  accion: string;
  momento: string;
  idioma: string;
  fuente: string;
  bookId: string;
}

export interface ReadingSeedPayload {
  updated: string;
  digitalCount: number;
  workCount: number;
  books: BookItem[];
  works: WorkItem[];
  routes: RawSeedRoute[];
}

export type TenMinuteActionKind =
  | "srs"
  | "english-drill"
  | "interview-question"
  | "reading";

export interface TenMinuteSession {
  id: string;
  date: string; // YYYY-MM-DD
  kind: TenMinuteActionKind;
  title: string;
  minutes: 10;
}

export interface LearningStateData {
  programCompletedSessions: string[];
  programCheckedItems: Record<string, boolean>;
  careerTaskStatus: Record<string, ItemStatus>;
  demoProjectStatus: Record<string, ItemStatus>;
  expressSprintChecked: Record<string, boolean>;
  courseStatus: Record<string, ItemStatus>;
  masteredTrackModules: Record<string, string[]>;
  activeTrackIds?: string[];
  guidedResourceTasks?: Record<string, boolean>;
  lessonQuizPassed?: Record<string, boolean>;
  bookTrackLinks?: Record<string, string>;
  englishImmersionTasks?: Record<string, boolean>;
  trackImmersionTasks?: Record<string, boolean>;
  interviewChecklist?: Record<string, boolean>;
  tenMinuteSessions?: TenMinuteSession[];
  trackGapLog?: GapLogEntry[];
  trackSrsCards?: SrsCard[];
  competencyStateByTrack?: Record<string, TrackCompetencyState>;
  competency3dByTrack?: Record<string, TrackCompetency3dState>;
  englishAdaptiveState?: EnglishAdaptiveState;
  languageHabits: Record<string, boolean>;
  languageMilestones: Record<string, boolean>;
  languageWeeklyChecks: Record<string, boolean>;
  languageMonthlyReflection: LanguageMonthlyReflection;
  podcastFavorites: string[];
  leadershipCheckedItems: Record<string, boolean>;
  leadershipMonthlyThemeId: string;
  leadershipReflections: LeadershipReflection[];
}

export interface MasteryWorkspaceState {
  books: BookItem[];
  works: WorkItem[];
  routes: ReadingRouteItem[];
  sessions: ReadingSession[];
  playbooks: PlaybookEntry[];
  cornellNotes: CornellNote[];
  learning: LearningStateData;
}

export interface LegacyHabitBackup {
  exportedAt?: string;
  sessions?: Array<{
    id?: string;
    bookId: string;
    bookTitle?: string;
    date: string;
    minutes: number;
    note?: string;
  }>;
  states?: Record<string, string>;
  addedBooks?: Array<{
    id?: string;
    title: string;
    author?: string;
    area?: string;
    format?: string;
    status?: string;
    note?: string;
    tags?: string[];
    isPhysical?: boolean;
  }>;
}

export interface HabitImportResult {
  nextBooks: BookItem[];
  nextSessions: ReadingSession[];
  summary: {
    statesUpdated: number;
    booksAdded: number;
    sessionsAdded: number;
    sessionsSkippedAsDuplicate: number;
    demotedActiveTitles: string[];
  };
}

export interface CornellDraftLink {
  linkType: CornellLinkType;
  linkId: string;
  linkLabel: string;
}

export type SyncMode = "supabase" | "local";
