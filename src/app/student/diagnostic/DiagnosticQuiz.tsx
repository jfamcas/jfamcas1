"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SKILL_AREA_LABELS, SkillArea } from "@/lib/types";
import { getCopy } from "@/lib/uiCopy";

interface ApiQuestion {
  id: string;
  kind: "quiz" | "self";
  area: SkillArea;
  level?: string;
  prompt?: string;
  passage?: string;
  options?: string[];
  selfPrompt?: string;
}

interface DiagnosticResultSummary {
  cefrLevel: string;
  strengthArea: SkillArea;
  difficultyArea: SkillArea;
}

const copy = getCopy("B1"); // neutral, intermediate-tier phrasing before level is known

export default function DiagnosticQuiz() {
  const router = useRouter();
  const [questions, setQuestions] = useState<ApiQuestion[] | null>(null);
  const [step, setStep] = useState(-1); // -1 = intro screen
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ planId: string; result: DiagnosticResultSummary } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/diagnostic/questions")
      .then((r) => r.json())
      .then((data) => setQuestions(data.questions))
      .catch(() => setError("Could not load the diagnostic. Please refresh the page."));
  }, []);

  if (error) {
    return <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>;
  }
  if (!questions) {
    return <p className="text-slate-600">Loading diagnostic...</p>;
  }

  if (step === -1) {
    return (
      <div className="card">
        <h1 className="text-2xl font-bold text-slate-900">English Diagnostic</h1>
        <p className="mt-3 text-slate-700">{copy.diagnosticIntro}</p>
        <p className="mt-2 text-sm text-slate-500">
          {questions.length} short questions · about 5-8 minutes
        </p>
        <button className="btn-primary mt-6" onClick={() => setStep(0)}>
          Start diagnostic
        </button>
      </div>
    );
  }

  if (result) {
    return (
      <div className="card text-center">
        <h1 className="text-2xl font-bold text-slate-900">Your results are in</h1>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-brand-50 p-4">
            <p className="text-xs font-medium uppercase text-brand-700">CEFR Level</p>
            <p className="mt-1 text-2xl font-bold text-brand-800">{result.result.cefrLevel}</p>
          </div>
          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-xs font-medium uppercase text-green-700">Strength</p>
            <p className="mt-1 text-lg font-semibold text-green-800">
              {SKILL_AREA_LABELS[result.result.strengthArea]}
            </p>
          </div>
          <div className="rounded-lg bg-amber-50 p-4">
            <p className="text-xs font-medium uppercase text-amber-700">Focus area</p>
            <p className="mt-1 text-lg font-semibold text-amber-800">
              {SKILL_AREA_LABELS[result.result.difficultyArea]}
            </p>
          </div>
        </div>
        <p className="mt-6 text-slate-700">
          We've built your personalized action plan around your {SKILL_AREA_LABELS[result.result.difficultyArea].toLowerCase()} focus area.
        </p>
        <button className="btn-primary mt-6" onClick={() => router.push(`/student/plan/${result.planId}`)}>
          View my action plan
        </button>
      </div>
    );
  }

  const q = questions[step];
  const progress = Math.round(((step + 1) / questions.length) * 100);
  const answered = answers[q.id] !== undefined;

  function selectAnswer(value: number) {
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  }

  async function next() {
    if (step < questions!.length - 1) {
      setStep(step + 1);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        answers: Object.entries(answers).map(([questionId, value]) => ({ questionId, value })),
      };
      const res = await fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong submitting your diagnostic.");
        return;
      }
      setResult({ planId: data.planId, result: data.result });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="mb-4 h-2 w-full rounded-full bg-slate-200">
        <div
          className="h-2 rounded-full bg-brand-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
        Question {step + 1} of {questions.length} · {SKILL_AREA_LABELS[q.area]}
      </p>

      <div className="card">
        {q.kind === "quiz" ? (
          <>
            <p className="mb-2 text-xs text-slate-500">{copy.diagnosticQuizInstructions}</p>
            {q.passage && (
              <p className="mb-3 rounded-lg bg-slate-50 p-3 text-sm italic text-slate-700">{q.passage}</p>
            )}
            <p className="font-medium text-slate-900">{q.prompt}</p>
            <div className="mt-4 flex flex-col gap-2">
              {q.options?.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => selectAnswer(i)}
                  className={`rounded-lg border px-4 py-2 text-left text-sm transition ${
                    answers[q.id] === i
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <p className="mb-2 text-xs text-slate-500">{copy.diagnosticSelfInstructions}</p>
            <p className="font-medium text-slate-900">{q.selfPrompt}</p>
            <div className="mt-4 flex justify-between gap-2">
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  onClick={() => selectAnswer(v)}
                  className={`flex-1 rounded-lg border px-3 py-3 text-sm font-medium transition ${
                    answers[q.id] === v
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="mt-4 flex justify-end">
        <button className="btn-primary" disabled={!answered || submitting} onClick={next}>
          {submitting
            ? "Submitting..."
            : step === questions.length - 1
              ? "Finish diagnostic"
              : "Next"}
        </button>
      </div>
    </div>
  );
}
