import React from "react";

export type CertificateTemplateProps = {
  learnerName: string;
  subcourseTitle: string;
  /** ISO string or Date — displayed as a formal completion date */
  completedAt: string | Date;
  /** Optional id for print/export anchors */
  id?: string;
  className?: string;
};

function formatFormalDate(d: string | Date): string {
  const date = typeof d === "string" ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Premium completion certificate — generic for any subcourse (no hardcoded course titles).
 * Blue–white LMS style; use for view, print, and HTML export.
 */
export function CertificateTemplate({
  learnerName,
  subcourseTitle,
  completedAt,
  id = "skillup-certificate",
  className = "",
}: CertificateTemplateProps) {
  const dateLine = formatFormalDate(completedAt);
  const displayName = learnerName.trim() || "Learner";

  return (
    <div
      id={id}
      className={[
        "relative mx-auto w-full max-w-[720px] overflow-hidden rounded-sm bg-gradient-to-br from-slate-50 via-[#f0f7ff] to-white text-slate-900 shadow-[0_25px_80px_rgba(15,23,42,0.12)]",
        "ring-1 ring-slate-200/80",
        className,
      ].join(" ")}
    >
      {/* Decorative frame */}
      <div className="pointer-events-none absolute inset-3 rounded-sm border-2 border-[#1e3a5f]/90" />
      <div className="pointer-events-none absolute inset-5 rounded-sm border border-[#2563eb]/25" />

      {/* Corner accents */}
      <div className="pointer-events-none absolute left-6 top-6 h-12 w-12 border-l-2 border-t-2 border-[#1d4ed8]/40" />
      <div className="pointer-events-none absolute right-6 top-6 h-12 w-12 border-r-2 border-t-2 border-[#1d4ed8]/40" />
      <div className="pointer-events-none absolute bottom-6 left-6 h-12 w-12 border-b-2 border-l-2 border-[#1d4ed8]/40" />
      <div className="pointer-events-none absolute bottom-6 right-6 h-12 w-12 border-b-2 border-r-2 border-[#1d4ed8]/40" />

      <div className="relative px-10 py-12 sm:px-14 sm:py-14">
        <header className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#1e3a8a]/80">Certificate of completion</p>
          <h1 className="mt-3 font-serif text-4xl font-bold tracking-[0.12em] text-[#0f172a] sm:text-5xl">UPSKILL</h1>
          <p className="mt-2 text-sm font-medium tracking-wide text-[#1e40af]">Course Completion Certificate</p>
        </header>

        <div className="mx-auto mt-10 max-w-lg text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">This certifies that</p>
          <p className="mt-3 font-serif text-2xl font-semibold text-[#0f172a] sm:text-3xl">{displayName}</p>
          <p className="mt-6 text-sm leading-relaxed text-slate-600">
            has successfully completed all requirements for
          </p>
          <p className="mt-3 font-serif text-xl font-semibold leading-snug text-[#1e3a8a] sm:text-2xl">{subcourseTitle}</p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:mt-12 sm:flex-row sm:gap-12">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Date of completion</p>
            <p className="mt-1 font-medium text-slate-800">{dateLine}</p>
          </div>
          <SealBadge />
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Program</p>
            <p className="mt-1 font-medium text-slate-800">SkillUp LMS</p>
          </div>
        </div>

        <footer className="mt-10 border-t border-slate-200/80 pt-6 text-center">
          <p className="text-[10px] text-slate-400">
            Verified completion · Issued electronically · SkillUp Learning Management System
          </p>
        </footer>
      </div>
    </div>
  );
}

function SealBadge() {
  return (
    <div
      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[3px] border-[#1e40af] bg-gradient-to-br from-[#1d4ed8] to-[#172554] shadow-lg shadow-blue-900/25"
      aria-hidden
    >
      <svg viewBox="0 0 100 100" className="h-16 w-16 text-amber-100" fill="currentColor">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.35" />
        <path
          d="M50 18 L58 38 L80 40 L64 54 L68 76 L50 64 L32 76 L36 54 L20 40 L42 38 Z"
          className="text-amber-200/95"
        />
      </svg>
    </div>
  );
}
