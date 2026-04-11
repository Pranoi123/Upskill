/** Shared localStorage helpers for subcourse progress (dashboard + detail routes). */

export const SUBCOURSE_STORAGE_PREFIX = "upskill-subcourse-";

export type SubcoursePersistedState = {
  enrolled: boolean;
  completed: Record<string, boolean>;
  quizDone: Record<string, boolean>;
  masteryPassed?: boolean;
};

export function storageKey(slug: string) {
  return `${SUBCOURSE_STORAGE_PREFIX}${slug}`;
}

function migrateLegacyCompleted(completed: Record<string, boolean>): Record<string, boolean> {
  const next = { ...completed };
  const pairs: [string, string][] = [
    ["s1", "l1"],
    ["s2", "l2"],
    ["s3", "l3"],
    ["s4", "l4"],
  ];
  for (const [legacy, modern] of pairs) {
    if (next[legacy] && !next[modern]) next[modern] = true;
    if (legacy in next) delete next[legacy];
  }
  if ("s5" in next) delete next.s5;
  return next;
}

export function readSubcoursePersisted(slug: string): SubcoursePersistedState {
  if (typeof window === "undefined") {
    return { enrolled: false, completed: {}, quizDone: {}, masteryPassed: false };
  }
  try {
    const raw = localStorage.getItem(storageKey(slug));
    if (!raw) return { enrolled: false, completed: {}, quizDone: {}, masteryPassed: false };
    const p = JSON.parse(raw) as SubcoursePersistedState;
    return {
      enrolled: !!p.enrolled,
      completed: migrateLegacyCompleted(
        typeof p.completed === "object" && p.completed ? p.completed : {}
      ),
      quizDone: typeof p.quizDone === "object" && p.quizDone ? p.quizDone : {},
      masteryPassed: !!p.masteryPassed,
    };
  } catch {
    return { enrolled: false, completed: {}, quizDone: {}, masteryPassed: false };
  }
}

export function writeSubcoursePersisted(slug: string, state: SubcoursePersistedState) {
  localStorage.setItem(storageKey(slug), JSON.stringify(state));
}
