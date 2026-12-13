import { NextResponse } from "next/server";
import {
  createDefaultTrackProgress,
  getAllTracksFromStore,
  readProgressStore,
  recordDailyActivity,
  writeProgressStore,
} from "@/lib/storage";
import { reviewSrsCard } from "@/lib/srs";
import type { LearningMode, UserProgressStore } from "@/types/learning";

export async function GET() {
  try {
    const store = await readProgressStore();
    return NextResponse.json(store);
  } catch (error) {
    console.error("[GET /api/progress]", error);
    return NextResponse.json(
      { error: "No se pudo leer el archivo de progreso local." },
      { status: 500 }
    );
  }
}

type ProgressActionBody =
  | {
      action: "setActiveModule";
      trackId: string;
      moduleId: string;
    }
  | {
      action: "reviewSrs";
      trackId: string;
      cardId: string;
      outcome: "forgot" | "mastered";
    }
  | {
      action: "toggleGapResolved";
      trackId: string;
      gapId: string;
    }
  | {
      action: "resetTrack";
      trackId: string;
    }
  | {
      action: "updateRoutine";
      dailyGoalMinutes?: number;
      dailySrsGoal?: number;
      dailyEvaluationsGoal?: number;
      preferredMode?: LearningMode;
    }
  | {
      action: "logStudyMinutes";
      minutes: number;
    }
  | {
      action: "deleteCustomTrack";
      trackId: string;
    }
  | {
      action: "saveStore";
      store: UserProgressStore;
    };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ProgressActionBody;
    const store = await readProgressStore();

    if (body.action === "saveStore" && body.store) {
      const saved = await writeProgressStore(body.store);
      return NextResponse.json(saved);
    }

    if (body.action === "updateRoutine") {
      store.routine = {
        ...store.routine,
        dailyGoalMinutes:
          typeof body.dailyGoalMinutes === "number"
            ? Math.max(5, Math.min(240, Math.round(body.dailyGoalMinutes)))
            : store.routine.dailyGoalMinutes,
        dailySrsGoal:
          typeof body.dailySrsGoal === "number"
            ? Math.max(1, Math.min(100, Math.round(body.dailySrsGoal)))
            : store.routine.dailySrsGoal,
        dailyEvaluationsGoal:
          typeof body.dailyEvaluationsGoal === "number"
            ? Math.max(1, Math.min(20, Math.round(body.dailyEvaluationsGoal)))
            : store.routine.dailyEvaluationsGoal,
        preferredMode: body.preferredMode ?? store.routine.preferredMode,
      };
      const saved = await writeProgressStore(store);
      return NextResponse.json(saved);
    }

    if (body.action === "logStudyMinutes") {
      const mins = Math.max(1, Math.min(180, Math.round(body.minutes || 0)));
      store.routine = recordDailyActivity(store.routine, { minutes: mins });
      const saved = await writeProgressStore(store);
      return NextResponse.json(saved);
    }

    if (body.action === "deleteCustomTrack") {
      store.customTracks = store.customTracks.filter(
        (t) => t.id !== body.trackId
      );
      delete store.tracks[body.trackId];
      const saved = await writeProgressStore(store);
      return NextResponse.json(saved);
    }

    if (!("trackId" in body) || !body.trackId) {
      return NextResponse.json(
        { error: "trackId es obligatorio." },
        { status: 400 }
      );
    }

    const allTracks = getAllTracksFromStore(store);
    const trackProgress =
      store.tracks[body.trackId] ??
      createDefaultTrackProgress(body.trackId, allTracks);

    switch (body.action) {
      case "setActiveModule": {
        trackProgress.activeModuleId = body.moduleId;
        trackProgress.lastActivityAt = new Date().toISOString();
        break;
      }
      case "reviewSrs": {
        trackProgress.srsCards = trackProgress.srsCards.map((card) =>
          card.id === body.cardId ? reviewSrsCard(card, body.outcome) : card
        );
        trackProgress.lastActivityAt = new Date().toISOString();
        store.routine = recordDailyActivity(store.routine, { srsReviewed: 1 });
        break;
      }
      case "toggleGapResolved": {
        trackProgress.gapLog = trackProgress.gapLog.map((entry) =>
          entry.id === body.gapId
            ? { ...entry, resolved: !entry.resolved }
            : entry
        );
        trackProgress.lastActivityAt = new Date().toISOString();
        break;
      }
      case "resetTrack": {
        store.tracks[body.trackId] = createDefaultTrackProgress(
          body.trackId,
          allTracks
        );
        const saved = await writeProgressStore(store);
        return NextResponse.json(saved);
      }
      default:
        return NextResponse.json(
          { error: "Acción de progreso no soportada." },
          { status: 400 }
        );
    }

    store.tracks[body.trackId] = trackProgress;
    const saved = await writeProgressStore(store);
    return NextResponse.json(saved);
  } catch (error) {
    console.error("[POST /api/progress]", error);
    return NextResponse.json(
      { error: "No se pudo guardar el progreso local." },
      { status: 500 }
    );
  }
}
