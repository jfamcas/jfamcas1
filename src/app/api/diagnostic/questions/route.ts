import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { buildDiagnosticQuestions } from "@/lib/diagnosticEngine";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const questions = buildDiagnosticQuestions().map((q) => ({
    id: q.id,
    kind: q.kind,
    area: q.area,
    level: q.level,
    prompt: q.quizItem?.prompt,
    passage: q.quizItem?.passage,
    options: q.quizItem?.options,
    selfPrompt: q.selfPrompt,
  }));

  return NextResponse.json({ questions });
}
