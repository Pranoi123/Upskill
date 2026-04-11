"use client";

import { X, Download, Printer } from "lucide-react";
import { CertificateTemplate } from "@/components/dashboard/CertificateTemplate";
import { downloadCertificateHtml } from "@/lib/certificateHtmlExport";

export type CertificateAwardPayload = {
  learnerName: string;
  subcourseTitle: string;
  completedAt: string | Date;
  fileSlug: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
} & CertificateAwardPayload;

/**
 * Full-screen certificate view after mastery pass or from Achievements.
 * Download = portable HTML file; Print uses system print / Save as PDF.
 */
export function CertificateAwardModal({
  open,
  onClose,
  learnerName,
  subcourseTitle,
  completedAt,
  fileSlug,
}: Props) {
  if (!open) return null;

  const templateProps = {
    learnerName,
    subcourseTitle,
    completedAt,
    id: "skillup-certificate-print",
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/75 backdrop-blur-sm print:hidden"
        onClick={onClose}
        aria-label="Close certificate"
      />
      <div className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f172a] shadow-2xl print:max-h-none print:border-0 print:bg-white print:shadow-none">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0f172a]/95 px-4 py-3 print:hidden">
          <div>
            <h3 className="text-sm font-semibold text-white">Your certificate</h3>
            <p className="text-[11px] text-white/45">Saved under Achievements → Certificates</p>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => downloadCertificateHtml(templateProps, fileSlug)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/10"
            >
              <Download size={14} />
              Download
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/10"
            >
              <Printer size={14} />
              Print / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-white/50 hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-slate-200/90 p-4 sm:p-8 print:overflow-visible print:bg-white print:p-6">
          <div className="skillup-certificate-print-area mx-auto w-full max-w-[720px]">
            <CertificateTemplate {...templateProps} />
          </div>
        </div>
      </div>
    </div>
  );
}
