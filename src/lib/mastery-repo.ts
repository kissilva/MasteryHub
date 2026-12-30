import type { User } from "@supabase/supabase-js";
import { BUILTIN_PLAYBOOKS } from "@/content/playbooks";
import { CORNELL_SEED_NOTES } from "@/content/cornell-seed";
import { EXTERNAL_COURSES_CATALOG } from "@/content/career-plan";
import { HABITO_SOSTENIBLE_GUIDE } from "@/content/reading-guides";
import { LEARNING_TRACKS } from "@/tracks";
import { createDefaultEnglishAdaptiveState } from "@/tracks/english-b2-c1-program";
import {
  LEITNER_INTERVALS_DAYS,
  type CornellNote,
  type ItemStatus,
  type PlaybookEntry,
  type SrsCard,
} from "@/types/learning";
import { createClientId } from "./utils";
import { getMasterySupabase } from "./supabase";
import type {
  BookItem,
  LearningStateData,
  MasteryWorkspaceState,
  RawSeedRoute,
  ReadingRouteItem,
  ReadingSeedPayload,
  ReadingSession,
  WorkItem,
} from "./types";

const LOCAL_STORAGE_KEY = "mastery_hub_unified_state_v2";

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeRecord<T>(
  defaults: Record<string, T>,
  saved: unknown
): Record<string, T> {
  if (!isPlainRecord(saved)) return { ...defaults };
  return {
    ...defaults,
    ...(saved as Record<string, T>),
  };
}

function mergeMasteredTrackModules(
  defaults: Record<string, string[]>,
  saved: unknown
): Record<string, string[]> {
  const merged: Record<string, string[]> = {};
  for (const [trackId, moduleIds] of Object.entries(defaults)) {
    merged[trackId] = [...moduleIds];
  }
  if (!isPlainRecord(saved)) return merged;

  for (const [trackId, value] of Object.entries(saved)) {
    if (Array.isArray(value)) {
      merged[trackId] = value.filter((id): id is string => typeof id === "string");
    }
  }
  return merged;
}

function mergeCatalogByKey<T>(
  staticItems: T[],
  savedItems: T[] | undefined | null,
  getKey: (item: T) => string
): T[] {
  if (!Array.isArray(savedItems) || savedItems.length === 0) {
    return staticItems;
  }
  const seenKeys = new Set(savedItems.map(getKey));
  const missingStatic = staticItems.filter((item) => !seenKeys.has(getKey(item)));
  return missingStatic.length > 0 ? [...savedItems, ...missingStatic] : savedItems;
}

export function createDefaultLearningState(): LearningStateData {
  const courseStatus: Record<string, ItemStatus> = {};
  for (const course of EXTERNAL_COURSES_CATALOG) {
    courseStatus[course.id] = course.defaultStatus;
  }

  const masteredTrackModules: Record<string, string[]> = {};
  for (const track of LEARNING_TRACKS) {
    masteredTrackModules[track.id] = [];
  }

  return {
    programCompletedSessions: [],
    programCheckedItems: {},
    careerTaskStatus: {},
    demoProjectStatus: {},
    expressSprintChecked: {},
    courseStatus,
    masteredTrackModules,
    activeTrackIds: ["ai-for-qa-roadmap", "english-progressive"],
    guidedResourceTasks: {},
    lessonQuizPassed: {},
    bookTrackLinks: {},
    englishImmersionTasks: {},
    trackImmersionTasks: {},
    interviewChecklist: {},
    tenMinuteSessions: [],
    trackGapLog: [],
    trackSrsCards: [],
    competencyStateByTrack: {},
    competency3dByTrack: {},
    englishAdaptiveState: createDefaultEnglishAdaptiveState(),
    languageHabits: {},
    languageMilestones: {},
    languageWeeklyChecks: {},
    languageMonthlyReflection: {
      monthLabel: new Date().toISOString().slice(0, 7),
      goal: "",
      achieved: "",
      difficulties: "",
      nextFocus: "",
    },
    podcastFavorites: [],
    leadershipCheckedItems: {},
    leadershipMonthlyThemeId: "comp-eq",
    leadershipReflections: [],
  };
}

