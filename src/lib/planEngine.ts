import { CefrLevel, SkillArea, SKILL_AREA_LABELS } from "./types";
import { getLevelContent } from "./content";

export interface GeneratedPlanFields {
  cefrLevel: CefrLevel;
  difficultyArea: SkillArea;
  difficultyDetail: string;
  weeklyGoal: string;
  practiceTaskTitle: string;
  practiceTaskDetail: string;
  targetFocus: string;
  repetitionRequirement: string;
  successCriteria: string;
  selfAssessmentPrompt: string;
  nextAction: string;
}

function formatDeadline(from: Date): string {
  const deadline = new Date(from.getTime());
  deadline.setDate(deadline.getDate() + 7);
  return deadline.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

/**
 * Generates a fully specific, measurable, executable action plan for one
 * (skill area, CEFR level) pair. Every field is concrete: no "practice more".
 */
export function generateActionPlan(
  area: SkillArea,
  level: CefrLevel,
  createdAt: Date = new Date()
): GeneratedPlanFields {
  const content = getLevelContent(area, level);
  const areaLabel = SKILL_AREA_LABELS[area];
  const deadline = formatDeadline(createdAt);
  const itemCount = content.practiceExercise.items.length;
  const passCount = Math.max(4, Math.ceil(itemCount * 0.8));

  const weeklyGoal = `By ${deadline}, score at least ${passCount}/${itemCount} (${Math.round(
    (passCount / itemCount) * 100
  )}%) on two separate practice attempts targeting "${content.subtopic}".`;

  const practiceTaskTitle = `Practice now: ${content.subtopic}`;
  const practiceTaskDetail = `${content.practiceExercise.instructions} This ${itemCount}-item exercise takes about 5-7 minutes — do it now, right after reviewing your difficulty below.`;

  const repetitionRequirement = `Repeat this ${itemCount}-item exercise 3 times this week, on 3 different days (not back-to-back), completing all 3 attempts before ${deadline}.`;

  const successCriteria = `You have succeeded when you score at least ${passCount}/${itemCount} (${Math.round(
    (passCount / itemCount) * 100
  )}%) on at least 2 of your 3 attempts, and can correctly use "${content.targetFocus}" in one piece of your own original ${
    area === "SPEAKING" ? "speech" : area === "LISTENING" ? "listening notes" : "writing"
  } without checking a reference.`;

  const selfAssessmentPrompt = `After each attempt, rate your confidence (1 = not confident, 5 = very confident) using "${content.subtopic}" correctly, and write down one specific example from the exercise where you got it right or wrong. Confirm at the end of the week whether you met your weekly goal above.`;

  return {
    cefrLevel: level,
    difficultyArea: area,
    difficultyDetail: content.difficultyDetail,
    weeklyGoal,
    practiceTaskTitle,
    practiceTaskDetail,
    targetFocus: content.targetFocus,
    repetitionRequirement,
    successCriteria,
    selfAssessmentPrompt,
    nextAction: content.nextAction,
  };
}
