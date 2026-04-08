"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import { Button } from "@/components/ui/Button";

// Import new components
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { CourseProgress, CourseProgressData } from "@/components/dashboard/CourseProgress";
import { GamificationCard, BadgeData } from "@/components/dashboard/GamificationCard";
import { RecommendedCourses, RecommendedCourseData } from "@/components/dashboard/RecommendedCourses";
import { Loader2, LogOut } from "lucide-react";

interface DashboardData {
  courses: CourseProgressData[];
  badges: BadgeData[];
  certificates: any[];
  recommended: RecommendedCourseData[];
  streak: any;
}

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const axiosAuth = useAxiosAuth();
  
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      const fetchDashboard = async () => {
        try {
          const res = await axiosAuth.get('/api/dashboard');
          setData(res.data);
        } catch (error) {
          console.error("Failed to load dashboard data:", error);
        } finally {
          setLoading(false);
        }
      };
      
      fetchDashboard();
    }
  }, [status, axiosAuth]);

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="animate-spin text-primary w-12 h-12" />
      </div>
    );
  }

  if (!session || !data) return null;

  return (
    <div className="min-h-screen pb-20 bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-white/10 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
            <p className="text-white/50 mt-1">
              Welcome back, <span className="font-semibold text-primary">{session.user?.name || session.user?.email}</span>! Let's pick up where you left off.
            </p>
          </div>
          <Button onClick={() => signOut({ callbackUrl: "/" })} variant="ghost" className="text-white/50 hover:text-white">
            <LogOut size={18} className="mr-2" /> Sign Out
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Top Stats Row */}
        <DashboardStats 
          streak={data.streak} 
          coursesCount={data.courses.length} 
          certificatesCount={data.certificates.length} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area (Courses) */}
          <div className="lg:col-span-2 space-y-8 flex flex-col">
            <CourseProgress courses={data.courses} />
          </div>

          {/* Sidebar Area (Gamification) */}
          <div className="space-y-8 flex flex-col">
            <GamificationCard badges={data.badges} />
          </div>
        </div>

        {/* Bottom Area (Recommendations) */}
        <RecommendedCourses recommendations={data.recommended} />
      </div>
    </div>
  );
}
