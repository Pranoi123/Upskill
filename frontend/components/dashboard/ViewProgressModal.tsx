"use client";

import type { ReactNode } from "react";
import { X, Flame, BookOpen, Award, Layers, Trophy, Sparkles, TrendingUp } from "lucide-react";
import type { SkillUpAggregatedProgress } from "@/lib/skillUpLocalProgress";

type Props = {
  open: boolean;
  onClose: () => void;
  progress: SkillUpAggregatedProgress;
};

export function ViewProgressModal({ open, onClose, progress }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0f1117] shadow-2xl">
        <div className="sticky top-0 z-[1] flex items-center justify-between border-b border-white/10 bg-[#0f1117]/95 px-5 py-4 backdrop-blur">
          <div>
            <h2 className="text-lg font-bold text-white">Your progress</h2>
            <p className="text-xs text-white/45 mt-0.5">
              Synced to local lesson completion, quizzes, and mastery passes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/50 hover:text-white hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-6">
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <Metric
              icon={<Flame size={18} />}
              label="Streak"
              value={`${progress.streak} days`}
              accent="text-orange-300"
            />
            <Metric
              icon={<TrendingUp size={18} />}
              label="Best streak"
              value={`${progress.longestStreak} days`}
              accent="text-amber-200/90"
            />
            <Metric icon={<BookOpen size={18} />} label="Active subcourses" value={`${progress.activeCourses}`} accent="text-sky-300" />
            <Metric icon={<Layers size={18} />} label="Lessons done" value={`${progress.modulesCompleted}`} accent="text-violet-300" />
            <Metric icon={<Award size={18} />} label="Certificates" value={`${progress.certificatesCount}`} accent="text-emerald-300" />
          </section>

          <section>
            <h3 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-primary" />
              Domain progress
            </h3>
            <div className="space-y-2">
              {progress.domainProgress.map((d) => (
                <div key={d.domainId} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <div className="flex justify-between text-xs text-white/70 mb-1.5">
                    <span>{d.title}</span>
                    <span className="tabular-nums text-white/50">
                      {d.lessonsCompleted}/{d.lessonsTotal} lessons
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
                      style={{ width: `${d.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <h3 className="text-xs font-semibold text-white/45 uppercase tracking-wider mb-2">Quizzes</h3>
              <p className="text-2xl font-bold text-white tabular-nums">{progress.completedQuizzes}</p>
              <p className="text-[11px] text-white/40 mt-1">
                Lesson micro-quizzes completed ({progress.lessonQuizScoresCount} with saved scores).
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <h3 className="text-xs font-semibold text-white/45 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Trophy size={14} />
                Badges
              </h3>
              {progress.badges.length === 0 ? (
                <p className="text-sm text-white/40">Pass a mastery quiz to earn your first badge.</p>
              ) : (
                <ul className="space-y-1.5">
                  {progress.badges.map((b) => (
                    <li key={b.id} className="text-sm text-white/85 flex items-start gap-2">
                      <span>{b.icon}</span>
                      <span>
                        <span className="font-medium">{b.name}</span>
                        <span className="block text-[11px] text-white/45">{b.description}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-white/80 mb-2">Certificates</h3>
            {progress.certificates.length === 0 ? (
              <p className="text-sm text-white/40">Complete a final mastery quiz to earn a certificate.</p>
            ) : (
              <ul className="space-y-2">
                {progress.certificates.map((c) => (
                  <li
                    key={c.slug}
                    className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-sm text-emerald-100/90"
                  >
                    <div className="flex justify-between gap-2 flex-wrap">
                      <span className="font-medium">{c.courseTitle}</span>
                      <span className="text-[11px] text-white/40 shrink-0">
                        {new Date(c.earnedAt).toLocaleDateString()}
                      </span>
                    </div>
                    {c.learnerName ? (
                      <p className="text-[11px] text-white/45 mt-1">{c.learnerName}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-3">
      <div className={`mb-1 ${accent}`}>{icon}</div>
      <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">{label}</p>
      <p className="text-lg font-bold text-white tabular-nums mt-0.5">{value}</p>
    </div>
  );
}
