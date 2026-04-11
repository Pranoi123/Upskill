"use client";

import { Check, Lock, Medal, Sparkles } from "lucide-react";
import type { VideoLessonConfig } from "@/lib/subcourseVideoLessonsCatalog";

type Props = {
  lessons: VideoLessonConfig[];
  selectedLessonId: string | null;
  completed: Record<string, boolean>;
  quizDone: Record<string, boolean>;
  recommendedLessonId: string | null;
  enrolled: boolean;
  masteryUnlocked: boolean;
  masteryPassed: boolean;
  onSelectLesson: (id: string) => void;
  onScrollToMastery?: () => void;
};

export function SubcourseRoadmapCurriculum({
  lessons,
  selectedLessonId,
  completed,
  quizDone,
  recommendedLessonId,
  enrolled,
  masteryUnlocked,
  masteryPassed,
  onSelectLesson,
  onScrollToMastery,
}: Props) {
  return (
    <section className="relative" aria-label="Lesson roadmap">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-white tracking-tight">Your learning path</h2>
        <p className="text-xs text-white/40 mt-1">
          Recommended order · complete each lesson, then the 5-question check, then flashcards.
        </p>
      </div>

      <div className="relative pl-2 sm:pl-3">
        <div
          className="absolute left-[17px] sm:left-[19px] top-3 bottom-24 w-px bg-gradient-to-b from-violet-500/40 via-white/15 to-amber-500/30"
          aria-hidden
        />

        <ol className="space-y-0">
          {lessons.map((lesson, index) => {
            const isComplete = !!completed[lesson.id];
            const quizComplete = !!quizDone[lesson.id];
            const isActive = selectedLessonId === lesson.id;
            const isRecommended = recommendedLessonId === lesson.id;
            const upcoming = !isComplete && !isActive;

            return (
              <li key={lesson.id} className="relative flex gap-3 pb-8 last:pb-0">
                <div className="relative z-[1] flex flex-col items-center shrink-0 w-9">
                  <button
                    type="button"
                    id={`roadmap-lesson-${lesson.id}`}
                    onClick={() => onSelectLesson(lesson.id)}
                    className={`
                      flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300
                      ${
                        isComplete
                          ? "border-emerald-500/70 bg-emerald-500/15 text-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.35)]"
                          : isActive
                            ? "border-violet-400/90 bg-violet-500/20 text-violet-100 shadow-[0_0_22px_rgba(139,92,246,0.55)] ring-2 ring-violet-500/30"
                            : "border-white/20 bg-[#0b1020]/90 text-white/40"
                      }
                    `}
                    aria-current={isActive ? "step" : undefined}
                  >
                    {isComplete ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <span className="text-[11px] font-bold tabular-nums">{index + 1}</span>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`
                    flex-1 min-w-0 text-left rounded-xl border px-3 py-2.5 sm:px-4 sm:py-3 transition-all
                    ${
                      isActive
                        ? "border-violet-500/45 bg-violet-500/[0.08] shadow-[0_0_24px_rgba(139,92,246,0.12)]"
                        : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/12"
                    }
                  `}
                >
                  <div className="flex flex-wrap items-center gap-2 gap-y-1">
                    <span
                      className={`text-sm font-semibold ${
                        isActive ? "text-violet-100" : upcoming ? "text-white/55" : "text-[#f8fafc]"
                      }`}
                    >
                      {lesson.title}
                    </span>
                    {isRecommended && !isComplete && (
                      <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-200/90">
                        Next
                      </span>
                    )}
                    {isComplete && (
                      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-200/90">
                        Done
                      </span>
                    )}
                    {quizComplete && (
                      <span className="inline-flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-white/50">
                        <Sparkles className="h-3 w-3 text-amber-300/80" />
                        Quiz
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-white/35">
                    <span className="tabular-nums">{lesson.durationLabel}</span>
                    <span>·</span>
                    <span>Lesson {lesson.level}</span>
                    {upcoming && <span className="text-white/25">· Upcoming</span>}
                    {isActive && !isComplete && <span className="text-violet-300/80">· Active</span>}
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Mastery milestone */}
        <div className="relative flex gap-3 pt-2 mt-2">
          <div className="relative z-[1] flex flex-col items-center shrink-0 w-9">
            <div
              className={`
                flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all
                ${
                  masteryPassed
                    ? "border-amber-400/70 bg-amber-500/15 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.35)]"
                    : masteryUnlocked
                      ? "border-amber-500/50 bg-amber-500/10 text-amber-100 shadow-[0_0_18px_rgba(245,158,11,0.2)]"
                      : "border-white/15 bg-[#0b1020]/80 text-white/30"
                }
              `}
            >
              {masteryPassed ? <Medal className="h-4 w-4" /> : <Medal className="h-4 w-4 opacity-60" />}
            </div>
          </div>
          <div
            className={`
              flex-1 rounded-xl border px-3 py-3 sm:px-4
              ${
                masteryPassed
                  ? "border-amber-500/30 bg-amber-500/[0.06]"
                  : masteryUnlocked
                    ? "border-amber-500/40 bg-amber-500/[0.08]"
                    : "border-white/[0.06] bg-white/[0.02]"
              }
            `}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-white">Final mastery assessment</p>
                <p className="text-[11px] text-white/45 mt-1">
                  5 questions · Unlocks certificate & badge when passed.
                </p>
              </div>
              {!enrolled ? (
                <Lock className="h-4 w-4 text-white/25 shrink-0 mt-0.5" />
              ) : masteryUnlocked && !masteryPassed ? (
                <button
                  type="button"
                  onClick={onScrollToMastery}
                  className="shrink-0 text-[11px] font-semibold text-amber-200/90 hover:text-amber-100 underline underline-offset-2"
                >
                  Open in panel
                </button>
              ) : !masteryUnlocked ? (
                <Lock className="h-4 w-4 text-white/25 shrink-0 mt-0.5" />
              ) : (
                <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
