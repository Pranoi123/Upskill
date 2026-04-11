"use client";

import { useParams } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlayCircle, Clock, BookOpen, Star, Check } from "lucide-react";
import { getSubcourseDetailBySlug } from "@/lib/subcourseDetailCatalog";
import { SubcourseWorkspace } from "@/components/dashboard/SubcourseWorkspace";
import { formatDurationMins } from "@/lib/subcoursePreviewHelpers";

export default function DashboardSubcourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : "";

  const course = useMemo(() => (slug ? getSubcourseDetailBySlug(slug) : null), [slug]);

  if (!slug) notFound();
  if (!course) notFound();

  const objectives = course.whatYoullLearn;

  return (
    <div className="min-h-[70vh] text-white -mx-5 sm:-mx-6">
      <div className="bg-[#1c1c1c] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10">
          <p className="text-xs text-white/40 mb-4 flex items-center gap-1 flex-wrap">
            <Link href="/dashboard" className="hover:text-white/70 transition-colors">
              Dashboard
            </Link>
            <span>/</span>
            <span className="text-white/60">{course.domainTitle}</span>
            <span>/</span>
            <span className="text-white/60">{course.title}</span>
          </p>

          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">{course.title}</h1>

          <p className="text-white/70 text-lg mb-6 leading-relaxed max-w-2xl">{course.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm mb-6">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i <= 4 ? "text-amber-400 fill-amber-400" : "text-white/20 fill-white/20"
                    }
                  />
                ))}
              </div>
              <span className="text-amber-400 font-semibold">4.8</span>
              <span className="text-white/40">({course.enrollmentCount.toLocaleString()} learners)</span>
            </div>
            <span
              className="px-2 py-0.5 rounded text-xs font-semibold"
              style={{
                backgroundColor: `${course.skillColor}20`,
                color: "#c4b5fd",
                border: `1px solid ${course.skillColor}30`,
              }}
            >
              {course.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-white/50 flex-wrap">
            <span className="flex items-center gap-1">
              <BookOpen size={14} /> {course.sessions.length} video lessons
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {formatDurationMins(course.durationMins)}
            </span>
            <span>·</span>
            <span>{course.domainTitle}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 space-y-8">
        <section>
          <h2 className="text-xl font-bold text-white mb-5">What you&apos;ll learn</h2>
          <div className="border border-white/10 rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            {objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check size={16} className="text-[#7c3aed] flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">{obj}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-5">This course includes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: <PlayCircle size={18} />,
                label: `${course.sessions.length} on-demand video sessions`,
              },
              {
                icon: <Clock size={18} />,
                label: `${formatDurationMins(course.durationMins)} of content`,
              },
              { icon: <BookOpen size={18} />, label: "Lesson quizzes & flashcards" },
              { icon: <PlayCircle size={18} />, label: "Mastery quiz, certificate & badge" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-white/70">
                <span className="text-[#7c3aed]">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </section>

        <SubcourseWorkspace slug={slug} />
      </div>
    </div>
  );
}