export function mergeLearningState(
  saved?: Partial<LearningStateData> | null
): LearningStateData {
  const defaults = createDefaultLearningState();
  if (!isPlainRecord(saved)) return defaults;

  return {
    programCompletedSessions: Array.isArray(saved.programCompletedSessions)
      ? saved.programCompletedSessions
      : defaults.programCompletedSessions,
    programCheckedItems: mergeRecord(
      defaults.programCheckedItems,
      saved.programCheckedItems
    ),
    careerTaskStatus: mergeRecord(
      defaults.careerTaskStatus,
      saved.careerTaskStatus
    ),
    demoProjectStatus: mergeRecord(
      defaults.demoProjectStatus,
      saved.demoProjectStatus
    ),
    expressSprintChecked: mergeRecord(
      defaults.expressSprintChecked,
      saved.expressSprintChecked
    ),
    courseStatus: mergeRecord(defaults.courseStatus, saved.courseStatus),
    masteredTrackModules: mergeMasteredTrackModules(
      defaults.masteredTrackModules,
      saved.masteredTrackModules
    ),
    activeTrackIds:
      Array.isArray(saved.activeTrackIds) && saved.activeTrackIds.length > 0
        ? saved.activeTrackIds
            .filter((id): id is string => typeof id === "string")
            .slice(0, 2)
        : defaults.activeTrackIds,
    guidedResourceTasks: mergeRecord(
      defaults.guidedResourceTasks ?? {},
      saved.guidedResourceTasks
    ),
    lessonQuizPassed: mergeRecord(
      defaults.lessonQuizPassed ?? {},
      saved.lessonQuizPassed
    ),
    bookTrackLinks: mergeRecord(
      defaults.bookTrackLinks ?? {},
      saved.bookTrackLinks
    ),
    englishImmersionTasks: mergeRecord(
      defaults.englishImmersionTasks ?? {},
      saved.englishImmersionTasks
    ),
    trackImmersionTasks: mergeRecord(
      defaults.trackImmersionTasks ?? {},
      saved.trackImmersionTasks
    ),
    interviewChecklist: mergeRecord(
      defaults.interviewChecklist ?? {},
      saved.interviewChecklist
    ),
    tenMinuteSessions: Array.isArray(saved.tenMinuteSessions)
      ? saved.tenMinuteSessions
      : defaults.tenMinuteSessions,
    trackGapLog: Array.isArray(saved.trackGapLog)
      ? saved.trackGapLog
      : defaults.trackGapLog,
    trackSrsCards: Array.isArray(saved.trackSrsCards)
      ? saved.trackSrsCards
      : defaults.trackSrsCards,
    competencyStateByTrack: mergeRecord(
      defaults.competencyStateByTrack ?? {},
      saved.competencyStateByTrack
    ),
    competency3dByTrack: mergeRecord(
      defaults.competency3dByTrack ?? {},
      saved.competency3dByTrack
    ),
    englishAdaptiveState: isPlainRecord(saved.englishAdaptiveState)
      ? {
          ...createDefaultEnglishAdaptiveState(),
          ...saved.englishAdaptiveState,
          skills: mergeRecord(
            createDefaultEnglishAdaptiveState().skills,
            saved.englishAdaptiveState.skills
          ),
          recurringErrors: mergeRecord(
            {},
            saved.englishAdaptiveState.recurringErrors
          ),
        }
      : createDefaultEnglishAdaptiveState(),
    languageHabits: mergeRecord(defaults.languageHabits, saved.languageHabits),
    languageMilestones: mergeRecord(
      defaults.languageMilestones,
      saved.languageMilestones
    ),
    languageWeeklyChecks: mergeRecord(
      defaults.languageWeeklyChecks,
      saved.languageWeeklyChecks
    ),
    languageMonthlyReflection: isPlainRecord(saved.languageMonthlyReflection)
      ? {
          ...defaults.languageMonthlyReflection,
          ...saved.languageMonthlyReflection,
        }
      : defaults.languageMonthlyReflection,
    podcastFavorites: Array.isArray(saved.podcastFavorites)
      ? saved.podcastFavorites
      : defaults.podcastFavorites,
    leadershipCheckedItems: mergeRecord(
      defaults.leadershipCheckedItems,
      saved.leadershipCheckedItems
    ),
    leadershipMonthlyThemeId:
      typeof saved.leadershipMonthlyThemeId === "string" &&
      saved.leadershipMonthlyThemeId.trim().length > 0
        ? saved.leadershipMonthlyThemeId
        : defaults.leadershipMonthlyThemeId,
    leadershipReflections: Array.isArray(saved.leadershipReflections)
      ? saved.leadershipReflections
      : defaults.leadershipReflections,
  };
}

