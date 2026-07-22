import { LevelContent, SkillArea, CefrLevel, levelIndex } from "../types";
import grammar from "./grammar";
import vocabulary from "./vocabulary";
import reading from "./reading";
import writing from "./writing";
import listening from "./listening";
import speaking from "./speaking";

export const CONTENT_BY_AREA: Record<SkillArea, LevelContent[]> = {
  GRAMMAR: grammar,
  VOCABULARY: vocabulary,
  READING: reading,
  WRITING: writing,
  LISTENING: listening,
  SPEAKING: speaking,
};

/** Areas that have an objectively-graded diagnostic question at every level. */
export const OBJECTIVE_AREAS: SkillArea[] = ["GRAMMAR", "VOCABULARY", "READING"];

/** Areas assessed in the diagnostic via a single self-rating (confidence) question. */
export const SELF_RATED_AREAS: SkillArea[] = ["WRITING", "LISTENING", "SPEAKING"];

export const SELF_RATING_QUESTIONS: Record<string, string> = {
  WRITING: "How confident are you writing a clear, well-organized paragraph in English without help?",
  LISTENING: "How confident are you understanding spoken English at natural speed (conversations, videos, podcasts)?",
  SPEAKING: "How confident are you speaking English fluently in an unplanned, real-time conversation?",
};

export function getLevelContent(area: SkillArea, level: CefrLevel): LevelContent {
  return CONTENT_BY_AREA[area][levelIndex(level)];
}
