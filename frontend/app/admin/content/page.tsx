"use client";

import React, { useEffect, useState, useCallback, useRef, Suspense } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import { useSearchParams, useRouter } from "next/navigation";
import {
  GripVertical,
  Pencil,
  Trash2,
  Plus,
  Save,
  ChevronRight,
  Loader2,
  X,
  AlertTriangle,
  BookOpen,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  thumbnail: string | null;
  skill: { name: string };
  _count: { sessions: number };
}

interface Quiz {
  id: string;
  questions: Question[];
}

interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

interface SessionRow {
  id: string;
  title: string;
  order: number;
  youtubeUrl: string | null;
  content: ContentBlock[];
  quiz: Quiz | null;
}

interface ContentBlock {
  type: "text" | "code" | "image";
  value: string;
  language?: string;
}

const extractYouTubeId = (url: string) => {
  const match = url.match(/(?:v=|youtu\.be\/)([^&\s]+)/);
  return match?.[1] ?? "";
};

function ConfirmDialog({ open, onConfirm, onCancel }: { open: boolean; onConfirm: () => void; onCancel: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-sm w-full mx-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <AlertTriangle size={18} className="text-amber-400" />
          </div>
          <h3 className="text-white font-semibold">Delete?</h3>
        </div>
        <p className="text-white/60 text-sm mb-5">This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 text-sm transition-all">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-all">Delete</button>
        </div>
      </div>
    </div>
  );
}

