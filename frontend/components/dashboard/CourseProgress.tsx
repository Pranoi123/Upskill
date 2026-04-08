import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { PlayCircle, CheckCircle2 } from 'lucide-react';

export interface CourseProgressData {
  courseId: string;
  courseTitle: string;
  courseSkill: { name: string; icon: string | null };
  totalSessions: number;
  completedSessions: number;
  progress: number;
  completedAt: string | null;
}

export function CourseProgress({ courses }: { courses: CourseProgressData[] }) {
  if (!courses || courses.length === 0) {
    return (
      <Card className="bg-white/5 border-white/10 glass">
        <CardContent className="p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-white/30">
            <PlayCircle size={32} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No active courses</h3>
          <p className="text-white/50 mb-6">You haven't started any courses yet. Check your recommendations below!</p>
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
          {courses.map((course) => (
            <div key={course.courseId} className="p-6 transition hover:bg-white/[0.02]">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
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
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
