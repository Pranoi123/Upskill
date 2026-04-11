"use client";

import { GamificationCard } from "@/components/dashboard/GamificationCard";
import { useDashboardData } from "@/lib/DashboardContext";
import { Loader2 } from "lucide-react";

export default function AchievementsPage() {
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
        <h2 className="text-2xl font-bold text-white tracking-tight">Your Achievements</h2>
        <p className="text-white/50 mt-1 text-sm">Badges and milestones you&apos;ve earned on your learning journey.</p>
      </div>
      <div className="max-w-md">
        <GamificationCard badges={data.badges} />
      </div>
    </div>
  );
}
