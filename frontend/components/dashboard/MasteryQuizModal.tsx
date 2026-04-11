"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { getMasteryQuiz, MASTERY_PASS_MIN } from "@/lib/masteryQuizzes";
import type { QuizQuestion } from "@/lib/subcourseLessonEnrichment";

type Props = {
  open: boolean;
  slug: string;
  onClose: () => void;
  onPass: () => void;
};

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
  const opts = q.options as readonly [string, string, string, string];
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
      <p className="text-sm text-white/85 mb-2">{q.question}</p>
      <div className="space-y-1.5">
        {opts.map((opt, idx) => {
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

export function MasteryQuizModal({ open, slug, onClose, onPass }: Props) {
  const pack = useMemo(() => (slug ? getMasteryQuiz(slug) : null), [slug]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setAnswers({});
    setSubmitted(false);
  }, [open, slug]);

  const score = useMemo(() => {
    if (!pack) return 0;
    let s = 0;
    pack.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) s += 1;
    });
    return s;
  }, [answers, pack]);

  const submit = () => {
    if (!pack) return;
    setSubmitted(true);
    let s = 0;
    pack.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) s += 1;
    });
    if (s >= MASTERY_PASS_MIN) {
      onPass();
    }
  };

  if (!open || !pack) return null;

  const passed = submitted && score >= MASTERY_PASS_MIN;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-label="Close" />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111827] shadow-2xl">
        <div className="sticky top-0 z-[1] flex items-center justify-between border-b border-white/10 bg-[#111827]/95 px-4 py-3 backdrop-blur">
          <div>
            <h3 className="text-sm font-semibold text-white">Final mastery quiz</h3>
            <p className="text-[11px] text-white/45 mt-0.5">{pack.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/50 hover:text-white hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <p className="text-xs text-white/45">
            Pass threshold: {MASTERY_PASS_MIN}/{pack.questions.length} correct. This unlocks your certificate and mastery badge.
          </p>
          {pack.questions.map((q) => (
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
              onClick={submit}
              className="w-full rounded-lg bg-[#7c3aed] py-2.5 text-sm font-semibold text-white hover:bg-[#6d28d9]"
            >
              Submit mastery quiz
            </button>
          ) : (
            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center space-y-2">
              <p className="text-sm text-white/80">
                Score:{" "}
                <span className="font-bold text-violet-300">
                  {score}/{pack.questions.length}
                </span>
              </p>
              {passed ? (
                <p className="text-xs text-emerald-300">Passed — your certificate and badge are unlocked.</p>
              ) : (
                <p className="text-xs text-amber-200/90">Not passed — review lessons and try again.</p>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-lg border border-white/15 py-2 text-xs text-white/80 hover:bg-white/5"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
