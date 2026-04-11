"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { PlayCircle, CheckCircle2, Download, Loader2 } from 'lucide-react';
import { useAxiosAuth } from '@/lib/useAxiosAuth';
import { useDashboardData } from '@/lib/DashboardContext';
import toast from 'react-hot-toast';

export interface CourseProgressData {
  courseId: string;
  courseTitle: string;
  courseSkill: { name: string; icon: string | null };
  totalSessions: number;
  completedSessions: number;
  progress: number;
  completedAt: string | null;
}

function DownloadCertButton({ certId }: { certId: string }) {
  const axiosAuth = useAxiosAuth();
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await axiosAuth.get(`/api/certificates/download/${certId}`, {
        responseType: 'blob',
      });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `skillup-certificate-${certId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch {
      toast.error('Failed to download certificate');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30 transition-colors disabled:opacity-50"
    >
      {downloading ? <Loader2 size={12} className="animate-spin" /> : <Download size={12} />}
      {downloading ? 'Downloading...' : 'Certificate'}
    </button>
  );
}

export function CourseProgress({ courses }: { courses: CourseProgressData[] }) {
  const { data } = useDashboardData();
  const certificates = data?.certificates || [];

  if (!courses || courses.length === 0) {
    return (
      <Card className="bg-white/5 border-white/10 glass">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-white/30">
            <PlayCircle size={32} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No active courses</h3>
          <p className="text-white/50 mb-6">You haven&apos;t started any courses yet. Check your recommendations below!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/5 border-white/10 glass">
      <CardHeader className="border-b border-white/10 pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          Your Learning Path
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-white/5">
          {courses.map((course) => {
            const cert = certificates.find(
              (c: { courseId: string; certId: string }) => c.courseId === course.courseId
            );

            return (
              <div key={course.courseId} className="p-6 transition hover:bg-white/[0.02]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/20">
                        {course.courseSkill.name}
                      </span>
                      {course.completedAt && (
                        <span className="flex items-center gap-1 text-xs font-medium text-emerald-400">
                          <CheckCircle2 size={12} />
                          Completed
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{course.courseTitle}</h3>
                    <p className="text-sm text-white/50">{course.completedSessions} of {course.totalSessions} modules completed</p>
                  </div>
                  
                  <div className="w-full md:w-48">
                    <div className="flex justify-between text-xs text-white/70 mb-2">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-700 ease-out relative"
                        style={{ width: `${course.progress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </div>
                    </div>

                    {/* Status badge + Certificate */}
                    <div className="flex items-center gap-2 mt-3">
                      {course.completedAt ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-700/30 text-emerald-400 border border-emerald-500/20">
                          Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-700/30 text-amber-400 border border-amber-500/20">
                          In Progress
                        </span>
                      )}
                      {course.completedAt && cert && (
                        <DownloadCertButton certId={cert.certId} />
                      )}
                    </div>
                  </div>

                  <div>
                    <Link href={`/courses/${course.courseId}`}>
                      <Button variant={course.completedAt ? "outline" : "gradient"} className="w-full md:w-auto h-10">
                        {course.completedAt ? "Review" : "Continue"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
