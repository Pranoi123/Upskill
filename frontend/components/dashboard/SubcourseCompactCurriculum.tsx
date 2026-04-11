"use client";

import { Check, Play } from "lucide-react";
import type { VideoLessonConfig } from "@/lib/subcourseVideoLessonsCatalog";

type Props = {
  lessons: VideoLessonConfig[];
  selectedLessonId: string | null;
  completed: Record<string, boolean>;
  recommendedLessonId: string | null;
  onSelectLesson: (id: string) => void;
};

function statusChip(
  lesson: VideoLessonConfig,
  isComplete: boolean,
  isActive: boolean,
  isRecommended: boolean
): { label: string; className: string } {
  if (isComplete) return { label: "Completed", className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25" };
  if (isActive) return { label: "Active", className: "bg-violet-500/15 text-violet-200 border-violet-500/35" };
  if (lesson.level === 4) return { label: "Final", className: "bg-amber-500/10 text-amber-200/90 border-amber-500/25" };
  if (isRecommended) return { label: "Recommended", className: "bg-sky-500/10 text-sky-200/90 border-sky-500/25" };
  return { label: "Open", className: "bg-white/[0.04] text-white/45 border-white/10" };
}

export function SubcourseCompactCurriculum({
  lessons,
  selectedLessonId,
  completed,
  recommendedLessonId,
  onSelectLesson,
}: Props) {
  return (
    <section id="learning-curriculum" className="scroll-mt-24">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-white tracking-tight">Curriculum</h2>
        <p className="text-xs text-white/40 mt-1">
          Select any lesson. Follow the recommended order for a guided path.
        </p>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0b1020]/80 backdrop-blur-sm divide-y divide-white/[0.06]">
        {lessons.map((lesson) => {
          const isComplete = !!completed[lesson.id];
          const isActive = selectedLessonId === lesson.id;
          const isRecommended = recommendedLessonId === lesson.id;
          const chip = statusChip(lesson, isComplete, isActive, isRecommended);

          return (
            <button
              key={lesson.id}
              type="button"
              id={`curriculum-row-${lesson.id}`}
              onClick={() => onSelectLesson(lesson.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all hover:bg-white/[0.03] ${
                isActive
                  ? "bg-violet-500/[0.06] shadow-[inset_0_0_0_1px_rgba(139,92,246,0.35)]"
                  : ""
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                  isComplete
                    ? "border-emerald-500/60 bg-emerald-500/10 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                    : isActive
                      ? "border-violet-400/70 shadow-[0_0_14px_rgba(139,92,246,0.3)]"
                      : "border-white/15 bg-white/[0.02]"
                }`}
              >
                {isComplete ? (
                  <Check className="h-4 w-4 text-emerald-400" strokeWidth={2.5} />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-white/35" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 gap-y-1">
                  <span className="text-sm font-semibold text-[#f8fafc] truncate">{lesson.title}</span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${chip.className}`}
                  >
                    {chip.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-white/40 tabular-nums">{lesson.durationLabel}</span>
                  <span className="text-[10px] text-white/25">·</span>
                  <span className="text-[11px] text-white/35">Lesson {lesson.level}</span>
                </div>
              </div>

              <Play
                className={`h-4 w-4 shrink-0 ${isActive ? "text-violet-300" : "text-white/25"}`}
                fill={isActive ? "currentColor" : "none"}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
