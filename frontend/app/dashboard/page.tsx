"use client";

import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { CourseProgress } from "@/components/dashboard/CourseProgress";
import { GamificationCard } from "@/components/dashboard/GamificationCard";
import { RecommendedCourses } from "@/components/dashboard/RecommendedCourses";
import { useDashboardData } from "@/lib/DashboardContext";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="animate-spin text-primary w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <DashboardStats
        streak={data.streak}
        coursesCount={data.courses.length}
        certificatesCount={data.certificates.length}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8 flex flex-col">
          <CourseProgress courses={data.courses} />
        </div>
        <div className="space-y-8 flex flex-col">
          <GamificationCard badges={data.badges} />
        </div>
      </div>

      <RecommendedCourses recommendations={data.recommended} />
    </div>
  );
}
