import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const plan = await prisma.actionPlan.findUnique({ where: { id } });
  if (!plan || plan.studentId !== session.userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  const confidenceRating = Number(body?.confidenceRating);
  const metGoal = body?.metGoal;
  const notes = typeof body?.notes === "string" ? body.notes.trim() : "";
  const nextStepChosen = typeof body?.nextStepChosen === "string" ? body.nextStepChosen.trim() : "";

  if (
    !Number.isFinite(confidenceRating) ||
    confidenceRating < 1 ||
    confidenceRating > 5 ||
    typeof metGoal !== "boolean" ||
    !notes ||
    !nextStepChosen
  ) {
    return NextResponse.json({ error: "All reflection fields are required." }, { status: 400 });
  }

  const reflection = await prisma.reflection.create({
    data: { actionPlanId: plan.id, confidenceRating, metGoal, notes, nextStepChosen },
  });

  await prisma.actionPlan.update({
    where: { id: plan.id },
    data: { status: metGoal ? "COMPLETED" : "IN_PROGRESS" },
  });

  return NextResponse.json({ id: reflection.id });
}
