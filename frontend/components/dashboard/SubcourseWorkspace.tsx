"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Trophy, Loader2 } from "lucide-react";
import { getSubcourseDetailBySlug } from "@/lib/subcourseDetailCatalog";
import { getVideoLessonsForSlug } from "@/lib/subcourseVideoLessonsCatalog";
import { getLessonEnrichment } from "@/lib/subcourseLessonEnrichment";
import {
  readSubcoursePersisted,
  writeSubcoursePersisted,
  type SubcoursePersistedState,
} from "@/lib/subcourseClientStorage";
import { buildPreviewChain, getSubcourseMedia } from "@/lib/subcoursePreviewHelpers";
import { SubcourseRoadmapCurriculum } from "@/components/dashboard/SubcourseRoadmapCurriculum";
import { SubcourseStickyLearningPanel } from "@/components/dashboard/SubcourseStickyLearningPanel";
import { LessonStudyModal } from "@/components/dashboard/LessonStudyModal";
import { MasteryQuizModal } from "@/components/dashboard/MasteryQuizModal";
import {
  CertificateAwardModal,
  type CertificateAwardPayload,
} from "@/components/dashboard/CertificateAwardModal";
import {
  dispatchProgressUpdated,
  grantMasteryBadge,
  recordLessonQuizActivityDay,
  writeCertificate,
} from "@/lib/skillUpLocalProgress";

type Props = {
  slug: string;
};

