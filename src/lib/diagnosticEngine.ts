import {
  CEFR_LEVELS,
  CefrLevel,
  QuizItem,
  SkillArea,
  SKILL_AREAS,
} from "./types";
import {
  CONTENT_BY_AREA,
  OBJECTIVE_AREAS,
  SELF_RATED_AREAS,
  SELF_RATING_QUESTIONS,
} from "./content";

export interface DiagnosticQuestion {
  id: string;
  kind: "quiz" | "self";
  area: SkillArea;
  level?: CefrLevel;
  quizItem?: QuizItem;
  selfPrompt?: string;
}

/** Builds the fixed diagnostic: one graded item per (Grammar/Vocabulary/Reading, level),
 *  plus one self-rating question per Writing/Listening/Speaking. */
export function buildDiagnosticQuestions(): DiagnosticQuestion[] {
  const questions: DiagnosticQuestion[] = [];

  for (const area of OBJECTIVE_AREAS) {
    for (const level of CEFR_LEVELS) {
      const content = CONTENT_BY_AREA[area][CEFR_LEVELS.indexOf(level)];
      if (!content.diagnosticQuestion) continue;
      questions.push({
        id: `${area}-${level}`,
        kind: "quiz",
        area,
        level,
        quizItem: content.diagnosticQuestion,
      });
    }
  }

  for (const area of SELF_RATED_AREAS) {
    questions.push({
      id: `SELF-${area}`,
      kind: "self",
      area,
      selfPrompt: SELF_RATING_QUESTIONS[area],
    });
  }

  return questions;
}

export interface DiagnosticAnswer {
  questionId: string;
  /** For "quiz" questions: the selected option index. For "self" questions: a 1-5 rating. */
  value: number;
}

export interface DiagnosticResult {
  cefrLevel: CefrLevel;
  strengthArea: SkillArea;
  difficultyArea: SkillArea;
  scores: Record<SkillArea, number>;
  totalObjectiveCorrect: number;
  totalObjectiveQuestions: number;
}

const LEVEL_THRESHOLDS: { minCorrect: number; level: CefrLevel }[] = [
  { minCorrect: 0, level: "A1" },
  { minCorrect: 4, level: "A2" },
  { minCorrect: 7, level: "B1" },
  { minCorrect: 10, level: "B2" },
  { minCorrect: 13, level: "C1" },
  { minCorrect: 16, level: "C2" },
];

export function scoreDiagnostic(
  questions: DiagnosticQuestion[],
  answers: DiagnosticAnswer[]
): DiagnosticResult {
  const answerMap = new Map(answers.map((a) => [a.questionId, a.value]));

  const correctByArea: Record<string, number> = {};
  const totalByArea: Record<string, number> = {};
  let totalObjectiveCorrect = 0;
  let totalObjectiveQuestions = 0;

  for (const q of questions) {
    if (q.kind === "quiz" && q.quizItem) {
      totalByArea[q.area] = (totalByArea[q.area] ?? 0) + 1;
      totalObjectiveQuestions += 1;
      const given = answerMap.get(q.id);
      if (given === q.quizItem.correctIndex) {
        correctByArea[q.area] = (correctByArea[q.area] ?? 0) + 1;
        totalObjectiveCorrect += 1;
      }
    }
  }

  const scores = {} as Record<SkillArea, number>;
  for (const area of OBJECTIVE_AREAS) {
    const total = totalByArea[area] ?? 1;
    const correct = correctByArea[area] ?? 0;
    scores[area] = Math.round((correct / total) * 100);
  }
  for (const area of SELF_RATED_AREAS) {
    const rating = answerMap.get(`SELF-${area}`) ?? 3;
    scores[area] = Math.round((rating / 5) * 100);
  }

  let strengthArea: SkillArea = SKILL_AREAS[0];
  let difficultyArea: SkillArea = SKILL_AREAS[0];
  let maxScore = -Infinity;
  let minScore = Infinity;
  for (const area of SKILL_AREAS) {
    const s = scores[area];
    if (s > maxScore) {
      maxScore = s;
      strengthArea = area;
    }
    if (s < minScore) {
      minScore = s;
      difficultyArea = area;
    }
  }

  let cefrLevel: CefrLevel = "A1";
  for (const threshold of LEVEL_THRESHOLDS) {
    if (totalObjectiveCorrect >= threshold.minCorrect) {
      cefrLevel = threshold.level;
    }
  }

  return {
    cefrLevel,
    strengthArea,
    difficultyArea,
    scores,
    totalObjectiveCorrect,
    totalObjectiveQuestions,
  };
}