function normalizeSeedRoutes(routes: RawSeedRoute[]): ReadingRouteItem[] {
  return routes.map((route, index) => ({
    code: route.id,
    sortOrder: index + 1,
    title: route.titulo,
    area: route.area,
    reason: route.motivo,
    action: route.accion,
    moment: route.momento,
    languageNote: route.idioma,
    sourceNote: route.fuente,
    bookExternalId: route.bookId,
  }));
}

let cachedSeedPromise: Promise<ReadingSeedPayload> | null = null;

export async function loadReadingSeed(): Promise<ReadingSeedPayload> {
  if (!cachedSeedPromise) {
    cachedSeedPromise = fetch("/data/reading-seed.json").then(async (res) => {
      if (!res.ok) {
        throw new Error(`No se pudo cargar /data/reading-seed.json (${res.status})`);
      }
      return (await res.json()) as ReadingSeedPayload;
    });
  }
  return cachedSeedPromise;
}

export async function createSeedWorkspaceState(): Promise<MasteryWorkspaceState> {
  const seed = await loadReadingSeed();
  return {
    books: seed.books.map((book) => ({ ...book })),
    works: seed.works.map((work) => ({ ...work })),
    routes: normalizeSeedRoutes(seed.routes),
    sessions: [],
    playbooks: BUILTIN_PLAYBOOKS.map((pb) => ({ ...pb })),
    cornellNotes: CORNELL_SEED_NOTES.map((note) => ({ ...note })),
    learning: createDefaultLearningState(),
  };
}

export async function loadLocalWorkspaceState(): Promise<MasteryWorkspaceState> {
  const fallback = await createSeedWorkspaceState();
  if (typeof window === "undefined") return fallback;

  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<MasteryWorkspaceState>;

    return {
      books: mergeCatalogByKey(fallback.books, parsed.books, (b) => b.id),
      works: mergeCatalogByKey(fallback.works, parsed.works, (w) => w.id),
      routes: mergeCatalogByKey(fallback.routes, parsed.routes, (r) => r.code),
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      playbooks: mergeCatalogByKey(
        fallback.playbooks,
        parsed.playbooks,
        (pb) => pb.id
      ),
      cornellNotes:
        Array.isArray(parsed.cornellNotes) && parsed.cornellNotes.length > 0
          ? parsed.cornellNotes
          : fallback.cornellNotes,
      learning: mergeLearningState(parsed.learning),
    };
  } catch {
    return fallback;
  }
}

export function saveLocalWorkspaceState(state: MasteryWorkspaceState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded — ignore gracefully
  }
}

// --- Supabase Mapping Helpers ---

interface DbBookRow {
  external_id: string;
  title: string;
  author: string;
  area: string;
  format: string;
  category: string;
  reason: string;
  action: string;
  status: string;
  source: string;
  priority: string;
  filename: string;
  note: string;
  tags: string[] | null;
  is_physical: boolean;
  updated_at: string;
}

interface DbWorkRow {
  external_id: string;
  title: string;
  author: string;
  area: string;
  content_type: string;
  lang_available: string;
  lang_preferred: string;
  edition: string;
  formats: string;
  file_count: number;
  in_calibre: string;
  physical_confirmed: string;
  bucket: string;
  category: string;
  status: string;
  priority: string;
  reason: string;
  action: string;
  tags: string[] | null;
}

interface DbRouteRow {
  route_code: string;
  sort_order: number;
  title: string;
  area: string;
  reason: string;
  action: string;
  moment: string;
  language_note: string;
  source_note: string;
  book_external_id: string;
}

interface DbSessionRow {
  id: string;
  book_external_id: string;
  day: string;
  minutes: number;
  note: string;
  created_at: string;
}

