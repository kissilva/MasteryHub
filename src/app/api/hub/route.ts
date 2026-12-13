import { NextResponse } from "next/server";
import {
  getTodayDateKey,
  readProgressStore,
  writeProgressStore,
} from "@/lib/storage";
import type {
  CornellLinkType,
  CornellNote,
  ItemStatus,
  LanguageMonthlyReflection,
  PlaybookCategory,
  PlaybookEntry,
} from "@/types/learning";

type HubActionBody =
  | { action: "toggleProgramSession"; sessionId: string }
  | { action: "toggleProgramCheck"; itemId: string }
  | { action: "setCareerTaskStatus"; taskId: string; status: ItemStatus }
  | { action: "setDemoProjectStatus"; projectId: string; status: ItemStatus }
  | { action: "toggleExpressSprintCheck"; itemId: string }
  | { action: "setCourseStatus"; courseId: string; status: ItemStatus }
  | {
      action: "upsertCustomPlaybook";
      playbook: {
        id?: string;
        title: string;
        subtitle: string;
        category: PlaybookCategory;
        tags: string[];
        contentMarkdown: string;
        commands?: Array<{ label: string; command: string }>;
      };
    }
  | { action: "deleteCustomPlaybook"; playbookId: string }
  | { action: "toggleLanguageHabit"; habitKey: string }
  | { action: "toggleLanguageMilestone"; milestoneId: string }
  | { action: "toggleLanguageWeeklyCheck"; checkId: string }
  | {
      action: "updateLanguageMonthlyReflection";
      reflection: LanguageMonthlyReflection;
    }
  | { action: "togglePodcastFavorite"; podcastId: string }
  | { action: "toggleLeadershipItem"; itemId: string }
  | { action: "setLeadershipMonthlyTheme"; competencyId: string }
  | {
      action: "addLeadershipReflection";
      competencyId: string;
      applied: string;
      toStrengthen: string;
    }
  | { action: "deleteLeadershipReflection"; reflectionId: string }
  | {
      action: "upsertCornellNote";
      note: {
        id?: string;
        title: string;
        date?: string;
        tags?: string[];
        recall: string;
        notes: string;
        summary: string;
        linkType: CornellLinkType;
        linkId?: string;
        linkLabel?: string;
      };
    }
  | { action: "deleteCornellNote"; noteId: string };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as HubActionBody;
    const store = await readProgressStore();
    const hub = store.hub;
    const nowIso = new Date().toISOString();

    switch (body.action) {
      case "toggleProgramSession": {
        const exists = hub.programCompletedSessions.includes(body.sessionId);
        hub.programCompletedSessions = exists
          ? hub.programCompletedSessions.filter((id) => id !== body.sessionId)
          : [...hub.programCompletedSessions, body.sessionId];
        break;
      }

      case "toggleProgramCheck": {
        hub.programCheckedItems = {
          ...hub.programCheckedItems,
          [body.itemId]: !hub.programCheckedItems[body.itemId],
        };
        break;
      }

      case "setCareerTaskStatus": {
        hub.careerTaskStatus = {
          ...hub.careerTaskStatus,
          [body.taskId]: body.status,
        };
        break;
      }

      case "setDemoProjectStatus": {
        hub.demoProjectStatus = {
          ...hub.demoProjectStatus,
          [body.projectId]: body.status,
        };
        break;
      }

      case "toggleExpressSprintCheck": {
        hub.expressSprintChecked = {
          ...hub.expressSprintChecked,
          [body.itemId]: !hub.expressSprintChecked[body.itemId],
        };
        break;
      }

      case "setCourseStatus": {
        hub.courseStatus = {
          ...hub.courseStatus,
          [body.courseId]: body.status,
        };
        break;
      }

      case "upsertCustomPlaybook": {
        const title = body.playbook.title?.trim();
        if (!title) {
          return NextResponse.json(
            { error: "El título del playbook es obligatorio." },
            { status: 400 }
          );
        }
        const entry: PlaybookEntry = {
          id:
            body.playbook.id ||
            `pb-custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title,
          subtitle: body.playbook.subtitle?.trim() || "Playbook técnico propio",
          category: body.playbook.category || "troubleshooting",
          tags: Array.isArray(body.playbook.tags)
            ? body.playbook.tags.map((t) => t.trim()).filter(Boolean)
            : [],
          contentMarkdown: body.playbook.contentMarkdown ?? "",
          commands: Array.isArray(body.playbook.commands)
            ? body.playbook.commands.filter((c) => c.command.trim())
            : [],
          isCustom: true,
          updatedAt: nowIso,
        };

        const idx = hub.customPlaybooks.findIndex((p) => p.id === entry.id);
        if (idx >= 0) {
          hub.customPlaybooks = hub.customPlaybooks.map((p, i) =>
            i === idx ? entry : p
          );
        } else {
          hub.customPlaybooks = [entry, ...hub.customPlaybooks];
        }
        break;
      }

      case "deleteCustomPlaybook": {
        hub.customPlaybooks = hub.customPlaybooks.filter(
          (p) => p.id !== body.playbookId
        );
        break;
      }

      case "toggleLanguageHabit": {
        hub.languageHabits = {
          ...hub.languageHabits,
          [body.habitKey]: !hub.languageHabits[body.habitKey],
        };
        break;
      }

      case "toggleLanguageMilestone": {
        hub.languageMilestones = {
          ...hub.languageMilestones,
          [body.milestoneId]: !hub.languageMilestones[body.milestoneId],
        };
        break;
      }

      case "toggleLanguageWeeklyCheck": {
        hub.languageWeeklyChecks = {
          ...hub.languageWeeklyChecks,
          [body.checkId]: !hub.languageWeeklyChecks[body.checkId],
        };
        break;
      }

      case "updateLanguageMonthlyReflection": {
        hub.languageMonthlyReflection = {
          ...hub.languageMonthlyReflection,
          ...body.reflection,
        };
        break;
      }

      case "togglePodcastFavorite": {
        const exists = hub.podcastFavorites.includes(body.podcastId);
        hub.podcastFavorites = exists
          ? hub.podcastFavorites.filter((id) => id !== body.podcastId)
          : [...hub.podcastFavorites, body.podcastId];
        break;
      }

      case "toggleLeadershipItem": {
        hub.leadershipCheckedItems = {
          ...hub.leadershipCheckedItems,
          [body.itemId]: !hub.leadershipCheckedItems[body.itemId],
        };
        break;
      }

      case "setLeadershipMonthlyTheme": {
        hub.leadershipMonthlyThemeId = body.competencyId;
        break;
      }

      case "addLeadershipReflection": {
        const applied = body.applied?.trim();
        const toStrengthen = body.toStrengthen?.trim();
        if (!applied && !toStrengthen) {
          return NextResponse.json(
            { error: "Escribe al menos una reflexión antes de guardar." },
            { status: 400 }
          );
        }
        hub.leadershipReflections = [
          {
            id: `lead-ref-${Date.now()}`,
            date: getTodayDateKey(),
            competencyId: body.competencyId,
            applied: applied || "",
            toStrengthen: toStrengthen || "",
          },
          ...hub.leadershipReflections,
        ];
        break;
      }

      case "deleteLeadershipReflection": {
        hub.leadershipReflections = hub.leadershipReflections.filter(
          (r) => r.id !== body.reflectionId
        );
        break;
      }

      case "upsertCornellNote": {
        const title = body.note.title?.trim();
        if (!title) {
          return NextResponse.json(
            { error: "El título de la nota Cornell es obligatorio." },
            { status: 400 }
          );
        }

        const existing = body.note.id
          ? hub.cornellNotes.find((n) => n.id === body.note.id)
          : undefined;

        const savedNote: CornellNote = {
          id:
            existing?.id ||
            body.note.id ||
            `cornell-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title,
          date: body.note.date || existing?.date || getTodayDateKey(),
          tags: Array.isArray(body.note.tags)
            ? body.note.tags.map((t) => t.trim()).filter(Boolean)
            : [],
          recall: body.note.recall ?? "",
          notes: body.note.notes ?? "",
          summary: body.note.summary ?? "",
          linkType: body.note.linkType || "general",
          linkId: body.note.linkId || undefined,
          linkLabel: body.note.linkLabel || undefined,
          createdAt: existing?.createdAt || nowIso,
          updatedAt: nowIso,
        };

        if (existing) {
          hub.cornellNotes = hub.cornellNotes.map((n) =>
            n.id === savedNote.id ? savedNote : n
          );
        } else {
          hub.cornellNotes = [savedNote, ...hub.cornellNotes];
        }
        break;
      }

      case "deleteCornellNote": {
        hub.cornellNotes = hub.cornellNotes.filter((n) => n.id !== body.noteId);
        break;
      }

      default:
        return NextResponse.json(
          { error: "Acción del Hub no soportada." },
          { status: 400 }
        );
    }

    store.hub = hub;
    const saved = await writeProgressStore(store);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("[POST /api/hub]", error);
    return NextResponse.json(
      { error: "No se pudo guardar la actualización del Hub." },
      { status: 500 }
    );
  }
}
