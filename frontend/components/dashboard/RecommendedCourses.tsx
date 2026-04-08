import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export interface RecommendedCourseData {
  id: string;
  title: string;
  description: string;
  skill: { name: string; color: string | null };
}

export function RecommendedCourses({ recommendations }: { recommendations: RecommendedCourseData[] }) {
  if (!recommendations || recommendations.length === 0) return null;

  return (
    <div className="mt-12 mb-8">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="text-primary" size={24} />
        <h2 className="text-2xl font-bold text-white tracking-tight">Recommended for you</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((course) => (
          <Link href={`/courses/${course.id}`} key={course.id} className="block group">
            <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 relative overflow-hidden">
              <div 
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 -mr-10 -mt-10 transition-opacity group-hover:opacity-40"
                style={{ backgroundColor: course.skill.color || '#3b82f6' }}
              />
              
              <div className="relative z-10 h-full flex flex-col">
                <span 
                  className="inline-block px-2.5 py-1 text-xs font-semibold rounded-md mb-4 self-start"
                  style={{ 
                    backgroundColor: `${course.skill.color || '#3b82f6'}20`, 
                    color: course.skill.color || '#60a5fa',
                    border: `1px solid ${course.skill.color || '#3b82f6'}40`
                  }}
                >
                  {course.skill.name}
                </span>
                
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {course.title}
                </h3>
                
                <p className="text-sm text-white/50 flex-grow line-clamp-3 mb-6">
                  {course.description}
                </p>
                
                <div className="mt-auto font-medium text-primary text-sm flex items-center transition-transform group-hover:translate-x-1">
                  View Course <span className="ml-1">→</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
