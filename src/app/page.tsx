import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";

export default async function HomePage() {
  const session = await getSession();
  if (session) {
    redirect(session.role === "TEACHER" ? "/teacher" : "/student");
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
      <span className="badge bg-brand-50 text-brand-700">CEFR-adaptive · Measurable · Executable</span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Action Plan Coach
      </h1>
      <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
        Take a short diagnostic, discover one strength and one difficulty, and get a personalized
        10–15 minute action plan you can practice, submit evidence for, and reflect on — every step
        adapted to your CEFR level.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/signup" className="btn-primary px-6 py-3 text-base">
          Get started
        </Link>
        <Link href="/login" className="btn-secondary px-6 py-3 text-base">
          Log in
        </Link>
      </div>

      <div className="mt-12 grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
        <div className="card">
          <h2 className="font-semibold text-slate-900">1. Diagnose</h2>
          <p className="mt-1 text-sm text-slate-600">
            A short adaptive quiz finds your CEFR level, plus your strongest and weakest skill.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold text-slate-900">2. Practice</h2>
          <p className="mt-1 text-sm text-slate-600">
            Get a specific 10–15 minute plan: one difficulty, one goal, one task — no vague advice.
          </p>
        </div>
        <div className="card">
          <h2 className="font-semibold text-slate-900">3. Reflect</h2>
          <p className="mt-1 text-sm text-slate-600">
            Submit evidence, self-assess, and get your teacher's view of your progress.
          </p>
        </div>
      </div>
    </main>
  );
}
