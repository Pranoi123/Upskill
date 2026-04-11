"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Lock,
  PlayCircle,
  Clock,
  BookOpen,
  Trophy,
  Loader2,
  Star,
  Check,
} from "lucide-react";

type SessionItem = { id: string; title: string; order: number };
type SessionProgressItem = { sessionId: string; completed: boolean };
type CourseDetail = {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  duration: number;
  isPublished: boolean;
  thumbnail: string | null;
  skill: { name: string; color: string | null; icon: string | null };
  sessions: SessionItem[];
  _count: { sessions: number; enrollments: number };
  enrollment: { id: string; completedAt: string | null; sessionProgress: SessionProgressItem[] } | null;
};

const getErrorMessage = (err: unknown, fallback: string) => {
  if (typeof err === "object" && err && "response" in err) {
    const r = (err as { response?: { data?: { error?: string } } }).response;
    if (r?.data?.error) return r.data.error;
  }
  return fallback;
};

const formatDuration = (mins: number) => {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

// Derive "What you'll learn" bullets from description + session titles
function deriveObjectives(course: CourseDetail): string[] {
  const bullets: string[] = [];
  if (course.sessions.length > 0) {
    course.sessions.slice(0, 4).forEach(s => {
      bullets.push(s.title);
    });
  }
  // Pad with some generic based on description words
  if (bullets.length < 4) {
    bullets.push(`Understand core concepts of ${course.skill.name}`);
    bullets.push(`Complete hands-on practice exercises`);
  }
  return bullets.slice(0, 8);
}

export default function CourseDetailPage() {
  const { status } = useSession();
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const axiosAuth = useAxiosAuth();

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState("");
  const [contentOpen, setContentOpen] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    const load = async () => {
      try {
        const res = await axiosAuth.get(`/api/courses/${params.id}`);
        setCourse(res.data);
      } catch (err) {
        setError(getErrorMessage(err, "Failed to load course."));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [status, params.id, axiosAuth]);

  const completedMap = useMemo(() => {
    const map = new Map<string, boolean>();
    course?.enrollment?.sessionProgress?.forEach(p => map.set(p.sessionId, p.completed));
    return map;
  }, [course]);

  const completedCount = useMemo(() => {
    return course?.sessions.filter(s => completedMap.get(s.id)).length ?? 0;
  }, [course, completedMap]);

  const progressPct = useMemo(() => {
    if (!course || course.sessions.length === 0) return 0;
    return Math.round((completedCount / course.sessions.length) * 100);
  }, [course, completedCount]);

  const handleEnroll = async () => {
    if (!course) return;
    setEnrolling(true);
    try {
      await axiosAuth.post(`/api/courses/${course.id}/enroll`);
      const refreshed = await axiosAuth.get(`/api/courses/${params.id}`);
      setCourse(refreshed.data);
      toast.success("Enrolled successfully! Start learning →");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to enroll."));
    } finally {
      setEnrolling(false);
    }
  };

  const handleStartLearning = () => {
    if (!course || !course.enrollment) return;
    // Find the first incomplete session
    const next = course.sessions.find(s => !completedMap.get(s.id));
    if (next) {
      router.push(`/courses/${course.id}/sessions/${next.id}`);
    } else {
      // All sessions done — go to exam
      router.push(`/courses/${course.id}/exam`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <Loader2 className="animate-spin text-[#7c3aed] w-10 h-10" />
      </div>
    );
  }
  if (error) return <div className="min-h-screen p-8 text-red-400">{error}</div>;
  if (!course) return null;

  const objectives = deriveObjectives(course);
  const isEnrolled = !!course.enrollment;
  const allDone = isEnrolled && completedCount === course.sessions.length;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* ── Hero Banner ── */}
      <div className="bg-[#1c1c1c] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-8">
          {/* Left: text info */}
          <div className="flex-1">
            {/* Breadcrumb */}
            <p className="text-xs text-white/40 mb-4 flex items-center gap-1">
              <Link href="/dashboard" className="hover:text-white/70 transition-colors">Dashboard</Link>
              <span>/</span>
              <span className="text-white/60">{course.skill.name}</span>
            </p>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
              {course.title}
            </h1>

            {/* Description */}
            <p className="text-white/70 text-lg mb-6 leading-relaxed max-w-2xl">
              {course.description}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-4 text-sm mb-6">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} className={i <= 4 ? "text-amber-400 fill-amber-400" : "text-white/20 fill-white/20"} />
                  ))}
                </div>
                <span className="text-amber-400 font-semibold">4.8</span>
                <span className="text-white/40">({course._count.enrollments} students)</span>
              </div>
              <span
                className="px-2 py-0.5 rounded text-xs font-semibold"
                style={{ backgroundColor: `${course.skill.color || '#7c3aed'}20`, color: course.skill.color || '#a855f7', border: `1px solid ${course.skill.color || '#7c3aed'}30` }}
              >
                {course.difficulty}
              </span>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 text-sm text-white/50">
              <span className="flex items-center gap-1"><BookOpen size={14} /> {course._count.sessions} sessions</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Clock size={14} /> {formatDuration(course.duration)}</span>
              <span>·</span>
              <span className="flex items-center gap-1">{course.skill.icon} {course.skill.name}</span>
            </div>
          </div>

          {/* Right: sticky enroll card (shows in hero on mobile) */}
          <div className="lg:hidden">
            <EnrollCard
              course={course}
              isEnrolled={isEnrolled}
              allDone={allDone}
              enrolling={enrolling}
              progressPct={progressPct}
              completedCount={completedCount}
              onEnroll={handleEnroll}
              onStartLearning={handleStartLearning}
            />
          </div>
        </div>
      </div>

      {/* ── Main Body ── */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10">
        {/* Left: main content */}
        <div className="flex-1 min-w-0 space-y-10">

          {/* What you'll learn */}
          <section>
            <h2 className="text-xl font-bold text-white mb-5">What you&apos;ll learn</h2>
            <div className="border border-white/10 rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              {objectives.map((obj, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check size={16} className="text-[#7c3aed] flex-shrink-0 mt-0.5" />
                  <span className="text-white/80 text-sm">{obj}</span>
                </div>
              ))}
            </div>
          </section>

          {/* This course includes */}
          <section>
            <h2 className="text-xl font-bold text-white mb-5">This course includes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: <PlayCircle size={18} />, label: `${course._count.sessions} on-demand video sessions` },
                { icon: <Clock size={18} />, label: `${formatDuration(course.duration)} of content` },
                { icon: <BookOpen size={18} />, label: "Coding exercises & quizzes" },
                { icon: <Trophy size={18} />, label: "Certificate of completion" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-white/70">
                  <span className="text-[#7c3aed]">{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </section>

          {/* Course content accordion */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-white">Course content</h2>
              <span className="text-sm text-white/50">
                {course._count.sessions} sessions · {formatDuration(course.duration)}
              </span>
            </div>

            <div className="border border-white/10 rounded-xl overflow-hidden">
              {/* Section header */}
              <button
                onClick={() => setContentOpen(!contentOpen)}
                className="w-full flex items-center justify-between px-5 py-4 bg-white/5 hover:bg-white/[0.07] transition-colors"
              >
                <div className="flex items-center gap-3">
                  {contentOpen ? <ChevronUp size={18} className="text-white/50" /> : <ChevronDown size={18} className="text-white/50" />}
                  <span className="font-semibold text-white text-sm">{course.skill.name} — Core Curriculum</span>
                </div>
                <span className="text-xs text-white/40">{course._count.sessions} lectures</span>
              </button>

              {contentOpen && (
                <div className="divide-y divide-white/5">
                  {course.sessions.map((session, index) => {
                    const prev = course.sessions[index - 1];
                    const isCompleted = !!completedMap.get(session.id);
                    const isLocked = !isEnrolled || (index > 0 && !completedMap.get(prev.id));
                    const isAccessible = isEnrolled && !isLocked;

                    return (
                      <div
                        key={session.id}
                        onClick={() => {
                          if (isAccessible) router.push(`/courses/${course.id}/sessions/${session.id}`);
                        }}
                        className={`flex items-center justify-between px-5 py-4 transition-colors group ${
                          isAccessible ? "cursor-pointer hover:bg-white/[0.03]" : "cursor-default"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {isCompleted ? (
                            <CheckCircle2 size={16} className="text-[#7c3aed] flex-shrink-0" />
                          ) : isLocked ? (
                            <Lock size={16} className="text-white/20 flex-shrink-0" />
                          ) : (
                            <PlayCircle size={16} className="text-white/40 flex-shrink-0 group-hover:text-[#7c3aed] transition-colors" />
                          )}
                          <span className={`text-sm ${isCompleted ? "line-through text-white/40" : isLocked ? "text-white/40" : "text-white/80 group-hover:text-white transition-colors"}`}>
                            {session.order}. {session.title}
                          </span>
                        </div>
                        {isAccessible && (
                          <span className="text-xs text-[#7c3aed] opacity-0 group-hover:opacity-100 transition-opacity">
                            {isCompleted ? "Review" : "Start"} →
                          </span>
                        )}
                      </div>
                    );
                  })}

                  {/* Final Exam row */}
                  {isEnrolled && (
                    <div
                      onClick={() => { if (allDone) router.push(`/courses/${course.id}/exam`); }}
                      className={`flex items-center justify-between px-5 py-4 transition-colors ${
                        allDone ? "cursor-pointer hover:bg-amber-500/5" : "cursor-default opacity-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {allDone ? (
                          <Trophy size={16} className="text-amber-400 flex-shrink-0" />
                        ) : (
                          <Lock size={16} className="text-white/20 flex-shrink-0" />
                        )}
                        <span className={`text-sm font-semibold ${allDone ? "text-amber-400" : "text-white/30"}`}>
                          Final Assessment
                        </span>
                      </div>
                      {allDone && <span className="text-xs text-amber-400">Take exam →</span>}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Progress section (only if enrolled) */}
          {isEnrolled && (
            <section>
              <h2 className="text-xl font-bold text-white mb-5">Your Progress</h2>
              <div className="border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-white/60">{completedCount} of {course.sessions.length} sessions completed</span>
                  <span className="text-sm font-bold text-[#7c3aed]">{progressPct}%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] rounded-full transition-all duration-700"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                {course.enrollment?.completedAt && (
                  <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm">
                    <CheckCircle2 size={16} />
                    <span>Course completed! You can now take the final exam.</span>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Right: sticky enroll card (desktop only) */}
        <div className="hidden lg:block w-80 flex-shrink-0">
          <div className="sticky top-8">
            <EnrollCard
              course={course}
              isEnrolled={isEnrolled}
              allDone={allDone}
              enrolling={enrolling}
              progressPct={progressPct}
              completedCount={completedCount}
              onEnroll={handleEnroll}
              onStartLearning={handleStartLearning}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────
// Enroll Card (reused for mobile hero + desktop sticky)
// ──────────────────────────────────────────────────
function EnrollCard({
  course,
  isEnrolled,
  allDone,
  enrolling,
  progressPct,
  completedCount,
  onEnroll,
  onStartLearning,
}: {
  course: CourseDetail;
  isEnrolled: boolean;
  allDone: boolean;
  enrolling: boolean;
  progressPct: number;
  completedCount: number;
  onEnroll: () => void;
  onStartLearning: () => void;
}) {
  return (
    <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#111111] shadow-2xl shadow-black/50">
      {/* Preview thumbnail */}
      {course.thumbnail ? (
        <img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover" />
      ) : (
        <div
          className="w-full h-44 flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${course.skill.color || '#7c3aed'}40, #0a0a0a)` }}
        >
          <div className="flex flex-col items-center gap-2">
            <PlayCircle size={48} className="text-white/30" />
            <span className="text-xs text-white/30">Preview this course</span>
          </div>
        </div>
      )}

      <div className="p-5 space-y-4">
        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white">Free</span>
        </div>

        {/* CTA Button */}
        {isEnrolled ? (
          <div className="space-y-3">
            <button
              onClick={onStartLearning}
              className="w-full py-3 rounded-xl font-bold text-white text-base transition-all duration-200 bg-[#7c3aed] hover:bg-[#6d28d9]"
            >
              {allDone ? "Go to Final Exam" : completedCount > 0 ? "Continue Learning" : "Start Learning"}
            </button>
            {/* Progress bar */}
            <div>
              <div className="flex justify-between text-xs text-white/50 mb-1">
                <span>{completedCount} / {course.sessions.length} sessions</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#7c3aed] rounded-full transition-all duration-700"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={onEnroll}
            disabled={enrolling}
            className="w-full py-3 rounded-xl font-bold text-white text-base transition-all duration-200 bg-[#7c3aed] hover:bg-[#6d28d9] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {enrolling ? <><Loader2 size={18} className="animate-spin" /> Enrolling...</> : "Enroll Now"}
          </button>
        )}

        {/* Includes */}
        <div className="border-t border-white/10 pt-4">
          <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-3">This course includes</p>
          <div className="space-y-2.5">
            {[
              { icon: <PlayCircle size={15} />, text: `${course._count.sessions} video sessions` },
              { icon: <Clock size={15} />, text: `${Math.floor(course.duration / 60)}h ${course.duration % 60 > 0 ? `${course.duration % 60}m` : ''} on-demand video` },
              { icon: <BookOpen size={15} />, text: "Quizzes after each session" },
              { icon: <Trophy size={15} />, text: "Certificate of completion" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2.5 text-sm text-white/70">
                <span className="text-white/40">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
