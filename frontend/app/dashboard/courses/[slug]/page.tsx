"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import toast from "react-hot-toast";
import { PlayCircle, Clock, BookOpen, Trophy, Loader2, Star, Check } from "lucide-react";
import { getSubcourseDetailBySlug, type SubcourseDetailRecord } from "@/lib/subcourseDetailCatalog";
import { getVideoLessonsForSlug } from "@/lib/subcourseVideoLessonsCatalog";
import { getLessonEnrichment } from "@/lib/subcourseLessonEnrichment";
import { youtubeThumbnailFromEmbed } from "@/lib/subcourseMedia";
import { DOMAIN_CATALOG } from "@/components/dashboard/domainCatalog";
import { SubcourseCompactCurriculum } from "@/components/dashboard/SubcourseCompactCurriculum";
import { SubcourseStickyLearningPanel } from "@/components/dashboard/SubcourseStickyLearningPanel";
import { LessonStudyModal } from "@/components/dashboard/LessonStudyModal";

const STORAGE_PREFIX = "upskill-subcourse-";

type PersistedState = {
  enrolled: boolean;
  completed: Record<string, boolean>;
  quizDone: Record<string, boolean>;
};

function storageKey(slug: string) {
  return `${STORAGE_PREFIX}${slug}`;
}

function migrateLegacyCompleted(completed: Record<string, boolean>): Record<string, boolean> {
  const next = { ...completed };
  const pairs: [string, string][] = [
    ["s1", "l1"],
    ["s2", "l2"],
    ["s3", "l3"],
    ["s4", "l4"],
  ];
  for (const [legacy, modern] of pairs) {
    if (next[legacy] && !next[modern]) next[modern] = true;
    if (legacy in next) delete next[legacy];
  }
  if ("s5" in next) delete next.s5;
  return next;
}

function readPersisted(slug: string): PersistedState {
  if (typeof window === "undefined") {
    return { enrolled: false, completed: {}, quizDone: {} };
  }
  try {
    const raw = localStorage.getItem(storageKey(slug));
    if (!raw) return { enrolled: false, completed: {}, quizDone: {} };
    const p = JSON.parse(raw) as PersistedState & { quizDone?: Record<string, boolean> };
    return {
      enrolled: !!p.enrolled,
      completed: migrateLegacyCompleted(
        typeof p.completed === "object" && p.completed ? p.completed : {}
      ),
      quizDone: typeof p.quizDone === "object" && p.quizDone ? p.quizDone : {},
    };
  } catch {
    return { enrolled: false, completed: {}, quizDone: {} };
  }
}

function writePersisted(slug: string, state: PersistedState) {
  localStorage.setItem(storageKey(slug), JSON.stringify(state));
}

function getSubcourseMedia(slug: string): { subThumb: string | null; domainUrl: string } {
  for (const d of DOMAIN_CATALOG) {
    const sub = d.subcourses.find((s) => s.slug === slug);
    if (sub) return { subThumb: sub.thumbnail ?? null, domainUrl: d.imageUrl };
  }
  return { subThumb: null, domainUrl: "" };
}

function buildPreviewChain(
  lesson: import("@/lib/subcourseVideoLessonsCatalog").VideoLessonConfig | null,
  subThumb: string | null,
  domainUrl: string
): string[] {
  if (!domainUrl) return [];
  if (!lesson) return [domainUrl];
  const list: string[] = [];
  const add = (u: string | null | undefined) => {
    if (u && u.trim() && !list.includes(u)) list.push(u.trim());
  };
  add(lesson.thumbnail);
  add(youtubeThumbnailFromEmbed(lesson.embedUrl) ?? undefined);
  add(subThumb ?? undefined);
  add(domainUrl);
  return list.length ? list : [domainUrl];
}

