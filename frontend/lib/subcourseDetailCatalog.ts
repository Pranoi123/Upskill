import { DOMAIN_CATALOG } from "@/components/dashboard/domainCatalog";
import { getVideoLessonsForSlug, VIDEO_LESSONS_BY_SLUG } from "@/lib/subcourseVideoLessonsCatalog";

export type SubcourseSession = {
  id: string;
  title: string;
  order: number;
};

export type SubcourseDetailRecord = {
  slug: string;
  title: string;
  description: string;
  domainTitle: string;
  domainId: string;
  skillColor: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  enrollmentCount: number;
  durationMins: number;
  whatYoullLearn: string[];
  sessions: SubcourseSession[];
};

const SLUG_META: Record<
  string,
  {
    description: string;
    difficulty: SubcourseDetailRecord["difficulty"];
    whatYoullLearn: string[];
    enrollmentCount: number;
  }
> = {
  "python-for-ai": {
    description:
      "Build a Python foundation tailored for AI workflows: core syntax, data structures, and libraries you will reuse in ML projects.",
    difficulty: "Beginner",
    enrollmentCount: 18420,
    whatYoullLearn: [
      "Python fundamentals for ML scripting",
      "Working with arrays and tabular data ergonomically",
      "How lessons connect to NumPy, Pandas, and neural nets",
    ],
  },
  "ml-fundamentals": {
    description:
      "Understand supervised learning, regression vs classification, and how models are trained and evaluated.",
    difficulty: "Beginner",
    enrollmentCount: 22105,
    whatYoullLearn: [
      "Framing problems as supervised learning tasks",
      "Training intuition without hand-waving the math",
      "Evaluation metrics that match business questions",
    ],
  },
  "deep-learning": {
    description:
      "Go from dense layers to convolutions and sequence models with a practical mental model for modern architectures.",
    difficulty: "Intermediate",
    enrollmentCount: 15390,
    whatYoullLearn: [
      "Forward passes, activations, and capacity",
      "CNN building blocks for spatial data",
      "Transformers at a practitioner level",
    ],
  },
  "llms-prompt-engineering": {
    description:
      "Learn how LLMs behave under the hood at a high level, then apply prompting and RAG patterns responsibly.",
    difficulty: "Intermediate",
    enrollmentCount: 19822,
    whatYoullLearn: [
      "Prompt patterns that improve reliability",
      "Retrieval-augmented generation trade-offs",
      "Agent-style task decomposition",
    ],
  },
  "aws-core": {
    description:
      "Navigate AWS core services: accounts, IAM concepts, compute, storage, and foundational networking.",
    difficulty: "Beginner",
    enrollmentCount: 26540,
    whatYoullLearn: [
      "How AWS primitives map to app architecture",
      "Storage and networking choices that scale",
      "Operational guardrails for new accounts",
    ],
  },
  serverless: {
    description:
      "Design event-driven systems with Lambda, API Gateway, and supporting services for production workloads.",
    difficulty: "Intermediate",
    enrollmentCount: 14208,
    whatYoullLearn: [
      "Function boundaries and cold-start awareness",
      "API patterns for serverless backends",
      "Architecture sketches you can defend in review",
    ],
  },
  "docker-kubernetes": {
    description:
      "Package applications with Docker and orchestrate them with Kubernetes primitives you will see in real clusters.",
    difficulty: "Intermediate",
    enrollmentCount: 17650,
    whatYoullLearn: [
      "Images, layers, and reproducible builds",
      "Pods, services, and rollout basics",
      "Compose vs cluster trade-offs",
    ],
  },
  cicd: {
    description:
      "Automate delivery with CI/CD pipelines, infrastructure as code, and GitOps-style workflows.",
    difficulty: "Intermediate",
    enrollmentCount: 13190,
    whatYoullLearn: [
      "Pipeline stages that catch issues early",
      "Terraform-style thinking for environments",
      "Operational metrics for releases",
    ],
  },
  "security-fundamentals": {
    description:
      "Security mindset, cryptography building blocks, network defenses, and layered protection strategies.",
    difficulty: "Beginner",
    enrollmentCount: 11200,
    whatYoullLearn: [
      "Threat modeling in plain language",
      "Crypto primitives and common misuse",
      "Defense-in-depth patterns",
    ],
  },
  "ethical-hacking": {
    description:
      "Ethical hacking methodology: reconnaissance, scanning, and controlled exploitation in lab-safe framing.",
    difficulty: "Intermediate",
    enrollmentCount: 9870,
    whatYoullLearn: [
      "Structured pen-test phases",
      "Scanning outputs you can interpret",
      "Exploitation concepts without reckless shortcuts",
    ],
  },
  "web-security": {
    description:
      "OWASP-oriented web security: injection, XSS, and secure coding habits for modern applications.",
    difficulty: "Intermediate",
    enrollmentCount: 12950,
    whatYoullLearn: [
      "Mapping OWASP risks to code paths",
      "Validation and encoding strategies",
      "Secure SDLC checkpoints",
    ],
  },
  "soc-operations": {
    description:
      "SOC workflows: log pipelines, SIEM queries, hunting loops, and incident response collaboration.",
    difficulty: "Intermediate",
    enrollmentCount: 8640,
    whatYoullLearn: [
      "What a SOC analyst optimizes for",
      "Detection engineering basics",
      "IR timelines and communication",
    ],
  },
  "sql-analytics": {
    description:
      "SQL for analytics workloads: joins, aggregates, windows, and tuning intuition for reporting pipelines.",
    difficulty: "Beginner",
    enrollmentCount: 20110,
    whatYoullLearn: [
      "Relational modeling for analysis",
      "Join patterns that avoid accidental fan-out",
      "Window functions for ranking and trends",
    ],
  },
  "python-data-analysis": {
    description:
      "Analyze datasets with Pandas: cleaning, transformations, and exploratory analysis you can repeat.",
    difficulty: "Beginner",
    enrollmentCount: 16720,
    whatYoullLearn: [
      "Tabular operations at scale",
      "Cleaning strategies that preserve meaning",
      "EDA checkpoints before modeling",
    ],
  },
  "data-visualization": {
    description:
      "Visualization principles and tooling patterns for dashboards that communicate decisions clearly.",
    difficulty: "Beginner",
    enrollmentCount: 11880,
    whatYoullLearn: [
      "Choosing chart types for the question",
      "Dashboard layout and accessibility",
      "Storytelling with data",
    ],
  },
  "business-intelligence": {
    description:
      "BI strategy: warehousing concepts, ETL trade-offs, and KPI design aligned to stakeholders.",
    difficulty: "Intermediate",
    enrollmentCount: 9420,
    whatYoullLearn: [
      "Dimensional modeling intuition",
      "ETL vs ELT when to pick which",
      "KPI trees that survive scrutiny",
    ],
  },
};

