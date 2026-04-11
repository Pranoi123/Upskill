"use client";

import { useState } from "react";
import type { CertificateRecord } from "@/lib/skillUpLocalProgress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Award, Eye, Download } from "lucide-react";
import { CertificateAwardModal } from "@/components/dashboard/CertificateAwardModal";
import { downloadCertificateHtml } from "@/lib/certificateHtmlExport";

export function CertificatesEarnedCard({ certificates }: { certificates: CertificateRecord[] }) {
  const [viewing, setViewing] = useState<CertificateRecord | null>(null);

  return (
    <>
      <Card className="bg-white/5 border-white/10 glass w-full">
        <CardHeader className="border-b border-white/10 pb-4">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Award className="text-emerald-400" size={24} />
            Certificates earned
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {certificates.length === 0 ? (
            <p className="text-sm text-white/45">
              Pass a final mastery quiz on any subcourse to generate a certificate here (stored locally).
            </p>
          ) : (
            <ul className="space-y-3">
              {certificates.map((c) => {
                const learner = c.learnerName?.trim() || "Learner";
                return (
                  <li
                    key={c.slug}
                    className="flex flex-col gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-white">{c.courseTitle}</p>
                      <p className="text-xs text-white/50 mt-1">
                        <span className="text-white/70">{learner}</span>
                        <span className="mx-1">·</span>
                        {new Date(c.earnedAt).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() => setViewing(c)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 hover:bg-white/10"
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadCertificateHtml(
                            {
                              learnerName: learner,
                              subcourseTitle: c.courseTitle,
                              completedAt: c.earnedAt,
                            },
                            c.slug
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-100 hover:bg-emerald-500/25"
                      >
                        <Download size={14} />
                        Download
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>

      {viewing ? (
        <CertificateAwardModal
          open
          onClose={() => setViewing(null)}
          learnerName={viewing.learnerName?.trim() || "Learner"}
          subcourseTitle={viewing.courseTitle}
          completedAt={viewing.earnedAt}
          fileSlug={viewing.slug}
        />
      ) : null}
    </>
  );
}
