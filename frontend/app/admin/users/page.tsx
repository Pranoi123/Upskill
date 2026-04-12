"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  Trash2,
  Eye,
  AlertTriangle,
} from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  skillTags: string[];
  createdAt: string;
  avatar: string | null;
  _count: { enrollments: number; certificates: number };
  streak: { currentStreak: number } | null;
}

interface UserDetail {
  id: string;
  name: string;
  email: string;
  role: string;
  skillTags: string[];
  createdAt: string;
  streak: { currentStreak: number; longestStreak: number } | null;
  enrollments: {
    course: { id: string; title: string; sessions: { id: string }[] };
    sessionProgress: { completed: boolean }[];
    enrolledAt: string;
    completedAt: string | null;
  }[];
  certificates: { id: string; issuedAt: string; course: { title: string } }[];
  examAttempts: {
    id: string;
    score: number | null;
    passed: boolean | null;
    submittedAt: string | null;
    course: { title: string };
  }[];
  quizAttempts: {
    id: string;
    score: number;
    passed: boolean;
    createdAt: string;
    quiz: { session: { title: string } };
  }[];
}

interface UsersResponse {
  users: AdminUser[];
  total: number;
  page: number;
  totalPages: number;
}

function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  danger,
}: {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  danger?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <AlertTriangle size={18} className="text-amber-400" />
          </div>
          <h3 className="text-white font-semibold">{title}</h3>
        </div>
        <p className="text-white/60 text-sm mb-5">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-all text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 py-2 rounded-xl text-white text-sm font-semibold transition-all ${
              danger ? "bg-red-600 hover:bg-red-500" : "bg-purple-600 hover:bg-purple-500"
            }`}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

function UserDetailSlideOver({
  userId,
  open,
  onClose,
}: {
  userId: string | null;
  open: boolean;
  onClose: () => void;
}) {
  const { get } = useAdminApi();
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId && open) {
      setLoading(true);
      get<UserDetail>(`/users/${userId}`)
        .then(setUser)
        .finally(() => setLoading(false));
    }
  }, [userId, open, get]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0f0f0f] border-l border-white/10 z-50 overflow-y-auto"
          >
            <div className="sticky top-0 bg-[#0f0f0f] border-b border-white/10 px-5 py-4 flex items-center justify-between">
              <h2 className="text-white font-semibold">User Details</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center h-40">
                <Loader2 className="animate-spin text-purple-500 w-7 h-7" />
              </div>
            ) : user ? (
              <div className="p-5 space-y-5">
                {/* Avatar + info */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-purple-600/30 flex items-center justify-center text-xl font-bold text-purple-400 flex-shrink-0">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white font-bold text-base">{user.name}</p>
                    <p className="text-white/50 text-sm">{user.email}</p>
                    <span className={`mt-1 inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                      user.role === "ADMIN" ? "bg-red-500/20 text-red-400 border border-red-500/30" :
                      user.role === "STUDENT" ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" :
                      "bg-white/10 text-white/50 border border-white/10"
                    }`}>{user.role}</span>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <p className="text-white font-bold text-lg">{user.streak?.currentStreak ?? 0}</p>
                    <p className="text-white/40 text-[10px]">Day Streak</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <p className="text-white font-bold text-lg">{user.enrollments.length}</p>
                    <p className="text-white/40 text-[10px]">Courses</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <p className="text-white font-bold text-lg">{user.certificates.length}</p>
                    <p className="text-white/40 text-[10px]">Certs</p>
                  </div>
                </div>

                {/* Member since */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <p className="text-white/40 text-xs">Member since</p>
                  <p className="text-white text-sm font-medium">{new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>

                {/* Enrolled Courses */}
                <div>
                  <h3 className="text-white/60 text-xs uppercase tracking-wider mb-2 font-semibold">Enrolled Courses</h3>
                  <div className="space-y-2">
                    {user.enrollments.length === 0 ? (
                      <p className="text-white/30 text-sm">No enrollments</p>
                    ) : user.enrollments.map((e) => {
                      const total = e.course.sessions.length;
                      const done = e.sessionProgress.filter(sp => sp.completed).length;
                      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                      const status = e.completedAt ? "Completed" : pct > 0 ? "In Progress" : "Not Started";
                      return (
                        <div key={e.course.id} className="bg-white/5 border border-white/10 rounded-xl p-3">
                          <div className="flex items-center justify-between mb-1.5">
                            <p className="text-white text-sm font-medium truncate">{e.course.title}</p>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ml-2 ${
                              status === "Completed" ? "bg-green-500/20 text-green-400" :
                              status === "In Progress" ? "bg-blue-500/20 text-blue-400" :
                              "bg-white/10 text-white/40"
                            }`}>{status}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-white/10 rounded-full h-1.5">
                              <div className="h-1.5 rounded-full bg-purple-500" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="text-xs text-white/40">{pct}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Certificates */}
                {user.certificates.length > 0 && (
                  <div>
                    <h3 className="text-white/60 text-xs uppercase tracking-wider mb-2 font-semibold">Certificates</h3>
                    <div className="space-y-2">
                      {user.certificates.map(c => (
                        <div key={c.id} className="bg-white/5 border border-white/10 rounded-xl p-3 flex justify-between items-center">
                          <p className="text-white text-sm">{c.course.title}</p>
                          <p className="text-white/40 text-xs">{new Date(c.issuedAt).toLocaleDateString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Exam attempts */}
                {user.examAttempts.length > 0 && (
                  <div>
                    <h3 className="text-white/60 text-xs uppercase tracking-wider mb-2 font-semibold">Exam Attempts</h3>
                    <div className="space-y-2">
                      {user.examAttempts.map(a => (
                        <div key={a.id} className="bg-white/5 border border-white/10 rounded-xl p-3 flex justify-between items-center">
                          <div>
                            <p className="text-white text-sm">{a.course.title}</p>
                            <p className="text-white/40 text-xs">Score: {a.score ?? "N/A"}</p>
                          </div>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${a.passed ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
                            {a.passed == null ? "Incomplete" : a.passed ? "Passed" : "Failed"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-5 text-white/30 text-sm">User not found</div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function AdminUsersPage() {
  const { get, patch, del } = useAdminApi();
  const [data, setData] = useState<UsersResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [role, setRole] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [slideOverOpen, setSlideOverOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [roleChanging, setRoleChanging] = useState<string | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: "20",
        search: debouncedSearch,
        role,
        sort,
      });
      const res = await get<UsersResponse>(`/users?${params}`);
      setData(res);
    } finally {
      setLoading(false);
    }
  }, [get, page, debouncedSearch, role, sort]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);

  const handleRoleChange = async (userId: string, newRole: string) => {
    setRoleChanging(userId);
    try {
      await patch(`/users/${userId}/role`, { role: newRole });
      await fetchUsers();
    } finally {
      setRoleChanging(null);
    }
  };

  const handleDelete = async (userId: string) => {
    await del(`/users/${userId}`);
    setDeleteConfirm(null);
    await fetchUsers();
  };

  return (
    <div className="space-y-5">
      <ConfirmDialog
        open={!!deleteConfirm}
        title="Delete User"
        message="This will permanently delete the user and all their data. This action cannot be undone."
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        danger
      />

      <UserDetailSlideOver
        userId={selectedUserId}
        open={slideOverOpen}
        onClose={() => setSlideOverOpen(false)}
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
          />
        </div>
        <select
          value={role}
          onChange={e => { setRole(e.target.value); setPage(1); }}
          className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Student</option>
          <option value="ADMIN">Admin</option>
          <option value="GUEST">Guest</option>
        </select>
        <select
          value={sort}
          onChange={e => { setSort(e.target.value); setPage(1); }}
          className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="animate-spin text-purple-500 w-7 h-7" />
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10">
                    {["User", "Role", "Joined", "Streak", "Courses", "Actions"].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-white/50 text-xs uppercase tracking-wider font-semibold whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(data?.users ?? []).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-white/30">No users found</td>
                    </tr>
                  ) : (
                    (data?.users ?? []).map(user => (
                      <tr key={user.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-600/30 flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0">
                              {user.name?.[0]?.toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="text-white text-sm font-medium truncate">{user.name}</p>
                              <p className="text-white/40 text-xs truncate">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={user.role}
                            disabled={roleChanging === user.id}
                            onChange={e => handleRoleChange(user.id, e.target.value)}
                            className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-purple-500 disabled:opacity-50 cursor-pointer"
                          >
                            <option value="STUDENT">Student</option>
                            <option value="ADMIN">Admin</option>
                            <option value="GUEST">Guest</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-white/50 text-xs">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-white/70 text-sm">
                          {user.streak?.currentStreak ?? 0}🔥
                        </td>
                        <td className="px-4 py-3 text-white/70 text-sm">
                          {user._count.enrollments}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => { setSelectedUserId(user.id); setSlideOverOpen(true); }}
                              className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all"
                              title="View"
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              onClick={() => setDeleteConfirm(user.id)}
                              className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/60 hover:text-red-400 hover:bg-red-500/20 transition-all"
                              title="Delete"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {data && data.totalPages > 1 && (
              <div className="px-4 py-4 border-t border-white/10 flex items-center justify-between">
                <p className="text-white/40 text-xs">
                  {data.total} users · Page {data.page} of {data.totalPages}
                </p>
                <div className="flex gap-2">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    disabled={page === data.totalPages}
                    onClick={() => setPage(p => p + 1)}
                    className="p-2 rounded-xl border border-white/10 text-white/50 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
