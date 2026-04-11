"use client";

import { GamificationCard } from "@/components/dashboard/GamificationCard";
import { CertificatesEarnedCard } from "@/components/dashboard/CertificatesEarnedCard";
import { useSkillUpProgress } from "@/lib/useSkillUpProgress";

export default function AchievementsPage() {
  const { progress } = useSkillUpProgress();

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Achievements</h2>
        <p className="text-white/50 mt-1 text-sm">
          Badges and certificates earned through local mastery quizzes (no server sync).
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl">
        <GamificationCard badges={progress.badges} />
        <CertificatesEarnedCard certificates={progress.certificates} />
      </div>
    </div>
  );
}