interface DbPlaybookRow {
  slug: string;
  title: string;
  subtitle: string;
  category: PlaybookEntry["category"];
  tags: string[] | null;
  content_markdown: string;
  commands: PlaybookEntry["commands"] | null;
  links: PlaybookEntry["links"] | null;
  is_custom: boolean;
  updated_at: string;
}

interface DbCornellRow {
  external_id: string;
  title: string;
  note_date: string;
  tags: string[] | null;
  recall: string;
  notes: string;
  summary: string;
  link_type: CornellNote["linkType"];
  link_id: string | null;
  link_label: string | null;
  created_at: string;
  updated_at: string;
}

async function fetchAllBooksFromSupabase(): Promise<BookItem[]> {
  const supabase = getMasterySupabase();
  if (!supabase) return [];

  const pageSize = 1000;
  let offset = 0;
  const allRows: DbBookRow[] = [];

  while (true) {
    const { data, error } = await supabase
      .from("books")
      .select(
        "external_id,title,author,area,format,category,reason,action,status,source,priority,filename,note,tags,is_physical,updated_at"
      )
      .order("title", { ascending: true })
      .range(offset, offset + pageSize - 1);

    if (error) throw error;
    const rows = (data ?? []) as unknown as DbBookRow[];
    allRows.push(...rows);
    if (rows.length < pageSize) break;
    offset += pageSize;
  }

  return allRows.map((row) => ({
    id: row.external_id,
    title: row.title,
    author: row.author,
    area: row.area,
    format: row.format,
    category: row.category,
    reason: row.reason,
    action: row.action,
    status: row.status,
    source: row.source,
    priority: row.priority,
    filename: row.filename,
    note: row.note,
    tags: row.tags ?? [],
    isPhysical: Boolean(row.is_physical),
    updatedAt: row.updated_at,
  }));
}

