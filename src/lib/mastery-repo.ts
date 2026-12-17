import type { User } from "@supabase/supabase-js";
import { BUILTIN_PLAYBOOKS } from "@/content/playbooks";
import { CORNELL_SEED_NOTES } from "@/content/cornell-seed";
import { EXTERNAL_COURSES_CATALOG } from "@/content/career-plan";
import { HABITO_SOSTENIBLE_GUIDE } from "@/content/reading-guides";
import type { CornellNote, ItemStatus, PlaybookEntry } from "@/types/learning";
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

export function createDefaultLearningState(): LearningStateData {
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
    masteredTrackModules: {},
    trackGapLog: [],
    trackSrsCards: [],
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
      books:
        Array.isArray(parsed.books) && parsed.books.length > 0
          ? parsed.books
          : fallback.books,
      works:
        Array.isArray(parsed.works) && parsed.works.length > 0
          ? parsed.works
          : fallback.works,
      routes:
        Array.isArray(parsed.routes) && parsed.routes.length > 0
          ? parsed.routes
          : fallback.routes,
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      playbooks:
        Array.isArray(parsed.playbooks) && parsed.playbooks.length > 0
          ? parsed.playbooks
          : fallback.playbooks,
      cornellNotes:
        Array.isArray(parsed.cornellNotes) && parsed.cornellNotes.length > 0
          ? parsed.cornellNotes
          : fallback.cornellNotes,
      learning: {
        ...fallback.learning,
        ...(parsed.learning ?? {}),
      },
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
  const learning: LearningStateData = {
    ...createDefaultLearningState(),
    ...(remoteState ?? {}),
  };

  return {
    books: resolvedBooks,
    works,
    routes,
    sessions,
    playbooks,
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
