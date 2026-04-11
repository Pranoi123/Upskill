"use client";

import { RecommendedCourses } from "@/components/dashboard/RecommendedCourses";
import { useDashboardData } from "@/lib/DashboardContext";
import { Loader2 } from "lucide-react";

export default function RecommendedPage() {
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
        <h2 className="text-2xl font-bold text-white tracking-tight">Recommended for You</h2>
        <p className="text-white/50 mt-1 text-sm">Courses hand-picked based on your skills and progress.</p>
      </div>
      <RecommendedCourses recommendations={data.recommended} />
    </div>
  );
}
