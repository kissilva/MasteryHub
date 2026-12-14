import { HABITO_SOSTENIBLE_GUIDE } from "@/content/reading-guides";
import type {
  BookItem,
  HabitImportResult,
  LegacyHabitBackup,
  ReadingSession,
} from "./types";
import { createClientId, getTodayIsoDate } from "./utils";

const VALID_STATUSES = new Set([
  "Leyendo",
  "Pendiente",
  "Pausado",
  "Leído",
  "Por conseguir",
  "Por identificar",
  "Descartado",
]);

function normalizeStatus(raw?: string): string {
  if (!raw) return "Pendiente";
  const trimmed = raw.trim();
  if (VALID_STATUSES.has(trimmed)) return trimmed;
  if (trimmed.toLowerCase() === "leido") return "Leído";
  return "Pendiente";
}

function sessionFingerprint(session: {
  bookExternalId: string;
  date: string;
  minutes: number;
  note: string;
}): string {
  return [
    session.bookExternalId.trim().toLowerCase(),
    session.date.trim(),
    String(Math.max(1, Math.round(session.minutes))),
    session.note.trim().toLowerCase(),
  ].join("|");
}

export function enforceMaxActiveBooks(
  books: BookItem[],
  preferredActiveIds: string[] = []
): { books: BookItem[]; demotedTitles: string[] } {
  const maxActive = HABITO_SOSTENIBLE_GUIDE.maxActiveBooks;
  const activeBooks = books.filter((book) => book.status === "Leyendo");
  if (activeBooks.length <= maxActive) {
    return { books, demotedTitles: [] };
  }

  const preferredSet = new Set(preferredActiveIds);
  const sortedActive = [...activeBooks].sort((a, b) => {
    const aPref = preferredSet.has(a.id) ? 0 : 1;
    const bPref = preferredSet.has(b.id) ? 0 : 1;
    if (aPref !== bPref) return aPref - bPref;
    return a.title.localeCompare(b.title, "es");
  });

  const keptActiveIds = new Set(
    sortedActive.slice(0, maxActive).map((book) => book.id)
  );
  const demotedTitles: string[] = [];

  const nextBooks = books.map((book) => {
    if (book.status === "Leyendo" && !keptActiveIds.has(book.id)) {
      demotedTitles.push(book.title);
      return { ...book, status: "Pausado" };
    }
    return book;
  });

  return { books: nextBooks, demotedTitles };
}

export function parseLegacyHabitJson(rawJson: string): LegacyHabitBackup {
  const parsed: unknown = JSON.parse(rawJson);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("El archivo JSON no tiene un objeto raíz válido.");
  }
  const candidate = parsed as Record<string, unknown>;
  const hasKnownKey =
    "sessions" in candidate ||
    "states" in candidate ||
    "addedBooks" in candidate;

  if (!hasKnownKey) {
    throw new Error(
      "El archivo no coincide con el formato de mi-habito-de-lectura.json (se espera sessions, states o addedBooks)."
    );
  }

  return candidate as LegacyHabitBackup;
}

