import type { LearningTrack } from "./types";
import {
  BACKLOG_CAREER_LIFE_TRACKS,
  derechoTechPracticoTrack,
  finanzasImpuestosCoTrack,
  healthSleepEnergyTrack,
  negotiationInfluenceTrack,
  pmbokScrumMasterTrack,
} from "./backlog-career-life";
import {
  BACKLOG_LANGUAGES_MUSIC_TRACKS,
  italianProgressiveTrack,
  japaneseProgressiveTrack,
  musicFoundationsTrack,
  portugueseProgressiveTrack,
} from "./backlog-languages-music";

export {
  derechoTechPracticoTrack,
  finanzasImpuestosCoTrack,
  healthSleepEnergyTrack,
  italianProgressiveTrack,
  japaneseProgressiveTrack,
  musicFoundationsTrack,
  negotiationInfluenceTrack,
  pmbokScrumMasterTrack,
  portugueseProgressiveTrack,
};

export const BACKLOG_LEARNING_TRACKS: LearningTrack[] = [
  ...BACKLOG_CAREER_LIFE_TRACKS,
  ...BACKLOG_LANGUAGES_MUSIC_TRACKS,
];