const formatDuration = (mins: number) => {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

export default function DashboardSubcourseDetailPage() {
  const { status } = useSession();
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : "";

  const course = useMemo(() => (slug ? getSubcourseDetailBySlug(slug) : null), [slug]);
  const videoLessons = useMemo(() => (slug ? getVideoLessonsForSlug(slug) : []), [slug]);
  const { subThumb, domainUrl } = useMemo(() => (slug ? getSubcourseMedia(slug) : { subThumb: null, domainUrl: "" }), [slug]);

  const [hydrated, setHydrated] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [quizDone, setQuizDone] = useState<Record<string, boolean>>({});
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const [studyOpen, setStudyOpen] = useState(false);
  const [studyLessonId, setStudyLessonId] = useState<string | null>(null);
  const [studyDefaultStep, setStudyDefaultStep] = useState<"quiz" | "flashcards">("quiz");

  const [previewFallbackIx, setPreviewFallbackIx] = useState(0);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (!course) return;
    const p = readPersisted(course.slug);
    setEnrolled(p.enrolled);
    setCompleted(p.completed);
    setQuizDone(p.quizDone);
    setHydrated(true);
  }, [course]);

  useEffect(() => {
    setPreviewFallbackIx(0);
  }, [selectedLessonId]);

  const persist = useCallback(
    (next: PersistedState) => {
      if (!course) return;
      writePersisted(course.slug, next);
    },
    [course]
  );

  const completedMap = useMemo(() => {
    const map = new Map<string, boolean>();
    Object.entries(completed).forEach(([id, v]) => {
      if (v) map.set(id, true);
    });
    return map;
  }, [completed]);

  const completedCount = useMemo(() => {
    if (!course) return 0;
    return course.sessions.filter((s) => completedMap.get(s.id)).length;
  }, [course, completedMap]);

  const progressPct = useMemo(() => {
    if (!course || course.sessions.length === 0) return 0;
    return Math.round((completedCount / course.sessions.length) * 100);
  }, [course, completedCount]);

  const activeLesson = useMemo(
    () => videoLessons.find((l) => l.id === selectedLessonId) ?? null,
    [videoLessons, selectedLessonId]
  );

  const previewChain = useMemo(
    () => buildPreviewChain(activeLesson, subThumb, domainUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"),
    [activeLesson, subThumb, domainUrl]
  );

  const previewSrc = previewChain[Math.min(previewFallbackIx, Math.max(0, previewChain.length - 1))] ?? "";

  const enrichment = useMemo(() => {
    if (!activeLesson || !course) return null;
    return getLessonEnrichment(activeLesson.title, course.title);
  }, [activeLesson, course]);

  const recommendedLessonId = useMemo(() => {
    const firstOpen = videoLessons.find((l) => !completed[l.id]);
    return firstOpen?.id ?? videoLessons[0]?.id ?? null;
  }, [videoLessons, completed]);

  useEffect(() => {
    if (!hydrated || selectedLessonId || videoLessons.length === 0) return;
    setSelectedLessonId(videoLessons[0].id);
  }, [hydrated, selectedLessonId, videoLessons]);

  const handleEnroll = () => {
    if (!course) return;
    const next = { enrolled: true, completed, quizDone };
    setEnrolled(true);
    persist(next);
    toast.success("You're enrolled. Pick up where the curriculum recommends.");
  };

  const handleContinue = () => {
    if (!recommendedLessonId) return;
    setSelectedLessonId(recommendedLessonId);
    setTimeout(() => {
      document.getElementById(`curriculum-row-${recommendedLessonId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 0);
  };

  const embedSrc = useMemo(() => {
    if (!activeLesson) return null;
    const u = activeLesson.embedUrl;
    return u.includes("?") ? `${u}&rel=0` : `${u}?rel=0`;
  }, [activeLesson]);

  const handleCompleteLesson = () => {
    if (!course || !enrolled || !selectedLessonId) return;
    const nextCompleted = { ...completed, [selectedLessonId]: true };
    setCompleted(nextCompleted);
    persist({ enrolled, completed: nextCompleted, quizDone });
    setStudyLessonId(selectedLessonId);
    setStudyDefaultStep("quiz");
    setStudyOpen(true);
  };

  const handleQuizComplete = (score: number, total: number) => {
    if (!studyLessonId || !course) return;
    const nextQuiz = { ...quizDone, [studyLessonId]: true };
    setQuizDone(nextQuiz);
    persist({ enrolled, completed, quizDone: nextQuiz });
    toast.success(`Quiz saved: ${score}/${total}`);
  };

  const handleStartQuiz = () => {
    if (!selectedLessonId || !completed[selectedLessonId]) return;
    setStudyLessonId(selectedLessonId);
    setStudyDefaultStep("quiz");
    setStudyOpen(true);
  };

  const handleViewFlashcards = () => {
    if (!selectedLessonId || !quizDone[selectedLessonId]) return;
    setStudyLessonId(selectedLessonId);
    setStudyDefaultStep("flashcards");
    setStudyOpen(true);
  };

  if (!slug) notFound();
  if (!course) notFound();

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="animate-spin text-[#7c3aed] w-10 h-10" />
      </div>
    );
  }

  const isEnrolled = enrolled;
  const allDone = isEnrolled && completedCount === course.sessions.length;
  const objectives = course.whatYoullLearn;

  const studyLessonTitle =
    studyLessonId && videoLessons.find((l) => l.id === studyLessonId)?.title
      ? videoLessons.find((l) => l.id === studyLessonId)!.title
      : "";

  const lessonComplete = !!(activeLesson && completed[activeLesson.id]);
  const quizDoneForActive = !!(activeLesson && quizDone[activeLesson.id]);

  return (
    <div className="min-h-[70vh] text-white -mx-5 sm:-mx-6">
      <LessonStudyModal
        open={studyOpen}
        defaultStep={studyDefaultStep}
        lessonTitle={studyLessonTitle}
        courseTitle={course.title}
        onClose={() => {
          setStudyOpen(false);
          setStudyLessonId(null);
        }}
        onQuizComplete={handleQuizComplete}
      />

      <div className="bg-[#1c1c1c] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10">
          <p className="text-xs text-white/40 mb-4 flex items-center gap-1 flex-wrap">
            <Link href="/dashboard" className="hover:text-white/70 transition-colors">
              Dashboard
            </Link>
            <span>/</span>
            <Link href="/dashboard" className="hover:text-white/70 transition-colors">
              Courses
            </Link>
            <span>/</span>
            <span className="text-white/60">{course.domainTitle}</span>
          </p>

          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">{course.title}</h1>

          <p className="text-white/70 text-lg mb-6 leading-relaxed max-w-2xl">{course.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm mb-6">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i <= 4 ? "text-amber-400 fill-amber-400" : "text-white/20 fill-white/20"
                    }
                  />
                ))}
              </div>
              <span className="text-amber-400 font-semibold">4.8</span>
              <span className="text-white/40">({course.enrollmentCount.toLocaleString()} learners)</span>
            </div>
            <span
              className="px-2 py-0.5 rounded text-xs font-semibold"
              style={{
                backgroundColor: `${course.skillColor}20`,
                color: "#c4b5fd",
                border: `1px solid ${course.skillColor}30`,
              }}
            >
              {course.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/50 flex-wrap">
            <span className="flex items-center gap-1">
              <BookOpen size={14} /> {course.sessions.length} video lessons
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {formatDuration(course.durationMins)}
            </span>
            <span>·</span>
            <span>{course.domainTitle}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col lg:flex-row gap-8 lg:gap-10">
        <div className="flex-1 min-w-0 space-y-8">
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

          <section>
            <h2 className="text-xl font-bold text-white mb-5">This course includes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  icon: <PlayCircle size={18} />,
                  label: `${course.sessions.length} on-demand video sessions`,
                },
                {
                  icon: <Clock size={18} />,
                  label: `${formatDuration(course.durationMins)} of content`,
                },
                { icon: <BookOpen size={18} />, label: "Lesson quizzes & flashcards" },
                { icon: <Trophy size={18} />, label: "Certificate of completion" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-white/70">
                  <span className="text-[#7c3aed]">{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </section>

          <SubcourseCompactCurriculum
            lessons={videoLessons}
            selectedLessonId={selectedLessonId}
            completed={completed}
            recommendedLessonId={recommendedLessonId}
            onSelectLesson={setSelectedLessonId}
          />

          {allDone && (
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-5 py-4 flex items-start gap-3">
              <Trophy className="text-emerald-400 shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-sm font-semibold text-emerald-200">Path complete</p>
                <p className="text-sm text-white/55 mt-1">
                  You&apos;ve finished all lessons. Revisit quizzes and flashcards anytime from the
                  panel.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="w-full lg:w-[380px] shrink-0">
          <div className="lg:sticky lg:top-8 space-y-4">
            <SubcourseStickyLearningPanel
              courseTitle={course.title}
              activeLesson={activeLesson}
              previewImageSrc={previewSrc}
              onPreviewImageError={() =>
                setPreviewFallbackIx((i) => Math.min(i + 1, Math.max(0, previewChain.length - 1)))
              }
              summary={enrichment?.summary ?? "Select a lesson to see a short summary here."}
              enrolled={isEnrolled}
              lessonComplete={lessonComplete}
              quizDoneForActive={quizDoneForActive}
              completedCount={completedCount}
              totalLessons={course.sessions.length}
              progressPct={progressPct}
              allDone={allDone}
              embedSrc={embedSrc}
              onEnroll={handleEnroll}
              onContinue={handleContinue}
              onCompleteLesson={handleCompleteLesson}
              onStartQuiz={handleStartQuiz}
              onViewFlashcards={handleViewFlashcards}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
