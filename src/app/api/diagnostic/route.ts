import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { buildDiagnosticQuestions, scoreDiagnostic, DiagnosticAnswer } from "@/lib/diagnosticEngine";
import { generateActionPlan } from "@/lib/planEngine";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const answers = body?.answers as DiagnosticAnswer[] | undefined;
  if (!answers || !Array.isArray(answers)) {
    return NextResponse.json({ error: "Missing answers." }, { status: 400 });
  }

  const questions = buildDiagnosticQuestions();
  const result = scoreDiagnostic(questions, answers);

  const diagnostic = await prisma.diagnosticAttempt.create({
    data: {
      studentId: session.userId,
      cefrLevel: result.cefrLevel,
      strengthArea: result.strengthArea,
      difficultyArea: result.difficultyArea,
      scoresJson: JSON.stringify(result.scores),
    },
  });

  const generated = generateActionPlan(result.difficultyArea, result.cefrLevel, diagnostic.createdAt);

  const plan = await prisma.actionPlan.create({
    data: {
      studentId: session.userId,
      diagnosticId: diagnostic.id,
      cefrLevel: generated.cefrLevel,
      difficultyArea: generated.difficultyArea,
      difficultyDetail: generated.difficultyDetail,
      weeklyGoal: generated.weeklyGoal,
      practiceTaskTitle: generated.practiceTaskTitle,
      practiceTaskDetail: generated.practiceTaskDetail,
      targetFocus: generated.targetFocus,
      repetitionRequirement: generated.repetitionRequirement,
      successCriteria: generated.successCriteria,
      selfAssessmentPrompt: generated.selfAssessmentPrompt,
      nextAction: generated.nextAction,
      status: "NOT_STARTED",
    },
  });

  return NextResponse.json({
    diagnosticId: diagnostic.id,
    planId: plan.id,
    result,
  });
}
