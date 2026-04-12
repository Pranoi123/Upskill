"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  AlertTriangle,
  X,
  Check,
} from "lucide-react";

interface Skill {
  id: string;
  name: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  _count: { courses: number };
}

interface PlatformStats {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalCertificates: number;
}

type SkillForm = {
  name: string;
  description: string;
  color: string;
  icon: string;
};

function DangerConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}) {
  const [confirmText, setConfirmText] = useState("");
  const [running, setRunning] = useState(false);
  const confirmed = confirmText === "CONFIRM";

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111] border border-red-500/30 rounded-2xl p-6 max-w-sm w-full mx-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/20 flex items-center justify-center">
            <AlertTriangle size={18} className="text-red-400" />
          </div>
          <h3 className="text-white font-semibold">{title}</h3>
        </div>
        <p className="text-white/60 text-sm mb-4">{message}</p>
        <p className="text-white/50 text-xs mb-2">Type <span className="text-red-400 font-mono font-bold">CONFIRM</span> to proceed:</p>
        <input
          value={confirmText}
          onChange={e => setConfirmText(e.target.value)}
          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-red-500 mb-4 font-mono"
          placeholder="CONFIRM"
        />
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 text-sm transition-all">Cancel</button>
          <button
            onClick={async () => { setRunning(true); await onConfirm(); setRunning(false); setConfirmText(""); onCancel(); }}
            disabled={!confirmed || running}
            className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
          >
            {running && <Loader2 size={14} className="animate-spin" />}
            {running ? "Processing..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

function SkillRow({ skill, onEdit, onDelete }: { skill: Skill; onEdit: (s: Skill) => void; onDelete: (id: string) => void }) {
  return (
    <div className="flex items-center gap-4 px-4 py-3 hover:bg-white/[0.02] transition-colors rounded-xl">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0" style={{ background: `${skill.color ?? "#7c3aed"}22`, color: skill.color ?? "#a855f7" }}>
        {skill.icon ?? "●"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium text-sm">{skill.name}</p>
        {skill.description && <p className="text-white/40 text-xs truncate">{skill.description}</p>}
      </div>
      <span className="text-white/30 text-xs flex-shrink-0">{skill._count.courses} courses</span>
      <div className="flex gap-1">
        <button onClick={() => onEdit(skill)} className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-all"><Pencil size={13} /></button>
        <button
          onClick={() => onDelete(skill.id)}
          disabled={skill._count.courses > 0}
          className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400/40 hover:text-red-400 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          title={skill._count.courses > 0 ? "Cannot delete — has linked courses" : "Delete"}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

function SkillFormInline({ initial, skills, onSave, onCancel }: { initial?: Skill; skills: Skill[]; onSave: (f: SkillForm) => Promise<void>; onCancel: () => void }) {
  const [form, setForm] = useState<SkillForm>({
    name: initial?.name ?? "",
    description: initial?.description ?? "",
    color: initial?.color ?? "#7c3aed",
    icon: initial?.icon ?? "",
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try { await onSave(form); } finally { setSaving(false); }
  };

  return (
    <div className="bg-white/5 border border-purple-500/30 rounded-2xl p-4 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Skill name *" className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500" />
        <input value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} placeholder="Icon (e.g. ⚡)" className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500" />
      </div>
      <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Description" className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500" />
      <div className="flex items-center gap-3">
        <label className="text-white/50 text-xs">Color:</label>
        <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} className="w-10 h-8 rounded-lg cursor-pointer bg-transparent border border-white/10" />
        <div className="w-4 h-4 rounded-full" style={{ background: form.color }} />
      </div>
      <div className="flex gap-2">
        <button onClick={handleSave} disabled={saving || !form.name.trim()} className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold disabled:opacity-50 flex items-center gap-2 transition-all">
          {saving && <Loader2 size={12} className="animate-spin" />} Save
        </button>
        <button onClick={onCancel} className="px-4 py-1.5 rounded-xl border border-white/20 text-white/60 hover:text-white text-sm transition-all">Cancel</button>
      </div>
    </div>
  );
}

export default function AdminSettingsPage() {
  const { get, post, patch, del } = useAdminApi();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [addingSkill, setAddingSkill] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [deleteSkillConfirm, setDeleteSkillConfirm] = useState<string | null>(null);
  const [dangerDialog, setDangerDialog] = useState<"reset-progress" | "unpublish-all" | null>(null);
  const [dangerSuccess, setDangerSuccess] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [s, st] = await Promise.all([
        get<Skill[]>("/skills"),
        get<PlatformStats>("/stats"),
      ]);
      setSkills(s);
      setStats(st);
    } finally {
      setLoading(false);
    }
  }, [get]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleAddSkill = async (form: SkillForm) => {
    await post("/skills", form);
    setAddingSkill(false);
    await fetchAll();
  };

  const handleEditSkill = async (form: SkillForm) => {
    if (!editingSkill) return;
    await patch(`/skills/${editingSkill.id}`, form);
    setEditingSkill(null);
    await fetchAll();
  };

  const handleDeleteSkill = async (id: string) => {
    await del(`/skills/${id}`);
    setDeleteSkillConfirm(null);
    await fetchAll();
  };

  if (loading) return <div className="flex items-center justify-center h-48"><Loader2 className="animate-spin text-purple-500 w-7 h-7" /></div>;

  const dangerActions = {
    "reset-progress": {
      title: "Reset All User Progress",
      message: "This will delete ALL session progress, enrollments, quiz attempts, exam attempts, and certificates. Users and courses will remain intact. This CANNOT be undone.",
      action: async () => {
        await del("/reset-progress");
        setDangerSuccess("All user progress has been reset.");
        await fetchAll();
      },
    },
    "unpublish-all": {
      title: "Unpublish All Courses",
      message: "This will set all courses to Draft status, making them invisible to students. You can re-publish them individually afterwards.",
      action: async () => {
        await post("/unpublish-all", {});
        setDangerSuccess("All courses have been unpublished.");
        await fetchAll();
      },
    },
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {dangerDialog && (
        <DangerConfirmDialog
          open
          title={dangerActions[dangerDialog].title}
          message={dangerActions[dangerDialog].message}
          onConfirm={dangerActions[dangerDialog].action}
          onCancel={() => setDangerDialog(null)}
        />
      )}

      {dangerSuccess && (
        <div className="flex items-center gap-3 px-4 py-3 bg-green-500/15 border border-green-500/30 rounded-2xl">
          <Check size={16} className="text-green-400 flex-shrink-0" />
          <p className="text-green-300 text-sm">{dangerSuccess}</p>
          <button onClick={() => setDangerSuccess(null)} className="ml-auto text-white/40 hover:text-white transition-all"><X size={14} /></button>
        </div>
      )}

      {/* Section 1: Skills */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-white font-semibold">Skills / Categories</h2>
          {!addingSkill && (
            <button onClick={() => setAddingSkill(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all">
              <Plus size={13} /> Add Skill
            </button>
          )}
        </div>
        <div className="p-3 space-y-1">
          {addingSkill && (
            <div className="mb-3">
              <SkillFormInline skills={skills} onSave={handleAddSkill} onCancel={() => setAddingSkill(false)} />
            </div>
          )}
          {skills.length === 0 ? (
            <p className="text-white/30 text-sm text-center py-6">No skills yet</p>
          ) : (
            skills.map(skill => (
              editingSkill?.id === skill.id ? (
                <div key={skill.id} className="mb-1">
                  <SkillFormInline initial={skill} skills={skills} onSave={handleEditSkill} onCancel={() => setEditingSkill(null)} />
                </div>
              ) : (
                <SkillRow key={skill.id} skill={skill} onEdit={setEditingSkill} onDelete={setDeleteSkillConfirm} />
              )
            ))
          )}
        </div>
      </div>

      {/* Section 2: Platform Stats */}
      {stats && (
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/10">
            <h2 className="text-white font-semibold">Platform Stats</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/10">
            {[
              { label: "Total Users", value: stats.totalUsers },
              { label: "Published Courses", value: stats.totalCourses },
              { label: "Total Enrollments", value: stats.totalEnrollments },
              { label: "Certificates Issued", value: stats.totalCertificates },
            ].map(item => (
              <div key={item.label} className="bg-[#0f0f0f] px-5 py-4">
                <p className="text-white/40 text-xs uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-white font-bold text-2xl">{item.value.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 3: Danger Zone */}
      <div className="bg-red-900/10 border border-red-500/20 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-red-500/20">
          <h2 className="text-red-400 font-semibold">⚠ Danger Zone</h2>
          <p className="text-white/40 text-xs mt-0.5">These actions are irreversible. Proceed with extreme caution.</p>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-white font-medium text-sm">Reset All User Progress</p>
              <p className="text-white/40 text-xs">Deletes all enrollments, quiz/exam attempts, and certificates.</p>
            </div>
            <button
              onClick={() => setDangerDialog("reset-progress")}
              className="flex-shrink-0 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 text-sm font-semibold transition-all"
            >
              Reset Progress
            </button>
          </div>
          <div className="h-px bg-red-500/10" />
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-white font-medium text-sm">Unpublish All Courses</p>
              <p className="text-white/40 text-xs">Sets all courses to Draft. Students can no longer access them.</p>
            </div>
            <button
              onClick={() => setDangerDialog("unpublish-all")}
              className="flex-shrink-0 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 text-sm font-semibold transition-all"
            >
              Unpublish All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
