import {
  AUTOMATION_PROGRAM,
  CAREER_ROADMAP_TASKS,
  EXTERNAL_COURSES_CATALOG,
  IDEAS_RESCATADAS_GUIDE,
  LANGUAGE_GUIDES,
  LEADERSHIP_COMPETENCIES,
  PODCAST_LIBRARY,
} from "@/content";
import { LEARNING_TRACKS } from "@/tracks";
import type { CornellNote, PlaybookEntry } from "@/types/learning";
import type {
  AppSpace,
  BookItem,
  LearnSection,
  ReadSection,
  ReadingRouteItem,
  WorkItem,
} from "./types";
import { normalizeText } from "./utils";

export interface GlobalSearchHit {
  id: string;
  space: AppSpace;
  section?: LearnSection | ReadSection;
  categoryLabel: string;
  title: string;
  subtitle: string;
  targetId?: string;
  tags?: string[];
  score: number;
}

interface SearchContextData {
  books: BookItem[];
  works: WorkItem[];
  routes: ReadingRouteItem[];
  playbooks: PlaybookEntry[];
  cornellNotes: CornellNote[];
}

function scoreMatch(queryNorm: string, fields: string[]): number {
  if (!queryNorm) return 1;
  let best = 0;
  for (let i = 0; i < fields.length; i += 1) {
    const fieldNorm = normalizeText(fields[i] ?? "");
    if (!fieldNorm) continue;
    if (fieldNorm === queryNorm) best = Math.max(best, 100 - i * 5);
    else if (fieldNorm.startsWith(queryNorm)) best = Math.max(best, 80 - i * 5);
    else if (fieldNorm.includes(queryNorm)) best = Math.max(best, 60 - i * 5);
  }
  return best;
}

