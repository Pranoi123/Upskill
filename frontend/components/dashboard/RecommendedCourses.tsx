"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Sparkles, Info, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAxiosAuth } from '@/lib/useAxiosAuth';
import toast from 'react-hot-toast';

export interface RecommendedCourseData {
  id: string;
  title: string;
  description: string;
  thumbnail?: string | null;
  skill: { name: string; color: string | null };
}

function InfoModal({ course, onClose }: { course: RecommendedCourseData; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          className="relative z-10 w-full max-w-[480px] bg-[#1a1a1a] border border-white/10 rounded-2xl p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X size={16} />
          </button>

          {/* Skill badge */}
          <span
            className="inline-block px-3 py-1 text-xs font-semibold rounded-full mb-4"
            style={{
              backgroundColor: `${course.skill.color || '#7c3aed'}20`,
              color: course.skill.color || '#7c3aed',
              border: `1px solid ${course.skill.color || '#7c3aed'}40`,
            }}
          >
            {course.skill.name}
          </span>

          {/* Title */}
          <h2 className="text-2xl font-bold text-white mb-4">{course.title}</h2>

          {/* Description */}
          <p className="text-white/60 text-sm leading-relaxed">{course.description}</p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function CourseCard({ course }: { course: RecommendedCourseData }) {
  const [showModal, setShowModal] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const axiosAuth = useAxiosAuth();
  const router = useRouter();

  const handleJoin = async () => {
    setEnrolling(true);
    try {
      await axiosAuth.post(`/api/courses/${course.id}/enroll`);
      router.push(`/courses/${course.id}`);
    } catch (err: unknown) {
      const msg =
        typeof err === 'object' && err && 'response' in err
          ? (err as { response?: { data?: { error?: string } } }).response?.data?.error
          : null;
      toast.error(msg || 'Failed to enroll');
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <>
      <div
        className="group rounded-2xl overflow-hidden transition-all duration-300"
        style={{
          boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 4px 16px rgba(0,0,0,0.4)',
          background: '#111111',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.03)';
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            '0 0 0 1px rgba(124,58,237,0.4), 0 8px 32px rgba(124,58,237,0.2)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)';
          (e.currentTarget as HTMLDivElement).style.boxShadow =
            '0 0 0 1px rgba(255,255,255,0.08), 0 4px 16px rgba(0,0,0,0.4)';
        }}
      >
        {/* Thumbnail */}
        {course.thumbnail ? (
          <div className="relative w-full h-40 overflow-hidden">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div
            className="w-full h-40"
            style={{
              background: `linear-gradient(135deg, ${course.skill.color || '#7c3aed'}30, #0a0a0a)`,
            }}
          />
        )}

        {/* Content */}
        <div className="p-5">
          <h3 className="text-base font-bold text-white text-center mb-4 line-clamp-2">
            {course.title}
          </h3>

          {/* Action row */}
          <div className="flex items-center justify-between">
            {/* Info button */}
            <button
              onClick={() => setShowModal(true)}
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
              title="Course info"
            >
              <Info size={18} />
            </button>

            {/* Join button */}
            <button
              onClick={handleJoin}
              disabled={enrolling}
              className="px-5 py-2 rounded-full text-sm font-bold text-white transition-all duration-200 flex items-center gap-2 disabled:opacity-50"
              style={{ backgroundColor: '#16a34a' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#15803d'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#16a34a'; }}
            >
              {enrolling ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Joining...
                </>
              ) : (
                'Join Course'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      {showModal && (
        <InfoModal course={course} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export function RecommendedCourses({ recommendations }: { recommendations: RecommendedCourseData[] }) {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-12 flex flex-col items-center justify-center text-center">
        <Sparkles size={40} className="text-white/20 mb-4" />
        <h3 className="text-lg font-bold text-white mb-2">You&apos;re all caught up!</h3>
        <p className="text-white/40 text-sm">You&apos;re enrolled in all available courses. Check back soon for new content.</p>
      </div>
    );
  }

  return (
    <div className="mt-12 mb-8">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="text-primary" size={24} />
        <h2 className="text-2xl font-bold text-white tracking-tight">Recommended for you</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
