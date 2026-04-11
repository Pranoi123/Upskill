import type { LessonEnrichment } from "./subcourseLessonEnrichment";

/** Fixed per video lesson: 4 MCQs + 4 flashcards keyed to each catalog lesson. */
export const ENRICHMENT_BY_SLUG_LESSON: Record<string, LessonEnrichment> = {
  "python-for-ai::l1": {
      summary: `This lesson follows the fixed “Python Basics” video in Python For Ai: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Python Basics” in this course?`, options: [`Apply the ideas from “Python Basics” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Python Basics”, what should you be able to do?`, options: [`Explain the core steps of “Python Basics” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Python Basics”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Python Basics”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Python Basics — what this video covers`, back: `The specific skills and vocabulary introduced in the “Python Basics” segment of Python For Ai.` },
        { front: `Python Basics — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Python Basics — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Python Basics — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-for-ai::l2": {
      summary: `This lesson follows the fixed “NumPy Essentials” video in Python For Ai: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “NumPy Essentials” in this course?`, options: [`Apply the ideas from “NumPy Essentials” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “NumPy Essentials”, what should you be able to do?`, options: [`Explain the core steps of “NumPy Essentials” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “NumPy Essentials”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “NumPy Essentials”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `NumPy Essentials — what this video covers`, back: `The specific skills and vocabulary introduced in the “NumPy Essentials” segment of Python For Ai.` },
        { front: `NumPy Essentials — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `NumPy Essentials — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `NumPy Essentials — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-for-ai::l3": {
      summary: `This lesson follows the fixed “Pandas Workflow” video in Python For Ai: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Pandas Workflow” in this course?`, options: [`Apply the ideas from “Pandas Workflow” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Pandas Workflow”, what should you be able to do?`, options: [`Explain the core steps of “Pandas Workflow” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Pandas Workflow”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Pandas Workflow”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Pandas Workflow — what this video covers`, back: `The specific skills and vocabulary introduced in the “Pandas Workflow” segment of Python For Ai.` },
        { front: `Pandas Workflow — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Pandas Workflow — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Pandas Workflow — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-for-ai::l4": {
      summary: `This lesson follows the fixed “Neural Networks Intro” video in Python For Ai: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Neural Networks Intro” in this course?`, options: [`Apply the ideas from “Neural Networks Intro” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Neural Networks Intro”, what should you be able to do?`, options: [`Explain the core steps of “Neural Networks Intro” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Neural Networks Intro”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Neural Networks Intro”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Neural Networks Intro — what this video covers`, back: `The specific skills and vocabulary introduced in the “Neural Networks Intro” segment of Python For Ai.` },
        { front: `Neural Networks Intro — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Neural Networks Intro — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Neural Networks Intro — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ml-fundamentals::l1": {
      summary: `This lesson follows the fixed “What is ML” video in Ml Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “What is ML” in this course?`, options: [`Apply the ideas from “What is ML” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “What is ML”, what should you be able to do?`, options: [`Explain the core steps of “What is ML” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “What is ML”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “What is ML”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `What is ML — what this video covers`, back: `The specific skills and vocabulary introduced in the “What is ML” segment of Ml Fundamentals.` },
        { front: `What is ML — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `What is ML — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `What is ML — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ml-fundamentals::l2": {
      summary: `This lesson follows the fixed “Linear Regression” video in Ml Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Linear Regression” in this course?`, options: [`Apply the ideas from “Linear Regression” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Linear Regression”, what should you be able to do?`, options: [`Explain the core steps of “Linear Regression” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Linear Regression”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Linear Regression”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Linear Regression — what this video covers`, back: `The specific skills and vocabulary introduced in the “Linear Regression” segment of Ml Fundamentals.` },
        { front: `Linear Regression — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Linear Regression — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Linear Regression — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ml-fundamentals::l3": {
      summary: `This lesson follows the fixed “Classification” video in Ml Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Classification” in this course?`, options: [`Apply the ideas from “Classification” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Classification”, what should you be able to do?`, options: [`Explain the core steps of “Classification” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Classification”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Classification”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Classification — what this video covers`, back: `The specific skills and vocabulary introduced in the “Classification” segment of Ml Fundamentals.` },
        { front: `Classification — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Classification — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Classification — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ml-fundamentals::l4": {
      summary: `This lesson follows the fixed “Model Evaluation” video in Ml Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Model Evaluation” in this course?`, options: [`Apply the ideas from “Model Evaluation” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Model Evaluation”, what should you be able to do?`, options: [`Explain the core steps of “Model Evaluation” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Model Evaluation”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Model Evaluation”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Model Evaluation — what this video covers`, back: `The specific skills and vocabulary introduced in the “Model Evaluation” segment of Ml Fundamentals.` },
        { front: `Model Evaluation — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Model Evaluation — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Model Evaluation — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "deep-learning::l1": {
      summary: `This lesson follows the fixed “Neural Networks” video in Deep Learning: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Neural Networks” in this course?`, options: [`Apply the ideas from “Neural Networks” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Neural Networks”, what should you be able to do?`, options: [`Explain the core steps of “Neural Networks” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Neural Networks”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Neural Networks”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Neural Networks — what this video covers`, back: `The specific skills and vocabulary introduced in the “Neural Networks” segment of Deep Learning.` },
        { front: `Neural Networks — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Neural Networks — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Neural Networks — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "deep-learning::l2": {
      summary: `This lesson follows the fixed “Backpropagation” video in Deep Learning: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Backpropagation” in this course?`, options: [`Apply the ideas from “Backpropagation” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Backpropagation”, what should you be able to do?`, options: [`Explain the core steps of “Backpropagation” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Backpropagation”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Backpropagation”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Backpropagation — what this video covers`, back: `The specific skills and vocabulary introduced in the “Backpropagation” segment of Deep Learning.` },
        { front: `Backpropagation — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Backpropagation — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Backpropagation — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "deep-learning::l3": {
      summary: `This lesson follows the fixed “CNNs” video in Deep Learning: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “CNNs” in this course?`, options: [`Apply the ideas from “CNNs” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “CNNs”, what should you be able to do?`, options: [`Explain the core steps of “CNNs” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “CNNs”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “CNNs”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `CNNs — what this video covers`, back: `The specific skills and vocabulary introduced in the “CNNs” segment of Deep Learning.` },
        { front: `CNNs — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `CNNs — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `CNNs — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "deep-learning::l4": {
      summary: `This lesson follows the fixed “Transformers” video in Deep Learning: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Transformers” in this course?`, options: [`Apply the ideas from “Transformers” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Transformers”, what should you be able to do?`, options: [`Explain the core steps of “Transformers” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Transformers”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Transformers”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Transformers — what this video covers`, back: `The specific skills and vocabulary introduced in the “Transformers” segment of Deep Learning.` },
        { front: `Transformers — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Transformers — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Transformers — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "llms-prompt-engineering::l1": {
      summary: `This lesson follows the fixed “How LLMs Work” video in Llms Prompt Engineering: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “How LLMs Work” in this course?`, options: [`Apply the ideas from “How LLMs Work” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “How LLMs Work”, what should you be able to do?`, options: [`Explain the core steps of “How LLMs Work” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “How LLMs Work”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “How LLMs Work”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `How LLMs Work — what this video covers`, back: `The specific skills and vocabulary introduced in the “How LLMs Work” segment of Llms Prompt Engineering.` },
        { front: `How LLMs Work — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `How LLMs Work — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `How LLMs Work — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "llms-prompt-engineering::l2": {
      summary: `This lesson follows the fixed “Prompt Engineering” video in Llms Prompt Engineering: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Prompt Engineering” in this course?`, options: [`Apply the ideas from “Prompt Engineering” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Prompt Engineering”, what should you be able to do?`, options: [`Explain the core steps of “Prompt Engineering” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Prompt Engineering”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Prompt Engineering”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Prompt Engineering — what this video covers`, back: `The specific skills and vocabulary introduced in the “Prompt Engineering” segment of Llms Prompt Engineering.` },
        { front: `Prompt Engineering — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Prompt Engineering — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Prompt Engineering — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "llms-prompt-engineering::l3": {
      summary: `This lesson follows the fixed “RAG” video in Llms Prompt Engineering: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “RAG” in this course?`, options: [`Apply the ideas from “RAG” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “RAG”, what should you be able to do?`, options: [`Explain the core steps of “RAG” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “RAG”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “RAG”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `RAG — what this video covers`, back: `The specific skills and vocabulary introduced in the “RAG” segment of Llms Prompt Engineering.` },
        { front: `RAG — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `RAG — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `RAG — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "llms-prompt-engineering::l4": {
      summary: `This lesson follows the fixed “AI Agents” video in Llms Prompt Engineering: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “AI Agents” in this course?`, options: [`Apply the ideas from “AI Agents” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “AI Agents”, what should you be able to do?`, options: [`Explain the core steps of “AI Agents” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “AI Agents”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “AI Agents”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `AI Agents — what this video covers`, back: `The specific skills and vocabulary introduced in the “AI Agents” segment of Llms Prompt Engineering.` },
        { front: `AI Agents — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `AI Agents — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `AI Agents — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "aws-core::l1": {
      summary: `This lesson follows the fixed “AWS Fundamentals” video in Aws Core: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “AWS Fundamentals” in this course?`, options: [`Apply the ideas from “AWS Fundamentals” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “AWS Fundamentals”, what should you be able to do?`, options: [`Explain the core steps of “AWS Fundamentals” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “AWS Fundamentals”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “AWS Fundamentals”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `AWS Fundamentals — what this video covers`, back: `The specific skills and vocabulary introduced in the “AWS Fundamentals” segment of Aws Core.` },
        { front: `AWS Fundamentals — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `AWS Fundamentals — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `AWS Fundamentals — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "aws-core::l2": {
      summary: `This lesson follows the fixed “EC2” video in Aws Core: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “EC2” in this course?`, options: [`Apply the ideas from “EC2” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “EC2”, what should you be able to do?`, options: [`Explain the core steps of “EC2” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “EC2”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “EC2”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `EC2 — what this video covers`, back: `The specific skills and vocabulary introduced in the “EC2” segment of Aws Core.` },
        { front: `EC2 — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `EC2 — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `EC2 — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "aws-core::l3": {
      summary: `This lesson follows the fixed “S3 Storage” video in Aws Core: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “S3 Storage” in this course?`, options: [`Apply the ideas from “S3 Storage” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “S3 Storage”, what should you be able to do?`, options: [`Explain the core steps of “S3 Storage” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “S3 Storage”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “S3 Storage”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `S3 Storage — what this video covers`, back: `The specific skills and vocabulary introduced in the “S3 Storage” segment of Aws Core.` },
        { front: `S3 Storage — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `S3 Storage — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `S3 Storage — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "aws-core::l4": {
      summary: `This lesson follows the fixed “VPC Networking” video in Aws Core: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “VPC Networking” in this course?`, options: [`Apply the ideas from “VPC Networking” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “VPC Networking”, what should you be able to do?`, options: [`Explain the core steps of “VPC Networking” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “VPC Networking”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “VPC Networking”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `VPC Networking — what this video covers`, back: `The specific skills and vocabulary introduced in the “VPC Networking” segment of Aws Core.` },
        { front: `VPC Networking — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `VPC Networking — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `VPC Networking — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "serverless::l1": {
      summary: `This lesson follows the fixed “Serverless Concepts” video in Serverless: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Serverless Concepts” in this course?`, options: [`Apply the ideas from “Serverless Concepts” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Serverless Concepts”, what should you be able to do?`, options: [`Explain the core steps of “Serverless Concepts” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Serverless Concepts”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Serverless Concepts”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Serverless Concepts — what this video covers`, back: `The specific skills and vocabulary introduced in the “Serverless Concepts” segment of Serverless.` },
        { front: `Serverless Concepts — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Serverless Concepts — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Serverless Concepts — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "serverless::l2": {
      summary: `This lesson follows the fixed “Lambda” video in Serverless: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Lambda” in this course?`, options: [`Apply the ideas from “Lambda” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Lambda”, what should you be able to do?`, options: [`Explain the core steps of “Lambda” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Lambda”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Lambda”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Lambda — what this video covers`, back: `The specific skills and vocabulary introduced in the “Lambda” segment of Serverless.` },
        { front: `Lambda — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Lambda — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Lambda — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "serverless::l3": {
      summary: `This lesson follows the fixed “API Gateway” video in Serverless: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “API Gateway” in this course?`, options: [`Apply the ideas from “API Gateway” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “API Gateway”, what should you be able to do?`, options: [`Explain the core steps of “API Gateway” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “API Gateway”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “API Gateway”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `API Gateway — what this video covers`, back: `The specific skills and vocabulary introduced in the “API Gateway” segment of Serverless.` },
        { front: `API Gateway — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `API Gateway — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `API Gateway — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "serverless::l4": {
      summary: `This lesson follows the fixed “Architecture” video in Serverless: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Architecture” in this course?`, options: [`Apply the ideas from “Architecture” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Architecture”, what should you be able to do?`, options: [`Explain the core steps of “Architecture” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Architecture”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Architecture”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Architecture — what this video covers`, back: `The specific skills and vocabulary introduced in the “Architecture” segment of Serverless.` },
        { front: `Architecture — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Architecture — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Architecture — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "docker-kubernetes::l1": {
      summary: `This lesson follows the fixed “Docker Basics” video in Docker Kubernetes: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Docker Basics” in this course?`, options: [`Apply the ideas from “Docker Basics” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Docker Basics”, what should you be able to do?`, options: [`Explain the core steps of “Docker Basics” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Docker Basics”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Docker Basics”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Docker Basics — what this video covers`, back: `The specific skills and vocabulary introduced in the “Docker Basics” segment of Docker Kubernetes.` },
        { front: `Docker Basics — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Docker Basics — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Docker Basics — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "docker-kubernetes::l2": {
      summary: `This lesson follows the fixed “Kubernetes Intro” video in Docker Kubernetes: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Kubernetes Intro” in this course?`, options: [`Apply the ideas from “Kubernetes Intro” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Kubernetes Intro”, what should you be able to do?`, options: [`Explain the core steps of “Kubernetes Intro” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Kubernetes Intro”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Kubernetes Intro”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Kubernetes Intro — what this video covers`, back: `The specific skills and vocabulary introduced in the “Kubernetes Intro” segment of Docker Kubernetes.` },
        { front: `Kubernetes Intro — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Kubernetes Intro — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Kubernetes Intro — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "docker-kubernetes::l3": {
      summary: `This lesson follows the fixed “Deploying K8s” video in Docker Kubernetes: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Deploying K8s” in this course?`, options: [`Apply the ideas from “Deploying K8s” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Deploying K8s”, what should you be able to do?`, options: [`Explain the core steps of “Deploying K8s” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Deploying K8s”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Deploying K8s”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Deploying K8s — what this video covers`, back: `The specific skills and vocabulary introduced in the “Deploying K8s” segment of Docker Kubernetes.` },
        { front: `Deploying K8s — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Deploying K8s — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Deploying K8s — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "docker-kubernetes::l4": {
      summary: `This lesson follows the fixed “Docker Compose” video in Docker Kubernetes: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Docker Compose” in this course?`, options: [`Apply the ideas from “Docker Compose” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Docker Compose”, what should you be able to do?`, options: [`Explain the core steps of “Docker Compose” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Docker Compose”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Docker Compose”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Docker Compose — what this video covers`, back: `The specific skills and vocabulary introduced in the “Docker Compose” segment of Docker Kubernetes.` },
        { front: `Docker Compose — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Docker Compose — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Docker Compose — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "cicd::l1": {
      summary: `This lesson follows the fixed “CI/CD Basics” video in Cicd: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “CI/CD Basics” in this course?`, options: [`Apply the ideas from “CI/CD Basics” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “CI/CD Basics”, what should you be able to do?`, options: [`Explain the core steps of “CI/CD Basics” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “CI/CD Basics”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “CI/CD Basics”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `CI/CD Basics — what this video covers`, back: `The specific skills and vocabulary introduced in the “CI/CD Basics” segment of Cicd.` },
        { front: `CI/CD Basics — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `CI/CD Basics — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `CI/CD Basics — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "cicd::l2": {
      summary: `This lesson follows the fixed “Terraform” video in Cicd: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Terraform” in this course?`, options: [`Apply the ideas from “Terraform” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Terraform”, what should you be able to do?`, options: [`Explain the core steps of “Terraform” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Terraform”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Terraform”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Terraform — what this video covers`, back: `The specific skills and vocabulary introduced in the “Terraform” segment of Cicd.` },
        { front: `Terraform — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Terraform — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Terraform — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "cicd::l3": {
      summary: `This lesson follows the fixed “GitOps” video in Cicd: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “GitOps” in this course?`, options: [`Apply the ideas from “GitOps” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “GitOps”, what should you be able to do?`, options: [`Explain the core steps of “GitOps” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “GitOps”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “GitOps”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `GitOps — what this video covers`, back: `The specific skills and vocabulary introduced in the “GitOps” segment of Cicd.` },
        { front: `GitOps — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `GitOps — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `GitOps — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "cicd::l4": {
      summary: `This lesson follows the fixed “DevOps Flow” video in Cicd: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “DevOps Flow” in this course?`, options: [`Apply the ideas from “DevOps Flow” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “DevOps Flow”, what should you be able to do?`, options: [`Explain the core steps of “DevOps Flow” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “DevOps Flow”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “DevOps Flow”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `DevOps Flow — what this video covers`, back: `The specific skills and vocabulary introduced in the “DevOps Flow” segment of Cicd.` },
        { front: `DevOps Flow — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `DevOps Flow — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `DevOps Flow — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "security-fundamentals::l1": {
      summary: `This lesson follows the fixed “Security Intro” video in Security Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Security Intro” in this course?`, options: [`Apply the ideas from “Security Intro” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Security Intro”, what should you be able to do?`, options: [`Explain the core steps of “Security Intro” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Security Intro”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Security Intro”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Security Intro — what this video covers`, back: `The specific skills and vocabulary introduced in the “Security Intro” segment of Security Fundamentals.` },
        { front: `Security Intro — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Security Intro — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Security Intro — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "security-fundamentals::l2": {
      summary: `This lesson follows the fixed “Cryptography” video in Security Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Cryptography” in this course?`, options: [`Apply the ideas from “Cryptography” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Cryptography”, what should you be able to do?`, options: [`Explain the core steps of “Cryptography” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Cryptography”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Cryptography”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Cryptography — what this video covers`, back: `The specific skills and vocabulary introduced in the “Cryptography” segment of Security Fundamentals.` },
        { front: `Cryptography — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Cryptography — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Cryptography — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "security-fundamentals::l3": {
      summary: `This lesson follows the fixed “Network Security” video in Security Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Network Security” in this course?`, options: [`Apply the ideas from “Network Security” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Network Security”, what should you be able to do?`, options: [`Explain the core steps of “Network Security” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Network Security”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Network Security”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Network Security — what this video covers`, back: `The specific skills and vocabulary introduced in the “Network Security” segment of Security Fundamentals.` },
        { front: `Network Security — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Network Security — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Network Security — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "security-fundamentals::l4": {
      summary: `This lesson follows the fixed “Defense Strategies” video in Security Fundamentals: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Defense Strategies” in this course?`, options: [`Apply the ideas from “Defense Strategies” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Defense Strategies”, what should you be able to do?`, options: [`Explain the core steps of “Defense Strategies” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Defense Strategies”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Defense Strategies”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Defense Strategies — what this video covers`, back: `The specific skills and vocabulary introduced in the “Defense Strategies” segment of Security Fundamentals.` },
        { front: `Defense Strategies — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Defense Strategies — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Defense Strategies — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ethical-hacking::l1": {
      summary: `This lesson follows the fixed “Pen Testing” video in Ethical Hacking: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Pen Testing” in this course?`, options: [`Apply the ideas from “Pen Testing” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Pen Testing”, what should you be able to do?`, options: [`Explain the core steps of “Pen Testing” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Pen Testing”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Pen Testing”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Pen Testing — what this video covers`, back: `The specific skills and vocabulary introduced in the “Pen Testing” segment of Ethical Hacking.` },
        { front: `Pen Testing — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Pen Testing — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Pen Testing — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ethical-hacking::l2": {
      summary: `This lesson follows the fixed “Recon” video in Ethical Hacking: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Recon” in this course?`, options: [`Apply the ideas from “Recon” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Recon”, what should you be able to do?`, options: [`Explain the core steps of “Recon” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Recon”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Recon”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Recon — what this video covers`, back: `The specific skills and vocabulary introduced in the “Recon” segment of Ethical Hacking.` },
        { front: `Recon — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Recon — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Recon — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ethical-hacking::l3": {
      summary: `This lesson follows the fixed “Scanning” video in Ethical Hacking: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Scanning” in this course?`, options: [`Apply the ideas from “Scanning” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Scanning”, what should you be able to do?`, options: [`Explain the core steps of “Scanning” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Scanning”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Scanning”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Scanning — what this video covers`, back: `The specific skills and vocabulary introduced in the “Scanning” segment of Ethical Hacking.` },
        { front: `Scanning — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Scanning — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Scanning — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "ethical-hacking::l4": {
      summary: `This lesson follows the fixed “Exploitation” video in Ethical Hacking: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Exploitation” in this course?`, options: [`Apply the ideas from “Exploitation” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Exploitation”, what should you be able to do?`, options: [`Explain the core steps of “Exploitation” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Exploitation”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Exploitation”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Exploitation — what this video covers`, back: `The specific skills and vocabulary introduced in the “Exploitation” segment of Ethical Hacking.` },
        { front: `Exploitation — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Exploitation — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Exploitation — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "web-security::l1": {
      summary: `This lesson follows the fixed “OWASP” video in Web Security: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “OWASP” in this course?`, options: [`Apply the ideas from “OWASP” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “OWASP”, what should you be able to do?`, options: [`Explain the core steps of “OWASP” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “OWASP”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “OWASP”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `OWASP — what this video covers`, back: `The specific skills and vocabulary introduced in the “OWASP” segment of Web Security.` },
        { front: `OWASP — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `OWASP — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `OWASP — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "web-security::l2": {
      summary: `This lesson follows the fixed “SQL Injection” video in Web Security: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “SQL Injection” in this course?`, options: [`Apply the ideas from “SQL Injection” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “SQL Injection”, what should you be able to do?`, options: [`Explain the core steps of “SQL Injection” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “SQL Injection”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “SQL Injection”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `SQL Injection — what this video covers`, back: `The specific skills and vocabulary introduced in the “SQL Injection” segment of Web Security.` },
        { front: `SQL Injection — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `SQL Injection — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `SQL Injection — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "web-security::l3": {
      summary: `This lesson follows the fixed “XSS” video in Web Security: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “XSS” in this course?`, options: [`Apply the ideas from “XSS” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “XSS”, what should you be able to do?`, options: [`Explain the core steps of “XSS” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “XSS”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “XSS”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `XSS — what this video covers`, back: `The specific skills and vocabulary introduced in the “XSS” segment of Web Security.` },
        { front: `XSS — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `XSS — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `XSS — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "web-security::l4": {
      summary: `This lesson follows the fixed “Secure Coding” video in Web Security: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Secure Coding” in this course?`, options: [`Apply the ideas from “Secure Coding” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Secure Coding”, what should you be able to do?`, options: [`Explain the core steps of “Secure Coding” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Secure Coding”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Secure Coding”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Secure Coding — what this video covers`, back: `The specific skills and vocabulary introduced in the “Secure Coding” segment of Web Security.` },
        { front: `Secure Coding — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Secure Coding — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Secure Coding — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "soc-operations::l1": {
      summary: `This lesson follows the fixed “SOC Intro” video in Soc Operations: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “SOC Intro” in this course?`, options: [`Apply the ideas from “SOC Intro” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “SOC Intro”, what should you be able to do?`, options: [`Explain the core steps of “SOC Intro” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “SOC Intro”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “SOC Intro”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `SOC Intro — what this video covers`, back: `The specific skills and vocabulary introduced in the “SOC Intro” segment of Soc Operations.` },
        { front: `SOC Intro — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `SOC Intro — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `SOC Intro — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "soc-operations::l2": {
      summary: `This lesson follows the fixed “SIEM” video in Soc Operations: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “SIEM” in this course?`, options: [`Apply the ideas from “SIEM” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “SIEM”, what should you be able to do?`, options: [`Explain the core steps of “SIEM” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “SIEM”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “SIEM”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `SIEM — what this video covers`, back: `The specific skills and vocabulary introduced in the “SIEM” segment of Soc Operations.` },
        { front: `SIEM — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `SIEM — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `SIEM — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "soc-operations::l3": {
      summary: `This lesson follows the fixed “Threat Hunting” video in Soc Operations: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Threat Hunting” in this course?`, options: [`Apply the ideas from “Threat Hunting” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Threat Hunting”, what should you be able to do?`, options: [`Explain the core steps of “Threat Hunting” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Threat Hunting”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Threat Hunting”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Threat Hunting — what this video covers`, back: `The specific skills and vocabulary introduced in the “Threat Hunting” segment of Soc Operations.` },
        { front: `Threat Hunting — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Threat Hunting — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Threat Hunting — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "soc-operations::l4": {
      summary: `This lesson follows the fixed “Incident Response” video in Soc Operations: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Incident Response” in this course?`, options: [`Apply the ideas from “Incident Response” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Incident Response”, what should you be able to do?`, options: [`Explain the core steps of “Incident Response” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Incident Response”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Incident Response”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Incident Response — what this video covers`, back: `The specific skills and vocabulary introduced in the “Incident Response” segment of Soc Operations.` },
        { front: `Incident Response — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Incident Response — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Incident Response — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "sql-analytics::l1": {
      summary: `This lesson follows the fixed “SQL Basics” video in Sql Analytics: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “SQL Basics” in this course?`, options: [`Apply the ideas from “SQL Basics” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “SQL Basics”, what should you be able to do?`, options: [`Explain the core steps of “SQL Basics” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “SQL Basics”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “SQL Basics”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `SQL Basics — what this video covers`, back: `The specific skills and vocabulary introduced in the “SQL Basics” segment of Sql Analytics.` },
        { front: `SQL Basics — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `SQL Basics — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `SQL Basics — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "sql-analytics::l2": {
      summary: `This lesson follows the fixed “Joins” video in Sql Analytics: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Joins” in this course?`, options: [`Apply the ideas from “Joins” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Joins”, what should you be able to do?`, options: [`Explain the core steps of “Joins” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Joins”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Joins”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Joins — what this video covers`, back: `The specific skills and vocabulary introduced in the “Joins” segment of Sql Analytics.` },
        { front: `Joins — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Joins — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Joins — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "sql-analytics::l3": {
      summary: `This lesson follows the fixed “Window Functions” video in Sql Analytics: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Window Functions” in this course?`, options: [`Apply the ideas from “Window Functions” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Window Functions”, what should you be able to do?`, options: [`Explain the core steps of “Window Functions” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Window Functions”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Window Functions”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Window Functions — what this video covers`, back: `The specific skills and vocabulary introduced in the “Window Functions” segment of Sql Analytics.` },
        { front: `Window Functions — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Window Functions — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Window Functions — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "sql-analytics::l4": {
      summary: `This lesson follows the fixed “Optimization” video in Sql Analytics: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Optimization” in this course?`, options: [`Apply the ideas from “Optimization” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Optimization”, what should you be able to do?`, options: [`Explain the core steps of “Optimization” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Optimization”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Optimization”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Optimization — what this video covers`, back: `The specific skills and vocabulary introduced in the “Optimization” segment of Sql Analytics.` },
        { front: `Optimization — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Optimization — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Optimization — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-data-analysis::l1": {
      summary: `This lesson follows the fixed “Pandas” video in Python Data Analysis: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Pandas” in this course?`, options: [`Apply the ideas from “Pandas” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Pandas”, what should you be able to do?`, options: [`Explain the core steps of “Pandas” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Pandas”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Pandas”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Pandas — what this video covers`, back: `The specific skills and vocabulary introduced in the “Pandas” segment of Python Data Analysis.` },
        { front: `Pandas — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Pandas — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Pandas — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-data-analysis::l2": {
      summary: `This lesson follows the fixed “Data Cleaning” video in Python Data Analysis: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Data Cleaning” in this course?`, options: [`Apply the ideas from “Data Cleaning” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Data Cleaning”, what should you be able to do?`, options: [`Explain the core steps of “Data Cleaning” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Data Cleaning”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Data Cleaning”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Data Cleaning — what this video covers`, back: `The specific skills and vocabulary introduced in the “Data Cleaning” segment of Python Data Analysis.` },
        { front: `Data Cleaning — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Data Cleaning — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Data Cleaning — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-data-analysis::l3": {
      summary: `This lesson follows the fixed “EDA” video in Python Data Analysis: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “EDA” in this course?`, options: [`Apply the ideas from “EDA” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “EDA”, what should you be able to do?`, options: [`Explain the core steps of “EDA” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “EDA”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “EDA”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `EDA — what this video covers`, back: `The specific skills and vocabulary introduced in the “EDA” segment of Python Data Analysis.` },
        { front: `EDA — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `EDA — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `EDA — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "python-data-analysis::l4": {
      summary: `This lesson follows the fixed “Case Study” video in Python Data Analysis: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Case Study” in this course?`, options: [`Apply the ideas from “Case Study” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Case Study”, what should you be able to do?`, options: [`Explain the core steps of “Case Study” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Case Study”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Case Study”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Case Study — what this video covers`, back: `The specific skills and vocabulary introduced in the “Case Study” segment of Python Data Analysis.` },
        { front: `Case Study — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Case Study — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Case Study — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "data-visualization::l1": {
      summary: `This lesson follows the fixed “Visualization Principles” video in Data Visualization: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Visualization Principles” in this course?`, options: [`Apply the ideas from “Visualization Principles” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Visualization Principles”, what should you be able to do?`, options: [`Explain the core steps of “Visualization Principles” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Visualization Principles”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Visualization Principles”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Visualization Principles — what this video covers`, back: `The specific skills and vocabulary introduced in the “Visualization Principles” segment of Data Visualization.` },
        { front: `Visualization Principles — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Visualization Principles — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Visualization Principles — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "data-visualization::l2": {
      summary: `This lesson follows the fixed “Tableau” video in Data Visualization: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Tableau” in this course?`, options: [`Apply the ideas from “Tableau” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Tableau”, what should you be able to do?`, options: [`Explain the core steps of “Tableau” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Tableau”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Tableau”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Tableau — what this video covers`, back: `The specific skills and vocabulary introduced in the “Tableau” segment of Data Visualization.` },
        { front: `Tableau — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Tableau — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Tableau — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "data-visualization::l3": {
      summary: `This lesson follows the fixed “Power BI” video in Data Visualization: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Power BI” in this course?`, options: [`Apply the ideas from “Power BI” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Power BI”, what should you be able to do?`, options: [`Explain the core steps of “Power BI” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Power BI”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Power BI”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Power BI — what this video covers`, back: `The specific skills and vocabulary introduced in the “Power BI” segment of Data Visualization.` },
        { front: `Power BI — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Power BI — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Power BI — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "data-visualization::l4": {
      summary: `This lesson follows the fixed “Storytelling” video in Data Visualization: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Storytelling” in this course?`, options: [`Apply the ideas from “Storytelling” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Storytelling”, what should you be able to do?`, options: [`Explain the core steps of “Storytelling” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Storytelling”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Storytelling”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Storytelling — what this video covers`, back: `The specific skills and vocabulary introduced in the “Storytelling” segment of Data Visualization.` },
        { front: `Storytelling — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Storytelling — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Storytelling — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "business-intelligence::l1": {
      summary: `This lesson follows the fixed “BI Concepts” video in Business Intelligence: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “BI Concepts” in this course?`, options: [`Apply the ideas from “BI Concepts” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “BI Concepts”, what should you be able to do?`, options: [`Explain the core steps of “BI Concepts” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “BI Concepts”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “BI Concepts”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `BI Concepts — what this video covers`, back: `The specific skills and vocabulary introduced in the “BI Concepts” segment of Business Intelligence.` },
        { front: `BI Concepts — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `BI Concepts — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `BI Concepts — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "business-intelligence::l2": {
      summary: `This lesson follows the fixed “Warehousing” video in Business Intelligence: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “Warehousing” in this course?`, options: [`Apply the ideas from “Warehousing” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “Warehousing”, what should you be able to do?`, options: [`Explain the core steps of “Warehousing” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “Warehousing”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “Warehousing”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `Warehousing — what this video covers`, back: `The specific skills and vocabulary introduced in the “Warehousing” segment of Business Intelligence.` },
        { front: `Warehousing — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `Warehousing — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `Warehousing — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "business-intelligence::l3": {
      summary: `This lesson follows the fixed “ETL” video in Business Intelligence: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “ETL” in this course?`, options: [`Apply the ideas from “ETL” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “ETL”, what should you be able to do?`, options: [`Explain the core steps of “ETL” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “ETL”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “ETL”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `ETL — what this video covers`, back: `The specific skills and vocabulary introduced in the “ETL” segment of Business Intelligence.` },
        { front: `ETL — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `ETL — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `ETL — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
  "business-intelligence::l4": {
      summary: `This lesson follows the fixed “KPI Strategy” video in Business Intelligence: learn the workflow, vocabulary, and checks tied to that exact segment.`,
      quiz: [
        { id: "q1", question: `Which statement best matches the focus of “KPI Strategy” in this course?`, options: [`Apply the ideas from “KPI Strategy” to a small realistic task` as const, `Treat the video as unrelated background noise` as const, `Skip practice because watching equals mastery` as const, `Ignore how this lesson connects to the next` as const] as const, correctIndex: 0 },
        { id: "q2", question: `Before leaving “KPI Strategy”, what should you be able to do?`, options: [`Explain the core steps of “KPI Strategy” for a peer in one minute` as const, `Recite timestamps from memory only` as const, `Avoid writing anything down` as const, `Assume every project matches the demo exactly` as const] as const, correctIndex: 0 },
        { id: "q3", question: `What is the best review move right after “KPI Strategy”?`, options: [`Recall key steps, then redo one micro-exercise from the lesson` as const, `Immediately start unrelated advanced topics` as const, `Delete notes to test memory once` as const, `Avoid revisiting for several weeks` as const] as const, correctIndex: 0 },
        { id: "q4", question: `In “KPI Strategy”, what should you clarify when applying it at work?`, options: [`Inputs, constraints, and the definition of “done”` as const, `Only the brand colors of the UI` as const, `Whether the instructor wore a headset` as const, `The number of likes on the video` as const] as const, correctIndex: 0 },
      ],
      flashcards: [
        { front: `KPI Strategy — what this video covers`, back: `The specific skills and vocabulary introduced in the “KPI Strategy” segment of Business Intelligence.` },
        { front: `KPI Strategy — hands-on checkpoint`, back: `A tiny task you can repeat to prove you understood the segment—not generic study advice.` },
        { front: `KPI Strategy — link forward`, back: `How this segment sets up the next lesson in the same learning path.` },
        { front: `KPI Strategy — common confusion`, back: `A mistake learners make when copying demos without adapting constraints.` },
      ],
    },
};
