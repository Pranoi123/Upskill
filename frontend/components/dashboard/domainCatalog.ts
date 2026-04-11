/**
 * Four learning domains and their subcourses (client-side catalog).
 */

export type DomainSubcourse = {
  slug: string;
  title: string;
  blurb: string;
  /** Optional hero thumb for sticky preview fallbacks */
  thumbnail?: string;
};

export type DomainCatalogEntry = {
  id: "aiml" | "cloud" | "data" | "cyber";
  title: string;
  subtitle: string;
  imageUrl: string;
  accent: string;
  subcourses: DomainSubcourse[];
};

export const DOMAIN_CATALOG: DomainCatalogEntry[] = [
  {
    id: "aiml",
    title: "AIML",
    subtitle: "Python, ML fundamentals, deep learning, and LLM workflows.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    accent: "#a855f7",
    subcourses: [
      {
        slug: "python-for-ai",
        title: "Python for AI",
        blurb: "Python stack for building ML-ready applications.",
      },
      {
        slug: "ml-fundamentals",
        title: "Machine Learning Fundamentals",
        blurb: "Core ML ideas, training loops, and evaluation.",
      },
      {
        slug: "deep-learning",
        title: "Deep Learning",
        blurb: "Neural nets, CNNs, and modern architectures.",
      },
      {
        slug: "llms-prompt-engineering",
        title: "LLMs & Prompt Engineering",
        blurb: "Prompting, RAG patterns, and agent-style workflows.",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    subtitle: "AWS, serverless, containers, and delivery automation.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80",
    accent: "#38bdf8",
    subcourses: [
      {
        slug: "aws-core",
        title: "AWS Core Services",
        blurb: "Compute, storage, and networking on AWS.",
      },
      {
        slug: "serverless",
        title: "Serverless on AWS",
        blurb: "Lambda, event-driven design, and APIs.",
      },
      {
        slug: "docker-kubernetes",
        title: "Docker & Kubernetes",
        blurb: "Containers, clusters, and deployments.",
      },
      {
        slug: "cicd",
        title: "CI/CD & GitOps",
        blurb: "Pipelines, IaC, and release safety.",
      },
    ],
  },
  {
    id: "data",
    title: "Data Analytics",
    subtitle: "SQL, Python analytics, visualization, and BI strategy.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    accent: "#34d399",
    subcourses: [
      {
        slug: "sql-analytics",
        title: "SQL for Analytics",
        blurb: "Querying, joins, and performance-minded SQL.",
      },
      {
        slug: "python-data-analysis",
        title: "Python Data Analysis",
        blurb: "Pandas workflows and exploratory analysis.",
      },
      {
        slug: "data-visualization",
        title: "Data Visualization",
        blurb: "Charts, dashboards, and storytelling.",
      },
      {
        slug: "business-intelligence",
        title: "Business Intelligence",
        blurb: "Warehousing, ETL, and KPI design.",
      },
    ],
  },
  {
    id: "cyber",
    title: "Cybersecurity",
    subtitle: "Defense fundamentals, offensive basics, app security, and SOC operations.",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
    accent: "#f472b6",
    subcourses: [
      {
        slug: "security-fundamentals",
        title: "Security Fundamentals",
        blurb: "Threat models, crypto building blocks, and defense.",
      },
      {
        slug: "ethical-hacking",
        title: "Ethical Hacking",
        blurb: "Recon, scanning, and controlled exploitation concepts.",
      },
      {
        slug: "web-security",
        title: "Web Application Security",
        blurb: "OWASP risks and secure coding habits.",
      },
      {
        slug: "soc-operations",
        title: "SOC Operations",
        blurb: "SIEM workflows, hunting, and incident response.",
      },
    ],
  },
];

export const CAREER_ROLE_OPTIONS = [
  "Backend Developer",
  "Frontend Developer",
  "AIML Engineer",
  "Data Analyst",
  "Security Analyst",
  "QA Tester",
  "Cloud Engineer",
] as const;

export type CareerRoleOption = (typeof CAREER_ROLE_OPTIONS)[number];

/** Maps career chip → domain id for auto-selection */
export const CAREER_ROLE_TO_DOMAIN_ID: Record<CareerRoleOption, DomainCatalogEntry["id"]> = {
  "Backend Developer": "cloud",
  "Frontend Developer": "cloud",
  "Cloud Engineer": "cloud",
  "AIML Engineer": "aiml",
  "Data Analyst": "data",
  "Security Analyst": "cyber",
  "QA Tester": "cyber",
};

const ROLE_STORAGE_KEY = "skillup-career-role";
const SELECTED_DOMAIN_KEY = "skillup-selected-domain";

export function readSelectedDomainId(): DomainCatalogEntry["id"] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SELECTED_DOMAIN_KEY);
    if (raw === "aiml" || raw === "cloud" || raw === "data" || raw === "cyber") return raw;
    return null;
  } catch {
    return null;
  }
}

export function writeSelectedDomainId(id: DomainCatalogEntry["id"]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SELECTED_DOMAIN_KEY, id);
  } catch {
    /* ignore */
  }
}

export function readCareerRole(): CareerRoleOption | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ROLE_STORAGE_KEY);
    if (!raw) return null;
    if (CAREER_ROLE_OPTIONS.includes(raw as CareerRoleOption)) return raw as CareerRoleOption;
    return null;
  } catch {
    return null;
  }
}

export function writeCareerRole(role: CareerRoleOption) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ROLE_STORAGE_KEY, role);
  } catch {
    /* ignore */
  }
}
