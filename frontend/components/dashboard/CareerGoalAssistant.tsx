"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MessageCircle } from "lucide-react";
import {
  CAREER_ROLE_OPTIONS,
  CAREER_ROLE_TO_DOMAIN_ID,
  type CareerRoleOption,
  type DomainCatalogEntry,
  readCareerRole,
  writeCareerRole,
  writeSelectedDomainId,
} from "@/components/dashboard/domainCatalog";

type Props = {
  onDomainSelect?: (domainId: DomainCatalogEntry["id"]) => void;
};

export function CareerGoalAssistant({ onDomainSelect }: Props) {
  const [selected, setSelected] = useState<CareerRoleOption | "">("");

  useEffect(() => {
    const saved = readCareerRole();
    if (saved) setSelected(saved);
  }, []);

  const applyRole = (role: CareerRoleOption) => {
    writeCareerRole(role);
    const domain = CAREER_ROLE_TO_DOMAIN_ID[role];
    writeSelectedDomainId(domain);
    onDomainSelect?.(domain);
    toast.success(`Path aligned to ${domain} — subcourses opened below.`);
    setTimeout(() => {
      document.getElementById(`domain-${domain}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-xl shadow-xl shadow-black/20 p-5 sm:p-6 relative overflow-hidden">
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="relative flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 border border-primary/25 text-primary">
          <MessageCircle size={22} />
        </div>
        <div className="flex-1 min-w-0 space-y-3">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Career Goal Assistant</h2>
            <p className="text-sm text-white/50 mt-1">
              Tell us your target role and we&apos;ll guide your learning path.
            </p>
          </div>
          <div className="space-y-2">
            <label htmlFor="career-role" className="text-xs font-medium text-white/40">
              What role are you targeting?
            </label>
            <select
              id="career-role"
              value={selected}
              onChange={(e) => {
                const v = e.target.value;
                if (!v || !CAREER_ROLE_OPTIONS.includes(v as CareerRoleOption)) {
                  setSelected("");
                  return;
                }
                const role = v as CareerRoleOption;
                setSelected(role);
                applyRole(role);
              }}
              className="w-full rounded-xl border border-white/10 bg-[#0b1020]/90 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/35"
            >
              <option value="">Choose a target role…</option>
              {CAREER_ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[11px] text-white/35">
            Maps to domains: Cloud, AIML, Data Analytics, or Cyber — highlights the right stack.
          </p>
        </div>
      </div>
    </div>
  );
}