export function SubcourseWorkspace({ slug }: Props) {
  const { data: session, status } = useSession();
  const router = useRouter();

  const course = useMemo(() => getSubcourseDetailBySlug(slug), [slug]);
  const videoLessons = useMemo(() => getVideoLessonsForSlug(slug), [slug]);
  const { subThumb, domainUrl } = useMemo(() => getSubcourseMedia(slug), [slug]);

  const [hydrated, setHydrated] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [quizDone, setQuizDone] = useState<Record<string, boolean>>({});
  const [quizScores, setQuizScores] = useState<
    Record<string, { score: number; total: number }>
  >({});
  const [masteryPassed, setMasteryPassed] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const [studyOpen, setStudyOpen] = useState(false);
  const [studyLessonId, setStudyLessonId] = useState<string | null>(null);
  const [studyDefaultStep, setStudyDefaultStep] = useState<"quiz" | "flashcards">("quiz");
  const [masteryOpen, setMasteryOpen] = useState(false);
  const [certificateAward, setCertificateAward] = useState<CertificateAwardPayload | null>(null);

  const [previewFallbackIx, setPreviewFallbackIx] = useState(0);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (!course) return;
    const p = readSubcoursePersisted(course.slug);
    setEnrolled(p.enrolled);
    setCompleted(p.completed);
    setQuizDone(p.quizDone);
    setQuizScores(p.quizScores && Object.keys(p.quizScores).length > 0 ? p.quizScores : {});
    setMasteryPassed(!!p.masteryPassed);
    setHydrated(true);
  }, [course]);

  useEffect(() => {
    setPreviewFallbackIx(0);
  }, [selectedLessonId]);

  const persist = useCallback(
    (next: SubcoursePersistedState) => {
      if (!course) return;
      writeSubcoursePersisted(course.slug, next);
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

  const allLessonQuizzesDone = useMemo(() => {
    if (!course || videoLessons.length === 0) return false;
    return videoLessons.every((l) => quizDone[l.id]);
  }, [course, videoLessons, quizDone]);

  const activeLesson = useMemo(
    () => videoLessons.find((l) => l.id === selectedLessonId) ?? null,
    [videoLessons, selectedLessonId]
  );

  const previewChain = useMemo(
    () =>
      buildPreviewChain(
        activeLesson,
        subThumb,
        domainUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
      ),
    [activeLesson, subThumb, domainUrl]
  );

  const previewSrc =
    previewChain[Math.min(previewFallbackIx, Math.max(0, previewChain.length - 1))] ?? "";

  const enrichment = useMemo(() => {
    if (!activeLesson || !course) return null;
    return getLessonEnrichment(course.slug, activeLesson.id);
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
    const next = { enrolled: true, completed, quizDone, quizScores, masteryPassed };
    setEnrolled(true);
    persist(next);
    toast.success("You're enrolled. Pick up where the curriculum recommends.");
  };

  const handleContinue = () => {
    if (!recommendedLessonId) return;
    setSelectedLessonId(recommendedLessonId);
    setTimeout(() => {
      document.getElementById(`roadmap-lesson-${recommendedLessonId}`)?.scrollIntoView({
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
    persist({ enrolled, completed: nextCompleted, quizDone, quizScores, masteryPassed });
    setStudyLessonId(selectedLessonId);
    setStudyDefaultStep("quiz");
    setStudyOpen(true);
  };

  const handleQuizComplete = (score: number, total: number) => {
    if (!studyLessonId || !course) return;
    const nextQuiz = { ...quizDone, [studyLessonId]: true };
    const nextScores = {
      ...quizScores,
      [studyLessonId]: { score, total },
    };
    setQuizDone(nextQuiz);
    setQuizScores(nextScores);
    persist({ enrolled, completed, quizDone: nextQuiz, quizScores: nextScores, masteryPassed });
    recordLessonQuizActivityDay();
    dispatchProgressUpdated();
    toast.success(`Score ${score}/${total} — flashcards up next.`);
  };

  const learnerDisplayName =
    session?.user?.name?.trim() ||
    session?.user?.email?.split("@")[0]?.trim() ||
    "Learner";

  const handleMasteryPass = () => {
    if (!course) return;
    const earnedAt = new Date().toISOString();
    setMasteryPassed(true);
    persist({ enrolled, completed, quizDone, quizScores, masteryPassed: true });
    grantMasteryBadge(course.slug);
    writeCertificate({
      slug: course.slug,
      courseTitle: course.title,
      earnedAt,
      learnerName: learnerDisplayName,
    });
    dispatchProgressUpdated();
    toast.success("Mastery unlocked — certificate and badge saved locally.");
    setMasteryOpen(false);
    setCertificateAward({
      learnerName: learnerDisplayName,
      subcourseTitle: course.title,
      completedAt: earnedAt,
      fileSlug: course.slug,
    });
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

  const scrollToMasteryPanel = () => {
    document.querySelector("[data-subcourse-panel]")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (!course || videoLessons.length === 0) {
    return (
      <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 px-4 py-3 text-sm text-amber-100/90">
        This subcourse is not available or has no video lessons configured.
      </div>
    );
  }

  if (!hydrated) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="animate-spin text-[#7c3aed] w-10 h-10" />
      </div>
    );
  }

  const isEnrolled = enrolled;
  const allDone = isEnrolled && completedCount === course.sessions.length;
  const masteryUnlocked = isEnrolled && allDone && allLessonQuizzesDone;

  const studyLessonTitle =
    studyLessonId && videoLessons.find((l) => l.id === studyLessonId)?.title
      ? videoLessons.find((l) => l.id === studyLessonId)!.title
      : "";

  const lessonComplete = !!(activeLesson && completed[activeLesson.id]);
  const quizDoneForActive = !!(activeLesson && quizDone[activeLesson.id]);

  return (
    <div className="text-white w-full">
      <LessonStudyModal
        open={studyOpen}
        defaultStep={studyDefaultStep}
        lessonSlug={course.slug}
        lessonId={studyLessonId ?? ""}
        lessonTitle={studyLessonTitle}
        courseTitle={course.title}
        onClose={() => {
          setStudyOpen(false);
          setStudyLessonId(null);
        }}
        onQuizComplete={handleQuizComplete}
      />

      <MasteryQuizModal
        open={masteryOpen}
        slug={course.slug}
        onClose={() => setMasteryOpen(false)}
        onPass={handleMasteryPass}
      />

      {certificateAward ? (
        <CertificateAwardModal
          open
          onClose={() => setCertificateAward(null)}
          learnerName={certificateAward.learnerName}
          subcourseTitle={certificateAward.subcourseTitle}
          completedAt={certificateAward.completedAt}
          fileSlug={certificateAward.fileSlug}
        />
      ) : null}

      <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-10 w-full">
        <div className="min-w-0 flex-1 lg:pr-2 overflow-x-hidden">
          <SubcourseRoadmapCurriculum
            lessons={videoLessons}
            selectedLessonId={selectedLessonId}
            completed={completed}
            quizDone={quizDone}
            recommendedLessonId={recommendedLessonId}
            enrolled={isEnrolled}
            masteryUnlocked={masteryUnlocked}
            masteryPassed={masteryPassed}
            onSelectLesson={setSelectedLessonId}
            onScrollToMastery={scrollToMasteryPanel}
          />

          {allDone && (
            <div className="mt-8 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-5 py-4 flex items-start gap-3">
              <Trophy className="text-emerald-400 shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-sm font-semibold text-emerald-200">Lessons complete</p>
                <p className="text-sm text-white/55 mt-1">
                  {masteryPassed
                    ? "Mastery passed — certificate and badge are under Achievements."
                    : allLessonQuizzesDone
                      ? "Use Final mastery in the panel to unlock your certificate."
                      : "Complete each 5-question lesson quiz, then take the final mastery assessment."}
                </p>
              </div>
            </div>
          )}
        </div>

        <aside
          data-subcourse-panel
          className="w-full shrink-0 lg:w-[380px] lg:max-w-[380px] lg:sticky lg:top-28 lg:self-start z-20 min-h-0"
        >
          <div className="min-h-0">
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
              allLessonQuizzesDone={allLessonQuizzesDone}
              masteryPassed={masteryPassed}
              masteryUnlocked={masteryUnlocked}
              embedSrc={embedSrc}
              onEnroll={handleEnroll}
              onContinue={handleContinue}
              onCompleteLesson={handleCompleteLesson}
              onStartQuiz={handleStartQuiz}
              onViewFlashcards={handleViewFlashcards}
              onOpenMastery={() => setMasteryOpen(true)}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
