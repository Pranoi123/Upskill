"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  AlertTriangle,
  ClipboardList,
  Upload,
  X,
} from "lucide-react";

interface Course {
  id: string;
  title: string;
  _count: { sessions: number };
}

interface ExamQuestion {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

interface QuestionForm {
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function ConfirmDialog({ open, onConfirm, onCancel }: { open: boolean; onConfirm: () => void; onCancel: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-sm w-full mx-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <AlertTriangle size={18} className="text-amber-400" />
          </div>
          <h3 className="text-white font-semibold">Delete Question?</h3>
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

function BulkImportModal({ open, onClose, courseId, onImported }: { open: boolean; onClose: () => void; courseId: string; onImported: () => void }) {
  const { post } = useAdminApi();
  const [json, setJson] = useState("");
  const [error, setError] = useState("");
  const [importing, setImporting] = useState(false);

  if (!open) return null;

  const handleImport = async () => {
    try {
      const questions = JSON.parse(json);
      if (!Array.isArray(questions)) throw new Error("Expected a JSON array");
      setImporting(true);
      await post("/exam-questions/bulk", { courseId, questions });
      onImported();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold">Bulk Import Questions</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all"><X size={16} /></button>
        </div>
        <p className="text-white/50 text-xs mb-3">Paste a JSON array with format: <code className="text-purple-400">[{"{"}"text", "options": ["A","B","C","D"], "correctIndex": 0{"}"}]</code></p>
        <textarea
          value={json}
          onChange={e => { setJson(e.target.value); setError(""); }}
          rows={8}
          placeholder='[{"text": "Question?", "options": ["A", "B", "C", "D"], "correctIndex": 0}]'
          className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs font-mono focus:outline-none focus:border-purple-500 resize-none mb-2"
        />
        {error && <p className="text-red-400 text-xs mb-2">{error}</p>}
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 text-sm transition-all">Cancel</button>
          <button onClick={handleImport} disabled={importing || !json.trim()} className="flex-1 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            {importing && <Loader2 size={14} className="animate-spin" />}
            {importing ? "Importing..." : "Import"}
          </button>
        </div>
      </div>
    </div>
  );
}

function QuestionEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial?: ExamQuestion;
  onSave: (form: QuestionForm) => Promise<void>;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<QuestionForm>({
    text: initial?.text ?? "",
    options: initial?.options ?? ["", "", "", ""],
    correctIndex: initial?.correctIndex ?? 0,
    explanation: initial?.explanation ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleSave = async () => {
    const errs: string[] = [];
    if (!form.text.trim()) errs.push("Question text is required");
    if (form.options.some(o => !o.trim())) errs.push("All options are required");
    if (errs.length > 0) { setErrors(errs); return; }
    setSaving(true);
    try { await onSave(form); } finally { setSaving(false); }
  };

  return (
    <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-4 space-y-3">
      <textarea
        value={form.text}
        onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
        placeholder="Question text *"
        rows={2}
        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 resize-none"
      />
      <div className="grid grid-cols-2 gap-2">
        {form.options.map((opt, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="radio"
              checked={form.correctIndex === i}
              onChange={() => setForm(f => ({ ...f, correctIndex: i }))}
              className="accent-purple-500 flex-shrink-0"
            />
            <span className="text-white/40 text-xs flex-shrink-0">{String.fromCharCode(65 + i)}.</span>
            <input
              value={opt}
              onChange={e => { const o = [...form.options]; o[i] = e.target.value; setForm(f => ({ ...f, options: o })); }}
              placeholder={`Option ${String.fromCharCode(65 + i)}`}
              className="flex-1 min-w-0 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500"
            />
          </div>
        ))}
      </div>
      <input
        value={form.explanation}
        onChange={e => setForm(f => ({ ...f, explanation: e.target.value }))}
        placeholder="Explanation (optional)"
        className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
      />
      {errors.map(e => <p key={e} className="text-red-400 text-xs">{e}</p>)}
      <div className="flex gap-2">
        <button onClick={handleSave} disabled={saving} className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold disabled:opacity-50 flex items-center gap-2 transition-all">
          {saving && <Loader2 size={12} className="animate-spin" />} Save
        </button>
        <button onClick={onCancel} className="px-4 py-1.5 rounded-xl border border-white/20 text-white/60 hover:text-white text-sm transition-all">Cancel</button>
      </div>
    </div>
  );
}

export default function AdminAssessmentsPage() {
  const { get, post, patch, del } = useAdminApi();
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingQuestion, setAddingQuestion] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [bulkOpen, setBulkOpen] = useState(false);

  useEffect(() => {
    get<Course[]>("/courses").then(c => {
      setCourses(c);
      setLoading(false);
    });
  }, [get]);

  const fetchQuestions = useCallback(async () => {
    if (!selectedCourseId) return;
    const q = await get<ExamQuestion[]>(`/exam-questions/${selectedCourseId}`);
    setQuestions(q);
  }, [get, selectedCourseId]);

  useEffect(() => { fetchQuestions(); }, [fetchQuestions]);

  const handleAdd = async (form: QuestionForm) => {
    await post("/exam-questions", { courseId: selectedCourseId, ...form });
    setAddingQuestion(false);
    await fetchQuestions();
  };

  const handleUpdate = async (id: string, form: QuestionForm) => {
    await patch(`/exam-questions/${id}`, form);
    setEditingQuestion(null);
    await fetchQuestions();
  };

  const handleDelete = async (id: string) => {
    await del(`/exam-questions/${id}`);
    setDeleteConfirm(null);
    await fetchQuestions();
  };

  const selectedCourse = courses.find(c => c.id === selectedCourseId);

  if (loading) return <div className="flex items-center justify-center h-48"><Loader2 className="animate-spin text-purple-500 w-7 h-7" /></div>;

  return (
    <div className="space-y-5">
      <ConfirmDialog
        open={!!deleteConfirm}
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />
      <BulkImportModal
        open={bulkOpen}
        onClose={() => setBulkOpen(false)}
        courseId={selectedCourseId}
        onImported={fetchQuestions}
      />

      {/* Course selector */}
      <div className="flex flex-wrap gap-3 items-center">
        <select
          value={selectedCourseId}
          onChange={e => { setSelectedCourseId(e.target.value); setAddingQuestion(false); setEditingQuestion(null); }}
          className="flex-1 min-w-[200px] px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
        >
          <option value="">Select a course…</option>
          {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        {selectedCourseId && (
          <>
            <button
              onClick={() => setAddingQuestion(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all"
            >
              <Plus size={16} /> Add Question
            </button>
            <button
              onClick={() => setBulkOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 text-white/70 hover:text-white text-sm transition-all"
            >
              <Upload size={16} /> Bulk Import
            </button>
          </>
        )}
      </div>

      {!selectedCourseId ? (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <ClipboardList size={32} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/40 text-sm">Select a course to manage exam questions</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">{selectedCourse?.title}</h2>
            <span className="text-white/40 text-sm">{questions.length} exam questions</span>
          </div>

          {addingQuestion && (
            <QuestionEditor
              onSave={handleAdd}
              onCancel={() => setAddingQuestion(false)}
            />
          )}

          <div className="space-y-3">
            {questions.length === 0 && !addingQuestion ? (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
                <p className="text-white/30 text-sm">No exam questions yet. Add one above.</p>
              </div>
            ) : (
              questions.map((q, qi) => (
                <div key={q.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  {editingQuestion === q.id ? (
                    <div className="p-4">
                      <QuestionEditor
                        initial={q}
                        onSave={form => handleUpdate(q.id, form)}
                        onCancel={() => setEditingQuestion(null)}
                      />
                    </div>
                  ) : (
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-start gap-2">
                          <span className="text-white/40 text-sm font-semibold flex-shrink-0">Q{qi + 1}.</span>
                          <p className="text-white text-sm">{q.text}</p>
                        </div>
                        <div className="flex gap-1 flex-shrink-0">
                          <button onClick={() => setEditingQuestion(q.id)} className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-all"><Pencil size={14} /></button>
                          <button onClick={() => setDeleteConfirm(q.id)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400/60 hover:text-red-400 transition-all"><Trash2 size={14} /></button>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {q.options.map((opt, oi) => (
                          <div key={oi} className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 ${oi === q.correctIndex ? "bg-green-500/15 border border-green-500/30 text-green-300" : "bg-white/5 border border-white/10 text-white/50"}`}>
                            <span className="font-semibold">{String.fromCharCode(65 + oi)}.</span>
                            {opt}
                            {oi === q.correctIndex && <span className="ml-auto text-green-400">✓</span>}
                          </div>
                        ))}
                      </div>
                      {q.explanation && <p className="text-white/40 text-xs mt-2 italic">{q.explanation}</p>}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
