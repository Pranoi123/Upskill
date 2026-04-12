"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Video,
  X,
  Loader2,
  AlertTriangle,
  BookOpen,
} from "lucide-react";

interface Skill {
  id: string;
  name: string;
  color: string | null;
  icon: string | null;
}

interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string | null;
  isPublished: boolean;
  difficulty: string;
  duration: number;
  skillId: string;
  skill: Skill;
  _count: { sessions: number; enrollments: number };
}

interface CourseFormData {
  title: string;
  description: string;
  skillId: string;
  thumbnail: string;
  difficulty: string;
  duration: number | string;
  isPublished: boolean;
}

function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-sm w-full mx-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <AlertTriangle size={18} className="text-amber-400" />
          </div>
          <h3 className="text-white font-semibold">{title}</h3>
        </div>
        <p className="text-white/60 text-sm mb-5">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 hover:text-white text-sm transition-all">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-all">Delete</button>
        </div>
      </div>
    </div>
  );
}

function CourseModal({
  open,
  onClose,
  onSave,
  initial,
  skills,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: CourseFormData) => Promise<void>;
  initial: Partial<Course> | null;
  skills: Skill[];
}) {
  const [form, setForm] = useState<CourseFormData>({
    title: "",
    description: "",
    skillId: "",
    thumbnail: "",
    difficulty: "Beginner",
    duration: 60,
    isPublished: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CourseFormData, string>>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title ?? "",
        description: initial.description ?? "",
        skillId: initial.skillId ?? "",
        thumbnail: initial.thumbnail ?? "",
        difficulty: initial.difficulty ?? "Beginner",
        duration: initial.duration ?? 60,
        isPublished: initial.isPublished ?? false,
      });
    } else {
      setForm({ title: "", description: "", skillId: skills[0]?.id ?? "", thumbnail: "", difficulty: "Beginner", duration: 60, isPublished: false });
    }
    setErrors({});
  }, [initial, open, skills]);

  if (!open) return null;

  const validate = () => {
    const e: Partial<Record<keyof CourseFormData, string>> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSaving(true);
    try { await onSave({ ...form, duration: Number(form.duration) }); }
    finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-7 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white font-bold text-lg">{initial ? "Edit Course" : "Add New Course"}</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-white/60 text-xs mb-1.5 block">Title *</label>
            <input
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Course title"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
            />
            {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
          </div>

          <div>
            <label className="text-white/60 text-xs mb-1.5 block">Description *</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Course description"
              rows={3}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 resize-none"
            />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white/60 text-xs mb-1.5 block">Skill/Category</label>
              <select
                value={form.skillId}
                onChange={e => setForm(f => ({ ...f, skillId: e.target.value }))}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
              >
                {skills.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-white/60 text-xs mb-1.5 block">Difficulty</label>
              <select
                value={form.difficulty}
                onChange={e => setForm(f => ({ ...f, difficulty: e.target.value }))}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-white/60 text-xs mb-1.5 block">Thumbnail URL</label>
            <input
              value={form.thumbnail}
              onChange={e => setForm(f => ({ ...f, thumbnail: e.target.value }))}
              placeholder="https://..."
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
            />
            {form.thumbnail && (
              <div className="mt-2 w-full h-32 rounded-xl overflow-hidden bg-white/5 border border-white/10">
                <img src={form.thumbnail} alt="preview" className="w-full h-full object-cover" onError={e => (e.currentTarget.style.display = "none")} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-white/60 text-xs mb-1.5 block">Duration (minutes)</label>
              <input
                type="number"
                value={form.duration}
                onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
              />
            </div>
            <div className="flex items-center gap-3 pt-5">
              <button
                type="button"
                onClick={() => setForm(f => ({ ...f, isPublished: !f.isPublished }))}
                className={`w-10 h-6 rounded-full transition-all relative flex-shrink-0 ${form.isPublished ? "bg-purple-600" : "bg-white/10"}`}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${form.isPublished ? "left-5" : "left-1"}`} />
              </button>
              <label className="text-white/60 text-sm">{form.isPublished ? "Published" : "Draft"}</label>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-white/20 text-white/70 hover:text-white text-sm transition-all">Cancel</button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {saving && <Loader2 size={14} className="animate-spin" />}
            {saving ? "Saving..." : "Save Course"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminCoursesPage() {
  const { get, post, patch, del } = useAdminApi();
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editCourse, setEditCourse] = useState<Partial<Course> | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [c, s] = await Promise.all([get<Course[]>("/courses"), get<Skill[]>("/skills")]);
      setCourses(c);
      setSkills(s);
    } finally {
      setLoading(false);
    }
  }, [get]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleSave = async (data: CourseFormData) => {
    if (editCourse?.id) {
      await patch(`/courses/${editCourse.id}`, data);
    } else {
      await post("/courses", data);
    }
    setModalOpen(false);
    setEditCourse(null);
    await fetchAll();
  };

  const handleDelete = async (id: string) => {
    await del(`/courses/${id}`);
    setDeleteConfirm(null);
    await fetchAll();
  };

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const difficultyColor = (d: string) =>
    d === "Beginner" ? "text-green-400 bg-green-500/10 border-green-500/20" :
    d === "Intermediate" ? "text-blue-400 bg-blue-500/10 border-blue-500/20" :
    "text-orange-400 bg-orange-500/10 border-orange-500/20";

  return (
    <div className="space-y-5">
      <ConfirmDialog
        open={!!deleteConfirm}
        title="Delete Course"
        message="This will permanently delete the course including all sessions, enrollments, and certificates. This cannot be undone."
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />
      <CourseModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditCourse(null); }}
        onSave={handleSave}
        initial={editCourse}
        skills={skills}
      />

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
          />
        </div>
        <button
          onClick={() => { setEditCourse(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all"
        >
          <Plus size={16} /> Add New Course
        </button>
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-48">
          <Loader2 className="animate-spin text-purple-500 w-7 h-7" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <BookOpen size={32} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40 text-sm">No courses found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(course => (
            <div key={course.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all group">
              {/* Thumbnail */}
              <div className="h-36 bg-gradient-to-br from-purple-900/30 to-black relative overflow-hidden">
                {course.thumbnail ? (
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <BookOpen size={32} className="text-white/10" />
                  </div>
                )}
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${course.isPublished ? "bg-green-500/20 text-green-400 border-green-500/30" : "bg-white/10 text-white/50 border-white/10"}`}>
                    {course.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-white font-semibold text-sm line-clamp-1">{course.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 ${difficultyColor(course.difficulty)}`}>
                    {course.difficulty}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                    style={{
                      background: `${course.skill.color ?? "#7c3aed"}22`,
                      color: course.skill.color ?? "#a855f7",
                      borderColor: `${course.skill.color ?? "#7c3aed"}44`,
                    }}
                  >
                    {course.skill.name}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-white/40 mb-3">
                  <span>{course._count.sessions} sessions</span>
                  <span>·</span>
                  <span>{course._count.enrollments} enrolled</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setEditCourse(course); setModalOpen(true); }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all text-xs"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    onClick={() => router.push(`/admin/content?courseId=${course.id}`)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 hover:bg-purple-500/20 transition-all text-xs"
                  >
                    <Video size={12} /> Content
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(course.id)}
                    className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/60 hover:text-red-400 hover:bg-red-500/20 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
