/**
 * Client-only progress, streak, certificates, and badges derived from subcourse localStorage.
 */

import { VIDEO_LESSONS_BY_SLUG } from "@/lib/subcourseVideoLessonsCatalog";
import { DOMAIN_CATALOG, type DomainCatalogEntry } from "@/components/dashboard/domainCatalog";
import { getSubcourseDetailBySlug } from "@/lib/subcourseDetailCatalog";
import type { BadgeData } from "@/components/dashboard/GamificationCard";

export const SUBCOURSE_STORAGE_PREFIX = "upskill-subcourse-";

const ACTIVITY_KEY = "skillup-activity-days";
const CERT_KEY = "skillup-certificates";
const BADGE_KEY = "skillup-badges";

export type SubcoursePersistedState = {
  enrolled: boolean;
  completed: Record<string, boolean>;
  quizDone: Record<string, boolean>;
  masteryPassed?: boolean;
};

function storageKey(slug: string) {
  return `${SUBCOURSE_STORAGE_PREFIX}${slug}`;
}

function readRaw(slug: string): SubcoursePersistedState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(storageKey(slug));
    if (!raw) return null;
    const p = JSON.parse(raw) as SubcoursePersistedState;
    return {
      enrolled: !!p.enrolled,
      completed: typeof p.completed === "object" && p.completed ? p.completed : {},
      quizDone: typeof p.quizDone === "object" && p.quizDone ? p.quizDone : {},
      masteryPassed: !!p.masteryPassed,
    };
  } catch {
    return null;
  }
}

function lessonIdsForSlug(slug: string): string[] {
  const list = VIDEO_LESSONS_BY_SLUG[slug];
  return list ? list.map((l) => l.id) : [];
}

function toDayString(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function readActivityDays(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw) as string[];
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

/** Call when a lesson micro-quiz is submitted (counts toward daily streak). */
export function recordLessonQuizActivityDay() {
  if (typeof window === "undefined") return;
  try {
    const days = readActivityDays();
    days.add(toDayString(new Date()));
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(Array.from(days).sort()));
  } catch {
    /* ignore */
  }
}

export type CertificateRecord = {
  slug: string;
  courseTitle: string;
  earnedAt: string;
  /** Set when issued from mastery pass (session name/email) */
  learnerName?: string;
};

function readCertificates(): CertificateRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CERT_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as CertificateRecord[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

/** Persists a certificate locally. Call only after final mastery quiz pass (not lesson micro-quizzes). */
export function writeCertificate(record: CertificateRecord) {
  if (typeof window === "undefined") return;
  try {
    const cur = readCertificates();
    if (cur.some((c) => c.slug === record.slug)) return;
    cur.push({
      ...record,
      learnerName: record.learnerName?.trim() || undefined,
    });
    localStorage.setItem(CERT_KEY, JSON.stringify(cur));
  } catch {
    /* ignore */
  }
}

function readBadgeIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(BADGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as string[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function grantMasteryBadge(slug: string) {
  if (typeof window === "undefined") return;
  const id = `mastery-${slug}`;
  try {
    const cur = readBadgeIds();
    if (cur.includes(id)) return;
    cur.push(id);
    localStorage.setItem(BADGE_KEY, JSON.stringify(cur));
  } catch {
    /* ignore */
  }
}

const BADGE_META: Record<string, Omit<BadgeData, "id">> = {
  starter: {
    name: "First steps",
    description: "Completed a lesson quiz in SkillUp LMS.",
    icon: "🎯",
  },
};

function badgeDataFromId(id: string): BadgeData {
  if (id.startsWith("mastery-")) {
    const slug = id.replace("mastery-", "");
    const detail = getSubcourseDetailBySlug(slug);
    return {
      id,
      name: detail ? `${detail.title} mastery` : "Path mastery",
      description: detail
        ? `Passed the final mastery quiz for ${detail.title}.`
        : "Passed a final mastery quiz.",
      icon: "🏅",
    };
  }
  const meta = BADGE_META[id];
  if (meta) return { id, ...meta };
  return { id, name: "Achievement", description: "SkillUp milestone.", icon: "⭐" };
}

/** Consecutive calendar days with lesson quiz activity, ending today or yesterday. */
export function computeLessonQuizStreak(): number {
  const days = readActivityDays();
  if (days.size === 0) return 0;
  const today = toDayString(new Date());
  const cursor = new Date();
  if (!days.has(today)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (days.has(toDayString(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export type DomainProgressRow = {
  domainId: DomainCatalogEntry["id"];
  title: string;
  lessonsCompleted: number;
  lessonsTotal: number;
  percent: number;
};

export type SkillUpAggregatedProgress = {
  streak: number;
  activeCourses: number;
  modulesCompleted: number;
  completedQuizzes: number;
  certificates: CertificateRecord[];
  certificatesCount: number;
  badges: BadgeData[];
  domainProgress: DomainProgressRow[];
  /** All subcourse slugs with enrolled=true */
  startedSlugs: string[];
};

export function aggregateSkillUpProgress(): SkillUpAggregatedProgress {
  const slugs = Object.keys(VIDEO_LESSONS_BY_SLUG);
  let activeCourses = 0;
  let modulesCompleted = 0;
  let completedQuizzes = 0;
  const startedSlugs: string[] = [];

  const perDomain: Record<string, { done: number; total: number }> = {};
  for (const d of DOMAIN_CATALOG) {
    perDomain[d.id] = { done: 0, total: 0 };
  }

  for (const slug of slugs) {
    const detail = getSubcourseDetailBySlug(slug);
    const lessons = lessonIdsForSlug(slug);
    const total = lessons.length;
    const domainId = detail?.domainId;
    if (domainId && perDomain[domainId]) {
      perDomain[domainId].total += total;
    }

    const p = readRaw(slug);
    if (!p?.enrolled) continue;
    startedSlugs.push(slug);
    activeCourses += 1;

    for (const lid of lessons) {
      if (p.completed[lid]) modulesCompleted += 1;
      if (domainId && perDomain[domainId] && p.completed[lid]) {
        perDomain[domainId].done += 1;
      }
    }
    for (const lid of lessons) {
      if (p.quizDone[lid]) completedQuizzes += 1;
    }
  }

  const domainProgress: DomainProgressRow[] = DOMAIN_CATALOG.map((d) => {
    const row = perDomain[d.id];
    const pct = row.total > 0 ? Math.round((row.done / row.total) * 100) : 0;
    return {
      domainId: d.id,
      title: d.title,
      lessonsCompleted: row.done,
      lessonsTotal: row.total,
      percent: pct,
    };
  });

  const certificates = readCertificates();
  const certCount = certificates.length;

  const badgeIds = readBadgeIds();
  if (modulesCompleted > 0 && !badgeIds.includes("starter")) {
    /* optional: could persist starter — keep simple: only mastery badges stored */
  }
  const badges = badgeIds.map(badgeDataFromId);

  return {
    streak: computeLessonQuizStreak(),
    activeCourses,
    modulesCompleted,
    completedQuizzes,
    certificates,
    certificatesCount: certCount,
    badges,
    domainProgress,
    startedSlugs,
  };
}

/** For React hooks: subscribe to storage events (same tab updates need manual dispatch). */
export function dispatchProgressUpdated() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("skillup-progress-updated"));
}
