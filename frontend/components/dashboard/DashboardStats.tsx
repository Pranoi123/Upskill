import React from "react";
import { Flame, BookOpen, Award, Layers } from "lucide-react";
import { Card, CardContent } from "../ui/Card";

interface DashboardStatsProps {
  streak: number;
  activeSubcourses: number;
  lessonsCompleted: number;
  certificatesCount: number;
}

export function DashboardStats({
  streak,
  activeSubcourses,
  lessonsCompleted,
  certificatesCount,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/30 text-orange-500">
            <Flame size={28} className={streak > 0 ? "animate-pulse" : ""} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Lesson streak</p>
            <p className="text-3xl font-bold text-white tracking-tight">
              {streak}{" "}
              <span className="text-lg text-white/50 font-normal">days</span>
            </p>
            <p className="text-[11px] text-white/35 mt-1">Days with a completed micro-quiz.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-400">
            <BookOpen size={28} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Active subcourses</p>
            <p className="text-3xl font-bold text-white tracking-tight">{activeSubcourses}</p>
            <p className="text-[11px] text-white/35 mt-1">Subcourses you&apos;ve enrolled in locally.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/30 text-violet-300">
            <Layers size={28} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Modules</p>
            <p className="text-3xl font-bold text-white tracking-tight">{lessonsCompleted}</p>
            <p className="text-[11px] text-white/35 mt-1">Video lessons marked complete.</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 text-emerald-400">
            <Award size={28} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Certificates</p>
            <p className="text-3xl font-bold text-white tracking-tight">{certificatesCount}</p>
            <p className="text-[11px] text-white/35 mt-1">Mastery quizzes passed.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
