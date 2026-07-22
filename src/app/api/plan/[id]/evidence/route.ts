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
  const type = typeof body?.type === "string" ? body.type.trim() : "";
  const content = typeof body?.content === "string" ? body.content.trim() : "";
  if (!type || !content) {
    return NextResponse.json({ error: "Evidence type and content are required." }, { status: 400 });
  }

  const evidence = await prisma.evidence.create({
    data: { actionPlanId: plan.id, type, content },
  });

  if (plan.status === "NOT_STARTED") {
    await prisma.actionPlan.update({ where: { id: plan.id }, data: { status: "IN_PROGRESS" } });
  }

  return NextResponse.json({ id: evidence.id });
}
