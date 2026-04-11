/**
 * Standalone HTML file for local download (no backend).
 * Mirrors CertificateTemplate layout with inline CSS for portability.
 */

import type { CertificateTemplateProps } from "@/components/dashboard/CertificateTemplate";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatFormalDate(d: string | Date): string {
  const date = typeof d === "string" ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function buildStandaloneCertificateHtml(props: CertificateTemplateProps): string {
  const name = escapeHtml(props.learnerName.trim() || "Learner");
  const title = escapeHtml(props.subcourseTitle);
  const dateLine = escapeHtml(formatFormalDate(props.completedAt));

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>UPSKILL — Course Completion</title>
<style>
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: #0f172a; font-family: Georgia, 'Times New Roman', serif; color: #0f172a;
    padding: 24px;
  }
  .cert {
    position: relative; max-width: 720px; width: 100%;
    background: linear-gradient(145deg, #f8fafc 0%, #f0f7ff 45%, #ffffff 100%);
    border-radius: 2px; box-shadow: 0 25px 80px rgba(15,23,42,0.12);
    border: 1px solid #e2e8f0;
  }
  .inner { position: relative; padding: 48px 56px; }
  .frame-o { position: absolute; inset: 12px; border: 2px solid #1e3a5f; border-radius: 2px; pointer-events: none; }
  .frame-i { position: absolute; inset: 20px; border: 1px solid rgba(37,99,235,0.25); border-radius: 2px; pointer-events: none; }
  .sub { font: 600 11px system-ui, sans-serif; letter-spacing: 0.35em; text-transform: uppercase; color: #1e3a8a; text-align: center; }
  h1 { margin: 12px 0 0; font-size: clamp(2rem, 6vw, 3rem); font-weight: 700; letter-spacing: 0.12em; text-align: center; color: #0f172a; }
  .subtitle { text-align: center; font: 500 14px system-ui, sans-serif; color: #1e40af; margin-top: 8px; }
  .certifies { text-align: center; margin-top: 40px; font: 600 11px system-ui, sans-serif; letter-spacing: 0.2em; text-transform: uppercase; color: #64748b; }
  .learner { text-align: center; margin-top: 12px; font-size: clamp(1.5rem, 4vw, 2rem); font-weight: 600; color: #0f172a; }
  .body { text-align: center; margin-top: 24px; font: 400 14px system-ui, sans-serif; color: #475569; line-height: 1.6; }
  .course { text-align: center; margin-top: 12px; font-size: clamp(1.1rem, 3vw, 1.5rem); font-weight: 600; color: #1e3a8a; line-height: 1.35; }
  .row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 48px; margin-top: 40px; }
  .meta { text-align: center; font-family: system-ui, sans-serif; }
  .meta label { display: block; font-size: 10px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #94a3b8; }
  .meta p { margin: 4px 0 0; font-weight: 500; color: #1e293b; }
  .seal {
    width: 96px; height: 96px; border-radius: 50%; border: 3px solid #1e40af;
    background: linear-gradient(145deg, #1d4ed8, #172554);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 10px 30px rgba(30,64,175,0.35);
  }
  .footer { margin-top: 40px; padding-top: 24px; border-top: 1px solid #e2e8f0; text-align: center; font: 10px system-ui, sans-serif; color: #94a3b8; }
  @media print {
    body { background: #fff; padding: 0; }
    .cert { box-shadow: none; max-width: 100%; }
  }
</style>
</head>
<body>
  <div class="cert">
    <div class="frame-o"></div><div class="frame-i"></div>
    <div class="inner">
      <p class="sub">Certificate of completion</p>
      <h1>UPSKILL</h1>
      <p class="subtitle">Course Completion Certificate</p>
      <p class="certifies">This certifies that</p>
      <p class="learner">${name}</p>
      <p class="body">has successfully completed all requirements for</p>
      <p class="course">${title}</p>
      <div class="row">
        <div class="meta">
          <label>Date of completion</label>
          <p>${dateLine}</p>
        </div>
        <div class="seal" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 100 100" fill="#fef3c7">
            <path d="M50 18 L58 38 L80 40 L64 54 L68 76 L50 64 L32 76 L36 54 L20 40 L42 38 Z"/>
          </svg>
        </div>
        <div class="meta">
          <label>Program</label>
          <p>SkillUp LMS</p>
        </div>
      </div>
      <div class="footer">Verified completion · Issued electronically · SkillUp Learning Management System</div>
    </div>
  </div>
</body>
</html>`;
}

export function downloadCertificateHtml(props: CertificateTemplateProps, fileSlug: string) {
  if (typeof window === "undefined") return;
  const safe = fileSlug.replace(/[^a-z0-9-_]/gi, "-").slice(0, 48) || "certificate";
  const html = buildStandaloneCertificateHtml(props);
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `skillup-certificate-${safe}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
