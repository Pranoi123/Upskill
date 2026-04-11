/**
 * Lesson summaries, quizzes, and flashcards for subcourse detail (client-only).
 */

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

const genericWrong: [string, string, string] = [
  "Skip hands-on practice entirely",
  "Memorize names without understanding use cases",
  "Ignore prerequisites and context from earlier lessons",
];

function fiveQuiz(topic: string, courseTitle: string): QuizQuestion[] {
  const w = genericWrong;
  return [
    {
      id: "q1",
      question: `Which outcome best matches the focus of “${topic}” in ${courseTitle}?`,
      options: [
        `Apply core ideas from “${topic}” to realistic tasks and checks`,
        w[0],
        w[1],
        w[2],
      ],
      correctIndex: 0,
    },
    {
      id: "q2",
      question: `Before moving past “${topic}”, what should you verify?`,
      options: [
        "You can explain the idea in one sentence and use it in a tiny example",
        "You watched at 2× speed without pausing",
        "You copied notes without running anything",
        "You skipped review questions",
      ],
      correctIndex: 0,
    },
    {
      id: "q3",
      question: `In professional practice, “${topic}” is most often associated with:`,
      options: [
        "Clear definitions, constraints, and measurable signals",
        "Random trial without feedback",
        "Avoiding documentation",
        "One-size-fits-all answers for every project",
      ],
      correctIndex: 0,
    },
    {
      id: "q4",
      question: `A common pitfall when learning “${topic}” is:`,
      options: [
        "Treating examples as recipes without understanding when they apply",
        "Re-reading the definition slowly",
        "Taking short notes after each segment",
        "Mapping terms to your own mini examples",
      ],
      correctIndex: 0,
    },
    {
      id: "q5",
      question: `After “${topic}”, what is the best next step?`,
      options: [
        "Consolidate with a 5-minute recall + one applied micro-task",
        "Immediately jump to unrelated topics",
        "Delete notes to rely on memory alone",
        "Avoid spaced review for a month",
      ],
      correctIndex: 0,
    },
  ];
}

function eightFlashcards(topic: string, courseTitle: string): Flashcard[] {
  return [
    {
      front: `${topic} — definition cue`,
      back: `Core idea in ${courseTitle}: what problem it solves and when it applies.`,
    },
    {
      front: `${topic} — signal / metric`,
      back: "What you measure or observe to know you are on track.",
    },
    {
      front: `${topic} — prerequisite`,
      back: "What you should already understand before going deeper.",
    },
    {
      front: `${topic} — common mistake`,
      back: "A typical trap learners hit; know how to recognize and avoid it.",
    },
    {
      front: `${topic} — one-line workflow`,
      back: "Ordered steps from inputs → process → outputs for this lesson.",
    },
    {
      front: `${topic} — interview cue`,
      back: "Concise answer you could give in a technical conversation.",
    },
    {
      front: `${topic} — command / pattern`,
      back: "Reusable pattern, API, or structure worth memorizing.",
    },
    {
      front: `${topic} — review trigger`,
      back: "When to revisit this lesson during a real project.",
    },
  ];
}

export function getLessonEnrichment(
  lessonTitle: string,
  courseTitle: string
): LessonEnrichment {
  return {
    summary: `“${lessonTitle}” anchors practical skills inside ${courseTitle}: definitions, workflows, and checks you can reuse on the job.`,
    quiz: fiveQuiz(lessonTitle, courseTitle),
    flashcards: eightFlashcards(lessonTitle, courseTitle),
  };
}
