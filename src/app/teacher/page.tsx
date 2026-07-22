import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { SKILL_AREA_LABELS, PLAN_STATUS_LABELS, PlanStatus, SkillArea } from "@/lib/types";
import { computePlanProgress } from "@/lib/teacherInsights";
import NavBar from "@/components/NavBar";

function statusBadgeClass(status: string) {
  if (status === "COMPLETED") return "bg-green-100 text-green-800";
  if (status === "IN_PROGRESS") return "bg-amber-100 text-amber-800";
  return "bg-slate-100 text-slate-700";
}

export default async function TeacherDashboard() {
  const session = await getSession();
  if (!session || session.role !== "TEACHER") {
    redirect("/login");
  }

  const students = await prisma.user.findMany({
    where: { role: "STUDENT" },
    orderBy: { name: "asc" },
    include: {
      diagnostics: { orderBy: { createdAt: "desc" }, take: 1 },
      actionPlans: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: {
          practiceAttempts: true,
          evidence: { orderBy: { createdAt: "desc" } },
          reflections: { orderBy: { createdAt: "desc" } },
        },
      },
    },
  });

  const rows = students.map((student) => {
    const diagnostic = student.diagnostics[0] ?? null;
    const plan = student.actionPlans[0] ?? null;

    if (!plan) {
      return {
        student,
        diagnostic,
        plan: null as null,
        progressPercent: 0,
        recommendedNextStep: diagnostic
          ? "No plan yet — check that a plan was generated after the diagnostic."
          : "Student has not taken the diagnostic yet. Encourage them to start it.",
      };
    }

    const { progressPercent, recommendedNextStep } = computePlanProgress({
      status: plan.status,
      attemptCount: plan.practiceAttempts.length,
      evidenceCount: plan.evidence.length,
      reflectionCount: plan.reflections.length,
      lastReflectionNextStep: plan.reflections[0]?.nextStepChosen,
      planNextAction: plan.nextAction,
    });

    return { student, diagnostic, plan, progressPercent, recommendedNextStep };
  });

  return (
    <>
      <NavBar name={session.name} role="TEACHER" />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">Student Overview</h1>
        <p className="mt-1 text-sm text-slate-600">
          {students.length} student{students.length === 1 ? "" : "s"} · difficulty, plan, completion,
          evidence, progress, and recommended next step.
        </p>

        {students.length === 0 ? (
          <p className="card mt-6 text-slate-600">No students have signed up yet.</p>
        ) : (
          <>
            {/* Desktop table */}
            <div className="mt-6 hidden overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm sm:block">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Difficulty</th>
                    <th className="px-4 py-3">Assigned plan</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Evidence</th>
                    <th className="px-4 py-3">Progress</th>
                    <th className="px-4 py-3">Recommended next step</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map(({ student, diagnostic, plan, progressPercent, recommendedNextStep }) => (
                    <tr key={student.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{student.name}</p>
                        <p className="text-xs text-slate-500">{student.email}</p>
                        {diagnostic && (
                          <p className="mt-1 text-xs text-brand-700">CEFR {diagnostic.cefrLevel}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {diagnostic ? (
                          <>
                            <p className="font-medium text-amber-700">
                              {SKILL_AREA_LABELS[diagnostic.difficultyArea as SkillArea]}
                            </p>
                            {plan && <p className="mt-1 text-xs text-slate-500">{plan.difficultyDetail}</p>}
                          </>
                        ) : (
                          <span className="text-xs text-slate-400">No diagnostic yet</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {plan ? (
                          <>
                            <p className="text-slate-700">{plan.weeklyGoal}</p>
                          </>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {plan ? (
                          <span className={`badge ${statusBadgeClass(plan.status)}`}>
                            {PLAN_STATUS_LABELS[plan.status as PlanStatus]}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {plan && plan.evidence.length > 0 ? (
                          <details>
                            <summary className="cursor-pointer text-brand-700">
                              {plan.evidence.length} submission{plan.evidence.length === 1 ? "" : "s"}
                            </summary>
                            <ul className="mt-2 flex max-w-xs flex-col gap-2">
                              {plan.evidence.map((e) => (
                                <li key={e.id} className="rounded bg-slate-50 p-2 text-xs text-slate-600">
                                  <p className="font-medium text-slate-700">{e.type}</p>
                                  <p className="mt-0.5 line-clamp-3 whitespace-pre-wrap">{e.content}</p>
                                </li>
                              ))}
                            </ul>
                          </details>
                        ) : (
                          <span className="text-xs text-slate-400">None yet</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-2 w-24 rounded-full bg-slate-200">
                          <div
                            className="h-2 rounded-full bg-brand-600"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{progressPercent}%</p>
                      </td>
                      <td className="max-w-xs px-4 py-3 text-slate-700">{recommendedNextStep}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="mt-6 flex flex-col gap-4 sm:hidden">
              {rows.map(({ student, diagnostic, plan, progressPercent, recommendedNextStep }) => (
                <div key={student.id} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">{student.name}</p>
                      <p className="text-xs text-slate-500">{student.email}</p>
                    </div>
                    {plan && (
                      <span className={`badge ${statusBadgeClass(plan.status)}`}>
                        {PLAN_STATUS_LABELS[plan.status as PlanStatus]}
                      </span>
                    )}
                  </div>

                  {diagnostic ? (
                    <>
                      <p className="mt-3 text-xs font-medium uppercase text-slate-500">Difficulty</p>
                      <p className="text-sm font-medium text-amber-700">
                        {SKILL_AREA_LABELS[diagnostic.difficultyArea as SkillArea]}
                      </p>
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-slate-400">No diagnostic yet</p>
                  )}

                  {plan && (
                    <>
                      <p className="mt-3 text-xs font-medium uppercase text-slate-500">Weekly goal</p>
                      <p className="text-sm text-slate-700">{plan.weeklyGoal}</p>

                      <p className="mt-3 text-xs font-medium uppercase text-slate-500">Evidence</p>
                      <p className="text-sm text-slate-700">
                        {plan.evidence.length > 0
                          ? `${plan.evidence.length} submission(s)`
                          : "None yet"}
                      </p>

                      <p className="mt-3 text-xs font-medium uppercase text-slate-500">Progress</p>
                      <div className="mt-1 h-2 w-full rounded-full bg-slate-200">
                        <div
                          className="h-2 rounded-full bg-brand-600"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{progressPercent}%</p>
                    </>
                  )}

                  <p className="mt-3 text-xs font-medium uppercase text-slate-500">Recommended next step</p>
                  <p className="text-sm text-slate-700">{recommendedNextStep}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
