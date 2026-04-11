"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CourseProgressData } from "@/components/dashboard/CourseProgress";
import { BadgeData } from "@/components/dashboard/GamificationCard";
import { RecommendedCourseData } from "@/components/dashboard/RecommendedCourses";
import { getAllSubcourseDetails } from "@/lib/subcourseDetailCatalog";
import { readSubcoursePersisted } from "@/lib/subcourseClientStorage";
import {
  aggregateSkillUpProgress,
  type CertificateRecord,
} from "@/lib/skillUpLocalProgress";

export interface DashboardData {
  courses: CourseProgressData[];
  badges: BadgeData[];
  certificates: CertificateRecord[];
  recommended: RecommendedCourseData[];
  streak: { currentStreak: number; longestStreak: number } | null;
}

interface DashboardContextType {
  data: DashboardData | null;
  loading: boolean;
}

const DashboardContext = createContext<DashboardContextType>({
  data: null,
  loading: true,
});

export function useDashboardData() {
  return useContext(DashboardContext);
}

function buildLocalDashboardData(): DashboardData {
  const agg = aggregateSkillUpProgress();
  const details = getAllSubcourseDetails();

  const courses: CourseProgressData[] = details
    .map((d) => {
      const p = readSubcoursePersisted(d.slug);
      const total = d.sessions.length;
      const completedSessions = d.sessions.filter((s) => p.completed[s.id]).length;
      const progress = total > 0 ? Math.round((completedSessions / total) * 100) : 0;
      const cert = agg.certificates.find((c) => c.slug === d.slug);
      return {
        courseId: d.slug,
        courseTitle: d.title,
        courseSkill: { name: d.domainTitle, icon: null },
        totalSessions: total,
        completedSessions,
        progress,
        completedAt: cert?.earnedAt ?? null,
        masteryPassed: !!p.masteryPassed,
      };
    })
    .filter((c) => {
      const p = readSubcoursePersisted(c.courseId);
      return (
        p.enrolled ||
        p.masteryPassed ||
        Object.values(p.completed).some(Boolean) ||
        Object.values(p.quizDone).some(Boolean)
      );
    });

  const recommended: RecommendedCourseData[] = details
    .filter((d) => {
      const p = readSubcoursePersisted(d.slug);
      return !p.enrolled && !p.masteryPassed;
    })
    .slice(0, 8)
    .map((d) => ({
      id: d.slug,
      title: d.title,
      description: d.description,
      thumbnail: null,
      skill: { name: d.domainTitle, color: d.skillColor },
    }));

  return {
    courses,
    badges: agg.badges,
    certificates: agg.certificates,
    recommended,
    streak: { currentStreak: agg.streak, longestStreak: agg.longestStreak },
  };
}

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const router = useRouter();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    if (typeof window === "undefined") return;
    setData(buildLocalDashboardData());
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    refresh();
    setLoading(false);
    const onStorage = (e: StorageEvent) => {
      if (
        e.key?.startsWith("upskill-subcourse-") ||
        e.key === "skillup-activity-days" ||
        e.key === "skillup-certificates" ||
        e.key === "skillup-badges"
      )
        refresh();
    };
    const onCustom = () => refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("skillup-progress-updated", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("skillup-progress-updated", onCustom);
    };
  }, [status, refresh]);

  return (
    <DashboardContext.Provider value={{ data, loading }}>
      {children}
    </DashboardContext.Provider>
  );
}
