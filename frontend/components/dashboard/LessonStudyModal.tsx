"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { getLessonEnrichment, type QuizQuestion } from "@/lib/subcourseLessonEnrichment";

type Props = {
  open: boolean;
  /** Open directly to flashcards (e.g. from “View Flashcards”) */
  defaultStep?: "quiz" | "flashcards";
  lessonTitle: string;
  courseTitle: string;
  onClose: () => void;
  /** Called once when quiz is submitted (any score); flashcards always follow in-modal */
  onQuizComplete: (score: number, outOf: number) => void;
};

export function LessonStudyModal({
  open,
  defaultStep = "quiz",
  lessonTitle,
  courseTitle,
  onClose,
  onQuizComplete,
}: Props) {
  const enrichment = useMemo(
    () => getLessonEnrichment(lessonTitle, courseTitle),
    [lessonTitle, courseTitle]
  );

  const [step, setStep] = useState<"quiz" | "flashcards">("quiz");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [flashIndex, setFlashIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    setStep(defaultStep);
    setAnswers({});
    setSubmitted(false);
    setFlashIndex(0);
  }, [open, lessonTitle, defaultStep]);

  const score = useMemo(() => {
    let s = 0;
    enrichment.quiz.forEach((q) => {
      if (answers[q.id] === q.correctIndex) s += 1;
    });
    return s;
  }, [submitted, answers, enrichment.quiz]);

  const submitQuiz = () => {
    setSubmitted(true);
    let s = 0;
    enrichment.quiz.forEach((q) => {
      if (answers[q.id] === q.correctIndex) s += 1;
    });
    onQuizComplete(s, enrichment.quiz.length);
  };

  const goToFlashcards = () => {
    setStep("flashcards");
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111827] shadow-2xl">
        <div className="sticky top-0 z-[1] flex items-center justify-between border-b border-white/10 bg-[#111827]/95 px-4 py-3 backdrop-blur">
          <h3 className="text-sm font-semibold text-white">
            {step === "quiz" ? "Lesson quiz" : "Revision flashcards"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/50 hover:text-white hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        {step === "quiz" && (
          <div className="p-4 space-y-4">
            <p className="text-xs text-white/45">{lessonTitle}</p>
            {enrichment.quiz.map((q) => (
              <QuizBlock
                key={q.id}
                q={q}
                value={answers[q.id]}
                disabled={submitted}
                onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
                showCorrect={submitted}
              />
            ))}
            {!submitted ? (
              <button
                type="button"
                onClick={submitQuiz}
                className="w-full rounded-lg bg-[#7c3aed] py-2.5 text-sm font-semibold text-white hover:bg-[#6d28d9]"
              >
                Submit answers
              </button>
            ) : (
              <div className="space-y-3">
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center">
                  <p className="text-sm text-white/80">
                    Score:{" "}
                    <span className="font-bold text-violet-300">
                      {score}/{enrichment.quiz.length}
                    </span>
                  </p>
                  <p className="text-xs text-white/45 mt-1">
                    Review flashcards next — generated for this lesson regardless of score.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goToFlashcards}
                  className="w-full rounded-lg border border-violet-500/40 bg-violet-500/10 py-2.5 text-sm font-semibold text-violet-100 hover:bg-violet-500/20"
                >
                  Continue to flashcards
                </button>
              </div>
            )}
          </div>
        )}

        {step === "flashcards" && (
          <div className="p-4">
            <p className="text-xs text-white/45 mb-3">{lessonTitle}</p>
            <div className="rounded-xl border border-white/10 bg-[#0b1020] p-4 min-h-[180px] flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/35 mb-1">Front</p>
                <p className="text-sm text-[#f1f5f9]">{enrichment.flashcards[flashIndex]?.front}</p>
              </div>
              <div className="border-t border-white/10 pt-3 mt-3">
                <p className="text-[10px] uppercase tracking-wider text-white/35 mb-1">Back</p>
                <p className="text-sm text-white/70">{enrichment.flashcards[flashIndex]?.back}</p>
              </div>
            </div>
            <div className="flex justify-between items-center mt-4 gap-2">
              <button
                type="button"
                disabled={flashIndex === 0}
                onClick={() => setFlashIndex((i) => Math.max(0, i - 1))}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/70 disabled:opacity-30 hover:bg-white/5"
              >
                Prev
              </button>
              <span className="text-xs text-white/40">
                {flashIndex + 1} / {enrichment.flashcards.length}
              </span>
              <button
                type="button"
                disabled={flashIndex >= enrichment.flashcards.length - 1}
                onClick={() =>
                  setFlashIndex((i) => Math.min(enrichment.flashcards.length - 1, i + 1))
                }
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/70 disabled:opacity-30 hover:bg-white/5"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function QuizBlock({
  q,
  value,
  onChange,
  disabled,
  showCorrect,
}: {
  q: QuizQuestion;
  value: number | undefined;
  onChange: (v: number) => void;
  disabled: boolean;
  showCorrect: boolean;
}) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
      <p className="text-sm text-white/85 mb-2">{q.question}</p>
      <div className="space-y-1.5">
        {q.options.map((opt, idx) => {
          const selected = value === idx;
          const isCorrect = idx === q.correctIndex;
          let rowClass = "border-white/10 bg-transparent hover:bg-white/[0.04]";
          if (showCorrect) {
            if (isCorrect) rowClass = "border-emerald-500/40 bg-emerald-500/10";
            else if (selected && !isCorrect) rowClass = "border-red-500/30 bg-red-500/5";
          } else if (selected) rowClass = "border-violet-500/40 bg-violet-500/10";

          return (
            <button
              key={idx}
              type="button"
              disabled={disabled}
              onClick={() => onChange(idx)}
              className={`w-full text-left rounded-lg border px-2.5 py-2 text-xs text-white/80 transition-colors ${rowClass}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
