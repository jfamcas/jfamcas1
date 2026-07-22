import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import DiagnosticQuiz from "./DiagnosticQuiz";

export default async function DiagnosticPage() {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") {
    redirect("/login");
  }

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-4 py-10 sm:px-6">
      <DiagnosticQuiz />
    </main>
  );
}
