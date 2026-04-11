"use client";

import { Suspense, useCallback } from "react";
import { useRouter } from "next/navigation";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { CareerGoalAssistant } from "@/components/dashboard/CareerGoalAssistant";
import { LearningDomainsSection } from "@/components/dashboard/LearningDomainsSection";
import { useSkillUpProgress } from "@/lib/useSkillUpProgress";
import { Loader2 } from "lucide-react";
import type { DomainCatalogEntry } from "@/components/dashboard/domainCatalog";

function DashboardHomeInner() {
  const router = useRouter();
  const { progress } = useSkillUpProgress();

  const onCareerDomain = useCallback(
    (domainId: DomainCatalogEntry["id"]) => {
      router.replace(`/dashboard?domain=${domainId}`, { scroll: false });
    },
    [router]
  );

  return (
    <div className="space-y-8">
      <DashboardStats
        streak={progress.streak}
        activeSubcourses={progress.activeCourses}
        lessonsCompleted={progress.modulesCompleted}
        certificatesCount={progress.certificatesCount}
      />

      <CareerGoalAssistant onDomainSelect={onCareerDomain} />
      <LearningDomainsSection />
    </div>
  );
}

function DashboardFallback() {
  return (
    <div className="flex items-center justify-center py-24">
      <Loader2 className="animate-spin text-primary w-10 h-10" />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardHomeInner />
    </Suspense>
  );
}
