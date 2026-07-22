const REQUIRED_REPETITIONS = 3;

export interface PlanProgressInput {
  status: string;
  attemptCount: number;
  evidenceCount: number;
  reflectionCount: number;
  lastReflectionNextStep?: string;
  planNextAction: string;
}

export interface PlanProgress {
  progressPercent: number;
  recommendedNextStep: string;
}

/** Computes a 0-100 progress score and one concrete recommended next step for a teacher to act on. */
export function computePlanProgress(input: PlanProgressInput): PlanProgress {
  if (input.status === "COMPLETED") {
    return {
      progressPercent: 100,
      recommendedNextStep:
        input.lastReflectionNextStep ||
        "Plan completed — start a new diagnostic to identify the student's next focus area.",
    };
  }

  const practiceScore = Math.min(input.attemptCount / REQUIRED_REPETITIONS, 1) * 60;
  const evidenceScore = (input.evidenceCount > 0 ? 1 : 0) * 25;
  const reflectionScore = (input.reflectionCount > 0 ? 1 : 0) * 15;
  const progressPercent = Math.round(practiceScore + evidenceScore + reflectionScore);

  let recommendedNextStep: string;
  if (input.attemptCount === 0) {
    recommendedNextStep = `Encourage the student to start today's practice task: "${input.planNextAction}"`;
  } else if (input.attemptCount < REQUIRED_REPETITIONS) {
    recommendedNextStep = `Remind the student to complete ${
      REQUIRED_REPETITIONS - input.attemptCount
    } more practice repetition(s) this week to meet the plan's requirement.`;
  } else if (input.evidenceCount === 0) {
    recommendedNextStep = "Ask the student to submit evidence of their completed practice.";
  } else if (input.reflectionCount === 0) {
    recommendedNextStep = "Prompt the student to complete their self-assessment/reflection.";
  } else {
    recommendedNextStep = "Check in with the student — they are close to meeting this week's goal.";
  }

  return { progressPercent, recommendedNextStep };
}
