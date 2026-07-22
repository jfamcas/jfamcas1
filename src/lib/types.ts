export const ROLES = ["STUDENT", "TEACHER"] as const;
export type Role = (typeof ROLES)[number];

export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type CefrLevel = (typeof CEFR_LEVELS)[number];

export const SKILL_AREAS = [
  "GRAMMAR",
  "VOCABULARY",
  "READING",
  "WRITING",
  "LISTENING",
  "SPEAKING",
] as const;
export type SkillArea = (typeof SKILL_AREAS)[number];

export const SKILL_AREA_LABELS: Record<SkillArea, string> = {
  GRAMMAR: "Grammar",
  VOCABULARY: "Vocabulary",
  READING: "Reading",
  WRITING: "Writing",
  LISTENING: "Listening",
  SPEAKING: "Speaking",
};

export const PLAN_STATUSES = ["NOT_STARTED", "IN_PROGRESS", "COMPLETED"] as const;
export type PlanStatus = (typeof PLAN_STATUSES)[number];

export const PLAN_STATUS_LABELS: Record<PlanStatus, string> = {
  NOT_STARTED: "Not started",
  IN_PROGRESS: "In progress",
  COMPLETED: "Completed",
};

/** Objectively-graded multiple-choice item used in the diagnostic and in practice exercises. */
export interface QuizItem {
  prompt: string;
  passage?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/** A self-rated confidence question, used for skills that a short quiz can't objectively grade (Writing, Listening, Speaking). */
export interface SelfRatingItem {
  prompt: string;
}

export interface PracticeExercise {
  instructions: string;
  items: QuizItem[];
}

/** All content tied to one (skill area, CEFR level) combination. */
export interface LevelContent {
  level: CefrLevel;
  /** Short, specific name of the focus point, e.g. "Past Simple vs Present Perfect". */
  subtopic: string;
  /** One concrete, specific difficulty description (never vague). */
  difficultyDetail: string;
  /** The specific grammar/vocabulary target tied to this difficulty. */
  targetFocus: string;
  /** One specific, executable next action that produces evidence. */
  nextAction: string;
  /** Objectively-graded diagnostic question (Grammar / Vocabulary / Reading only). */
  diagnosticQuestion?: QuizItem;
  practiceExercise: PracticeExercise;
}

export function levelIndex(level: CefrLevel): number {
  return CEFR_LEVELS.indexOf(level);
}

export function tierOf(level: CefrLevel): "beginner" | "intermediate" | "advanced" {
  const i = levelIndex(level);
  if (i <= 1) return "beginner";
  if (i <= 3) return "intermediate";
  return "advanced";
}