function AdminContentPageInner() {
  const { get, post, patch, del } = useAdminApi();
  const searchParams = useSearchParams();
  const router = useRouter();
  const courseId = searchParams.get("courseId");

  const [courses, setCourses] = useState<Course[]>([]);
  const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<SessionRow | null>(null);
  const [isNewSession, setIsNewSession] = useState(false);
  const [savingSession, setSavingSession] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  const dragItem = useRef<number | null>(null);

  // Session editor state
  const [sessionTitle, setSessionTitle] = useState("");
  const [sessionYoutubeUrl, setSessionYoutubeUrl] = useState("");
  const [sessionContent, setSessionContent] = useState<ContentBlock[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [blockMenuOpen, setBlockMenuOpen] = useState(false);
  const [addingQuestion, setAddingQuestion] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [questionForm, setQuestionForm] = useState({ text: "", options: ["", "", "", ""], correctIndex: 0 });
  const [editingBlockIndex, setEditingBlockIndex] = useState<number | null>(null);
  const [youtubePreviewId, setYoutubePreviewId] = useState("");
  const youtubeDebounce = useRef<NodeJS.Timeout | null>(null);
  const [deletingQuestion, setDeletingQuestion] = useState<string | null>(null);
  const [deleteSessionConfirm, setDeleteSessionConfirm] = useState<string | null>(null);

  const fetchCourses = useCallback(async () => {
    const c = await get<Course[]>("/courses");
    setCourses(c);
    setLoading(false);
  }, [get]);

  const fetchSessions = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const [course, sess] = await Promise.all([
        get<Course>(`/courses`).then(list => (list as Course[]).find((c: Course) => c.id === id) ?? null),
        get<SessionRow[]>(`/courses/${id}/sessions`),
      ]);
      setCurrentCourse(course);
      setSessions(sess.sort((a, b) => a.order - b.order));
    } finally {
      setLoading(false);
    }
  }, [get]);

  useEffect(() => {
    if (courseId) fetchSessions(courseId);
    else fetchCourses();
  }, [courseId, fetchCourses, fetchSessions]);

  // YouTube debounce
  useEffect(() => {
    if (youtubeDebounce.current) clearTimeout(youtubeDebounce.current);
    youtubeDebounce.current = setTimeout(() => {
      setYoutubePreviewId(extractYouTubeId(sessionYoutubeUrl));
    }, 500);
  }, [sessionYoutubeUrl]);

  const loadSessionIntoEditor = (session: SessionRow | null, isNew = false) => {
    setSelectedSession(session);
    setIsNewSession(isNew);
    setSessionTitle(session?.title ?? "");
    setSessionYoutubeUrl(session?.youtubeUrl ?? "");
    const rawContent = session?.content;
    const contentArr: ContentBlock[] = Array.isArray(rawContent) ? rawContent as ContentBlock[] : [];
    setSessionContent(contentArr);
    setQuizQuestions(session?.quiz?.questions ?? []);
    setYoutubePreviewId(extractYouTubeId(session?.youtubeUrl ?? ""));
    setAddingQuestion(false);
    setEditingQuestion(null);
    setEditingBlockIndex(null);
  };

  const handleSaveSession = async () => {
    if (!courseId) return;
    setSavingSession(true);
    try {
      const body = {
        courseId,
        title: sessionTitle,
        youtubeUrl: sessionYoutubeUrl,
        content: sessionContent,
        order: isNewSession ? sessions.length + 1 : selectedSession?.order,
      };
      if (isNewSession) {
        await post("/sessions", body);
      } else if (selectedSession) {
        await patch(`/sessions/${selectedSession.id}`, body);
      }
      await fetchSessions(courseId);
    } finally {
      setSavingSession(false);
    }
  };

  const handleDeleteSession = async (id: string) => {
    await del(`/sessions/${id}`);
    setDeleteSessionConfirm(null);
    setSelectedSession(null);
    if (courseId) await fetchSessions(courseId);
  };

  const handleAddQuestion = async () => {
    if (!selectedSession) return;
    await post("/quiz-questions", {
      sessionId: selectedSession.id,
      text: questionForm.text,
      options: questionForm.options,
      correctIndex: questionForm.correctIndex,
    });
    setAddingQuestion(false);
    setQuestionForm({ text: "", options: ["", "", "", ""], correctIndex: 0 });
    if (courseId) await fetchSessions(courseId);
    // Reload quiz for current session
    const freshSessions = await get<SessionRow[]>(`/courses/${courseId}/sessions`);
    const fresh = freshSessions.find(s => s.id === selectedSession.id);
    if (fresh) setQuizQuestions(fresh.quiz?.questions ?? []);
  };

  const handleUpdateQuestion = async (q: Question) => {
    await patch(`/quiz-questions/${q.id}`, { text: questionForm.text, options: questionForm.options, correctIndex: questionForm.correctIndex });
    setEditingQuestion(null);
    if (courseId && selectedSession) {
      const freshSessions = await get<SessionRow[]>(`/courses/${courseId}/sessions`);
      const fresh = freshSessions.find(s => s.id === selectedSession.id);
      if (fresh) setQuizQuestions(fresh.quiz?.questions ?? []);
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    await del(`/quiz-questions/${id}`);
    setDeletingQuestion(null);
    if (courseId && selectedSession) {
      const freshSessions = await get<SessionRow[]>(`/courses/${courseId}/sessions`);
      const fresh = freshSessions.find(s => s.id === selectedSession.id);
      if (fresh) setQuizQuestions(fresh.quiz?.questions ?? []);
    }
  };

  // Drag reorder
  const handleDragStart = (index: number) => { dragItem.current = index; };
  const handleDragOver = (e: React.DragEvent, index: number) => { e.preventDefault(); setDragOver(index); };
  const handleDrop = async (index: number) => {
    if (dragItem.current === null || dragItem.current === index) {
      setDragOver(null);
      return;
    }
    const newSessions = [...sessions];
    const item = newSessions.splice(dragItem.current, 1)[0];
    newSessions.splice(index, 0, item);
    const ordered = newSessions.map((s, i) => ({ ...s, order: i + 1 }));
    setSessions(ordered);
    setDragOver(null);
    dragItem.current = null;
    // Persist reorder
    await Promise.all(ordered.map(s => patch(`/sessions/${s.id}/reorder`, { order: s.order })));
  };

  // Course picker (no courseId)
  if (!courseId) {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-white font-semibold mb-1">Select a Course</h2>
          <p className="text-white/40 text-sm">Choose a course to manage its sessions and content.</p>
        </div>
        {loading ? (
          <div className="flex items-center justify-center h-48"><Loader2 className="animate-spin text-purple-500 w-7 h-7" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {courses.map(c => (
              <button
                key={c.id}
                onClick={() => router.push(`/admin/content?courseId=${c.id}`)}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left hover:border-purple-500/40 hover:bg-white/[0.07] transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-purple-600/20 flex items-center justify-center">
                    <BookOpen size={18} className="text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm truncate">{c.title}</p>
                    <p className="text-white/40 text-xs">{c.skill.name}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/40 text-xs">{c._count.sessions} sessions</span>
                  <ChevronRight size={14} className="text-white/30 group-hover:text-purple-400 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <ConfirmDialog
        open={!!deleteSessionConfirm}
        onConfirm={() => deleteSessionConfirm && handleDeleteSession(deleteSessionConfirm)}
        onCancel={() => setDeleteSessionConfirm(null)}
      />
      <ConfirmDialog
        open={!!deletingQuestion}
        onConfirm={() => deletingQuestion && handleDeleteQuestion(deletingQuestion)}
        onCancel={() => setDeletingQuestion(null)}
      />

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-white/40 mb-5">
        <button onClick={() => router.push("/admin/courses")} className="hover:text-white transition-colors">Courses</button>
        <ChevronRight size={14} />
        <span className="text-white">{currentCourse?.title ?? "..."}</span>
        <ChevronRight size={14} />
        <span className="text-white/60">Sessions</span>
      </div>

      <div className="flex gap-5 h-[calc(100vh-200px)]">
        {/* LEFT: Session list */}
        <div className="w-[320px] flex-shrink-0 bg-white/5 border border-white/10 rounded-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10 flex-shrink-0">
            <p className="text-white text-sm font-semibold">Sessions</p>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <Loader2 className="animate-spin text-purple-500 w-6 h-6" />
              </div>
            ) : (
              sessions.map((session, index) => (
                <div
                  key={session.id}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={e => handleDragOver(e, index)}
                  onDrop={() => handleDrop(index)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer transition-all mb-1 group
                    ${selectedSession?.id === session.id ? "bg-purple-600/20 border border-purple-500/30" : "hover:bg-white/5 border border-transparent"}
                    ${dragOver === index ? "border-purple-500 bg-purple-500/10" : ""}
                  `}
                  onClick={() => loadSessionIntoEditor(session)}
                >
                  <GripVertical size={14} className="text-white/20 flex-shrink-0 cursor-grab" />
                  <span className="w-5 h-5 rounded bg-white/10 flex items-center justify-center text-[10px] text-white/50 flex-shrink-0">
                    {session.order}
                  </span>
                  <p className="flex-1 text-sm text-white/70 truncate">{session.title}</p>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={e => { e.stopPropagation(); setDeleteSessionConfirm(session.id); }}
                      className="p-1 rounded-lg hover:bg-red-500/20 text-red-400/60 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="p-2 border-t border-white/10 flex-shrink-0">
            <button
              onClick={() => loadSessionIntoEditor(null, true)}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-purple-600/20 border border-purple-500/30 text-purple-400 hover:bg-purple-600/30 transition-all text-sm"
            >
              <Plus size={14} /> Add Session
            </button>
          </div>
        </div>

        {/* RIGHT: Session editor */}
        <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl flex flex-col overflow-hidden">
          {!selectedSession && !isNewSession ? (
            <div className="flex-1 flex items-center justify-center text-white/30">
              <div className="text-center">
                <Pencil size={32} className="mx-auto mb-3 opacity-30" />
                <p>Select a session or add a new one</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Section A: Basic Info */}
                <div>
                  <h3 className="text-white/60 text-xs uppercase tracking-wider mb-3 font-semibold">Basic Info</h3>
                  <div className="space-y-3">
                    <input
                      value={sessionTitle}
                      onChange={e => setSessionTitle(e.target.value)}
                      placeholder="Session title"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500"
                    />
                    <input
                      value={sessionYoutubeUrl}
                      onChange={e => setSessionYoutubeUrl(e.target.value)}
                      placeholder="YouTube URL (https://youtube.com/watch?v=...)"
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 text-sm focus:outline-none focus:border-purple-500"
                    />
                    {youtubePreviewId && (
                      <div className="rounded-xl overflow-hidden aspect-video">
                        <iframe
                          src={`https://www.youtube.com/embed/${youtubePreviewId}`}
                          className="w-full h-full"
                          allowFullScreen
                          title="YouTube preview"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Section B: Content Blocks */}
                <div>
                  <h3 className="text-white/60 text-xs uppercase tracking-wider mb-3 font-semibold">Content Blocks</h3>
                  <div className="space-y-2">
                    {sessionContent.map((block, idx) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                        {editingBlockIndex === idx ? (
                          <div className="p-3 space-y-2">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30 capitalize">{block.type}</span>
                              {block.type === "code" && (
                                <select
                                  value={block.language ?? "javascript"}
                                  onChange={e => {
                                    const nb = [...sessionContent];
                                    nb[idx] = { ...block, language: e.target.value };
                                    setSessionContent(nb);
                                  }}
                                  className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-lg text-white"
                                >
                                  {["javascript","typescript","python","bash","sql"].map(l => <option key={l} value={l}>{l}</option>)}
                                </select>
                              )}
                            </div>
                            {block.type === "image" ? (
                              <>
                                <input
                                  value={block.value}
                                  onChange={e => { const nb = [...sessionContent]; nb[idx] = { ...block, value: e.target.value }; setSessionContent(nb); }}
                                  placeholder="Image URL"
                                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
                                />
                                {block.value && <img src={block.value} alt="preview" className="w-full h-32 object-cover rounded-lg" />}
                              </>
                            ) : (
                              <textarea
                                value={block.value}
                                onChange={e => { const nb = [...sessionContent]; nb[idx] = { ...block, value: e.target.value }; setSessionContent(nb); }}
                                rows={4}
                                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 resize-none font-mono"
                              />
                            )}
                            <button onClick={() => setEditingBlockIndex(null)} className="text-xs px-3 py-1 rounded-lg bg-purple-600/30 text-purple-400 hover:bg-purple-600/50 transition-all">Done</button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3 px-3 py-2.5">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/50 capitalize flex-shrink-0">{block.type}</span>
                            <p className="text-white/60 text-xs flex-1 truncate">
                              {block.type === "code" ? `[${block.language ?? "code"}]` : block.value.slice(0, 80)}
                            </p>
                            <div className="flex gap-1">
                              <button onClick={() => setEditingBlockIndex(idx)} className="p-1 rounded hover:bg-white/10 text-white/40 hover:text-white transition-all"><Pencil size={12} /></button>
                              <button onClick={() => setSessionContent(c => c.filter((_, i) => i !== idx))} className="p-1 rounded hover:bg-red-500/20 text-red-400/50 hover:text-red-400 transition-all"><Trash2 size={12} /></button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Add block */}
                    <div className="relative">
                      <button
                        onClick={() => setBlockMenuOpen(b => !b)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-white/20 text-white/40 hover:text-white hover:border-white/40 transition-all text-sm"
                      >
                        <Plus size={14} /> Add Block
                      </button>
                      {blockMenuOpen && (
                        <div className="absolute left-0 top-full mt-1 bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-xl z-10 min-w-[140px]">
                          {(["text", "code", "image"] as const).map(type => (
                            <button key={type} onClick={() => { setSessionContent(c => [...c, { type, value: "", language: type === "code" ? "javascript" : undefined }]); setBlockMenuOpen(false); setEditingBlockIndex(sessionContent.length); }} className="w-full px-4 py-2.5 text-left text-sm text-white/70 hover:bg-white/5 hover:text-white capitalize transition-all">
                              + {type}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section C: Quiz */}
                {!isNewSession && selectedSession && (
                  <div>
                    <h3 className="text-white/60 text-xs uppercase tracking-wider mb-3 font-semibold">Session Quiz</h3>
                    <div className="space-y-2">
                      {quizQuestions.map((q, qi) => (
                        <div key={q.id} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                          {editingQuestion?.id === q.id ? (
                            <div className="p-3 space-y-2">
                              <textarea
                                value={questionForm.text}
                                onChange={e => setQuestionForm(f => ({ ...f, text: e.target.value }))}
                                placeholder="Question text"
                                rows={2}
                                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 resize-none"
                              />
                              {questionForm.options.map((opt, oi) => (
                                <div key={oi} className="flex items-center gap-2">
                                  <span className="text-white/40 text-xs w-4">{String.fromCharCode(65 + oi)}.</span>
                                  <input
                                    value={opt}
                                    onChange={e => { const o = [...questionForm.options]; o[oi] = e.target.value; setQuestionForm(f => ({ ...f, options: o })); }}
                                    className="flex-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500"
                                  />
                                  <input type="radio" checked={questionForm.correctIndex === oi} onChange={() => setQuestionForm(f => ({ ...f, correctIndex: oi }))} className="accent-purple-500" />
                                </div>
                              ))}
                              <div className="flex gap-2">
                                <button onClick={() => handleUpdateQuestion(q)} className="text-xs px-3 py-1 rounded-lg bg-purple-600/30 text-purple-400">Save</button>
                                <button onClick={() => setEditingQuestion(null)} className="text-xs px-3 py-1 rounded-lg bg-white/5 text-white/50">Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-3 px-3 py-2.5">
                              <span className="text-white/40 text-xs flex-shrink-0">Q{qi + 1}</span>
                              <p className="text-white/70 text-sm flex-1 truncate">{q.text}</p>
                              <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 flex-shrink-0">✓ {String.fromCharCode(65 + q.correctIndex)}</span>
                              <div className="flex gap-1">
                                <button onClick={() => { setEditingQuestion(q); setQuestionForm({ text: q.text, options: q.options, correctIndex: q.correctIndex }); }} className="p-1 rounded hover:bg-white/10 text-white/40 hover:text-white transition-all"><Pencil size={12} /></button>
                                <button onClick={() => setDeletingQuestion(q.id)} className="p-1 rounded hover:bg-red-500/20 text-red-400/50 hover:text-red-400 transition-all"><Trash2 size={12} /></button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}

                      {addingQuestion && (
                        <div className="bg-white/5 border border-white/10 rounded-xl p-3 space-y-2">
                          <textarea
                            value={questionForm.text}
                            onChange={e => setQuestionForm(f => ({ ...f, text: e.target.value }))}
                            placeholder="Question text"
                            rows={2}
                            className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 resize-none"
                          />
                          {questionForm.options.map((opt, oi) => (
                            <div key={oi} className="flex items-center gap-2">
                              <span className="text-white/40 text-xs w-4">{String.fromCharCode(65 + oi)}.</span>
                              <input
                                value={opt}
                                onChange={e => { const o = [...questionForm.options]; o[oi] = e.target.value; setQuestionForm(f => ({ ...f, options: o })); }}
                                className="flex-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500"
                              />
                              <input type="radio" checked={questionForm.correctIndex === oi} onChange={() => setQuestionForm(f => ({ ...f, correctIndex: oi }))} className="accent-purple-500" />
                            </div>
                          ))}
                          <div className="flex gap-2">
                            <button onClick={handleAddQuestion} className="text-xs px-3 py-1 rounded-lg bg-purple-600/30 text-purple-400">Save</button>
                            <button onClick={() => { setAddingQuestion(false); setQuestionForm({ text: "", options: ["", "", "", ""], correctIndex: 0 }); }} className="text-xs px-3 py-1 rounded-lg bg-white/5 text-white/50">Cancel</button>
                          </div>
                        </div>
                      )}

                      {!addingQuestion && (
                        <button
                          onClick={() => { setAddingQuestion(true); setQuestionForm({ text: "", options: ["", "", "", ""], correctIndex: 0 }); }}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-white/20 text-white/40 hover:text-white hover:border-white/40 transition-all text-sm"
                        >
                          <Plus size={14} /> Add Question
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Save button */}
              <div className="p-4 border-t border-white/10 flex-shrink-0">
                <button
                  onClick={handleSaveSession}
                  disabled={savingSession}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all disabled:opacity-50"
                >
                  {savingSession ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                  {savingSession ? "Saving..." : "Save Session"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default function AdminContentPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-48">
        <Loader2 className="animate-spin text-purple-500 w-7 h-7" />
      </div>
    }>
      <AdminContentPageInner />
    </Suspense>
  );
}
