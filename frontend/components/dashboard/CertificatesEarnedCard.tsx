"use client";

import type { CertificateRecord } from "@/lib/skillUpLocalProgress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Award } from "lucide-react";

export function CertificatesEarnedCard({ certificates }: { certificates: CertificateRecord[] }) {
  return (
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
            {certificates.map((c) => (
              <li
                key={c.slug}
                className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm"
              >
                <p className="font-semibold text-white">{c.courseTitle}</p>
                <p className="text-xs text-white/50 mt-1">
                  {c.learnerName ? (
                    <>
                      <span className="text-white/70">{c.learnerName}</span>
                      <span className="mx-1">·</span>
                    </>
                  ) : null}
                  {new Date(c.earnedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
