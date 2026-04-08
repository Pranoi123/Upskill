"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

type SessionItem = { id: string; title: string; order: number };
type SessionProgressItem = { sessionId: string; completed: boolean };

type CourseDetail = {
  id: string;
  title: string;
  description: string;
  isPublished: boolean;
  sessions: SessionItem[];
  enrollment: { id: string; sessionProgress: SessionProgressItem[] } | null;
};

const getErrorMessage = (err: unknown, fallback: string) => {
  if (typeof err === "object" && err && "response" in err) {
    const response = (err as { response?: { data?: { error?: string } } }).response;
    if (response?.data?.error) return response.data.error;
  }
  return fallback;
};

export default function CourseDetailPage() {
  const { status } = useSession();
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const axiosAuth = useAxiosAuth();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    const load = async () => {
      try {
        const res = await axiosAuth.get(`/api/courses/${params.id}`);
        setCourse(res.data);
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Failed to load course."));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [status, params.id, axiosAuth]);

  const completedMap = useMemo(() => {
    const map = new Map<string, boolean>();
    course?.enrollment?.sessionProgress?.forEach((p) => map.set(p.sessionId, p.completed));
    return map;
  }, [course]);

  if (loading) return <div className="min-h-screen p-8 text-white">Loading course...</div>;
  if (error) return <div className="min-h-screen p-8 text-red-400">{error}</div>;
  if (!course) return null;

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>{course.title}</CardTitle>
            <p className="text-white/70">{course.description}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {!course.enrollment ? (
              <Button
                onClick={async () => {
                  await axiosAuth.post(`/api/courses/${course.id}/enroll`);
                  const refreshed = await axiosAuth.get(`/api/courses/${params.id}`);
                  setCourse(refreshed.data);
                }}
              >
                Enroll Now
              </Button>
            ) : (
              <p className="text-emerald-400">You are enrolled.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Course Sessions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {course.sessions.map((session, index) => {
              const prev = course.sessions[index - 1];
              const blockedByOrder = index > 0 && !completedMap.get(prev.id);
              const completed = !!completedMap.get(session.id);
              const disabled = !course.enrollment || blockedByOrder;
              return (
                <div key={session.id} className="flex items-center justify-between rounded-lg border border-white/10 p-4">
                  <div>
                    <p className="font-semibold">{session.order}. {session.title}</p>
                    <p className="text-sm text-white/60">{completed ? "Completed" : disabled ? "Locked until previous session is complete" : "Ready"}</p>
                  </div>
                  <Link href={`/courses/${course.id}/sessions/${session.id}`}>
                    <Button disabled={disabled} variant={completed ? "outline" : "gradient"}>
                      {completed ? "Review" : "Start"}
                    </Button>
                  </Link>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Link href={`/courses/${course.id}/exam`}>
            <Button variant="outline">Go to Final Exam</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
