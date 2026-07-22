import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { PLAN_STATUS_LABELS, SKILL_AREA_LABELS, PlanStatus, SkillArea } from "@/lib/types";
import NavBar from "@/components/NavBar";

function statusBadgeClass(status: string) {
  if (status === "COMPLETED") return "bg-green-100 text-green-800";
  if (status === "IN_PROGRESS") return "bg-amber-100 text-amber-800";
  return "bg-slate-100 text-slate-700";
}

export default async function StudentDashboard() {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    redirect("/login");
  }

  const [latestDiagnostic, plans] = await Promise.all([
    prisma.diagnosticAttempt.findFirst({
      where: { studentId: session.userId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.actionPlan.findMany({
      where: { studentId: session.userId },
      orderBy: { createdAt: "desc" },
      include: { evidence: true, practiceAttempts: true, reflections: true },
    }),
  ]);

  const currentPlan = plans[0];

  return (
    <>
      <NavBar name={session.name} role="STUDENT" />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-slate-900">Welcome, {session.name.split(" ")[0]}</h1>
          <Link href="/student/diagnostic" className="btn-secondary">
            {latestDiagnostic ? "Retake diagnostic" : "Take diagnostic"}
          </Link>
        </div>

        {!latestDiagnostic ? (
          <div className="card mt-6 text-center">
            <p className="text-slate-700">
              You haven't taken the diagnostic yet. It takes about 5-8 minutes and identifies your
              CEFR level, one strength, and one difficulty to focus on.
            </p>
            <Link href="/student/diagnostic" className="btn-primary mt-4 inline-flex">
              Start your diagnostic
            </Link>
          </div>
        ) : (
          <>
            <div className="card mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase text-slate-500">CEFR Level</p>
                <p className="mt-1 text-xl font-bold text-brand-700">{latestDiagnostic.cefrLevel}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-slate-500">Strength</p>
                <p className="mt-1 text-xl font-semibold text-green-700">
                  {SKILL_AREA_LABELS[latestDiagnostic.strengthArea as SkillArea]}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-slate-500">Focus area</p>
                <p className="mt-1 text-xl font-semibold text-amber-700">
                  {SKILL_AREA_LABELS[latestDiagnostic.difficultyArea as SkillArea]}
                </p>
              </div>
            </div>

            {currentPlan && (
              <div className="card mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-slate-900">Current action plan</h2>
                  <span className={`badge ${statusBadgeClass(currentPlan.status)}`}>
                    {PLAN_STATUS_LABELS[currentPlan.status as PlanStatus]}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{currentPlan.difficultyDetail}</p>
                <p className="mt-3 text-sm font-medium text-slate-700">Weekly goal</p>
                <p className="text-sm text-slate-600">{currentPlan.weeklyGoal}</p>
                <Link href={`/student/plan/${currentPlan.id}`} className="btn-primary mt-4 inline-flex">
                  Open plan
                </Link>
              </div>
            )}

            {plans.length > 1 && (
              <div className="mt-8">
                <h2 className="text-lg font-semibold text-slate-900">Plan history</h2>
                <ul className="mt-3 flex flex-col gap-2">
                  {plans.slice(1).map((p) => (
                    <li key={p.id} className="card flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {SKILL_AREA_LABELS[p.difficultyArea as SkillArea]} · {p.cefrLevel}
                        </p>
                        <p className="text-xs text-slate-500">{new Date(p.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`badge ${statusBadgeClass(p.status)}`}>
                          {PLAN_STATUS_LABELS[p.status as PlanStatus]}
                        </span>
                        <Link href={`/student/plan/${p.id}`} className="btn-secondary text-xs">
                          View
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
