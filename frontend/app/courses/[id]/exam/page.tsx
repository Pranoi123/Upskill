"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import { Button } from "@/components/ui/Button";
import {
  Trophy,
  Clock,
  HelpCircle,
  Target,
  ScrollText,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";

type ExamQuestion = { id: string; text: string; options: string[] };
type ExamResult = {
  score: number;
  passed: boolean;
  correct: number;
  total: number;
  results: { questionId: string; selected: number | undefined; correct: boolean; explanation: string | null }[];
  correctAnswers: Record<string, number>;
};

const formatTime = (secs: number) => {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = Math.floor(secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

const getErrorMessage = (err: unknown, fallback: string) => {
  if (typeof err === "object" && err && "response" in err) {
    const response = (err as { response?: { data?: { error?: string } } }).response;
    if (response?.data?.error) return response.data.error;
  }
  return fallback;
};

// Animated SVG circular progress ring
function ProgressRing({ percentage, passed }: { percentage: number; passed: boolean }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const color = passed ? "#22c55e" : "#f59e0b";

  return (
    <div className="relative w-48 h-48 mx-auto mb-6">
      <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
        <circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="10"
        />
        <circle
          cx="80" cy="80" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
          style={{
            animation: 'ring-fill 1.2s ease-out forwards',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-4xl font-bold text-white">{percentage}%</p>
      </div>
      <style jsx>{`
        @keyframes ring-fill {
          from { stroke-dashoffset: ${circumference}; }
          to { stroke-dashoffset: ${offset}; }
        }
      `}</style>
    </div>
  );
}

export default function ExamPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { status } = useSession();
  const axiosAuth = useAxiosAuth();

  // Screens: 'info' | 'test' | 'results'
  const [screen, setScreen] = useState<"info" | "test" | "results">("info");
  const [courseTitle, setCourseTitle] = useState("");

  // Test state
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [starting, setStarting] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const autoSubmitted = useRef(false);
  const [alreadyPassed, setAlreadyPassed] = useState(false);
  const [existingScore, setExistingScore] = useState<number | null>(null);
  const [loadingInfo, setLoadingInfo] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  // Load course title + check if already passed
  useEffect(() => {
    if (status !== "authenticated") return;
    const load = async () => {
      try {
        const courseRes = await axiosAuth.get(`/api/courses/${params.id}`);
        setCourseTitle(courseRes.data.title);

        // Check for existing passed exam attempt
        try {
          const startRes = await axiosAuth.post(`/api/exam/${params.id}/start`);
          // If we get here and the attempt was already submitted
          if (startRes.data.error?.includes("Already passed")) {
            setAlreadyPassed(true);
          }
        } catch (err: unknown) {
          const msg = getErrorMessage(err, "");
          if (msg.includes("Already passed")) {
            setAlreadyPassed(true);
            // Try to get the score
            try {
              const existingAttempt = (err as { response?: { data?: { score?: number } } })?.response?.data;
              if (existingAttempt?.score) setExistingScore(existingAttempt.score);
            } catch { /* ignore */ }
          }
        }
      } catch { /* ignore */ }
      setLoadingInfo(false);
    };
    load();
  }, [status, params.id, axiosAuth]);

  const startExam = async () => {
    setStarting(true);
    try {
      const res = await axiosAuth.post(`/api/exam/${params.id}/start`);
      setQuestions(res.data.questions || []);
      setTimeRemaining(res.data.timeRemaining ?? res.data.durationSeconds ?? 0);
      setScreen("test");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Failed to start exam."));
    } finally {
      setStarting(false);
    }
  };

  const submitExam = useCallback(async (isAutoSubmitted = false) => {
    if (submitting || result) return;
    setSubmitting(true);
    try {
      const res = await axiosAuth.post(`/api/exam/${params.id}/submit`, {
        answers,
        autoSubmitted: isAutoSubmitted,
      });
      setResult({
        score: res.data.score,
        passed: res.data.passed,
        correct: res.data.correct,
        total: res.data.total,
        results: res.data.results,
        correctAnswers: res.data.correctAnswers || {},
      });
      setScreen("results");
      toast.success(isAutoSubmitted ? "Time is up. Exam auto-submitted." : "Exam submitted.");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Failed to submit exam."));
    } finally {
      setSubmitting(false);
    }
  }, [answers, axiosAuth, params.id, result, submitting]);

  // Timer
  useEffect(() => {
    if (screen !== "test" || timeRemaining === null || result) return;
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev === null) return prev;
        const next = prev - 1;
        if (next <= 0 && !autoSubmitted.current) {
          autoSubmitted.current = true;
          submitExam(true);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [screen, timeRemaining, result, submitExam]);

  // Tab-switch detection
  useEffect(() => {
    const onVisibilityChange = async () => {
      if (document.visibilityState === "hidden" && screen === "test" && !result) {
        try {
          await axiosAuth.post(`/api/exam/${params.id}/flag`);
        } catch { /* ignore */ }
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [axiosAuth, params.id, result, screen]);

  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const allAnswered = useMemo(
    () => questions.length > 0 && questions.every((q) => typeof answers[q.id] === "number"),
    [questions, answers]
  );
  const isLastQuestion = currentQ === questions.length - 1;
  const timerDanger = timeRemaining !== null && timeRemaining < 300; // 5 minutes

  const handleDownloadCert = async () => {
    setDownloading(true);
    try {
      const certsRes = await axiosAuth.get('/api/certificates/my');
      const certs = certsRes.data || [];
      const cert = certs.find((c: { courseId: string }) => c.courseId === params.id);
      if (!cert) {
        toast.error("Certificate not ready yet. Please wait a moment and try again.");
        return;
      }
      const res = await axiosAuth.get(`/api/certificates/download/${cert.certId}`, {
        responseType: "blob",
      });
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `skillup-certificate-${cert.certId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
      toast.success("Certificate downloaded!");
    } catch {
      toast.error("Failed to download certificate.");
    } finally {
      setDownloading(false);
    }
  };

  // ─────────────────── SCREEN 1: PRE-TEST INFO ───────────────────
  if (screen === "info") {
    if (loadingInfo) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <Loader2 className="animate-spin text-primary w-10 h-10" />
        </div>
      );
    }

    if (alreadyPassed) {
      return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
          <div className="max-w-md text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto">
              <Trophy size={40} className="text-emerald-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">Already Passed!</h1>
            <p className="text-white/60">
              You&apos;ve already passed this assessment{existingScore ? ` with a score of ${existingScore}%` : ''}.
            </p>
            <div className="flex gap-3 justify-center">
              <Button onClick={handleDownloadCert} disabled={downloading}>
                {downloading ? <><Loader2 size={16} className="animate-spin mr-2" /> Downloading...</> : <><Download size={16} className="mr-2" /> Download Certificate</>}
              </Button>
              <Button variant="outline" onClick={() => router.push(`/courses/${params.id}`)}>
                Back to Course
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
        <div className="max-w-lg w-full text-center space-y-8">
          {/* Trophy */}
          <div className="w-24 h-24 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto">
            <Trophy size={48} className="text-amber-400" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Final Assessment</h1>
            <p className="text-white/50 text-lg">{courseTitle}</p>
          </div>

          {/* Info grid */}
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <Clock size={22} className="text-blue-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-white/40 font-medium">Duration</p>
                <p className="text-sm font-bold text-white">30 minutes</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <HelpCircle size={22} className="text-purple-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-white/40 font-medium">Questions</p>
                <p className="text-sm font-bold text-white">15</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <Target size={22} className="text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-white/40 font-medium">Passing Score</p>
                <p className="text-sm font-bold text-white">80% (12/15)</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <ScrollText size={22} className="text-amber-400 flex-shrink-0" />
              <div>
                <p className="text-xs text-white/40 font-medium">Reward</p>
                <p className="text-sm font-bold text-white">Certificate</p>
              </div>
            </div>
          </div>

          <Button
            onClick={startExam}
            disabled={starting}
            className="w-full h-12 text-base font-bold"
          >
            {starting ? (
              <><Loader2 size={18} className="animate-spin mr-2" /> Starting...</>
            ) : (
              "Start Assessment"
            )}
          </Button>

          <Button variant="outline" onClick={() => router.push(`/courses/${params.id}`)} className="w-full">
            Back to Course
          </Button>
        </div>
      </div>
    );
  }

  // ─────────────────── SCREEN 2: ACTIVE TEST ───────────────────
  if (screen === "test" && questions.length > 0) {
    const q = questions[currentQ];

    return (
      <div className="min-h-screen bg-background text-foreground px-6 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Top bar: question count + timer */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm font-medium text-white/60">
              Question {currentQ + 1} of {questions.length}
            </p>
            <p
              className={`text-2xl font-bold font-mono ${
                timerDanger ? "text-red-400 animate-pulse" : "text-primary"
              }`}
            >
              {timeRemaining === null ? "--:--" : formatTime(timeRemaining)}
            </p>
          </div>

          {/* Dot indicators */}
          <div className="flex gap-1.5 mb-8 flex-wrap">
            {questions.map((question, idx) => {
              const isAnswered = typeof answers[question.id] === "number";
              const isCurrent = idx === currentQ;
              return (
                <button
                  key={question.id}
                  onClick={() => setCurrentQ(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    isCurrent
                      ? "ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a] bg-[#7c3aed]"
                      : isAnswered
                        ? "bg-[#7c3aed]"
                        : "bg-white/20"
                  }`}
                  title={`Question ${idx + 1}`}
                />
              );
            })}
          </div>

          {/* Question */}
          <h2 className="text-xl font-bold text-white mb-6">{q.text}</h2>

          {/* Options as cards */}
          <div className="space-y-3 mb-8">
            {q.options.map((opt, oIdx) => {
              const isSelected = answers[q.id] === oIdx;
              return (
                <button
                  key={oIdx}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                  disabled={!!result}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? "border-[#7c3aed] bg-[#7c3aed]/10 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/[0.06] hover:border-white/20"
                  }`}
                >
                  <span className="text-sm">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
              disabled={currentQ === 0}
            >
              <ChevronLeft size={16} className="mr-1" /> Previous
            </Button>

            <div className="flex gap-3">
              {!isLastQuestion && (
                <Button
                  onClick={() => setCurrentQ(Math.min(questions.length - 1, currentQ + 1))}
                >
                  Next <ChevronRight size={16} className="ml-1" />
                </Button>
              )}

              {(isLastQuestion || allAnswered) && (
                <Button
                  onClick={() => submitExam(false)}
                  disabled={!allAnswered || submitting || !!result}
                  className="bg-emerald-600 hover:bg-emerald-700"
                >
                  {submitting ? "Submitting..." : "Submit Test"}
                </Button>
              )}
            </div>
          </div>

          {/* Answered count */}
          <p className="text-center text-sm text-white/40 mt-6">
            {answeredCount} of {questions.length} answered
          </p>
        </div>
      </div>
    );
  }

  // ─────────────────── SCREEN 3: RESULTS ───────────────────
  if (screen === "results" && result) {
    return (
      <div className="min-h-screen bg-background text-foreground px-6 py-10">
        <div className="max-w-3xl mx-auto">
          {/* Score display */}
          <div className="text-center mb-8">
            <ProgressRing percentage={result.score} passed={result.passed} />

            <p className="text-4xl font-bold text-white mb-1">
              {result.correct} / {result.total}
            </p>
            <p className="text-white/50 text-lg">{result.score}%</p>
          </div>

          {/* Pass/Fail banner */}
          {result.passed ? (
            <div className="rounded-xl p-5 mb-8 text-center border bg-emerald-500/10 border-emerald-500/30">
              <p className="text-xl font-bold text-emerald-400 mb-2">
                🎉 Congratulations! You passed!
              </p>
              <Button
                onClick={handleDownloadCert}
                disabled={downloading}
                className="bg-emerald-600 hover:bg-emerald-700 mt-2"
              >
                {downloading ? (
                  <><Loader2 size={16} className="animate-spin mr-2" /> Downloading...</>
                ) : (
                  <><Download size={16} className="mr-2" /> Download Certificate</>
                )}
              </Button>
            </div>
          ) : (
            <div className="rounded-xl p-5 mb-8 text-center border bg-amber-500/10 border-amber-500/30">
              <p className="text-xl font-bold text-amber-400 mb-2">
                You scored {result.score}%. You need 80% to pass.
              </p>
              <Button
                onClick={() => {
                  setScreen("info");
                  setAnswers({});
                  setResult(null);
                  setCurrentQ(0);
                  setTimeRemaining(null);
                  autoSubmitted.current = false;
                }}
                variant="outline"
                className="mt-2"
              >
                <RotateCcw size={16} className="mr-2" /> Retake Assessment
              </Button>
            </div>
          )}

          {/* Per-question breakdown */}
          <div className="space-y-3 mb-8">
            <h3 className="text-lg font-bold text-white mb-4">Question Breakdown</h3>
            {questions.map((q, idx) => {
              const r = result.results.find((res) => res.questionId === q.id);
              const userAnswer = answers[q.id];
              const correctIdx = result.correctAnswers[q.id];
              const isCorrect = r?.correct ?? false;

              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    isCorrect
                      ? "border-emerald-500/30 bg-emerald-500/5"
                      : "border-red-500/30 bg-red-500/5"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 size={20} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white mb-2">
                        {idx + 1}. {q.text}
                      </p>
                      <div className="space-y-1">
                        {q.options.map((opt, oIdx) => {
                          const isUserAnswer = userAnswer === oIdx;
                          const isCorrectAnswer = correctIdx === oIdx;
                          let optClass = "text-white/40";
                          if (isUserAnswer && !isCorrect) optClass = "text-red-400 font-semibold";
                          if (isUserAnswer && isCorrect) optClass = "text-emerald-400 font-semibold";
                          if (isCorrectAnswer && !isCorrect) optClass = "text-emerald-400";

                          return (
                            <p key={oIdx} className={`text-xs ${optClass}`}>
                              {isCorrectAnswer && !isCorrect && "✓ "}
                              {isUserAnswer && !isCorrect && "✗ "}
                              {isUserAnswer && isCorrect && "✓ "}
                              {opt}
                            </p>
                          );
                        })}
                      </div>
                      {r?.explanation && (
                        <p className="text-xs text-white/40 mt-2 italic">{r.explanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom nav */}
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => router.push(`/courses/${params.id}`)}>
              Back to Course
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Fallback loading
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="animate-spin text-primary w-10 h-10" />
    </div>
  );
}