export async function loadSupabaseWorkspaceState(): Promise<MasteryWorkspaceState> {
  const supabase = getMasterySupabase();
  if (!supabase) {
    return loadLocalWorkspaceState();
  }

  const [
    books,
    worksRes,
    routesRes,
    sessionsRes,
    playbooksRes,
    cornellRes,
    learningRes,
  ] = await Promise.all([
    fetchAllBooksFromSupabase(),
    supabase
      .from("works")
      .select(
        "external_id,title,author,area,content_type,lang_available,lang_preferred,edition,formats,file_count,in_calibre,physical_confirmed,bucket,category,status,priority,reason,action,tags"
      )
      .order("title", { ascending: true }),
    supabase
      .from("reading_routes")
      .select(
        "route_code,sort_order,title,area,reason,action,moment,language_note,source_note,book_external_id"
      )
      .order("sort_order", { ascending: true }),
    supabase
      .from("reading_sessions")
      .select("id,book_external_id,day,minutes,note,created_at")
      .order("day", { ascending: false }),
    supabase
      .from("playbooks")
      .select(
        "slug,title,subtitle,category,tags,content_markdown,commands,links,is_custom,updated_at"
      )
      .order("title", { ascending: true }),
    supabase
      .from("cornell_notes")
      .select(
        "external_id,title,note_date,tags,recall,notes,summary,link_type,link_id,link_label,created_at,updated_at"
      )
      .order("updated_at", { ascending: false }),
    supabase.from("learning_state").select("state").maybeSingle(),
  ]);

  if (worksRes.error) throw worksRes.error;
  if (routesRes.error) throw routesRes.error;
  if (sessionsRes.error) throw sessionsRes.error;
  if (playbooksRes.error) throw playbooksRes.error;
  if (cornellRes.error) throw cornellRes.error;
  if (learningRes.error) throw learningRes.error;

  const fallback = await createSeedWorkspaceState();
  const resolvedBooks = books.length > 0 ? books : fallback.books;
  const bookTitleById = new Map(resolvedBooks.map((b) => [b.id, b.title]));

  const worksRows = (worksRes.data ?? []) as unknown as DbWorkRow[];
  const works: WorkItem[] =
    worksRows.length > 0
      ? worksRows.map((row) => ({
          id: row.external_id,
          title: row.title,
          author: row.author,
          area: row.area,
          contentType: row.content_type,
          langAvailable: row.lang_available,
          langPreferred: row.lang_preferred,
          edition: row.edition,
          formats: row.formats,
          fileCount: row.file_count,
          inCalibre: row.in_calibre,
          physicalConfirmed: row.physical_confirmed,
          bucket: row.bucket,
          category: row.category,
          status: row.status,
          priority: row.priority,
          reason: row.reason,
          action: row.action,
          tags: row.tags ?? [],
        }))
      : fallback.works;

  const routeRows = (routesRes.data ?? []) as unknown as DbRouteRow[];
  const routes: ReadingRouteItem[] =
    routeRows.length > 0
      ? routeRows.map((row) => ({
          code: row.route_code,
          sortOrder: row.sort_order,
          title: row.title,
          area: row.area,
          reason: row.reason,
          action: row.action,
          moment: row.moment,
          languageNote: row.language_note,
          sourceNote: row.source_note,
          bookExternalId: row.book_external_id,
        }))
      : fallback.routes;

  const sessionRows = (sessionsRes.data ?? []) as unknown as DbSessionRow[];
  const sessions: ReadingSession[] = sessionRows.map((row) => ({
    id: row.id,
    bookExternalId: row.book_external_id,
    bookTitle: bookTitleById.get(row.book_external_id) ?? "Lectura registrada",
    date: row.day,
    minutes: row.minutes,
    note: row.note ?? "",
    createdAt: row.created_at,
  }));

  const playbookRows = (playbooksRes.data ?? []) as unknown as DbPlaybookRow[];
  const playbooks: PlaybookEntry[] =
    playbookRows.length > 0
      ? playbookRows.map((row) => ({
          id: row.slug,
          title: row.title,
          subtitle: row.subtitle,
          category: row.category,
          tags: row.tags ?? [],
          contentMarkdown: row.content_markdown,
          commands: row.commands ?? [],
          links: row.links ?? [],
          isCustom: row.is_custom,
          updatedAt: row.updated_at,
        }))
      : fallback.playbooks;

  const cornellRows = (cornellRes.data ?? []) as unknown as DbCornellRow[];
  const cornellNotes: CornellNote[] =
    cornellRows.length > 0
      ? cornellRows.map((row) => ({
          id: row.external_id,
          title: row.title,
          date: row.note_date,
          tags: row.tags ?? [],
          recall: row.recall,
          notes: row.notes,
          summary: row.summary,
          linkType: row.link_type,
          linkId: row.link_id ?? undefined,
          linkLabel: row.link_label ?? undefined,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        }))
      : fallback.cornellNotes;

  const remoteState = (
    learningRes.data as unknown as { state?: Partial<LearningStateData> } | null
  )?.state;
  const learning: LearningStateData = mergeLearningState(remoteState);

  return {
    books: mergeCatalogByKey(fallback.books, resolvedBooks, (b) => b.id),
    works: mergeCatalogByKey(fallback.works, works, (w) => w.id),
    routes: mergeCatalogByKey(fallback.routes, routes, (r) => r.code),
    sessions,
    playbooks: mergeCatalogByKey(fallback.playbooks, playbooks, (pb) => pb.id),
    cornellNotes,
    learning,
  };
}

// --- Cloud Mutation Helpers (no-op gracefully when unauthenticated/local) ---

export async function upsertBookToSupabase(
  user: User | null,
  book: BookItem
): Promise<void> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return;

  const { error } = await supabase.from("books").upsert(
    {
      user_id: user.id,
      external_id: book.id,
      title: book.title,
      author: book.author,
      area: book.area,
      format: book.format,
      category: book.category,
      reason: book.reason,
      action: book.action,
      status: book.status,
      source: book.source,
      priority: book.priority,
      filename: book.filename,
      note: book.note,
      tags: book.tags,
      is_physical: book.isPhysical,
      updated_at: new Date().toISOString(),
    } as never,
    { onConflict: "user_id,external_id" }
  );

  if (error) throw error;
}

