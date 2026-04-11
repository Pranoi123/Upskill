/**
 * Fixed slug-based video lessons: exactly 4 per subcourse.
 * embedUrl values are literal mappings (no runtime URL generation).
 */
export type VideoLessonConfig = {
  id: string;
  level: 1 | 2 | 3 | 4;
  title: string;
  durationLabel: string;
  embedUrl: string;
  /** Optional override; preview usually uses YouTube thumbnail from embedUrl */
  thumbnail?: string;
};

export const VIDEO_LESSONS_BY_SLUG: Record<string, VideoLessonConfig[]> = {
  "python-for-ai": [
    {
      id: "l1",
      level: 1,
      title: "Python Basics",
      durationLabel: "52 min",
      embedUrl: "https://www.youtube.com/embed/rfscVS0vtbw",
    },
    {
      id: "l2",
      level: 2,
      title: "NumPy Essentials",
      durationLabel: "44 min",
      embedUrl: "https://www.youtube.com/embed/QUT1VHiLmmI",
    },
    {
      id: "l3",
      level: 3,
      title: "Pandas Workflow",
      durationLabel: "48 min",
      embedUrl: "https://www.youtube.com/embed/vmEHCJofslg",
    },
    {
      id: "l4",
      level: 4,
      title: "Neural Networks Intro",
      durationLabel: "65 min",
      embedUrl: "https://www.youtube.com/embed/aircAruvnKk",
    },
  ],
  "ml-fundamentals": [
    {
      id: "l1",
      level: 1,
      title: "What is ML",
      durationLabel: "38 min",
      embedUrl: "https://www.youtube.com/embed/Gv9_4yMHFhI",
    },
    {
      id: "l2",
      level: 2,
      title: "Linear Regression",
      durationLabel: "41 min",
      embedUrl: "https://www.youtube.com/embed/nk2CQITm_eo",
    },
    {
      id: "l3",
      level: 3,
      title: "Classification",
      durationLabel: "36 min",
      embedUrl: "https://www.youtube.com/embed/0Lt9w-BxKFQ",
    },
    {
      id: "l4",
      level: 4,
      title: "Model Evaluation",
      durationLabel: "33 min",
      embedUrl: "https://www.youtube.com/embed/AoeEHqVSNOw",
    },
  ],
  "deep-learning": [
    {
      id: "l1",
      level: 1,
      title: "Neural Networks",
      durationLabel: "65 min",
      embedUrl: "https://www.youtube.com/embed/aircAruvnKk",
    },
    {
      id: "l2",
      level: 2,
      title: "Backpropagation",
      durationLabel: "42 min",
      embedUrl: "https://www.youtube.com/embed/Ilg3gGewQ5U",
    },
    {
      id: "l3",
      level: 3,
      title: "CNNs",
      durationLabel: "55 min",
      embedUrl: "https://www.youtube.com/embed/HGwBXDKFk9I",
    },
    {
      id: "l4",
      level: 4,
      title: "Transformers",
      durationLabel: "58 min",
      embedUrl: "https://www.youtube.com/embed/4Bdc55j80l8",
    },
  ],
  "llms-prompt-engineering": [
    {
      id: "l1",
      level: 1,
      title: "How LLMs Work",
      durationLabel: "35 min",
      embedUrl: "https://www.youtube.com/embed/zjkBMFhNj_g",
    },
    {
      id: "l2",
      level: 2,
      title: "Prompt Engineering",
      durationLabel: "40 min",
      embedUrl: "https://www.youtube.com/embed/_ZvnD73m40o",
    },
    {
      id: "l3",
      level: 3,
      title: "RAG",
      durationLabel: "32 min",
      embedUrl: "https://www.youtube.com/embed/T-D1OfcDW1M",
    },
    {
      id: "l4",
      level: 4,
      title: "AI Agents",
      durationLabel: "45 min",
      embedUrl: "https://www.youtube.com/embed/F8NKVhkZZWI",
    },
  ],
  "aws-core": [
    {
      id: "l1",
      level: 1,
      title: "AWS Fundamentals",
      durationLabel: "46 min",
      embedUrl: "https://www.youtube.com/embed/M988_fsOSWo",
    },
    {
      id: "l2",
      level: 2,
      title: "EC2",
      durationLabel: "50 min",
      embedUrl: "https://www.youtube.com/embed/8mU8e85oVUQ",
    },
    {
      id: "l3",
      level: 3,
      title: "S3 Storage",
      durationLabel: "44 min",
      embedUrl: "https://www.youtube.com/embed/mxT233EdY5c",
    },
    {
      id: "l4",
      level: 4,
      title: "VPC Networking",
      durationLabel: "48 min",
      embedUrl: "https://www.youtube.com/embed/g2JOHLHh4C0",
    },
  ],
  serverless: [
    {
      id: "l1",
      level: 1,
      title: "Serverless Concepts",
      durationLabel: "34 min",
      embedUrl: "https://www.youtube.com/embed/97q30JjEq9Y",
    },
    {
      id: "l2",
      level: 2,
      title: "Lambda",
      durationLabel: "42 min",
      embedUrl: "https://www.youtube.com/embed/eOBq__h4OJ4",
    },
    {
      id: "l3",
      level: 3,
      title: "API Gateway",
      durationLabel: "39 min",
      embedUrl: "https://www.youtube.com/embed/BijDRu_k5ow",
    },
    {
      id: "l4",
      level: 4,
      title: "Architecture",
      durationLabel: "51 min",
      embedUrl: "https://www.youtube.com/embed/vAl5ha9BwbQ",
    },
  ],
  "docker-kubernetes": [
    {
      id: "l1",
      level: 1,
      title: "Docker Basics",
      durationLabel: "43 min",
      embedUrl: "https://www.youtube.com/embed/3c-iBn73dDE",
    },
    {
      id: "l2",
      level: 2,
      title: "Kubernetes Intro",
      durationLabel: "50 min",
      embedUrl: "https://www.youtube.com/embed/PziYflu8cB8",
    },
    {
      id: "l3",
      level: 3,
      title: "Deploying K8s",
      durationLabel: "47 min",
      embedUrl: "https://www.youtube.com/embed/X48VuDVv0do",
    },
    {
      id: "l4",
      level: 4,
      title: "Docker Compose",
      durationLabel: "36 min",
      embedUrl: "https://www.youtube.com/embed/DM65_JyGxCo",
    },
  ],
  cicd: [
    {
      id: "l1",
      level: 1,
      title: "CI/CD Basics",
      durationLabel: "30 min",
      embedUrl: "https://www.youtube.com/embed/scEDHsr3APg",
    },
    {
      id: "l2",
      level: 2,
      title: "Terraform",
      durationLabel: "38 min",
      embedUrl: "https://www.youtube.com/embed/tomUWcQ0MsE",
    },
    {
      id: "l3",
      level: 3,
      title: "GitOps",
      durationLabel: "33 min",
      embedUrl: "https://www.youtube.com/embed/qgLSQ_4ETWQ",
    },
    {
      id: "l4",
      level: 4,
      title: "DevOps Flow",
      durationLabel: "45 min",
      embedUrl: "https://www.youtube.com/embed/0yWAtQ6wYNM",
    },
  ],
  "security-fundamentals": [
    {
      id: "l1",
      level: 1,
      title: "Security Intro",
      durationLabel: "35 min",
      embedUrl: "https://www.youtube.com/embed/inWWhr5tnEA",
    },
    {
      id: "l2",
      level: 2,
      title: "Cryptography",
      durationLabel: "41 min",
      embedUrl: "https://www.youtube.com/embed/AQDCe585Lnc",
    },
    {
      id: "l3",
      level: 3,
      title: "Network Security",
      durationLabel: "39 min",
      embedUrl: "https://www.youtube.com/embed/qiQR5rTSshk",
    },
    {
      id: "l4",
      level: 4,
      title: "Defense Strategies",
      durationLabel: "44 min",
      embedUrl: "https://www.youtube.com/embed/3QhU9jd03a0",
    },
  ],
  "ethical-hacking": [
    {
      id: "l1",
      level: 1,
      title: "Pen Testing",
      durationLabel: "28 min",
      embedUrl: "https://www.youtube.com/embed/3Kq1MIfTWCE",
    },
    {
      id: "l2",
      level: 2,
      title: "Recon",
      durationLabel: "46 min",
      embedUrl: "https://www.youtube.com/embed/ferZy7Ch77o",
    },
    {
      id: "l3",
      level: 3,
      title: "Scanning",
      durationLabel: "40 min",
      embedUrl: "https://www.youtube.com/embed/4vCO8GmGmKY",
    },
    {
      id: "l4",
      level: 4,
      title: "Exploitation",
      durationLabel: "34 min",
      embedUrl: "https://www.youtube.com/embed/bX3TEKhSFfY",
    },
  ],
  "web-security": [
    {
      id: "l1",
      level: 1,
      title: "OWASP",
      durationLabel: "32 min",
      embedUrl: "https://www.youtube.com/embed/sHKyGLb35lE",
    },
    {
      id: "l2",
      level: 2,
      title: "SQL Injection",
      durationLabel: "48 min",
      embedUrl: "https://www.youtube.com/embed/_jKylhJtPmI",
    },
    {
      id: "l3",
      level: 3,
      title: "XSS",
      durationLabel: "37 min",
      embedUrl: "https://www.youtube.com/embed/gqBJsEdl3Ps",
    },
    {
      id: "l4",
      level: 4,
      title: "Secure Coding",
      durationLabel: "41 min",
      embedUrl: "https://www.youtube.com/embed/F5t94XCWMJQ",
    },
  ],
  "soc-operations": [
    {
      id: "l1",
      level: 1,
      title: "SOC Intro",
      durationLabel: "36 min",
      embedUrl: "https://www.youtube.com/embed/lpa8uy4DyMo",
    },
    {
      id: "l2",
      level: 2,
      title: "SIEM",
      durationLabel: "43 min",
      embedUrl: "https://www.youtube.com/embed/Yn_7pAGLIbI",
    },
    {
      id: "l3",
      level: 3,
      title: "Threat Hunting",
      durationLabel: "38 min",
      embedUrl: "https://www.youtube.com/embed/bk7McNUjWgw",
    },
    {
      id: "l4",
      level: 4,
      title: "Incident Response",
      durationLabel: "45 min",
      embedUrl: "https://www.youtube.com/embed/CVxARwod6p4",
    },
  ],
  "sql-analytics": [
    {
      id: "l1",
      level: 1,
      title: "SQL Basics",
      durationLabel: "33 min",
      embedUrl: "https://www.youtube.com/embed/HXV3zeQKqGY",
    },
    {
      id: "l2",
      level: 2,
      title: "Joins",
      durationLabel: "40 min",
      embedUrl: "https://www.youtube.com/embed/7GVFYt6_ZFM",
    },
    {
      id: "l3",
      level: 3,
      title: "Window Functions",
      durationLabel: "35 min",
      embedUrl: "https://www.youtube.com/embed/HAIddHaDzvw",
    },
    {
      id: "l4",
      level: 4,
      title: "Optimization",
      durationLabel: "42 min",
      embedUrl: "https://www.youtube.com/embed/BHwzDI3k0Mg",
    },
  ],
  "python-data-analysis": [
    {
      id: "l1",
      level: 1,
      title: "Pandas",
      durationLabel: "38 min",
      embedUrl: "https://www.youtube.com/embed/vmEHCJofslg",
    },
    {
      id: "l2",
      level: 2,
      title: "Data Cleaning",
      durationLabel: "44 min",
      embedUrl: "https://www.youtube.com/embed/mGcreGKRe8c",
    },
    {
      id: "l3",
      level: 3,
      title: "EDA",
      durationLabel: "36 min",
      embedUrl: "https://www.youtube.com/embed/r-uOLxNrNk8",
    },
    {
      id: "l4",
      level: 4,
      title: "Case Study",
      durationLabel: "47 min",
      embedUrl: "https://www.youtube.com/embed/2uvysYbKdjM",
    },
  ],
  "data-visualization": [
    {
      id: "l1",
      level: 1,
      title: "Visualization Principles",
      durationLabel: "30 min",
      embedUrl: "https://www.youtube.com/embed/rPFSRjEDRPM",
    },
    {
      id: "l2",
      level: 2,
      title: "Tableau",
      durationLabel: "34 min",
      embedUrl: "https://www.youtube.com/embed/aHaOIvR00So",
    },
    {
      id: "l3",
      level: 3,
      title: "Power BI",
      durationLabel: "39 min",
      embedUrl: "https://www.youtube.com/embed/AGf0R_yfjkU",
    },
    {
      id: "l4",
      level: 4,
      title: "Storytelling",
      durationLabel: "43 min",
      embedUrl: "https://www.youtube.com/embed/jbkSRLYSojo",
    },
  ],
  "business-intelligence": [
    {
      id: "l1",
      level: 1,
      title: "BI Concepts",
      durationLabel: "35 min",
      embedUrl: "https://www.youtube.com/embed/0jNmoBi53l4",
    },
    {
      id: "l2",
      level: 2,
      title: "Warehousing",
      durationLabel: "41 min",
      embedUrl: "https://www.youtube.com/embed/oF1kgBpJ35Y",
    },
    {
      id: "l3",
      level: 3,
      title: "ETL",
      durationLabel: "46 min",
      embedUrl: "https://www.youtube.com/embed/sUDDMuFanl0",
    },
    {
      id: "l4",
      level: 4,
      title: "KPI Strategy",
      durationLabel: "38 min",
      embedUrl: "https://www.youtube.com/embed/jHvDgTZHEL0",
    },
  ],
};

export function getVideoLessonsForSlug(slug: string): VideoLessonConfig[] {
  const list = VIDEO_LESSONS_BY_SLUG[slug];
  return list ? [...list] : [];
}
