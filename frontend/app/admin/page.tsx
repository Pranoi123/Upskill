"use client";

import React, { useEffect, useState } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import {
  Users,
  BookOpen,
  TrendingUp,
  Award,
  Loader2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

interface AdminStats {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalCertificates: number;
  goalDistribution: Record<string, number>;
  weeklyActivity: number[];
}

interface RecentEnrollment {
  studentName: string;
  studentEmail: string;
  courseTitle: string;
  enrolledAt: string;
  progress: number;
}

const GOAL_COLORS: Record<string, string> = {
  AIML: "#7c3aed",
  CLOUD: "#0ea5e9",
  CYBERSEC: "#ef4444",
  DATA_ANALYTICS: "#f59e0b",
};

const GOAL_LABELS: Record<string, string> = {
  AIML: "AI/ML",
  CLOUD: "Cloud",
  CYBERSEC: "Cybersec",
  DATA_ANALYTICS: "Data Analytics",
};

function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  accent: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.07] transition-all duration-200">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${accent}22`, color: accent }}
      >
        {icon}
      </div>
      <div>
        <p className="text-white/50 text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-white mt-0.5">{value.toLocaleString()}</p>
      </div>
    </div>
  );
}

export default function AdminOverviewPage() {
  const { get } = useAdminApi();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [enrollments, setEnrollments] = useState<RecentEnrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      get<AdminStats>("/stats"),
      get<RecentEnrollment[]>("/recent-enrollments"),
    ])
      .then(([s, e]) => {
        setStats(s);
        setEnrollments(e);
      })
      .finally(() => setLoading(false));
  }, [get]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-purple-500 w-8 h-8" />
      </div>
    );
  }

  if (!stats) return null;

  const goalChartData = Object.entries(stats.goalDistribution).map(([key, val]) => ({
    name: GOAL_LABELS[key] ?? key,
    value: val,
    fill: GOAL_COLORS[key] ?? "#7c3aed",
  }));

  const weeklyChartData = (stats.weeklyActivity ?? []).map((val, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      activity: val,
    };
  });

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={<Users size={22} />} label="Total Users" value={stats.totalUsers} accent="#7c3aed" />
        <StatCard icon={<BookOpen size={22} />} label="Active Courses" value={stats.totalCourses} accent="#0ea5e9" />
        <StatCard icon={<TrendingUp size={22} />} label="Enrollments" value={stats.totalEnrollments} accent="#10b981" />
        <StatCard icon={<Award size={22} />} label="Certificates" value={stats.totalCertificates} accent="#f59e0b" />
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Recent Enrollments Table (60%) */}
        <div className="xl:col-span-3 bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-sm font-semibold text-white">Recent Enrollments</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="text-left px-5 py-3 text-white/50 text-xs uppercase tracking-wider font-semibold">Student</th>
                  <th className="text-left px-5 py-3 text-white/50 text-xs uppercase tracking-wider font-semibold">Course</th>
                  <th className="text-left px-5 py-3 text-white/50 text-xs uppercase tracking-wider font-semibold">Date</th>
                  <th className="text-left px-5 py-3 text-white/50 text-xs uppercase tracking-wider font-semibold">Progress</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-white/30 text-sm">
                      No enrollments yet
                    </td>
                  </tr>
                ) : (
                  enrollments.map((e, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3">
                        <div>
                          <p className="text-white text-sm font-medium">{e.studentName}</p>
                          <p className="text-white/40 text-xs">{e.studentEmail}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-white/70 text-sm max-w-[160px] truncate">{e.courseTitle}</td>
                      <td className="px-5 py-3 text-white/50 text-xs">
                        {new Date(e.enrolledAt).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-white/10 rounded-full h-1.5 min-w-[60px]">
                            <div
                              className="h-1.5 rounded-full bg-purple-500"
                              style={{ width: `${e.progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-white/50 w-8 text-right">{e.progress}%</span>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Goal Distribution Bar Chart (40%) */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Career Goal Distribution</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={goalChartData} barGap={4}>
              <XAxis dataKey="name" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#fff" }}
                cursor={{ fill: "rgba(255,255,255,0.05)" }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {goalChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Weekly Activity */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white">Activity This Week</h2>
          <div className="text-2xl font-bold text-purple-400">
            {weeklyChartData.reduce((sum, d) => sum + d.activity, 0)}
            <span className="text-sm font-normal text-white/40 ml-1">enrollments</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={weeklyChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip
              contentStyle={{ background: "#111", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "#fff" }}
            />
            <Line
              type="monotone"
              dataKey="activity"
              stroke="#7c3aed"
              strokeWidth={2}
              dot={{ fill: "#7c3aed", r: 4, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: "#a855f7" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
