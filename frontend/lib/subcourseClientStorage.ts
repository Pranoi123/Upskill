/** Shared localStorage helpers for subcourse progress (dashboard + detail routes). */

export const SUBCOURSE_STORAGE_PREFIX = "upskill-subcourse-";

export type LessonQuizScore = { score: number; total: number };

export type SubcoursePersistedState = {
  enrolled: boolean;
  completed: Record<string, boolean>;
  quizDone: Record<string, boolean>;
  /** Best recorded score per lesson (persists after refresh). */
  quizScores?: Record<string, LessonQuizScore>;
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
    return { enrolled: false, completed: {}, quizDone: {}, quizScores: {}, masteryPassed: false };
  }
  try {
    const raw = localStorage.getItem(storageKey(slug));
    if (!raw) return { enrolled: false, completed: {}, quizDone: {}, quizScores: {}, masteryPassed: false };
    const p = JSON.parse(raw) as SubcoursePersistedState;
    const quizScoresRaw = (p as SubcoursePersistedState).quizScores;
    const quizScores: Record<string, LessonQuizScore> = {};
    if (quizScoresRaw && typeof quizScoresRaw === "object") {
      for (const [k, v] of Object.entries(quizScoresRaw)) {
        if (
          v &&
          typeof v === "object" &&
          typeof (v as LessonQuizScore).score === "number" &&
          typeof (v as LessonQuizScore).total === "number"
        ) {
          quizScores[k] = { score: (v as LessonQuizScore).score, total: (v as LessonQuizScore).total };
        }
      }
    }

    return {
      enrolled: !!p.enrolled,
      completed: migrateLegacyCompleted(
        typeof p.completed === "object" && p.completed ? p.completed : {}
      ),
      quizDone: typeof p.quizDone === "object" && p.quizDone ? p.quizDone : {},
      quizScores,
      masteryPassed: !!p.masteryPassed,
    };
  } catch {
    return { enrolled: false, completed: {}, quizDone: {}, quizScores: {}, masteryPassed: false };
  }
}

export function writeSubcoursePersisted(slug: string, state: SubcoursePersistedState) {
  localStorage.setItem(storageKey(slug), JSON.stringify(state));
}
