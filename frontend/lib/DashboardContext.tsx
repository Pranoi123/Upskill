"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useAxiosAuth } from "@/lib/useAxiosAuth";
import { CourseProgressData } from "@/components/dashboard/CourseProgress";
import { BadgeData } from "@/components/dashboard/GamificationCard";
import { RecommendedCourseData } from "@/components/dashboard/RecommendedCourses";

export interface DashboardData {
  courses: CourseProgressData[];
  badges: BadgeData[];
  certificates: any[];
  recommended: RecommendedCourseData[];
  streak: any;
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

export function DashboardProvider({ children }: { children: React.ReactNode }) {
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
          const res = await axiosAuth.get("/api/dashboard");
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

  return (
    <DashboardContext.Provider value={{ data, loading }}>
      {children}
    </DashboardContext.Provider>
  );
}
