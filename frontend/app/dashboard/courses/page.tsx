"use client";

import { CourseProgress } from "@/components/dashboard/CourseProgress";
import { useDashboardData } from "@/lib/DashboardContext";
import { Loader2 } from "lucide-react";

export default function CoursesPage() {
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="animate-spin text-primary w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Course Progress</h2>
        <p className="text-white/50 mt-1 text-sm">Track your active learning paths and completed courses.</p>
      </div>
      <CourseProgress courses={data.courses} />
    </div>
  );
}
