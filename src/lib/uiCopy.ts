import { CefrLevel, tierOf } from "./types";

export interface CopySet {
  diagnosticIntro: string;
  diagnosticQuizInstructions: string;
  diagnosticSelfInstructions: string;
  correctFeedback: string;
  incorrectFeedback: string;
  planIntro: string;
  practiceInstructions: string;
  practiceCorrectFeedback: string;
  practiceIncorrectFeedback: string;
  evidenceInstructions: string;
  reflectionInstructions: string;
}

const BEGINNER: CopySet = {
  diagnosticIntro:
    "Let's find your English level. Answer each question. Do your best. There are no bad answers.",
  diagnosticQuizInstructions: "Read the question. Choose one answer.",
  diagnosticSelfInstructions: "Choose the number that is true for you. 1 = not sure, 5 = very sure.",
  correctFeedback: "Yes! That is correct.",
  incorrectFeedback: "Not quite. Look at the answer below.",
  planIntro: "Here is your plan for this week. Follow each step.",
  practiceInstructions: "Try each question. Choose one answer.",
  practiceCorrectFeedback: "Correct! Well done.",
  practiceIncorrectFeedback: "Not correct. Read the explanation and try again next time.",
  evidenceInstructions: "Show your work here. Write or paste your answer below.",
  reflectionInstructions: "Think about your work this week. Answer the questions below.",
};

const INTERMEDIATE: CopySet = {
  diagnosticIntro:
    "This short diagnostic will help identify your current level, along with one strength and one area to improve. Answer as accurately as you can.",
  diagnosticQuizInstructions: "Read the question carefully and select the best answer.",
  diagnosticSelfInstructions: "Rate how confident you feel, from 1 (not confident) to 5 (very confident).",
  correctFeedback: "Correct — nice work.",
  incorrectFeedback: "Not quite right. Check the explanation to see why.",
  planIntro: "Here is your personalized action plan for this week, based on your diagnostic results.",
  practiceInstructions: "Complete each item below. You'll get feedback after each answer.",
  practiceCorrectFeedback: "Correct — keep going.",
  practiceIncorrectFeedback: "That's not correct. Review the explanation before moving on.",
  evidenceInstructions: "Submit evidence of your completed practice — paste your written work or a summary below.",
  reflectionInstructions: "Reflect honestly on this week's practice and rate your progress.",
};

const ADVANCED: CopySet = {
  diagnosticIntro:
    "This diagnostic will pinpoint your current proficiency level as well as a specific relative strength and a specific area warranting focused attention. Respond as precisely as you can.",
  diagnosticQuizInstructions: "Read each item carefully and select the response that best reflects correct, idiomatic usage.",
  diagnosticSelfInstructions: "Rate your confidence on a scale of 1 (low) to 5 (high), considering realistic, unscripted contexts.",
  correctFeedback: "Correct — precise usage.",
  incorrectFeedback: "That's not the preferred usage here. Review the rationale below.",
  planIntro: "Below is your personalized action plan, calibrated to your diagnostic results and current proficiency.",
  practiceInstructions: "Work through each item below; a brief rationale follows every response.",
  practiceCorrectFeedback: "Correct — that reflects natural, accurate usage.",
  practiceIncorrectFeedback: "Not the preferred choice here — review the rationale, then reconsider similar cases.",
  evidenceInstructions: "Submit evidence of your completed practice — a written excerpt, transcript, or concise summary will suffice.",
  reflectionInstructions: "Critically reflect on this week's practice and rate your progress with specific justification.",
};

export function getCopy(level: CefrLevel): CopySet {
  const tier = tierOf(level);
  if (tier === "beginner") return BEGINNER;
  if (tier === "intermediate") return INTERMEDIATE;
  return ADVANCED;
}
