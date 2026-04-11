"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  DOMAIN_CATALOG,
  writeSelectedDomainId,
  readSelectedDomainId,
  type DomainCatalogEntry,
} from "@/components/dashboard/domainCatalog";
import { useSkillUpProgress } from "@/lib/useSkillUpProgress";

export function LearningDomainsSection() {
  const searchParams = useSearchParams();
  const [expanded, setExpanded] = useState<DomainCatalogEntry["id"] | null>(null);
  const { progress } = useSkillUpProgress();
  const hydratedDomain = useRef(false);

  const syncFromUrl = useCallback(() => {
    const d = searchParams.get("domain");
    if (d === "aiml" || d === "cloud" || d === "data" || d === "cyber") {
      setExpanded(d);
      writeSelectedDomainId(d);
      hydratedDomain.current = true;
      return;
    }
    if (!hydratedDomain.current) {
      const saved = readSelectedDomainId();
      if (saved) setExpanded(saved);
      hydratedDomain.current = true;
    }
  }, [searchParams]);

  useEffect(() => {
    syncFromUrl();
  }, [syncFromUrl]);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">Learning Domains</h2>
        <p className="text-white/50 mt-1 text-sm">
          Expand a domain and open a subcourse — full lessons, quizzes, and mastery live on the
          dedicated page.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {DOMAIN_CATALOG.map((domain) => {
          const isOpen = expanded === domain.id;
          return (
            <section
              key={domain.id}
              id={`domain-${domain.id}`}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md overflow-hidden scroll-mt-28"
            >
              <button
                type="button"
                onClick={() =>
                  setExpanded((e) => {
                    const next = e === domain.id ? null : domain.id;
                    if (next) writeSelectedDomainId(next);
                    return next;
                  })
                }
                className="w-full flex items-stretch text-left gap-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={domain.imageUrl}
                  alt=""
                  className="hidden sm:block w-32 lg:w-40 shrink-0 object-cover opacity-90"
                />
                <div className="flex-1 p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/35">Domain</p>
                    <h3 className="text-lg font-bold text-white mt-0.5">{domain.title}</h3>
                    <p className="text-xs text-white/50 mt-1 line-clamp-2">{domain.subtitle}</p>
                  </div>
                  <ChevronDown
                    className={`shrink-0 text-white/40 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    size={22}
                  />
                </div>
              </button>
              {isOpen && (
                <div className="border-t border-white/[0.06] bg-black/20 px-3 py-3 sm:px-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/35 mb-2">
                    Subcourses
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {domain.subcourses.map((sub) => {
                      const row = progress.subcourses.find((s) => s.slug === sub.slug);
                      const pct = row?.progressPct ?? 0;
                      const done = row?.masteryPassed;
                      return (
                        <Link
                          key={sub.slug}
                          href={`/dashboard/courses/${sub.slug}`}
                          className="group text-left rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5 transition-colors hover:border-primary/35 hover:bg-primary/5"
                        >
                          <p className="text-sm font-semibold text-white group-hover:text-primary transition-colors">
                            {sub.title}
                          </p>
                          <p className="text-[11px] text-white/45 mt-0.5 line-clamp-2">{sub.blurb}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="h-1 flex-1 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  done ? "bg-emerald-500/80" : "bg-primary/80"
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[10px] tabular-nums text-white/40 shrink-0">
                              {pct}%
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
