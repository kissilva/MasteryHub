import {
  AUTOMATION_PROGRAM,
  BUILTIN_PLAYBOOKS,
  CAREER_ROADMAP_TASKS,
  DEMO_PROJECTS,
  EXTERNAL_COURSES_CATALOG,
  LANGUAGE_GUIDES,
  LEADERSHIP_COMPETENCIES,
  PODCAST_LIBRARY,
  SELF_TALK_PHASES,
} from "@/content";
import { getAllTrackModules } from "@/tracks";
import type {
  CornellNote,
  HubArea,
  LearningTrack,
  PlaybookEntry,
} from "@/types/learning";

export interface GlobalSearchItem {
  id: string;
  area: HubArea;
  areaLabel: string;
  title: string;
  subtitle: string;
  keywords: string;
  target?: {
    trackId?: string;
    moduleId?: string;
    subTab?: string;
    entityId?: string;
  };
}

export function buildGlobalSearchIndex(params: {
  tracks: LearningTrack[];
  customPlaybooks: PlaybookEntry[];
  cornellNotes: CornellNote[];
}): GlobalSearchItem[] {
  const items: GlobalSearchItem[] = [];

  // 1. Tracks & Modules
  for (const track of params.tracks) {
    items.push({
      id: `track-${track.id}`,
      area: "tracks",
      areaLabel: "Ruta Mastery",
      title: track.title,
      subtitle: track.subtitle,
      keywords: `${track.title} ${track.subtitle}`,
      target: { trackId: track.id },
    });
    for (const entry of getAllTrackModules(track)) {
      items.push({
        id: `mod-${track.id}-${entry.module.id}`,
        area: "tracks",
        areaLabel: track.title,
        title: `${entry.levelCode} · ${entry.module.title}`,
        subtitle: entry.module.subtitle || entry.levelTitle,
        keywords: `${track.title} ${entry.levelCode} ${entry.module.title} ${entry.module.subtitle ?? ""} ${entry.module.objectives.join(" ")}`,
        target: { trackId: track.id, moduleId: entry.module.id },
      });
    }
  }

  // 2. Automation Program Sessions
  for (const mod of AUTOMATION_PROGRAM.modules) {
    for (const sess of mod.sessions) {
      items.push({
        id: `prog-${sess.id}`,
        area: "programs",
        areaLabel: `Programa · ${mod.code}`,
        title: `Sesión ${sess.code} — ${sess.title}`,
        subtitle: sess.topics.join(" · "),
        keywords: `${mod.title} ${sess.code} ${sess.title} ${sess.topics.join(" ")} ${sess.tools.join(" ")}`,
        target: { subTab: "automation", entityId: mod.id },
      });
    }
  }

  // Career Roadmap & Demos & External Courses
  for (const task of CAREER_ROADMAP_TASKS) {
    items.push({
      id: `career-${task.id}`,
      area: "programs",
      areaLabel: `Formación · ${task.area}`,
      title: task.title,
      subtitle: `${task.milestone} · Prioridad ${task.priority}`,
      keywords: `${task.title} ${task.area} ${task.milestone}`,
      target: { subTab: "career", entityId: task.id },
    });
  }
  for (const demo of DEMO_PROJECTS) {
    items.push({
      id: `demo-${demo.id}`,
      area: "programs",
      areaLabel: "Proyecto Demo",
      title: demo.title,
      subtitle: demo.description,
      keywords: `${demo.title} ${demo.description} ${demo.tags.join(" ")}`,
      target: { subTab: "career", entityId: demo.id },
    });
  }
  for (const course of EXTERNAL_COURSES_CATALOG) {
    items.push({
      id: `course-${course.id}`,
      area: "programs",
      areaLabel: `Curso · ${course.category}`,
      title: course.title,
      subtitle: course.url ? "Curso externo con enlace" : "Backlog de estudio",
      keywords: `${course.title} ${course.category}`,
      target: { subTab: "courses", entityId: course.id },
    });
  }

  // 3. Playbooks
  for (const pb of [...params.customPlaybooks, ...BUILTIN_PLAYBOOKS]) {
    const commandText = (pb.commands ?? [])
      .map((c) => `${c.label} ${c.command}`)
      .join(" ");
    items.push({
      id: `pb-${pb.id}`,
      area: "playbooks",
      areaLabel: "Playbook Técnico",
      title: pb.title,
      subtitle: pb.subtitle,
      keywords: `${pb.title} ${pb.subtitle} ${pb.tags.join(" ")} ${pb.contentMarkdown} ${commandText}`,
      target: { entityId: pb.id },
    });
  }

  // 4. Languages, Podcasts & Self-Talk
  for (const lang of LANGUAGE_GUIDES) {
    items.push({
      id: `lang-${lang.id}`,
      area: "languages",
      areaLabel: "Idiomas",
      title: `${lang.flag} ${lang.name} (${lang.levelRange})`,
      subtitle: lang.goal,
      keywords: `${lang.name} ${lang.levelRange} ${lang.goal} ${lang.quickAccess.map((q) => q.title).join(" ")} ${lang.apps.map((a) => a.name).join(" ")}`,
      target: { subTab: "guides", entityId: lang.id },
    });
  }
  for (const cat of PODCAST_LIBRARY) {
    for (const pod of cat.items) {
      items.push({
        id: `pod-${pod.id}`,
        area: "languages",
        areaLabel: "Podcasts & Audio",
        title: pod.title,
        subtitle: `${cat.title} — ${pod.note}`,
        keywords: `${pod.title} ${pod.note} ${cat.title} ${pod.format}`,
        target: { subTab: "podcasts", entityId: pod.id },
      });
    }
  }
  for (const phase of SELF_TALK_PHASES) {
    items.push({
      id: `st-${phase.id}`,
      area: "languages",
      areaLabel: "Autodiálogo",
      title: phase.phase,
      subtitle: phase.objective,
      keywords: `${phase.phase} ${phase.objective} ${phase.mantras.join(" ")}`,
      target: { subTab: "selftalk", entityId: phase.id },
    });
  }

  // 5. Leadership & Soft Skills
  for (const comp of LEADERSHIP_COMPETENCIES) {
    const allResources = [
      ...comp.books.map((b) => `${b.label} ${b.authorOrDetail ?? ""}`),
      ...comp.movies.map((m) => m.label),
      ...comp.tedTalks.map((t) => t.label),
      ...comp.microActions.map((a) => a.label),
    ].join(" ");
    items.push({
      id: `lead-${comp.id}`,
      area: "leadership",
      areaLabel: "Liderazgo y Blandas",
      title: `${comp.number}. ${comp.title}`,
      subtitle: comp.objective,
      keywords: `${comp.title} ${comp.objective} ${allResources}`,
      target: { entityId: comp.id },
    });
  }

  // 6. Cornell Notes
  for (const note of params.cornellNotes) {
    items.push({
      id: `cornell-${note.id}`,
      area: "cornell",
      areaLabel: "Nota Cornell",
      title: note.title,
      subtitle: note.linkLabel
        ? `${note.date} · ${note.linkLabel}`
        : note.date,
      keywords: `${note.title} ${note.tags.join(" ")} ${note.recall} ${note.notes} ${note.summary} ${note.linkLabel ?? ""}`,
      target: { entityId: note.id },
    });
  }

  return items;
}

export function searchGlobalIndex(
  items: GlobalSearchItem[],
  query: string,
  limit = 24
): GlobalSearchItem[] {
  const normalized = query
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (!normalized) return items.slice(0, 12);

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: Array<{ item: GlobalSearchItem; score: number }> = [];

  for (const item of items) {
    const titleNorm = item.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    const haystack = `${titleNorm} ${item.keywords}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    if (!tokens.every((t) => haystack.includes(t))) continue;

    let score = 1;
    if (titleNorm.includes(normalized)) score += 10;
    for (const t of tokens) {
      if (titleNorm.includes(t)) score += 3;
    }
    scored.push({ item, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.item);
}
