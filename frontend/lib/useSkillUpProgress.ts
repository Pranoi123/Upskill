"use client";

import { useCallback, useEffect, useState } from "react";
import {
  aggregateSkillUpProgress,
  type SkillUpAggregatedProgress,
} from "@/lib/skillUpLocalProgress";

export function useSkillUpProgress() {
  const [progress, setProgress] = useState<SkillUpAggregatedProgress>(() =>
    typeof window === "undefined"
      ? {
          streak: 0,
          longestStreak: 0,
          activeCourses: 0,
          modulesCompleted: 0,
          completedQuizzes: 0,
          lessonQuizScoresCount: 0,
          completedSubcourses: 0,
          certificates: [],
          certificatesCount: 0,
          badges: [],
          domainProgress: [],
          startedSlugs: [],
          subcourses: [],
        }
      : aggregateSkillUpProgress()
  );

  const refresh = useCallback(() => {
    setProgress(aggregateSkillUpProgress());
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = (e: StorageEvent) => {
      if (
        e.key?.startsWith("upskill-subcourse-") ||
        e.key === "skillup-activity-days" ||
        e.key === "skillup-certificates" ||
        e.key === "skillup-badges" ||
        e.key === "skillup-selected-domain" ||
        e.key === "skillup-career-role"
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
  }, [refresh]);

  return { progress, refresh };
}
