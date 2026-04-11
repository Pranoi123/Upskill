/**
 * Lesson summaries, quizzes, and flashcards for subcourse detail (client-only).
 * Always returns valid content: prefers the generated map, then falls back to lesson/catalog titles.
 * Every lesson quiz is exactly **5** MCQs (pads shorter maps).
 */

import { ENRICHMENT_BY_SLUG_LESSON } from "./subcourseLessonEnrichmentMap.generated";
import { getVideoLessonsForSlug } from "@/lib/subcourseVideoLessonsCatalog";
import { getSubcourseDetailBySlug } from "@/lib/subcourseDetailCatalog";

export type QuizQuestion = {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
};

export type Flashcard = {
  front: string;
  back: string;
};

export type LessonEnrichment = {
  summary: string;
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
};

const LESSON_QUIZ_COUNT = 5;

function normalizeOptions(q: QuizQuestion): QuizQuestion {
  const o = q.options;
  return {
    ...q,
    options: [String(o[0]), String(o[1]), String(o[2]), String(o[3])],
  };
}

function padQuizToFive(quiz: QuizQuestion[], lessonTitle: string, courseTitle: string): QuizQuestion[] {
  const base = quiz.map(normalizeOptions);
  if (base.length >= LESSON_QUIZ_COUNT) return base.slice(0, LESSON_QUIZ_COUNT);
  const out = [...base];
  let n = base.length;
  while (out.length < LESSON_QUIZ_COUNT) {
    n += 1;
    out.push({
      id: `q${n}`,
      question:
        n === 5
          ? `After “${lessonTitle}”, what best locks in learning for ${courseTitle}?`
          : `Checkpoint ${n} for “${lessonTitle}”: what indicates you are ready to move on?`,
      options: [
        "You can explain the idea briefly and reproduce one small end-to-end check",
        "You only finished watching without practice",
        "You avoided notes entirely",
        "You assume every project matches the demo exactly",
      ],
      correctIndex: 0,
    });
  }
  return out.slice(0, LESSON_QUIZ_COUNT);
}

function buildFallbackEnrichment(lessonTitle: string, courseTitle: string): LessonEnrichment {
  const topic = lessonTitle;
  const w: [string, string, string] = [
    "Skip hands-on practice for this topic",
    "Memorize jargon without applying it",
    "Ignore how this lesson connects to the next",
  ];
  const quizRaw: QuizQuestion[] = [
    {
      id: "q1",
      question: `Which outcome matches “${topic}” in ${courseTitle}?`,
      options: [
        `Apply the core ideas from “${topic}” to a small realistic check`,
        w[0],
        w[1],
        w[2],
      ],
      correctIndex: 0,
    },
    {
      id: "q2",
      question: `Before leaving “${topic}”, what should you verify?`,
      options: [
        "You can explain the workflow in one minute with a tiny example",
        "You only increased playback speed",
        "You avoided notes entirely",
        "You assumed every project matches the demo",
      ],
      correctIndex: 0,
    },
    {
      id: "q3",
      question: `What is the best review move after “${topic}”?`,
      options: [
        "Short recall plus one applied micro-task from the lesson",
        "Immediately jump to unrelated topics",
        "Delete notes to test memory once",
        "Avoid revisiting for a month",
      ],
      correctIndex: 0,
    },
    {
      id: "q4",
      question: `When applying “${topic}” at work, what should you clarify first?`,
      options: [
        "Inputs, constraints, and the definition of done",
        "Only the IDE theme",
        "The instructor’s microphone",
        "Video like counts",
      ],
      correctIndex: 0,
    },
    {
      id: "q5",
      question: `What makes progress on “${topic}” durable inside ${courseTitle}?`,
      options: [
        "Spaced recall plus one tiny applied repeat within a few days",
        "Never revisiting the lesson",
        "Only rewatching at higher speed",
        "Copying code without running it",
      ],
      correctIndex: 0,
    },
  ];
  return {
    summary: `“${topic}” in ${courseTitle}: five quick checks aligned to this fixed video before you move on.`,
    quiz: quizRaw.map(normalizeOptions),
    flashcards: [
      { front: `${topic} — focus`, back: `What this fixed-video segment covers inside ${courseTitle}.` },
      { front: `${topic} — checkpoint`, back: "One tiny exercise that proves you understood the segment." },
      { front: `${topic} — connects to`, back: "How this lesson sets up the next step in the path." },
      { front: `${topic} — pitfall`, back: "Copying demos without adapting constraints to your task." },
    ],
  };
}

/**
 * Resolved enrichment for a slug + lesson id. Never throws; uses catalog/video titles for fallback.
 * Quiz length is always {@link LESSON_QUIZ_COUNT}.
 */
export function getLessonEnrichment(slug: string, lessonId: string): LessonEnrichment {
  const key = `${slug}::${lessonId}`;
  const hit = ENRICHMENT_BY_SLUG_LESSON[key];
  const lessons = getVideoLessonsForSlug(slug);
  const lesson = lessons.find((l) => l.id === lessonId);
  const detail = getSubcourseDetailBySlug(slug);
  const lessonTitle = lesson?.title ?? lessonId;
  const courseTitle = detail?.title ?? slug.replace(/-/g, " ");

  if (hit) {
    const padded = padQuizToFive(hit.quiz as QuizQuestion[], lessonTitle, courseTitle);
    return {
      summary: hit.summary,
      quiz: padded,
      flashcards: hit.flashcards.map((f) => ({ ...f })),
    };
  }

  return buildFallbackEnrichment(lessonTitle, courseTitle);
}

export { LESSON_QUIZ_COUNT };
