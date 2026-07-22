"use client";

import { useState } from "react";
import { PracticeExercise } from "@/lib/types";
import { CopySet } from "@/lib/uiCopy";

interface Attempt {
  id: string;
  itemsTotal: number;
  itemsCorrect: number;
  createdAt: string;
}
interface EvidenceItem {
  id: string;
  type: string;
  content: string;
  createdAt: string;
}
interface ReflectionItem {
  id: string;
  confidenceRating: number;
  metGoal: boolean;
  notes: string;
  nextStepChosen: string;
  createdAt: string;
}

export default function PlanWorkspace({
  planId,
  practiceTaskTitle,
  practiceTaskDetail,
  selfAssessmentPrompt,
  exercise,
  copy,
  status,
  statusLabel,
  initialAttempts,
  initialEvidence,
  initialReflections,
}: {
  planId: string;
  practiceTaskTitle: string;
  practiceTaskDetail: string;
  selfAssessmentPrompt: string;
  exercise: PracticeExercise;
  copy: CopySet;
  status: string;
  statusLabel: string;
  initialAttempts: Attempt[];
  initialEvidence: EvidenceItem[];
  initialReflections: ReflectionItem[];
}) {
  const [currentStatus, setCurrentStatus] = useState(status);
  const [currentStatusLabel, setCurrentStatusLabel] = useState(statusLabel);
  const [attempts, setAttempts] = useState(initialAttempts);
  const [evidenceList, setEvidenceList] = useState(initialEvidence);
  const [reflections, setReflections] = useState(initialReflections);

  // Practice exercise state
  const [started, setStarted] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [logging, setLogging] = useState(false);

  // Evidence form state
  const [evidenceType, setEvidenceType] = useState("Written response");
  const [evidenceContent, setEvidenceContent] = useState("");
  const [evidenceSubmitting, setEvidenceSubmitting] = useState(false);

  // Reflection form state
  const [confidenceRating, setConfidenceRating] = useState(3);
  const [metGoal, setMetGoal] = useState<boolean | null>(null);
  const [notes, setNotes] = useState("");
  const [nextStepChosen, setNextStepChosen] = useState("");
  const [reflectionSubmitting, setReflectionSubmitting] = useState(false);

  async function markInProgressIfNeeded() {
    if (currentStatus === "NOT_STARTED") {
      setCurrentStatus("IN_PROGRESS");
      setCurrentStatusLabel("In progress");
    }
  }

  function chooseAnswer(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === exercise.items[qIndex].correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  }

  function nextQuestion() {
    if (qIndex < exercise.items.length - 1) {
      setQIndex(qIndex + 1);
      setSelected(null);
    } else {
      setFinished(true);
      void logAttempt();
    }
  }

  async function logAttempt() {
    setLogging(true);
    await markInProgressIfNeeded();
    try {
      const res = await fetch(`/api/plan/${planId}/practice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemsTotal: exercise.items.length, itemsCorrect: correctCount }),
      });
      const data = await res.json();
      if (res.ok) {
        setAttempts((prev) => [
          ...prev,
          { id: data.id, itemsTotal: exercise.items.length, itemsCorrect: correctCount, createdAt: new Date().toISOString() },
        ]);
      }
    } finally {
      setLogging(false);
    }
  }

  function restartExercise() {
    setStarted(true);
    setQIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setFinished(false);
  }

  async function submitEvidence(e: React.FormEvent) {
    e.preventDefault();
    if (!evidenceContent.trim()) return;
    setEvidenceSubmitting(true);
    await markInProgressIfNeeded();
    try {
      const res = await fetch(`/api/plan/${planId}/evidence`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: evidenceType, content: evidenceContent }),
      });
      const data = await res.json();
      if (res.ok) {
        setEvidenceList((prev) => [
          ...prev,
          { id: data.id, type: evidenceType, content: evidenceContent, createdAt: new Date().toISOString() },
        ]);
        setEvidenceContent("");
      }
    } finally {
      setEvidenceSubmitting(false);
    }
  }

  async function submitReflection(e: React.FormEvent) {
    e.preventDefault();
    if (metGoal === null || !notes.trim() || !nextStepChosen.trim()) return;
    setReflectionSubmitting(true);
    try {
      const res = await fetch(`/api/plan/${planId}/reflection`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confidenceRating, metGoal, notes, nextStepChosen }),
      });
      const data = await res.json();
      if (res.ok) {
        setReflections((prev) => [
          ...prev,
          { id: data.id, confidenceRating, metGoal, notes, nextStepChosen, createdAt: new Date().toISOString() },
        ]);
        if (metGoal) {
          setCurrentStatus("COMPLETED");
          setCurrentStatusLabel("Completed");
        }
        setNotes("");
        setNextStepChosen("");
      }
    } finally {
      setReflectionSubmitting(false);
    }
  }

  const statusClass =
    currentStatus === "COMPLETED"
      ? "bg-green-100 text-green-800"
      : currentStatus === "IN_PROGRESS"
        ? "bg-amber-100 text-amber-800"
        : "bg-slate-100 text-slate-700";

  return (
    <>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-slate-500">Plan status</span>
        <span className={`badge ${statusClass}`}>{currentStatusLabel}</span>
      </div>

      {/* 7. Immediate practice task */}
      <section className="card mt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">7. Practice task (do this now)</h2>
        <p className="mt-1 font-medium text-slate-900">{practiceTaskTitle}</p>
        <p className="mt-1 text-sm text-slate-600">{practiceTaskDetail}</p>

        {!started ? (
          <button className="btn-primary mt-4" onClick={restartExercise}>
            Start practice
          </button>
        ) : !finished ? (
          <div className="mt-4 rounded-lg border border-slate-200 p-4">
            <p className="mb-2 text-xs text-slate-500">
              {copy.practiceInstructions} ({qIndex + 1}/{exercise.items.length})
            </p>
            {exercise.items[qIndex].passage && (
              <p className="mb-2 rounded bg-slate-50 p-3 text-sm italic text-slate-700">
                {exercise.items[qIndex].passage}
              </p>
            )}
            <p className="font-medium text-slate-900">{exercise.items[qIndex].prompt}</p>
            <div className="mt-3 flex flex-col gap-2">
              {exercise.items[qIndex].options.map((opt, i) => {
                const isCorrect = i === exercise.items[qIndex].correctIndex;
                const isSelected = selected === i;
                let cls = "border-slate-300 hover:bg-slate-50";
                if (selected !== null) {
                  if (isCorrect) cls = "border-green-600 bg-green-50 text-green-800";
                  else if (isSelected) cls = "border-red-500 bg-red-50 text-red-800";
                }
                return (
                  <button
                    key={i}
                    disabled={selected !== null}
                    onClick={() => chooseAnswer(i)}
                    className={`rounded-lg border px-4 py-2 text-left text-sm transition ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                <p className={selected === exercise.items[qIndex].correctIndex ? "text-green-700" : "text-red-700"}>
                  {selected === exercise.items[qIndex].correctIndex
                    ? copy.practiceCorrectFeedback
                    : copy.practiceIncorrectFeedback}
                </p>
                <p className="mt-1 text-slate-600">{exercise.items[qIndex].explanation}</p>
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <button className="btn-primary" disabled={selected === null} onClick={nextQuestion}>
                {qIndex === exercise.items.length - 1 ? "Finish" : "Next"}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-lg bg-brand-50 p-4">
            <p className="font-semibold text-brand-800">
              Score: {correctCount}/{exercise.items.length} (
              {Math.round((correctCount / exercise.items.length) * 100)}%)
            </p>
            <button className="btn-secondary mt-3" disabled={logging} onClick={restartExercise}>
              Practice again
            </button>
          </div>
        )}

        {attempts.length > 0 && (
          <div className="mt-4">
            <p className="text-xs font-medium text-slate-500">Attempt history</p>
            <ul className="mt-1 flex flex-col gap-1">
              {attempts.map((a) => (
                <li key={a.id} className="text-sm text-slate-600">
                  {a.itemsCorrect}/{a.itemsTotal} — {new Date(a.createdAt).toLocaleString()}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Evidence submission */}
      <section className="card mt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">Submit evidence</h2>
        <p className="mt-1 text-sm text-slate-600">{copy.evidenceInstructions}</p>
        <form onSubmit={submitEvidence} className="mt-3 flex flex-col gap-3">
          <select
            value={evidenceType}
            onChange={(e) => setEvidenceType(e.target.value)}
            className="input-field w-full sm:w-64"
          >
            <option>Written response</option>
            <option>Recording transcript</option>
            <option>Writing sample</option>
            <option>Other</option>
          </select>
          <textarea
            className="input-field min-h-24"
            placeholder="Paste or write your evidence here..."
            value={evidenceContent}
            onChange={(e) => setEvidenceContent(e.target.value)}
          />
          <button type="submit" className="btn-primary self-start" disabled={evidenceSubmitting}>
            {evidenceSubmitting ? "Submitting..." : "Submit evidence"}
          </button>
        </form>

        {evidenceList.length > 0 && (
          <ul className="mt-4 flex flex-col gap-2">
            {evidenceList.map((e) => (
              <li key={e.id} className="rounded-lg bg-slate-50 p-3 text-sm">
                <p className="font-medium text-slate-700">
                  {e.type} · {new Date(e.createdAt).toLocaleString()}
                </p>
                <p className="mt-1 whitespace-pre-wrap text-slate-600">{e.content}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 8. Self-assessment / reflection */}
      <section className="card mt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-700">8. Self-assessment</h2>
        <p className="mt-1 text-sm text-slate-600">{selfAssessmentPrompt}</p>
        <p className="mt-2 text-xs text-slate-500">{copy.reflectionInstructions}</p>

        <form onSubmit={submitReflection} className="mt-3 flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Confidence (1-5)</label>
            <div className="mt-1 flex gap-2">
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setConfidenceRating(v)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    confidenceRating === v
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Did you meet this week's goal?</label>
            <div className="mt-1 flex gap-2">
              <button
                type="button"
                onClick={() => setMetGoal(true)}
                className={metGoal === true ? "btn-primary flex-1" : "btn-secondary flex-1"}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setMetGoal(false)}
                className={metGoal === false ? "btn-primary flex-1" : "btn-secondary flex-1"}
              >
                Not yet
              </button>
            </div>
          </div>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            One specific example from your practice
            <textarea
              className="input-field min-h-20"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. I correctly used present perfect in sentence 3, but missed it in sentence 5."
            />
          </label>

          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            Your next action
            <textarea
              className="input-field min-h-16"
              value={nextStepChosen}
              onChange={(e) => setNextStepChosen(e.target.value)}
              placeholder="e.g. Repeat the exercise again tomorrow and ask a friend to check my 3 example sentences."
            />
          </label>

          <button type="submit" className="btn-primary self-start" disabled={reflectionSubmitting}>
            {reflectionSubmitting ? "Saving..." : "Submit reflection"}
          </button>
        </form>

        {reflections.length > 0 && (
          <ul className="mt-4 flex flex-col gap-2">
            {reflections.map((r) => (
              <li key={r.id} className="rounded-lg bg-slate-50 p-3 text-sm">
                <p className="font-medium text-slate-700">
                  Confidence {r.confidenceRating}/5 · Goal met: {r.metGoal ? "Yes" : "Not yet"} ·{" "}
                  {new Date(r.createdAt).toLocaleString()}
                </p>
                <p className="mt-1 text-slate-600">{r.notes}</p>
                <p className="mt-1 text-slate-500">Next: {r.nextStepChosen}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
