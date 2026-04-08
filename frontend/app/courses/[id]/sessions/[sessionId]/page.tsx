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

type ContentBlock = { type: "text" | "code" | "image"; value: string; language?: string };
type QuizQuestion = { id: string; text: string; options: string[] };
type SessionPayload = {
  id: string;
  title: string;
  order: number;
  content: ContentBlock[];
  quiz: { id: string } | null;
};
type AttemptMeta = { id: string; score: number; passed: boolean; createdAt: string };
const getErrorMessage = (err: unknown, fallback: string) => {
  if (typeof err === "object" && err && "response" in err) {
    const response = (err as { response?: { data?: { error?: string } } }).response;
    if (response?.data?.error) return response.data.error;
  }
  return fallback;
};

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

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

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

  const canSubmitQuiz = useMemo(() => {
    if (!questions.length) return false;
    return questions.every((q) => typeof answers[q.id] === "number");
  }, [questions, answers]);

  if (loading) return <div className="min-h-screen p-8 text-white">Loading session...</div>;
  if (!sessionData) return null;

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

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{sessionData.order}. {sessionData.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sessionData.content?.map((block, idx) => {
              if (block.type === "code") {
                return (
                  <pre key={idx} className="overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-4 text-sm">
                    <code>{block.value}</code>
                  </pre>
                );
              }
              if (block.type === "image") {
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
              }
              return <p key={idx} className="whitespace-pre-wrap text-white/90">{block.value}</p>;
            })}
          </CardContent>
        </Card>

        {sessionData.quiz && (
          <Card>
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

        <div className="flex items-center justify-between">
          <Link href={`/courses/${params.id}`}>
            <Button variant="outline">Back to Course</Button>
          </Link>
          <Button onClick={completeAndContinue} disabled={markingComplete || !!sessionData.quiz && !quizResult?.passed}>
            {markingComplete ? "Saving..." : "Complete Session"}
          </Button>
        </div>
      </div>
    </div>
  );
}