export async function insertSessionToSupabase(
  user: User | null,
  session: ReadingSession
): Promise<string | null> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return null;

  const { data, error } = await supabase
    .from("reading_sessions")
    .insert({
      user_id: user.id,
      book_external_id: session.bookExternalId,
      day: session.date,
      minutes: session.minutes,
      note: session.note,
    } as never)
    .select("id")
    .single();

  if (error) throw error;
  return (data as unknown as { id: string } | null)?.id ?? null;
}

export async function deleteSessionFromSupabase(
  user: User | null,
  sessionId: string
): Promise<void> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return;
  const { error } = await supabase
    .from("reading_sessions")
    .delete()
    .eq("id", sessionId);
  if (error) throw error;
}

export async function upsertPlaybookToSupabase(
  user: User | null,
  playbook: PlaybookEntry
): Promise<void> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return;

  const { error } = await supabase.from("playbooks").upsert(
    {
      user_id: user.id,
      slug: playbook.id,
      title: playbook.title,
      subtitle: playbook.subtitle,
      category: playbook.category,
      tags: playbook.tags,
      content_markdown: playbook.contentMarkdown,
      commands: playbook.commands ?? [],
      links: playbook.links ?? [],
      is_custom: Boolean(playbook.isCustom),
      updated_at: new Date().toISOString(),
    } as never,
    { onConflict: "user_id,slug" }
  );
  if (error) throw error;
}

export async function upsertCornellNoteToSupabase(
  user: User | null,
  note: CornellNote
): Promise<void> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return;

  const { error } = await supabase.from("cornell_notes").upsert(
    {
      user_id: user.id,
      external_id: note.id,
      title: note.title,
      note_date: note.date,
      tags: note.tags,
      recall: note.recall,
      notes: note.notes,
      summary: note.summary,
      link_type: note.linkType,
      link_id: note.linkId ?? null,
      link_label: note.linkLabel ?? null,
      updated_at: new Date().toISOString(),
    } as never,
    { onConflict: "user_id,external_id" }
  );
  if (error) throw error;
}

export async function deleteCornellNoteFromSupabase(
  user: User | null,
  externalId: string
): Promise<void> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return;

  const { error } = await supabase
    .from("cornell_notes")
    .delete()
    .eq("external_id", externalId);
  if (error) throw error;
}

export async function saveLearningStateToSupabase(
  user: User | null,
  learning: LearningStateData
): Promise<void> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) return;

  const { error } = await supabase.from("learning_state").upsert(
    {
      user_id: user.id,
      state: learning,
      updated_at: new Date().toISOString(),
    } as never,
    { onConflict: "user_id" }
  );
  if (error) throw error;
}

export interface MapSrsCardInput {
  trackId: string;
  mapId: string;
  mapTitle?: string;
  front: string;
  back: string;
}

function normalizeSrsKey(value: string): string {
  return value.trim().toLowerCase();
}

export function hasMatchingMapSrsCard(
  existingCards: readonly SrsCard[] | undefined,
  payload: Pick<MapSrsCardInput, "trackId" | "mapId" | "front">
): boolean {
  if (!Array.isArray(existingCards) || existingCards.length === 0) return false;
  const normalizedFront = normalizeSrsKey(payload.front);
  return existingCards.some(
    (card) =>
      (card.trackId === payload.trackId && card.moduleId === payload.mapId) ||
      normalizeSrsKey(card.front) === normalizedFront
  );
}

export function enqueueMapSrsCard(
  existingCards: readonly SrsCard[] | undefined,
  payload: MapSrsCardInput,
  now = new Date()
): { cards: SrsCard[]; added: boolean; card: SrsCard } {
  const current = Array.isArray(existingCards) ? [...existingCards] : [];
  const normalizedFront = normalizeSrsKey(payload.front);
  const duplicate = current.find(
    (card) =>
      (card.trackId === payload.trackId && card.moduleId === payload.mapId) ||
      normalizeSrsKey(card.front) === normalizedFront
  );

  if (duplicate) {
    return { cards: current, added: false, card: duplicate };
  }

  const createdAt = now.toISOString();
  const nextReviewDate = new Date(now);
  nextReviewDate.setUTCDate(
    nextReviewDate.getUTCDate() + LEITNER_INTERVALS_DAYS[0]
  );

  const card: SrsCard = {
    id: createClientId("srs"),
    trackId: payload.trackId,
    moduleId: payload.mapId,
    moduleTitle: payload.mapTitle?.trim() || payload.mapId,
    concept: payload.mapTitle?.trim() || payload.mapId,
    front: payload.front.trim(),
    back: payload.back.trim(),
    box: 1,
    nextReviewAt: nextReviewDate.toISOString().slice(0, 10),
    lastReviewedAt: null,
    createdAt,
    reviewCount: 0,
    lapses: 0,
  };

  return {
    cards: [...current, card],
    added: true,
    card,
  };
}