function titleFromSlug(slug: string): string {
  const forDomain = DOMAIN_CATALOG.flatMap((d) => d.subcourses).find((s) => s.slug === slug);
  if (forDomain) return forDomain.title;
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function domainForSlug(slug: string): { domainTitle: string; domainId: string; skillColor: string } | null {
  for (const d of DOMAIN_CATALOG) {
    if (d.subcourses.some((s) => s.slug === slug)) {
      return { domainTitle: d.title, domainId: d.id, skillColor: d.accent };
    }
  }
  return null;
}

function buildDetail(slug: string): SubcourseDetailRecord | null {
  const lessons = getVideoLessonsForSlug(slug);
  if (lessons.length === 0) return null;
  const meta = SLUG_META[slug];
  if (!meta) return null;
  const dom = domainForSlug(slug);
  if (!dom) return null;

  const durationMins = lessons.reduce((acc, l) => {
    const m = parseInt(l.durationLabel.replace(/\D/g, ""), 10);
    return acc + (Number.isFinite(m) ? m : 45);
  }, 0);

  const sessions: SubcourseSession[] = lessons.map((l, i) => ({
    id: l.id,
    title: l.title,
    order: i + 1,
  }));

  return {
    slug,
    title: titleFromSlug(slug),
    description: meta.description,
    domainTitle: dom.domainTitle,
    domainId: dom.domainId,
    skillColor: dom.skillColor,
    difficulty: meta.difficulty,
    enrollmentCount: meta.enrollmentCount,
    durationMins,
    whatYoullLearn: meta.whatYoullLearn,
    sessions,
  };
}

const CACHE: SubcourseDetailRecord[] = Object.keys(VIDEO_LESSONS_BY_SLUG)
  .map((slug) => buildDetail(slug))
  .filter((x): x is SubcourseDetailRecord => x !== null);

export function getSubcourseDetailBySlug(slug: string): SubcourseDetailRecord | null {
  return CACHE.find((c) => c.slug === slug) ?? null;
}

export function getAllSubcourseDetails(): SubcourseDetailRecord[] {
  return [...CACHE];
}
