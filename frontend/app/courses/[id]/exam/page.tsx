"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type ExamQuestion = { id: string; text: string; options: string[] };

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

export default function ExamPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { status } = useSession();
  const axiosAuth = useAxiosAuth();

  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ score: number; passed: boolean } | null>(null);
  const autoSubmitted = useRef(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    const startExam = async () => {
      try {
        const res = await axiosAuth.post(`/api/exam/${params.id}/start`);
        setQuestions(res.data.questions || []);
        setTimeRemaining(res.data.timeRemaining ?? res.data.durationSeconds ?? 0);
      } catch (err: unknown) {
        toast.error(getErrorMessage(err, "Failed to start exam."));
      }
    };
    startExam();
  }, [status, params.id, axiosAuth]);

  const submitExam = useCallback(async (isAutoSubmitted = false) => {
    if (submitting || result) return;
    setSubmitting(true);
    try {
      const res = await axiosAuth.post(`/api/exam/${params.id}/submit`, {
        answers,
        autoSubmitted: isAutoSubmitted,
      });
      setResult({ score: res.data.score, passed: res.data.passed });
      toast.success(isAutoSubmitted ? "Time is up. Exam auto-submitted." : "Exam submitted.");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Failed to submit exam."));
    } finally {
      setSubmitting(false);
    }
  }, [answers, axiosAuth, params.id, result, submitting]);

  useEffect(() => {
    if (timeRemaining === null || result) return;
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
  }, [timeRemaining, result, submitExam]);

  useEffect(() => {
    const onVisibilityChange = async () => {
      if (document.visibilityState === "hidden" && !result) {
        try {
          await axiosAuth.post(`/api/exam/${params.id}/flag`);
        } catch {
          // ignore background signal failures
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [axiosAuth, params.id, result]);

  const canManualSubmit = useMemo(
    () => questions.length > 0 && questions.every((q) => typeof answers[q.id] === "number"),
    [questions, answers]
  );

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Final Exam</CardTitle>
            <p className="text-sm text-white/70">Timer is validated server-side. Do not close this tab.</p>
          </CardHeader>
          <CardContent>
            <p className={`text-2xl font-bold ${timeRemaining !== null && timeRemaining < 60 ? "text-red-400" : "text-primary"}`}>
              {timeRemaining === null ? "--:--" : formatTime(timeRemaining)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-5">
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
                      disabled={!!result}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => router.push(`/courses/${params.id}`)}>Back to Course</Button>
          <Button onClick={() => submitExam(false)} disabled={!canManualSubmit || submitting || !!result}>
            {submitting ? "Submitting..." : "Submit Exam"}
          </Button>
        </div>

        {result && (
          <Card>
            <CardContent className="pt-6">
              <p className={`text-lg font-semibold ${result.passed ? "text-emerald-400" : "text-amber-400"}`}>
                Score: {result.score}% ({result.passed ? "Passed" : "Failed"})
              </p>
              <div className="mt-4">
                <Button onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