export function mergeLegacyHabitBackup(
  currentBooks: BookItem[],
  currentSessions: ReadingSession[],
  backup: LegacyHabitBackup
): HabitImportResult {
  const bookById = new Map<string, BookItem>(
    currentBooks.map((book) => [book.id, { ...book }])
  );
  let booksAdded = 0;
  let statesUpdated = 0;
  const newlyActivatedIds: string[] = [];

  if (Array.isArray(backup.addedBooks)) {
    for (const raw of backup.addedBooks) {
      if (!raw || typeof raw.title !== "string" || !raw.title.trim()) continue;
      const externalId =
        typeof raw.id === "string" && raw.id.trim()
          ? raw.id.trim()
          : `manual-${raw.title
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")}`;

      const format = (raw.format ?? "Físico").trim() || "Físico";
      const area = (raw.area ?? "Disfrute").trim() || "Disfrute";
      const status = normalizeStatus(raw.status);
      const existing = bookById.get(externalId);

      const inferredTags = new Set<string>(raw.tags ?? existing?.tags ?? []);
      if (area.toLowerCase().includes("crianza")) inferredTags.add("crianza");
      if (area.toLowerCase().includes("historia")) inferredTags.add("historia");
      if (area.toLowerCase().includes("colombia")) {
        inferredTags.add("historia-colombia");
      }

      if (!existing) {
        bookById.set(externalId, {
          id: externalId,
          title: raw.title.trim(),
          author: (raw.author ?? "Autor no especificado").trim() || "Autor no especificado",
          area,
          format,
          category: "Alta manual / importada",
          reason: "Importado desde mi-habito-de-lectura.json",
          action: "Gestionar en tu biblioteca personal.",
          status,
          source: "manual",
          priority: "",
          filename: "",
          note: (raw.note ?? "").trim(),
          tags: Array.from(inferredTags),
          isPhysical:
            raw.isPhysical ??
            format.toLowerCase().includes("físico") ??
            format.toLowerCase().includes("fisico"),
          updatedAt: new Date().toISOString(),
        });
        booksAdded += 1;
        if (status === "Leyendo") newlyActivatedIds.push(externalId);
      } else if (raw.status) {
        const nextStatus = normalizeStatus(raw.status);
        if (existing.status !== nextStatus) {
          existing.status = nextStatus;
          existing.updatedAt = new Date().toISOString();
          statesUpdated += 1;
          if (nextStatus === "Leyendo") newlyActivatedIds.push(externalId);
        }
      }
    }
  }

  if (backup.states && typeof backup.states === "object") {
    for (const [bookId, rawStatus] of Object.entries(backup.states)) {
      const target = bookById.get(bookId);
      if (!target) continue;
      const nextStatus = normalizeStatus(rawStatus);
      if (target.status !== nextStatus) {
        target.status = nextStatus;
        target.updatedAt = new Date().toISOString();
        statesUpdated += 1;
        if (nextStatus === "Leyendo") newlyActivatedIds.push(bookId);
      }
    }
  }

  const enforced = enforceMaxActiveBooks(
    Array.from(bookById.values()),
    newlyActivatedIds
  );

  const existingFingerprints = new Set(
    currentSessions.map((session) => sessionFingerprint(session))
  );
  const existingIds = new Set(currentSessions.map((session) => session.id));
  const mergedSessions: ReadingSession[] = [...currentSessions];
  let sessionsAdded = 0;
  let sessionsSkippedAsDuplicate = 0;

  if (Array.isArray(backup.sessions)) {
    for (const raw of backup.sessions) {
      if (!raw || typeof raw.bookId !== "string" || !raw.bookId.trim()) continue;
      const date =
        typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date)
          ? raw.date
          : getTodayIsoDate();
      const minutes =
        typeof raw.minutes === "number" && Number.isFinite(raw.minutes) && raw.minutes > 0
          ? Math.round(raw.minutes)
          : HABITO_SOSTENIBLE_GUIDE.defaultSessionMinutes;
      const note = typeof raw.note === "string" ? raw.note.trim() : "";
      const bookExternalId = raw.bookId.trim();
      const matchedBook = bookById.get(bookExternalId);
      const bookTitle =
        (typeof raw.bookTitle === "string" && raw.bookTitle.trim()) ||
        matchedBook?.title ||
        "Lectura registrada";

      const fp = sessionFingerprint({
        bookExternalId,
        date,
        minutes,
        note,
      });

      if (existingFingerprints.has(fp)) {
        sessionsSkippedAsDuplicate += 1;
        continue;
      }

      const candidateId =
        typeof raw.id === "string" && raw.id.trim() && !existingIds.has(raw.id.trim())
          ? raw.id.trim()
          : createClientId("session");

      existingFingerprints.add(fp);
      existingIds.add(candidateId);
      mergedSessions.push({
        id: candidateId,
        bookExternalId,
        bookTitle,
        date,
        minutes,
        note,
        createdAt: new Date().toISOString(),
      });
      sessionsAdded += 1;
    }
  }

  mergedSessions.sort((a, b) => b.date.localeCompare(a.date));

  return {
    nextBooks: enforced.books,
    nextSessions: mergedSessions,
    summary: {
      statesUpdated,
      booksAdded,
      sessionsAdded,
      sessionsSkippedAsDuplicate,
      demotedActiveTitles: enforced.demotedTitles,
    },
  };
}

export function buildHabitExportPayload(
  books: BookItem[],
  sessions: ReadingSession[]
): LegacyHabitBackup {
  const states: Record<string, string> = {};
  const addedBooks: NonNullable<LegacyHabitBackup["addedBooks"]> = [];

  for (const book of books) {
    if (book.status !== "Pendiente") {
      states[book.id] = book.status;
    }
    if (book.source === "manual" || book.isPhysical) {
      addedBooks.push({
        id: book.id,
        title: book.title,
        author: book.author,
        area: book.area,
        format: book.format,
        status: book.status,
        note: book.note,
        tags: book.tags,
        isPhysical: book.isPhysical,
      });
    }
  }

  return {
    exportedAt: new Date().toISOString(),
    sessions: sessions.map((session) => ({
      id: session.id,
      bookId: session.bookExternalId,
      bookTitle: session.bookTitle,
      date: session.date,
      minutes: session.minutes,
      note: session.note,
    })),
    states,
    addedBooks,
  };
}
