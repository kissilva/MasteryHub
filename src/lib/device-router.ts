import { getAllTrackModules } from "@/tracks";
import type { ActiveDevice } from "@/hooks/useDeviceContext";
import type { LearningStateData } from "@/lib/types";
import type {
  DeviceTarget,
  EnergyLevel,
  LearningTrack,
  Module,
} from "@/types/learning";

export interface DeviceActionStep {
  id: string;
  trackId: string;
  trackTitle: string;
  moduleId: string;
  moduleTitle: string;
  title: string;
  description: string;
  kind: "srs" | "guided-resource" | "iphone-drill" | "mac-lab" | "lesson-study";
  deviceTarget: DeviceTarget;
  estimatedMinutes: number;
  energyLevel: EnergyLevel;
}

export interface DeviceContinuityPlan {
  device: ActiveDevice;
  otherDevice: ActiveDevice;
  continueNow: DeviceActionStep | null;
  savedForOtherDevice: DeviceActionStep[];
}

function matchesDevice(target: DeviceTarget, device: ActiveDevice): boolean {
  return target === "any" || target === device;
}

function inferModuleDevice(mod: Module): DeviceTarget {
  if (mod.guidedLesson?.deviceTarget) return mod.guidedLesson.deviceTarget;
  if (mod.deviceTarget) return mod.deviceTarget;
  if (mod.actionableLab) return "mac";
  return "any";
}

function inferModuleMinutes(mod: Module): number {
  return (
    mod.guidedLesson?.estimatedMinutes ??
    mod.estimatedMinutes ??
    mod.actionableLab?.durationMinutes ??
    20
  );
}

function inferModuleEnergy(mod: Module): EnergyLevel {
  if (mod.guidedLesson?.energyLevel) return mod.guidedLesson.energyLevel;
  if (mod.energyLevel) return mod.energyLevel;
  return mod.actionableLab ? "high" : "medium";
}

export function getDeviceContinuityPlan(params: {
  learning: LearningStateData;
  tracks: readonly LearningTrack[];
  device: ActiveDevice;
  todayIso: string;
}): DeviceContinuityPlan {
  const { learning, tracks, device, todayIso } = params;
  const otherDevice: ActiveDevice = device === "iphone" ? "mac" : "iphone";

  const activeIds =
    learning.activeTrackIds && learning.activeTrackIds.length > 0
      ? learning.activeTrackIds
      : ["ai-for-qa-roadmap", "english-progressive"];

  const activeTracks = activeIds
    .map((id) => tracks.find((t) => t.id === id))
    .filter((t): t is LearningTrack => Boolean(t));

  const resourceDone = learning.guidedResourceTasks ?? {};
  const candidatesForCurrent: DeviceActionStep[] = [];
  const savedForOtherDevice: DeviceActionStep[] = [];

  // 1. Due SRS cards are highest-priority quick win on iPhone (and valid on any)
  const dueSrs = (learning.trackSrsCards ?? []).filter(
    (card) => card.nextReviewAt.slice(0, 10) <= todayIso
  );
  if (dueSrs.length > 0) {
    const srsStep: DeviceActionStep = {
      id: "continuity-srs-due",
      trackId: dueSrs[0].trackId,
      trackTitle: "Repaso SRS Leitner",
      moduleId: dueSrs[0].moduleId,
      moduleTitle: dueSrs[0].moduleTitle,
      title: `Repasar ${dueSrs.length} ${dueSrs.length === 1 ? "tarjeta SRS pendiente" : "tarjetas SRS pendientes"}`,
      description: `Caja ${dueSrs[0].box} · Active Recall sin deuda acumulada antes de avanzar a tema nuevo.`,
      kind: "srs",
      deviceTarget: "iphone",
      estimatedMinutes: Math.min(15, Math.max(5, dueSrs.length * 2)),
      energyLevel: "low",
    };
    if (device === "iphone") {
      candidatesForCurrent.push(srsStep);
    } else {
      savedForOtherDevice.push(srsStep);
    }
  }

  // 2. Inspect next unmastered module of each active track
  for (const track of activeTracks) {
    const mastered = new Set(learning.masteredTrackModules[track.id] ?? []);
    const allModules = getAllTrackModules(track);
    const nextEntry =
      allModules.find((entry) => !mastered.has(entry.module.id)) ??
      allModules[0];
    if (!nextEntry) continue;

    const mod = nextEntry.module;
    const guided = mod.guidedLesson;

    if (guided) {
      // Check uncompleted multimedia resources
      for (const res of guided.resources) {
        if (resourceDone[res.id]) continue;
        const step: DeviceActionStep = {
          id: `res-${res.id}`,
          trackId: track.id,
          trackTitle: track.title,
          moduleId: mod.id,
          moduleTitle: mod.title,
          title: `${res.title} (${res.estimatedMinutes} min)`,
          description: res.activeTask,
          kind: "guided-resource",
          deviceTarget: res.deviceTarget,
          estimatedMinutes: res.estimatedMinutes,
          energyLevel: res.estimatedMinutes <= 12 ? "low" : "medium",
        };
        if (matchesDevice(res.deviceTarget, device)) {
          candidatesForCurrent.push(step);
        } else if (res.deviceTarget === otherDevice) {
          savedForOtherDevice.push(step);
        }
      }

      // iPhone drills
      for (const drill of guided.practice.iphone) {
        const step: DeviceActionStep = {
          id: `drill-${drill.id}`,
          trackId: track.id,
          trackTitle: track.title,
          moduleId: mod.id,
          moduleTitle: mod.title,
          title: drill.title,
          description: drill.prompt,
          kind: "iphone-drill",
          deviceTarget: "iphone",
          estimatedMinutes: drill.estimatedMinutes,
          energyLevel: drill.energyLevel,
        };
        if (device === "iphone") {
          candidatesForCurrent.push(step);
        } else {
          savedForOtherDevice.push(step);
        }
      }

      // Mac lab
      const macLabStep: DeviceActionStep = {
        id: `lab-${mod.id}`,
        trackId: track.id,
        trackTitle: track.title,
        moduleId: mod.id,
        moduleTitle: mod.title,
        title: guided.practice.mac.title,
        description: guided.practice.mac.deliverable,
        kind: "mac-lab",
        deviceTarget: "mac",
        estimatedMinutes: guided.practice.mac.durationMinutes,
        energyLevel: "high",
      };
      if (device === "mac") {
        candidatesForCurrent.push(macLabStep);
      } else {
        savedForOtherDevice.push(macLabStep);
      }
    } else {
      const target = inferModuleDevice(mod);
      const step: DeviceActionStep = {
        id: `mod-${mod.id}`,
        trackId: track.id,
        trackTitle: track.title,
        moduleId: mod.id,
        moduleTitle: mod.title,
        title: mod.actionableLab?.title ?? mod.title,
        description:
          mod.actionableLab?.deliverable ??
          mod.objectives[0] ??
          "Completar lección y evaluación del módulo.",
        kind: mod.actionableLab ? "mac-lab" : "lesson-study",
        deviceTarget: target,
        estimatedMinutes: inferModuleMinutes(mod),
        energyLevel: inferModuleEnergy(mod),
      };
      if (matchesDevice(target, device)) {
        candidatesForCurrent.push(step);
      } else {
        savedForOtherDevice.push(step);
      }
    }
  }

  return {
    device,
    otherDevice,
    continueNow: candidatesForCurrent[0] ?? savedForOtherDevice[0] ?? null,
    savedForOtherDevice: savedForOtherDevice.slice(0, 4),
  };
}
