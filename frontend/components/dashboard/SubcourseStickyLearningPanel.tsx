"use client";

import { BookOpen, Layers, Medal } from "lucide-react";
import type { VideoLessonConfig } from "@/lib/subcourseVideoLessonsCatalog";

type Props = {
  courseTitle: string;
  activeLesson: VideoLessonConfig | null;
  /** Used only when there is no embed URL (fallback thumbnail). */
  previewImageSrc: string;
  onPreviewImageError: () => void;
  summary: string;
  enrolled: boolean;
  lessonComplete: boolean;
  quizDoneForActive: boolean;
  completedCount: number;
  totalLessons: number;
  progressPct: number;
  allDone: boolean;
  allLessonQuizzesDone: boolean;
  masteryPassed: boolean;
  masteryUnlocked: boolean;
  embedSrc: string | null;
  onEnroll: () => void;
  onContinue: () => void;
  onCompleteLesson: () => void;
  onStartQuiz: () => void;
  onViewFlashcards: () => void;
  onOpenMastery: () => void;
};

export function SubcourseStickyLearningPanel({
  courseTitle,
  activeLesson,
  previewImageSrc,
  onPreviewImageError,
  summary,
  enrolled,
  lessonComplete,
  quizDoneForActive,
  completedCount,
  totalLessons,
  progressPct,
  allDone,
  allLessonQuizzesDone,
  masteryPassed,
  masteryUnlocked,
  embedSrc,
  onEnroll,
  onContinue,
  onCompleteLesson,
  onStartQuiz,
  onViewFlashcards,
  onOpenMastery,
}: Props) {
  const canComplete = enrolled && activeLesson && !lessonComplete;
  const canQuiz =
    enrolled && activeLesson && lessonComplete && !quizDoneForActive;
  const canFlash = enrolled && activeLesson && quizDoneForActive;

  return (
    <div className="flex flex-col gap-4">
      {/* CARD 1 — progress + single preview + lesson text */}
      <div className="rounded-xl border border-white/[0.08] bg-[#111827]/90 backdrop-blur-md overflow-hidden shadow-lg shadow-black/30">
        <div className="p-4 border-b border-white/[0.06]">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-2">
            Course progress
          </p>
          <div className="flex items-baseline justify-between gap-2 mb-2">
            <span className="text-sm text-white/70">
              {completedCount} of {totalLessons} lessons completed
            </span>
            <span className="text-sm font-bold text-violet-300 tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="px-4 pt-3 pb-4">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-2">
            Lesson preview
          </p>

          {activeLesson ? (
            <>
              <div className="relative w-full max-h-[min(220px,38vh)] overflow-hidden rounded-lg border border-white/[0.06] bg-black/80 ring-1 ring-white/[0.04]">
                <div className="relative w-full pb-[56.25%]">
                  {embedSrc ? (
                    <iframe
                      src={embedSrc}
                      title={activeLesson.title}
                      className="absolute inset-0 h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={previewImageSrc}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                      onError={onPreviewImageError}
                    />
                  )}
                </div>
              </div>

              <p className="text-sm font-semibold text-white leading-snug mt-4">{activeLesson.title}</p>
              <p className="text-xs text-white/50 mt-1.5 leading-relaxed">{summary}</p>
              <p className="text-[11px] text-white/35 mt-2">{courseTitle}</p>
            </>
          ) : (
            <div className="text-sm text-white/45 py-2">Select a lesson from the roadmap.</div>
          )}
        </div>
      </div>

      {/* CARD 2 — actions directly under preview (always visible without scrolling past duplicate media) */}
      <div className="rounded-xl border border-white/[0.08] bg-[#111827]/90 backdrop-blur-md p-4 space-y-2 shadow-lg shadow-black/30">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40 mb-1">
          Actions
        </p>
        {!enrolled ? (
          <button
            type="button"
            onClick={onEnroll}
            className="w-full rounded-lg bg-[#7c3aed] py-2.5 text-sm font-semibold text-white hover:bg-[#6d28d9]"
          >
            Enroll to track progress
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={onContinue}
              className="w-full rounded-lg border border-white/15 bg-white/[0.04] py-2.5 text-sm font-medium text-white/90 hover:bg-white/[0.07]"
            >
              {allDone ? "Review curriculum" : "Jump to recommended lesson"}
            </button>
            <button
              type="button"
              disabled={!canComplete}
              onClick={onCompleteLesson}
              className="w-full rounded-lg bg-emerald-600/90 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              Complete Lesson
            </button>
            <button
              type="button"
              disabled={!canQuiz}
              onClick={onStartQuiz}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-violet-500/35 bg-violet-500/10 py-2.5 text-sm font-medium text-violet-100 hover:bg-violet-500/15 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Layers size={16} />
              Lesson quiz (5)
            </button>
            <button
              type="button"
              disabled={!canFlash}
              onClick={onViewFlashcards}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-white/12 py-2.5 text-sm font-medium text-white/85 hover:bg-white/[0.05] disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <BookOpen size={16} />
              View Flashcards
            </button>
            {masteryUnlocked && (
              <button
                type="button"
                disabled={masteryPassed}
                onClick={onOpenMastery}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 py-2.5 text-sm font-medium text-amber-100 hover:bg-amber-500/15 disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Medal size={16} />
                {masteryPassed ? "Mastery complete" : "Final mastery (5)"}
              </button>
            )}
            {masteryPassed && (
              <p className="text-[11px] text-emerald-300/90 text-center leading-relaxed">
                Certificate and mastery badge unlocked for this subcourse.
              </p>
            )}
            {!masteryUnlocked && allDone && !allLessonQuizzesDone && (
              <p className="text-[11px] text-white/40 text-center">
                Complete each lesson micro-quiz to unlock the final mastery quiz.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
