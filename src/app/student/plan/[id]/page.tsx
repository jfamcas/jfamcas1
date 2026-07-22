import { redirect, notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getLevelContent } from "@/lib/content";
import { getCopy } from "@/lib/uiCopy";
import { CefrLevel, SkillArea, SKILL_AREA_LABELS, PLAN_STATUS_LABELS, PlanStatus } from "@/lib/types";
import NavBar from "@/components/NavBar";
import PlanWorkspace from "./PlanWorkspace";

export default async function PlanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    redirect("/login");
  }

  const plan = await prisma.actionPlan.findUnique({
    where: { id },
    include: {
      practiceAttempts: { orderBy: { createdAt: "asc" } },
      evidence: { orderBy: { createdAt: "asc" } },
      reflections: { orderBy: { createdAt: "asc" } },
    },
  });

  if (!plan || plan.studentId !== session.userId) {
    notFound();
  }

  const level = plan.cefrLevel as CefrLevel;
  const area = plan.difficultyArea as SkillArea;
  const content = getLevelContent(area, level);
  const copy = getCopy(level);

  return (
    <>
      <NavBar name={session.name} role="STUDENT" />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold text-slate-900">Your Action Plan</h1>
          <span className="badge bg-brand-50 text-brand-700">
            {SKILL_AREA_LABELS[area]} · {level}
          </span>
        </div>
        <p className="mt-2 text-slate-600">{copy.planIntro}</p>

        <section className="card mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-amber-700">1. Specific difficulty</h2>
          <p className="mt-1 text-slate-800">{plan.difficultyDetail}</p>
        </section>

        <section className="card mt-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">2. Measurable weekly goal</h2>
          <p className="mt-1 text-slate-800">{plan.weeklyGoal}</p>
        </section>

        <section className="card mt-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">3. Target grammar / vocabulary</h2>
          <p className="mt-1 text-slate-800">{plan.targetFocus}</p>
        </section>

        <section className="card mt-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">4. Repetition requirement</h2>
          <p className="mt-1 text-slate-800">{plan.repetitionRequirement}</p>
        </section>

        <section className="card mt-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">5. Success criteria</h2>
          <p className="mt-1 text-slate-800">{plan.successCriteria}</p>
        </section>

        <section className="card mt-4">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">6. Next action</h2>
          <p className="mt-1 text-slate-800">{plan.nextAction}</p>
        </section>

        <PlanWorkspace
          planId={plan.id}
          practiceTaskTitle={plan.practiceTaskTitle}
          practiceTaskDetail={plan.practiceTaskDetail}
          selfAssessmentPrompt={plan.selfAssessmentPrompt}
          exercise={content.practiceExercise}
          copy={copy}
          status={plan.status as PlanStatus}
          statusLabel={PLAN_STATUS_LABELS[plan.status as PlanStatus]}
          initialAttempts={plan.practiceAttempts.map((a) => ({
            id: a.id,
            itemsTotal: a.itemsTotal,
            itemsCorrect: a.itemsCorrect,
            createdAt: a.createdAt.toISOString(),
          }))}
          initialEvidence={plan.evidence.map((e) => ({
            id: e.id,
            type: e.type,
            content: e.content,
            createdAt: e.createdAt.toISOString(),
          }))}
          initialReflections={plan.reflections.map((r) => ({
            id: r.id,
            confidenceRating: r.confidenceRating,
            metGoal: r.metGoal,
            notes: r.notes,
            nextStepChosen: r.nextStepChosen,
            createdAt: r.createdAt.toISOString(),
          }))}
        />
      </main>
    </>
  );
}