export function reviewSrsCard(
  existingCards: readonly SrsCard[] | undefined,
  cardId: string,
  remembered: boolean,
  now = new Date()
): SrsCard[] {
  const current = Array.isArray(existingCards) ? existingCards : [];
  const reviewedAt = now.toISOString();

  return current.map((card) => {
    if (card.id !== cardId) return card;
    const nextBox = (
      remembered ? Math.min(5, card.box + 1) : 1
    ) as 1 | 2 | 3 | 4 | 5;
    const intervalDays = LEITNER_INTERVALS_DAYS[nextBox - 1];
    const nextDate = new Date(now);
    nextDate.setUTCDate(nextDate.getUTCDate() + intervalDays);

    return {
      ...card,
      box: nextBox,
      nextReviewAt: nextDate.toISOString().slice(0, 10),
      lastReviewedAt: reviewedAt,
      reviewCount: card.reviewCount + 1,
      lapses: remembered ? card.lapses : card.lapses + 1,
    };
  });
}

export async function syncCatalogSeedToSupabase(
  user: User | null,
  state: MasteryWorkspaceState
): Promise<{ booksSynced: number; routesSynced: number; playbooksSynced: number }> {
  const supabase = getMasterySupabase();
  if (!supabase || !user) {
    throw new Error("Inicia sesión en Supabase para sincronizar el catálogo.");
  }

  const nowIso = new Date().toISOString();
  const CHUNK_SIZE = 150;

  for (let i = 0; i < state.books.length; i += CHUNK_SIZE) {
    const chunk = state.books.slice(i, i + CHUNK_SIZE).map((book) => ({
      user_id: user.id,
      external_id: book.id,
      title: book.title,
      author: book.author,
      area: book.area,
      format: book.format,
      category: book.category,
      reason: book.reason,
      action: book.action,
      status: book.status,
      source: book.source,
      priority: book.priority,
      filename: book.filename,
      note: book.note,
      tags: book.tags,
      is_physical: book.isPhysical,
      updated_at: book.updatedAt ?? nowIso,
    }));
    const { error } = await supabase
      .from("books")
      .upsert(chunk as never, { onConflict: "user_id,external_id" });
    if (error) throw error;
  }

  for (let i = 0; i < state.routes.length; i += CHUNK_SIZE) {
    const chunk = state.routes.slice(i, i + CHUNK_SIZE).map((route) => ({
      user_id: user.id,
      route_code: route.code,
      sort_order: route.sortOrder,
      title: route.title,
      area: route.area,
      reason: route.reason,
      action: route.action,
      moment: route.moment,
      language_note: route.languageNote,
      source_note: route.sourceNote,
      book_external_id: route.bookExternalId,
    }));
    const { error } = await supabase
      .from("reading_routes")
      .upsert(chunk as never, { onConflict: "user_id,route_code" });
    if (error) throw error;
  }

  for (const pb of state.playbooks) {
    await upsertPlaybookToSupabase(user, pb);
  }

  await saveLearningStateToSupabase(user, state.learning);

  return {
    booksSynced: state.books.length,
    routesSynced: state.routes.length,
    playbooksSynced: state.playbooks.length,
  };
}

export function canActivateAnotherBook(
  books: BookItem[],
  targetBookId: string
): { allowed: boolean; activeBooks: BookItem[] } {
  const activeBooks = books.filter(
    (book) => book.status === "Leyendo" && book.id !== targetBookId
  );
  return {
    allowed: activeBooks.length < HABITO_SOSTENIBLE_GUIDE.maxActiveBooks,
    activeBooks,
  };
}
