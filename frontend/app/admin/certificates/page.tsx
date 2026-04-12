"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import { useAdminApi } from "@/lib/useAdminApi";
import {
  Search,
  Download,
  Trash2,
  Loader2,
  AlertTriangle,
  Award,
} from "lucide-react";

interface Certificate {
  id: string;
  certId: string;
  issuedAt: string;
  filePath: string;
  user: { name: string; email: string };
  course: { title: string };
}

function ConfirmDialog({ open, onConfirm, onCancel }: { open: boolean; onConfirm: () => void; onCancel: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 max-w-sm w-full mx-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/20 flex items-center justify-center">
            <AlertTriangle size={18} className="text-red-400" />
          </div>
          <h3 className="text-white font-semibold">Revoke Certificate?</h3>
        </div>
        <p className="text-white/60 text-sm mb-5">This will permanently revoke the certificate. The student will no longer be able to access it.</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2 rounded-xl border border-white/20 text-white/70 text-sm transition-all">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-all">Revoke</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminCertificatesPage() {
  const { get, del } = useAdminApi();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const fetchCerts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search: debouncedSearch,
        ...(from && { from }),
        ...(to && { to }),
      });
      const data = await get<Certificate[]>(`/certificates?${params}`);
      setCerts(data);
    } finally {
      setLoading(false);
    }
  }, [get, debouncedSearch, from, to]);

  useEffect(() => { fetchCerts(); }, [fetchCerts]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(search), 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [search]);

  const handleRevoke = async (id: string) => {
    await del(`/certificates/${id}`);
    setDeleteConfirm(null);
    await fetchCerts();
  };

  return (
    <div className="space-y-5">
      <ConfirmDialog
        open={!!deleteConfirm}
        onConfirm={() => deleteConfirm && handleRevoke(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search by student or course..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-white/30 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={from}
            onChange={e => setFrom(e.target.value)}
            className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
          />
          <span className="text-white/30 text-xs">to</span>
          <input
            type="date"
            value={to}
            onChange={e => setTo(e.target.value)}
            className="px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <Loader2 className="animate-spin text-purple-500 w-7 h-7" />
          </div>
        ) : certs.length === 0 ? (
          <div className="p-12 text-center">
            <Award size={32} className="text-white/20 mx-auto mb-3" />
            <p className="text-white/40 text-sm">No certificates found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  {["Student", "Course", "Issued Date", "Certificate ID", "Actions"].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-white/50 text-xs uppercase tracking-wider font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {certs.map((cert, i) => (
                  <tr key={cert.id} className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors ${i % 2 === 1 ? "bg-white/[0.01]" : ""}`}>
                    <td className="px-5 py-3">
                      <p className="text-white font-medium">{cert.user.name}</p>
                      <p className="text-white/40 text-xs">{cert.user.email}</p>
                    </td>
                    <td className="px-5 py-3 text-white/70 max-w-[200px] truncate">{cert.course.title}</td>
                    <td className="px-5 py-3 text-white/50 text-xs">
                      {new Date(cert.issuedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </td>
                    <td className="px-5 py-3">
                      <code className="text-purple-400 text-xs bg-purple-500/10 border border-purple-500/20 px-2 py-0.5 rounded-lg">
                        {cert.certId.slice(0, 8)}…
                      </code>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <a
                          href={`${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"}/storage/${cert.filePath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all"
                          title="Download"
                        >
                          <Download size={14} />
                        </a>
                        <button
                          onClick={() => setDeleteConfirm(cert.id)}
                          className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400/60 hover:text-red-400 hover:bg-red-500/20 transition-all"
                          title="Revoke"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {certs.length > 0 && (
        <p className="text-white/30 text-xs text-right">{certs.length} certificates total</p>
      )}
    </div>
  );
}
