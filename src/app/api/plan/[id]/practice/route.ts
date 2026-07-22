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
  const itemsTotal = Number(body?.itemsTotal);
  const itemsCorrect = Number(body?.itemsCorrect);
  if (!Number.isFinite(itemsTotal) || !Number.isFinite(itemsCorrect) || itemsTotal <= 0) {
    return NextResponse.json({ error: "Invalid attempt data." }, { status: 400 });
  }

  const attempt = await prisma.practiceAttempt.create({
    data: { actionPlanId: plan.id, itemsTotal, itemsCorrect },
  });

  if (plan.status === "NOT_STARTED") {
    await prisma.actionPlan.update({ where: { id: plan.id }, data: { status: "IN_PROGRESS" } });
  }

  return NextResponse.json({ id: attempt.id });
}
