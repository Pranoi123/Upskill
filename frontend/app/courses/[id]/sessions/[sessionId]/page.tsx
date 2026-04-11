"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {
  PlayCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Trophy,
  Lock,
  Loader2,
} from "lucide-react";

type ContentBlock = { type: "text" | "code" | "image"; value: string; language?: string };
type QuizQuestion = { id: string; text: string; options: string[] };
type SessionPayload = {
  id: string;
  title: string;
  order: number;
  content: ContentBlock[];
  youtubeUrl: string | null;
  quiz: { id: string } | null;
};
type AttemptMeta = { id: string; score: number; passed: boolean; createdAt: string };
type SidebarSession = {
  id: string;
  title: string;
  order: number;
};
type SessionProgressItem = { sessionId: string; completed: boolean };

const getErrorMessage = (err: unknown, fallback: string) => {
  if (typeof err === "object" && err && "response" in err) {
    const response = (err as { response?: { data?: { error?: string } } }).response;
    if (response?.data?.error) return response.data.error;
  }
  return fallback;
};

function extractYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      return parsed.searchParams.get("v");
    }
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1);
    }
  } catch { /* ignore */ }
  return null;
}

function SessionCheckbox({
  checked,
  onClick,
  loading,
}: {
  checked: boolean;
  onClick: () => void;
  loading: boolean;
}) {
  if (loading) {
    return <Loader2 size={18} className="animate-spin text-purple-400 flex-shrink-0" />;
  }
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all duration-200 ${
        checked
          ? "bg-[#7c3aed] border-[#7c3aed]"
          : "border-white/30 hover:border-white/50"
      }`}
    >
      {checked && <Check size={12} className="text-white" />}
    </button>
  );
}

export default function SessionLearningPage() {
  const params = useParams<{ id: string; sessionId: string }>();
  const router = useRouter();
  const { status } = useSession();
  const axiosAuth = useAxiosAuth();

  const [sessionData, setSessionData] = useState<SessionPayload | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{ score: number; passed: boolean } | null>(null);
  const [attempts, setAttempts] = useState<AttemptMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [markingComplete, setMarkingComplete] = useState(false);

  // Sidebar state
  const [allSessions, setAllSessions] = useState<SidebarSession[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [completingId, setCompletingId] = useState<string | null>(null);

  // Collapsible notes
  const [notesOpen, setNotesOpen] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  // Load session data
  useEffect(() => {
    if (status !== "authenticated") return;
    const load = async () => {
      try {
        const res = await axiosAuth.get(`/api/courses/${params.id}/sessions/${params.sessionId}`);
        setSessionData(res.data);
        if (res.data.quiz?.id) {
          const [quizRes, attemptRes] = await Promise.all([
            axiosAuth.get(`/api/quiz/${res.data.quiz.id}`),
            axiosAuth.get(`/api/quiz/${res.data.quiz.id}/attempts`),
          ]);
          setQuestions(quizRes.data.questions || []);
          setAttempts(attemptRes.data || []);
          const latestPass = (attemptRes.data || []).find((a: AttemptMeta) => a.passed);
          if (latestPass) setQuizResult({ score: latestPass.score, passed: true });
        }
      } catch (err: unknown) {
        toast.error(getErrorMessage(err, "Failed to load session."));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [status, params.id, params.sessionId, axiosAuth]);

  // Load sidebar sessions
  useEffect(() => {
    if (status !== "authenticated") return;
    const loadSidebar = async () => {
      try {
        const res = await axiosAuth.get(`/api/courses/${params.id}`);
        setAllSessions(res.data.sessions || []);
        const completed = new Set<string>();
        (res.data.enrollment?.sessionProgress || []).forEach((p: SessionProgressItem) => {
          if (p.completed) completed.add(p.sessionId);
        });
        setCompletedIds(completed);
      } catch { /* sidebar load failure is non-critical */ }
    };
    loadSidebar();
  }, [status, params.id, axiosAuth]);

  const canSubmitQuiz = useMemo(() => {
    if (!questions.length) return false;
    return questions.every((q) => typeof answers[q.id] === "number");
  }, [questions, answers]);

  const textBlocks = useMemo(() => {
    return sessionData?.content?.filter((b) => b.type === "text") || [];
  }, [sessionData]);

  const codeAndImageBlocks = useMemo(() => {
    return sessionData?.content?.filter((b) => b.type === "code" || b.type === "image") || [];
  }, [sessionData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary w-10 h-10" />
      </div>
    );
  }
  if (!sessionData) return null;

  const videoId = sessionData.youtubeUrl ? extractYouTubeId(sessionData.youtubeUrl) : null;

  const submitQuiz = async () => {
    if (!sessionData.quiz?.id) return;
    setSubmitting(true);
    try {
      const res = await axiosAuth.post(`/api/quiz/${sessionData.quiz.id}/submit`, { answers });
      setQuizResult({ score: res.data.score, passed: res.data.passed });
      const attemptRes = await axiosAuth.get(`/api/quiz/${sessionData.quiz.id}/attempts`);
      setAttempts(attemptRes.data || []);
      if (res.data.passed) {
        toast.success("Quiz passed. You can continue.");
      } else {
        toast.error("You need at least 80% to pass. Retake the quiz.");
      }
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Quiz submit failed."));
    } finally {
      setSubmitting(false);
    }
  };

  const completeAndContinue = async () => {
    setMarkingComplete(true);
    try {
      await axiosAuth.post(`/api/courses/${params.id}/sessions/${params.sessionId}/complete`);
      toast.success("Session completed.");
      router.push(`/courses/${params.id}`);
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Failed to mark session complete."));
    } finally {
      setMarkingComplete(false);
    }
  };

  const handleSidebarComplete = async (sessionId: string) => {
    setCompletingId(sessionId);
    try {
      await axiosAuth.post(`/api/courses/${params.id}/sessions/${sessionId}/complete`);
      setCompletedIds((prev) => new Set(prev).add(sessionId));
      toast.success("Session marked complete.");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Failed to complete session."));
    } finally {
      setCompletingId(null);
    }
  };

  const isExamSession = (title: string) => {
    const lower = title.toLowerCase();
    return lower.includes("final assessment") || lower.includes("exam") || lower.includes("assessment");
  };

  const allNonExamCompleted = allSessions
    .filter((s) => !isExamSession(s.title))
    .every((s) => completedIds.has(s.id));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex flex-col lg:flex-row">
        {/* ──── LEFT PANEL ──── */}
        <div className="flex-1 lg:w-[70%] px-6 py-8 max-w-5xl">
          {/* YouTube embed */}
          {videoId ? (
            <div className="relative w-full rounded-xl overflow-hidden mb-6" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={sessionData.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ border: 'none', borderRadius: '12px' }}
              />
            </div>
          ) : (
            <div className="w-full rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-3 mb-6" style={{ paddingBottom: '56.25%', position: 'relative' }}>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <PlayCircle size={48} className="text-white/20" />
                <p className="text-white/40 text-sm">No video available for this session</p>
              </div>
            </div>
          )}

          {/* Session title */}
          <h1 className="text-2xl font-bold text-white mb-2">
            {sessionData.order}. {sessionData.title}
          </h1>

          {/* Text content summary */}
          <div className="space-y-3 mb-6">
            {textBlocks.map((block, idx) => (
              <p key={idx} className="whitespace-pre-wrap text-white/80 text-sm leading-relaxed">{block.value}</p>
            ))}
          </div>

          {/* Collapsible session notes (code/image blocks) */}
          {codeAndImageBlocks.length > 0 && (
            <div className="mb-6 border border-white/10 rounded-xl overflow-hidden">
              <button
                onClick={() => setNotesOpen(!notesOpen)}
                className="w-full flex items-center justify-between px-5 py-3 bg-white/5 hover:bg-white/[0.07] transition-colors text-sm font-semibold text-white/80"
              >
                <span>Session Notes ({codeAndImageBlocks.length} items)</span>
                {notesOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {notesOpen && (
                <div className="p-5 space-y-4">
                  {codeAndImageBlocks.map((block, idx) => {
                    if (block.type === "code") {
                      return (
                        <pre key={idx} className="overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-4 text-sm">
                          <code>{block.value}</code>
                        </pre>
                      );
                    }
                    return (
                      <Image
                        key={idx}
                        src={block.value}
                        alt="Session visual"
                        width={1200}
                        height={675}
                        className="h-auto max-w-full rounded-lg border border-white/10"
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Quiz section */}
          {sessionData.quiz && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Session Quiz (80% required)</CardTitle>
                <p className="text-sm text-white/60">Retake allowed until you pass.</p>
              </CardHeader>
              <CardContent className="space-y-5">
                {questions.map((q, qIdx) => (
                  <div key={q.id} className="rounded-lg border border-white/10 p-4 space-y-2">
                    <p className="font-medium">{qIdx + 1}. {q.text}</p>
                    {q.options.map((opt, oIdx) => (
                      <label key={oIdx} className="flex gap-2 text-sm text-white/80">
                        <input
                          type="radio"
                          name={q.id}
                          checked={answers[q.id] === oIdx}
                          onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                ))}

                <div className="flex flex-wrap items-center gap-3">
                  <Button disabled={!canSubmitQuiz || submitting} onClick={submitQuiz}>
                    {submitting ? "Submitting..." : "Submit Quiz"}
                  </Button>
                  {quizResult && (
                    <p className={quizResult.passed ? "text-emerald-400" : "text-amber-400"}>
                      Score: {quizResult.score}% ({quizResult.passed ? "Passed" : "Failed"})
                    </p>
                  )}
                </div>

                <div className="text-sm text-white/60">
                  Attempts: {attempts.length}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between">
            <Link href={`/courses/${params.id}`}>
              <Button variant="outline">Back to Course</Button>
            </Link>
            <Button onClick={completeAndContinue} disabled={markingComplete || !!sessionData.quiz && !quizResult?.passed}>
              {markingComplete ? "Saving..." : "Complete Session"}
            </Button>
          </div>
        </div>

        {/* ──── RIGHT PANEL (session sidebar) ──── */}
        {/* Mobile: horizontal scrollable strip */}
        <div className="lg:hidden px-4 py-3 border-b border-white/10 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {allSessions.map((s) => {
              const isActive = s.id === params.sessionId;
              const isCompleted = completedIds.has(s.id);
              const isExam = isExamSession(s.title);
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    if (isExam) {
                      router.push(`/courses/${params.id}/exam`);
                    } else {
                      router.push(`/courses/${params.id}/sessions/${s.id}`);
                    }
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#7c3aed]/20 text-[#7c3aed] border border-[#7c3aed]/40"
                      : isCompleted
                        ? "bg-white/5 text-white/40 line-through"
                        : isExam
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-white/5 text-white/60"
                  }`}
                >
                  {s.order}. {s.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: fixed sidebar */}
        <div className="hidden lg:block lg:w-[30%] border-l border-white/10 bg-white/[0.02]">
          <div className="sticky top-0 h-screen overflow-y-auto">
            <div className="px-5 py-5 border-b border-white/10">
              <h2 className="text-lg font-bold text-white">Course Content</h2>
            </div>

            <div className="divide-y divide-white/5">
              {allSessions.map((s) => {
                const isActive = s.id === params.sessionId;
                const isCompleted = completedIds.has(s.id);
                const isExam = isExamSession(s.title);

                if (isExam) {
                  const locked = !allNonExamCompleted;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        if (!locked) router.push(`/courses/${params.id}/exam`);
                      }}
                      disabled={locked}
                      className={`w-full flex items-center gap-3 px-5 py-4 text-left transition-colors ${
                        locked ? "opacity-50 cursor-not-allowed" : "hover:bg-white/[0.03]"
                      }`}
                    >
                      {locked ? (
                        <Lock size={18} className="text-white/30 flex-shrink-0" />
                      ) : (
                        <Trophy size={18} className="text-amber-400 flex-shrink-0" />
                      )}
                      <span className="text-sm font-semibold text-amber-400 truncate">
                        {s.order}. {s.title}
                      </span>
                    </button>
                  );
                }

                return (
                  <div
                    key={s.id}
                    onClick={() => router.push(`/courses/${params.id}/sessions/${s.id}`)}
                    className={`flex items-center gap-3 px-5 py-4 cursor-pointer transition-colors ${
                      isActive
                        ? "bg-[#7c3aed]/10 border-l-[3px] border-l-[#7c3aed]"
                        : "hover:bg-white/[0.03] border-l-[3px] border-l-transparent"
                    }`}
                  >
                    <SessionCheckbox
                      checked={isCompleted}
                      loading={completingId === s.id}
                      onClick={() => {
                        if (!isCompleted) handleSidebarComplete(s.id);
                      }}
                    />
                    <span
                      className={`text-sm truncate ${
                        isActive
                          ? "font-semibold text-white"
                          : isCompleted
                            ? "text-white/40 line-through"
                            : "text-white/70"
                      }`}
                    >
                      {s.order}. {s.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