export function searchMasteryHub(
  query: string,
  data: SearchContextData,
  limit = 28
): GlobalSearchHit[] {
  const q = normalizeText(query);
  const hits: GlobalSearchHit[] = [];

  // 1. Cornell Notes
  for (const note of data.cornellNotes) {
    const s = scoreMatch(q, [
      note.title,
      note.recall,
      note.notes,
      note.summary,
      note.linkLabel ?? "",
      note.tags.join(" "),
    ]);
    if (s > 0) {
      hits.push({
        id: `cornell:${note.id}`,
        space: "cornell",
        categoryLabel: "Nota Cornell",
        title: note.title,
        subtitle: note.linkLabel || note.summary.slice(0, 90),
        targetId: note.id,
        tags: note.tags,
        score: s + 8,
      });
    }
  }

  // 2. Automation Program Modules & Sessions
  for (const mod of AUTOMATION_PROGRAM.modules) {
    const modScore = scoreMatch(q, [mod.title, mod.subtitle, mod.code]);
    if (modScore > 0) {
      hits.push({
        id: `prog-mod:${mod.id}`,
        space: "learn",
        section: "programs",
        categoryLabel: `Programa QA · ${mod.code}`,
        title: mod.title,
        subtitle: mod.subtitle,
        targetId: mod.id,
        score: modScore + 5,
      });
    }
    for (const session of mod.sessions) {
      const s = scoreMatch(q, [
        session.title,
        session.code,
        session.topics.join(" "),
        session.tools.join(" "),
      ]);
      if (s > 0) {
        hits.push({
          id: `prog-ses:${session.id}`,
          space: "learn",
          section: "programs",
          categoryLabel: `Sesión ${session.code}`,
          title: session.title,
          subtitle: `${mod.code} · ${session.topics.slice(0, 2).join(" · ")}`,
          targetId: mod.id,
          score: s + 4,
        });
      }
    }
  }

  // 3. Mastery Tracks & Modules
  for (const track of LEARNING_TRACKS) {
    const tScore = scoreMatch(q, [track.title, track.subtitle]);
    if (tScore > 0) {
      hits.push({
        id: `track:${track.id}`,
        space: "learn",
        section: "tracks",
        categoryLabel: "Ruta de Dominio",
        title: track.title,
        subtitle: track.subtitle,
        targetId: track.id,
        score: tScore + 4,
      });
    }
    for (const level of track.levels) {
      for (const mod of level.modules) {
        const mScore = scoreMatch(q, [
          mod.title,
          mod.subtitle ?? "",
          level.title,
          track.title,
        ]);
        if (mScore > 0) {
          hits.push({
            id: `track-mod:${track.id}:${mod.id}`,
            space: "learn",
            section: "tracks",
            categoryLabel: `${track.title} · ${level.code}`,
            title: mod.title,
            subtitle: mod.subtitle || level.title,
            targetId: `${track.id}::${mod.id}`,
            score: mScore + 2,
          });
        }
      }
    }
  }

  // 4. Playbooks
  for (const pb of data.playbooks) {
    const s = scoreMatch(q, [
      pb.title,
      pb.subtitle,
      pb.tags.join(" "),
      pb.contentMarkdown,
      (pb.commands ?? []).map((c) => `${c.label} ${c.command}`).join(" "),
    ]);
    if (s > 0) {
      hits.push({
        id: `playbook:${pb.id}`,
        space: "learn",
        section: "playbooks",
        categoryLabel: "Playbook técnico",
        title: pb.title,
        subtitle: pb.subtitle,
        targetId: pb.id,
        tags: pb.tags,
        score: s + 6,
      });
    }
  }

  // 5. Career Roadmap & Courses
  for (const task of CAREER_ROADMAP_TASKS) {
    const s = scoreMatch(q, [task.title, task.area, task.milestone]);
    if (s > 0) {
      hits.push({
        id: `career:${task.id}`,
        space: "learn",
        section: "programs",
        categoryLabel: `Carrera · ${task.area}`,
        title: task.title,
        subtitle: task.milestone,
        targetId: "career-roadmap",
        score: s + 2,
      });
    }
  }
  for (const course of EXTERNAL_COURSES_CATALOG) {
    const s = scoreMatch(q, [course.title, course.category]);
    if (s > 0) {
      hits.push({
        id: `course:${course.id}`,
        space: "learn",
        section: "programs",
        categoryLabel: `Curso · ${course.category}`,
        title: course.title,
        subtitle: course.category,
        targetId: "career-courses",
        score: s + 1,
      });
    }
  }

  // 6. Languages & Podcasts
  for (const lang of LANGUAGE_GUIDES) {
    const s = scoreMatch(q, [lang.name, lang.goal, lang.levelRange]);
    if (s > 0) {
      hits.push({
        id: `lang:${lang.id}`,
        space: "learn",
        section: "languages",
        categoryLabel: "Idiomas",
        title: `${lang.flag} ${lang.name} (${lang.levelRange})`,
        subtitle: lang.goal,
        targetId: lang.id,
        score: s + 4,
      });
    }
  }
  for (const cat of PODCAST_LIBRARY) {
    for (const item of cat.items) {
      const s = scoreMatch(q, [item.title, item.note, cat.title]);
      if (s > 0) {
        hits.push({
          id: `podcast:${item.id}`,
          space: "learn",
          section: "languages",
          categoryLabel: `Podcast · ${cat.title}`,
          title: item.title,
          subtitle: item.note,
          targetId: "podcasts",
          score: s + 1,
        });
      }
    }
  }

  // 7. Leadership Competencies
  for (const comp of LEADERSHIP_COMPETENCIES) {
    const s = scoreMatch(q, [
      comp.title,
      comp.objective,
      comp.books.map((b) => b.label).join(" "),
      comp.microActions.map((a) => a.label).join(" "),
    ]);
    if (s > 0) {
      hits.push({
        id: `lead:${comp.id}`,
        space: "learn",
        section: "leadership",
        categoryLabel: `Liderazgo #${comp.number}`,
        title: comp.title,
        subtitle: comp.objective,
        targetId: comp.id,
        score: s + 4,
      });
    }
  }

  // 8. Reading Routes
  for (const route of data.routes) {
    const s = scoreMatch(q, [
      route.title,
      route.code,
      route.area,
      route.moment,
      route.reason,
    ]);
    if (s > 0) {
      hits.push({
        id: `route:${route.code}`,
        space: "read",
        section: "routes",
        categoryLabel: `Ruta ${route.code} · ${route.area}`,
        title: route.title,
        subtitle: route.moment,
        targetId: route.bookExternalId,
        score: s + 7,
      });
    }
  }

  // 9. Rescued Ideas
  for (const section of IDEAS_RESCATADAS_GUIDE.sections) {
    for (const tip of section.tips) {
      const s = scoreMatch(q, [tip.title, tip.detail, section.title]);
      if (s > 0) {
        hits.push({
          id: `idea:${section.id}:${tip.title}`,
          space: "read",
          section: "routes",
          categoryLabel: "Ideas rescatadas",
          title: tip.title,
          subtitle: tip.detail,
          targetId: "ideas-rescatadas",
          score: s + 2,
        });
      }
    }
  }

  // 10. Books (1,010 catalog entries)
  let bookHits = 0;
  for (const book of data.books) {
    const s = scoreMatch(q, [
      book.title,
      book.author,
      book.area,
      book.category,
      book.tags.join(" "),
      book.status,
    ]);
    if (s > 0) {
      hits.push({
        id: `book:${book.id}`,
        space: "read",
        section: "catalog",
        categoryLabel: `Libro · ${book.format} · ${book.status}`,
        title: book.title,
        subtitle: `${book.author} — ${book.area}`,
        targetId: book.id,
        tags: book.tags,
        score: s + (book.tags.includes("crianza") ? 4 : 3),
      });
      bookHits += 1;
      if (!q && bookHits >= 8) break;
    }
  }

  // 11. Works (422 deduplicated works)
  if (q) {
    for (const work of data.works) {
      const s = scoreMatch(q, [
        work.title,
        work.author,
        work.area,
        work.bucket,
        work.tags.join(" "),
      ]);
      if (s > 0) {
        hits.push({
          id: `work:${work.id}`,
          space: "read",
          section: "catalog",
          categoryLabel: `Obra (${work.fileCount} arch.) · ${work.bucket}`,
          title: work.title,
          subtitle: `${work.author} — ${work.area}`,
          targetId: work.id,
          tags: work.tags,
          score: s + 2,
        });
      }
    }
  }

  return hits
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "es"))
    .slice(0, limit);
}
