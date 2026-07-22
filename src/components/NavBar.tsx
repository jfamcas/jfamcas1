"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NavBar({ name, role }: { name: string; role: "STUDENT" | "TEACHER" }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href={role === "TEACHER" ? "/teacher" : "/student"} className="flex items-center gap-2">
          <span className="text-lg font-semibold text-brand-700">Action Plan Coach</span>
        </Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-slate-600 sm:inline">
            {name} · <span className="badge bg-brand-50 text-brand-700">{role === "TEACHER" ? "Teacher" : "Student"}</span>
          </span>
          <button onClick={handleLogout} className="btn-secondary">
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
