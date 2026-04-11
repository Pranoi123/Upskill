/**
 * Generates compact TS for lesson enrichments.
 * node scripts/gen-lesson-enrichment.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const LESSONS = {
  "python-for-ai": ["Python Basics", "NumPy Essentials", "Pandas Workflow", "Neural Networks Intro"],
  "ml-fundamentals": ["What is ML", "Linear Regression", "Classification", "Model Evaluation"],
  "deep-learning": ["Neural Networks", "Backpropagation", "CNNs", "Transformers"],
  "llms-prompt-engineering": ["How LLMs Work", "Prompt Engineering", "RAG", "AI Agents"],
  "aws-core": ["AWS Fundamentals", "EC2", "S3 Storage", "VPC Networking"],
  serverless: ["Serverless Concepts", "Lambda", "API Gateway", "Architecture"],
  "docker-kubernetes": ["Docker Basics", "Kubernetes Intro", "Deploying K8s", "Docker Compose"],
  cicd: ["CI/CD Basics", "Terraform", "GitOps", "DevOps Flow"],
  "security-fundamentals": ["Security Intro", "Cryptography", "Network Security", "Defense Strategies"],
  "ethical-hacking": ["Pen Testing", "Recon", "Scanning", "Exploitation"],
  "web-security": ["OWASP", "SQL Injection", "XSS", "Secure Coding"],
  "soc-operations": ["SOC Intro", "SIEM", "Threat Hunting", "Incident Response"],
  "sql-analytics": ["SQL Basics", "Joins", "Window Functions", "Optimization"],
  "python-data-analysis": ["Pandas", "Data Cleaning", "EDA", "Case Study"],
  "data-visualization": ["Visualization Principles", "Tableau", "Power BI", "Storytelling"],
  "business-intelligence": ["BI Concepts", "Warehousing", "ETL", "KPI Strategy"],
};

function esc(s) {
  return s.replace(/\\/g, "\\\\").replace(/`/g, "\\`");
}

function opts(arr) {
  return `[${arr.map((x) => `\`${esc(x)}\` as const`).join(", ")}] as const`;
}

function qBlock(topic, courseLabel) {
  const o1 = opts([
    `Apply the ideas from “${topic}” to a small realistic task`,
    "Treat the video as unrelated background noise",
    "Skip practice because watching equals mastery",
    "Ignore how this lesson connects to the next",
  ]);
  const o2 = opts([
    `Explain the core steps of “${topic}” for a peer in one minute`,
    "Recite timestamps from memory only",
    "Avoid writing anything down",
    "Assume every project matches the demo exactly",
  ]);
  const o3 = opts([
    `Recall key steps, then redo one micro-exercise from the lesson`,
    "Immediately start unrelated advanced topics",
    "Delete notes to test memory once",
    "Avoid revisiting for several weeks",
  ]);
  const o4 = opts([
    `Inputs, constraints, and the definition of “done”`,
    "Only the brand colors of the UI",
    "Whether the instructor wore a headset",
    "The number of likes on the video",
  ]);

  return `{
      summary: \`${esc(`This lesson follows the fixed “${topic}” video in ${courseLabel}: learn the workflow, vocabulary, and checks tied to that exact segment.`)}\`,
      quiz: [
        { id: "q1", question: \`${esc(`Which statement best matches the focus of “${topic}” in this course?`)}\`, options: ${o1}, correctIndex: 0 },
        { id: "q2", question: \`${esc(`Before leaving “${topic}”, what should you be able to do?`)}\`, options: ${o2}, correctIndex: 0 },
        { id: "q3", question: \`${esc(`What is the best review move right after “${topic}”?`)}\`, options: ${o3}, correctIndex: 0 },
        { id: "q4", question: \`${esc(`In “${topic}”, what should you clarify when applying it at work?`)}\`, options: ${o4}, correctIndex: 0 },
      ],
      flashcards: [
        { front: \`${esc(`${topic} — what this video covers`)}\`, back: \`${esc(`The specific skills and vocabulary introduced in the “${topic}” segment of ${courseLabel}.`)}\` },
        { front: \`${esc(`${topic} — hands-on checkpoint`)}\`, back: \`${esc(`A tiny task you can repeat to prove you understood the segment—not generic study advice.`)}\` },
        { front: \`${esc(`${topic} — link forward`)}\`, back: \`${esc(`How this segment sets up the next lesson in the same learning path.`)}\` },
        { front: \`${esc(`${topic} — common confusion`)}\`, back: \`${esc(`A mistake learners make when copying demos without adapting constraints.`)}\` },
      ],
    }`;
}

let out = `import type { LessonEnrichment } from "./subcourseLessonEnrichment";\n\n`;
out += `/** Fixed per video lesson: 4 MCQs + 4 flashcards keyed to each catalog lesson. */\n`;
out += `export const ENRICHMENT_BY_SLUG_LESSON: Record<string, LessonEnrichment> = {\n`;

for (const [slug, titles] of Object.entries(LESSONS)) {
  const courseLabel = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  titles.forEach((title, i) => {
    const lid = `l${i + 1}`;
    const key = `${slug}::${lid}`;
    out += `  ${JSON.stringify(key)}: ${qBlock(title, courseLabel)},\n`;
  });
}

out += `};\n`;

const target = path.join(__dirname, "..", "lib", "subcourseLessonEnrichmentMap.generated.ts");
fs.writeFileSync(target, out);
console.log("Wrote", target, "bytes", fs.statSync(target).size);
