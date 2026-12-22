import type { LearningTrack, Module } from "./types";
import { aiForQaTrack } from "./ai-for-qa-roadmap";
import { englishProgressiveTrack } from "./english-progressive";
import { istqbPathTrack } from "./istqb-path";
import { systemsArchitectureTrack } from "./systems-architecture";
import { aiQualityEvalsTrack } from "./ai-quality-evals";
import { qaAutomationDevopsTrack } from "./qa-automation-devops";
import { germanProgressiveTrack } from "./german-progressive";
import { oratoryVocalPresenceTrack } from "./oratory-vocal-presence";
import { BACKLOG_LEARNING_TRACKS } from "./backlog-tracks";
import { attachGuidedLessonMetadata } from "./guided-lessons-seed";

function hydrateTrackGuidedMetadata(track: LearningTrack): LearningTrack {
  for (const level of track.levels) {
    level.modules = level.modules.map(attachGuidedLessonMetadata);
  }
  return track;
}

/**
 * Central Track Registry.
 * To add a new learning track, create a typed file implementing `LearningTrack`
 * in `/src/tracks/` and append it to this array (or create one from the UI).
 */
export const LEARNING_TRACKS: LearningTrack[] = [
  aiForQaTrack,
  englishProgressiveTrack,
  istqbPathTrack,
  aiQualityEvalsTrack,
  qaAutomationDevopsTrack,
  systemsArchitectureTrack,
  oratoryVocalPresenceTrack,
  germanProgressiveTrack,
  ...BACKLOG_LEARNING_TRACKS,
].map(hydrateTrackGuidedMetadata);

export function getTrackById(trackId: string): LearningTrack | undefined {
  return LEARNING_TRACKS.find((track) => track.id === trackId);
}

export function getAllTrackModules(track: LearningTrack): Array<{
  module: Module;
  levelId: string;
  levelCode: string;
  levelTitle: string;
  flatIndex: number;
}> {
  const result: Array<{
    module: Module;
    levelId: string;
    levelCode: string;
    levelTitle: string;
    flatIndex: number;
  }> = [];

  let index = 0;
  for (const level of track.levels) {
    for (const mod of level.modules) {
      result.push({
        module: mod,
        levelId: level.id,
        levelCode: level.code,
        levelTitle: level.title,
        flatIndex: index++,
      });
    }
  }
  return result;
}

export function findModuleInTrack(track: LearningTrack, moduleId: string) {
  return getAllTrackModules(track).find((entry) => entry.module.id === moduleId);
}
