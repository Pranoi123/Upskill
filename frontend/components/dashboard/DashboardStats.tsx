import React from 'react';
import { Flame, BookOpen, Award } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

interface DashboardStatsProps {
  streak: { currentStreak: number; longestStreak: number } | null;
  coursesCount: number;
  certificatesCount: number;
}

export function DashboardStats({ streak, coursesCount, certificatesCount }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Streak Stat */}
      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-orange-500/20 flex items-center justify-center border border-orange-500/30 text-orange-500">
            <Flame size={28} className={streak?.currentStreak && streak.currentStreak > 0 ? "animate-pulse" : ""} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Current Streak</p>
            <p className="text-3xl font-bold text-white tracking-tight">{streak?.currentStreak || 0} <span className="text-lg text-white/50 font-normal">days</span></p>
          </div>
        </CardContent>
      </Card>

      {/* Courses Stat */}
      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-400">
            <BookOpen size={28} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Active Courses</p>
            <p className="text-3xl font-bold text-white tracking-tight">{coursesCount}</p>
          </div>
        </CardContent>
      </Card>

      {/* Certificates Stat */}
      <Card className="bg-white/5 border-white/10 glass shadow-xl overflow-hidden relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <CardContent className="p-6 relative z-10 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 text-emerald-400">
            <Award size={28} />
          </div>
          <div>
            <p className="text-sm text-white/50 font-medium">Certificates</p>
            <p className="text-3xl font-bold text-white tracking-tight">{certificatesCount}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
