/**
 * Final mastery quiz per subcourse (5 MCQ). Pass threshold: 4/5.
 */

import type { QuizQuestion } from "@/lib/subcourseLessonEnrichment";

export const MASTERY_PASS_MIN = 4;

const MASTERY_BY_SLUG: Record<string, { title: string; questions: QuizQuestion[] }> = {
  "python-for-ai": {
    title: "Python for AI — mastery check",
    questions: [
      {
        id: "m1",
        question: "Which pairing best describes a typical Python ML scripting baseline?",
        options: [
          "Functions, modules, and readable structure for experiments",
          "Only writing one-line bash scripts forever",
          "Avoiding virtual environments for simplicity",
          "Avoiding data structures entirely",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Before importing heavy libraries, what should be stable?",
        options: [
          "Interpreter version and project dependencies for reproducibility",
          "Your monitor refresh rate",
          "The instructor’s microphone model",
          "The number of browser tabs unrelated to Python",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "NumPy/Pandas-heavy workflows most often fail when:",
        options: [
          "Shapes, dtypes, and missing-value assumptions are unclear",
          "You use comments in code",
          "You name variables clearly",
          "You read documentation slowly",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "For neural-network intro literacy, what should you understand first?",
        options: [
          "Forward intuition, loss idea, and what parameters update",
          "Every historical paper citation by heart",
          "GPU marketing names only",
          "Only dataset file names",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "What is the best end-to-end habit after this subcourse?",
        options: [
          "Build a tiny end-to-end notebook/project that mirrors the lessons",
          "Avoid practice to keep knowledge “fresh”",
          "Copy code without running it",
          "Skip evaluation because accuracy is always enough",
        ],
        correctIndex: 0,
      },
    ],
  },
  "ml-fundamentals": {
    title: "Machine Learning Fundamentals — mastery check",
    questions: [
      {
        id: "m1",
        question: "Supervised learning most directly means:",
        options: [
          "Learning a mapping from labeled examples",
          "Learning without any inputs",
          "Random outputs without feedback",
          "Only clustering unlabeled data",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Linear regression is primarily used for:",
        options: [
          "Predicting a continuous target from features",
          "Classifying emails as spam in every case",
          "Encrypting datasets",
          "Rendering 3D meshes",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "A confusion matrix is most associated with:",
        options: [
          "Classification error patterns across classes",
          "Docker layer caching",
          "VPC subnet sizing",
          "SQL join order hints",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Model evaluation should align with:",
        options: [
          "The business question and the cost of different errors",
          "Only training accuracy on a single split",
          "The instructor’s favorite metric always",
          "The largest model always",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Which habit prevents subtle leakage?",
        options: [
          "Hold out validation data and preprocess carefully",
          "Tune on the test set repeatedly",
          "Shuffle labels for balance",
          "Duplicate rows until accuracy looks good",
        ],
        correctIndex: 0,
      },
    ],
  },
  "deep-learning": {
    title: "Deep Learning — mastery check",
    questions: [
      {
        id: "m1",
        question: "Backpropagation is primarily about:",
        options: [
          "Computing gradients to adjust parameters",
          "Deleting layers randomly",
          "Increasing batch size only for aesthetics",
          "Removing activation functions for speed",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "CNNs are especially suited to:",
        options: [
          "Spatial structure in images and local patterns",
          "Purely tabular categorical data without embeddings",
          "Disk encryption",
          "DNS record management",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Transformers emphasize:",
        options: [
          "Attention mechanisms and parallelizable sequence modeling",
          "Only hand-crafted convolution kernels forever",
          "Strictly non-learned features only",
          "Removing positional information always",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Overfitting signals include:",
        options: [
          "Strong train performance with weak generalization",
          "Healthy validation tracking alongside training",
          "Stable metrics across folds",
          "Reasonable regularization behavior",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "A practical DL debugging first step is:",
        options: [
          "Verify shapes, dtypes, and a tiny overfit test on a small slice",
          "Increase model size blindly",
          "Disable logging",
          "Train on test data",
        ],
        correctIndex: 0,
      },
    ],
  },
  "llms-prompt-engineering": {
    title: "LLMs & Prompt Engineering — mastery check",
    questions: [
      {
        id: "m1",
        question: "RAG most directly improves:",
        options: [
          "Grounding answers with retrievable sources",
          "Removing all citations",
          "Guaranteeing perfect facts without verification",
          "Disabling embeddings entirely",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Prompt engineering is mainly about:",
        options: [
          "Structuring instructions, constraints, and examples for reliability",
          "Typing longer prompts with no constraints",
          "Avoiding evaluation of outputs",
          "Ignoring safety policies",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Agent-style workflows still require:",
        options: [
          "Tool boundaries, monitoring, and failure handling",
          "Unlimited unlogged autonomy in production",
          "No human review ever",
          "Hard-coded answers for every question",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Hallucination risk is reduced by:",
        options: [
          "Grounding, verification steps, and conservative claims",
          "Always trusting highest-confidence tokens",
          "Removing citations on purpose",
          "Disabling retrieval to go faster",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "A good evaluation for LLM apps includes:",
        options: [
          "Task rubrics, regression sets, and spot checks",
          "Only vibes-based approval",
          "One lucky demo prompt",
          "Measuring only latency",
        ],
        correctIndex: 0,
      },
    ],
  },
  "aws-core": {
    title: "AWS Core Services — mastery check",
    questions: [
      {
        id: "m1",
        question: "Least privilege in AWS most often starts with:",
        options: [
          "IAM policies scoped to required actions and resources",
          "Sharing root keys for convenience",
          "Disabling MFA for speed",
          "One shared password for all users",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "EC2 instances primarily provide:",
        options: [
          "Virtual machines you configure for workloads",
          "A global CDN by default without setup",
          "Immutable serverless-only compute always",
          "Automatic ML training without configuration",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "S3 is best described as:",
        options: [
          "Object storage for files with durability and access policies",
          "A relational OLTP database",
          "A Kubernetes control plane",
          "A GPU cluster manager",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "VPC networking decisions should consider:",
        options: [
          "Subnets, routing, and security group semantics",
          "Only the color theme of the console",
          "Avoiding private subnets entirely always",
          "Disabling encryption because it is slow",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Cost awareness typically includes:",
        options: [
          "Right-sizing, tagging, and reviewing bill drivers",
          "Ignoring budgets until the invoice arrives",
          "Running largest instances by default",
          "Disabling monitoring to save pennies blindly",
        ],
        correctIndex: 0,
      },
    ],
  },
  serverless: {
    title: "Serverless on AWS — mastery check",
    questions: [
      {
        id: "m1",
        question: "Lambda functions are best suited to:",
        options: [
          "Short, event-driven work units with defined inputs/outputs",
          "Long-lived TCP servers with infinite state",
          "Replacing every database",
          "Storing petabytes of raw video as primary storage",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "API Gateway commonly fronts:",
        options: [
          "HTTP APIs that route to integrations like Lambda",
          "Only SSH sessions",
          "Bare-metal BIOS configuration",
          "Local printer queues",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Cold starts are primarily about:",
        options: [
          "Initialization latency when a new execution environment spins up",
          "CPU speed after warm always",
          "DNS TTL only",
          "S3 object versioning",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Idempotency matters in serverless because:",
        options: [
          "Retries and duplicates can happen at least once",
          "Lambda never retries",
          "APIs never return errors",
          "Events are always unique without design",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Observability for serverless should include:",
        options: [
          "Structured logs, traces, and alarms on errors/latency",
          "Disabling logs for privacy of bugs",
          "Only printf debugging in production",
          "Ignoring dead-letter queues",
        ],
        correctIndex: 0,
      },
    ],
  },
  "docker-kubernetes": {
    title: "Docker & Kubernetes — mastery check",
    questions: [
      {
        id: "m1",
        question: "A container image primarily packages:",
        options: [
          "App + dependencies for repeatable runs",
          "Only source code without runtime",
          "Physical servers",
          "DNS records exclusively",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Kubernetes Pods are:",
        options: [
          "The smallest deployable units wrapping one or more containers",
          "Always exactly one VM",
          "A cloud billing account",
          "A Terraform state bucket",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Services in Kubernetes help with:",
        options: [
          "Stable networking to reach pods behind changing IPs",
          "Encrypting laptop disks only",
          "Managing IAM users",
          "Compiling C++ locally",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Docker Compose is strongest for:",
        options: [
          "Local multi-container dev environments",
          "Replacing every production cluster automatically",
          "Storing secrets in plaintext in git",
          "Deleting backups",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Production rollout safety often includes:",
        options: [
          "Readiness/liveness probes and controlled rollouts",
          "Deploying without health checks",
          "Disabling rollbacks",
          "Skipping resource limits",
        ],
        correctIndex: 0,
      },
    ],
  },
  cicd: {
    title: "CI/CD & GitOps — mastery check",
    questions: [
      {
        id: "m1",
        question: "CI primarily aims to:",
        options: [
          "Automatically validate changes on each integration",
          "Manually SSH into servers for every deploy",
          "Remove tests for speed",
          "Deploy directly from laptops only",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Infrastructure as code helps because:",
        options: [
          "Environments become reviewable and reproducible",
          "Servers become unknowable",
          "Drift is encouraged",
          "Secrets belong in chat",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "GitOps commonly means:",
        options: [
          "Desired state stored in git and reconciled automatically",
          "No version control at all",
          "Editing prod manually without records",
          "Only local notebooks",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "A deployment pipeline should fail fast when:",
        options: [
          "Tests, scans, or policy checks do not pass",
          "Marketing wants a bigger banner",
          "The calendar says Friday",
          "Logs are too detailed",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Good release metrics include:",
        options: [
          "Lead time, change failure rate, and recovery time",
          "Only developer happiness surveys",
          "Number of hotfixes as a goal",
          "Mean time to ignore incidents",
        ],
        correctIndex: 0,
      },
    ],
  },
  "security-fundamentals": {
    title: "Security Fundamentals — mastery check",
    questions: [
      {
        id: "m1",
        question: "Defense in depth means:",
        options: [
          "Multiple independent controls so one failure is not total compromise",
          "One perfect firewall and nothing else",
          "Security by obscurity only",
          "Disabling logging for stealth",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Encryption at rest primarily protects against:",
        options: [
          "Unauthorized reads if storage is exposed",
          "All phishing attacks automatically",
          "Bad UI fonts",
          "Slow CPUs",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Network segmentation aims to:",
        options: [
          "Limit lateral movement during incidents",
          "Give every host a public IP always",
          "Remove monitoring",
          "Guarantee zero attacks",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "A threat model should clarify:",
        options: [
          "Assets, adversaries, and realistic attack paths",
          "Only logo placement",
          "Only employee birthdays",
          "Only hardware color",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Patching and updates matter because:",
        options: [
          "Known vulnerabilities are actively exploited",
          "Updates are decorative",
          "CVEs are fictional",
          "Attackers avoid common bugs",
        ],
        correctIndex: 0,
      },
    ],
  },
  "ethical-hacking": {
    title: "Ethical Hacking — mastery check",
    questions: [
      {
        id: "m1",
        question: "Authorized testing requires:",
        options: [
          "Clear scope, rules of engagement, and written permission",
          "Guessing credentials until it works",
          "Testing any target without consent",
          "Publishing findings before reporting",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Reconnaissance aims to:",
        options: [
          "Collect information to plan safe, relevant tests",
          "Delete production data",
          "Disable logging silently",
          "Maximize downtime",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Scanning outputs should be interpreted with:",
        options: [
          "False-positive awareness and validation steps",
          "Blind trust in every banner string",
          "Ignoring versioning",
          "Assuming TCP open means exploitable always",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Exploitation in labs should prioritize:",
        options: [
          "Learning impact chains without harming systems",
          "Data exfiltration for fun",
          "Ransom demands",
          "Deleting backups first",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Responsible reporting includes:",
        options: [
          "Clear reproduction, severity, and coordinated disclosure",
          "Public dumps immediately always",
          "Anonymous threats",
          "Ignoring vendor contacts",
        ],
        correctIndex: 0,
      },
    ],
  },
  "web-security": {
    title: "Web Application Security — mastery check",
    questions: [
      {
        id: "m1",
        question: "SQL injection arises when:",
        options: [
          "Untrusted input becomes part of a query without safe parameterization",
          "You use HTTPS",
          "You validate CSRF tokens properly",
          "You hash passwords",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "XSS primarily abuses:",
        options: [
          "Browser trust of injected scripts in a user’s session context",
          "Disk encryption settings",
          "VPC routing tables",
          "CPU branch prediction",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "OWASP Top 10 is best used as:",
        options: [
          "A prioritized checklist for common web risks",
          "A guarantee of compliance by itself",
          "A replacement for threat modeling",
          "A list of irrelevant issues",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Secure coding habits include:",
        options: [
          "Encoding/escaping for context, validation, and least privilege defaults",
          "Trust all headers",
          "Disable CSP for convenience",
          "Store secrets in git",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "CSRF protections often rely on:",
        options: [
          "Unpredictable tokens tied to sessions for state-changing requests",
          "Disabling cookies always",
          "Public admin endpoints",
          "GET requests that mutate data",
        ],
        correctIndex: 0,
      },
    ],
  },
  "soc-operations": {
    title: "SOC Operations — mastery check",
    questions: [
      {
        id: "m1",
        question: "A SIEM is primarily for:",
        options: [
          "Centralizing and correlating security-relevant logs",
          "Hosting static websites",
          "Training neural networks only",
          "Managing HR payroll",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Threat hunting is:",
        options: [
          "Proactive hypothesis-driven searching for adversary activity",
          "Deleting logs to save space",
          "Ignoring alerts",
          "Waiting for ransomware notes",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Incident response prioritizes:",
        options: [
          "Containment, evidence preservation, and clear communication",
          "Blame assignment before facts",
          "Public blame threads first",
          "Keeping attackers online longer",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Detection engineering balances:",
        options: [
          "Signal vs noise with measurable false positives",
          "Maximum alerts always",
          "Zero logging",
          "Random thresholds",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "SOC metrics often track:",
        options: [
          "MTTR, alert fidelity, and coverage of critical assets",
          "Only coffee consumption",
          "Number of ignored tickets as success",
          "Screen brightness",
        ],
        correctIndex: 0,
      },
    ],
  },
  "sql-analytics": {
    title: "SQL for Analytics — mastery check",
    questions: [
      {
        id: "m1",
        question: "Primary keys help analytics because they:",
        options: [
          "Identify rows uniquely for joins and deduplication",
          "Always speed up every query without indexes",
          "Remove need for GROUP BY",
          "Guarantee correct business KPIs alone",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Join fan-out happens when:",
        options: [
          "Relationships duplicate rows unexpectedly in results",
          "You use WHERE 1=1",
          "You select *",
          "You format SQL with uppercase keywords",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Window functions shine when you need:",
        options: [
          "Ranking, running totals, and partitions without collapsing rows",
          "Only scalar aggregates with no partitions",
          "Storing blobs",
          "Encrypting disks",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Query optimization starts with:",
        options: [
          "Understanding filters, joins, and cardinality",
          "Adding DISTINCT everywhere",
          "Removing LIMIT for fairness",
          "Disabling indexes for purity",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Analytics SQL should be validated against:",
        options: [
          "Business definitions and edge cases (nulls, time zones)",
          "Only row count = big number",
          "Only pretty charts",
          "Only developer intuition",
        ],
        correctIndex: 0,
      },
    ],
  },
  "python-data-analysis": {
    title: "Python Data Analysis — mastery check",
    questions: [
      {
        id: "m1",
        question: "Pandas DataFrames are best thought of as:",
        options: [
          "Labeled tables with aligned indexes for transformations",
          "Only Python lists without structure",
          "A GPU shader library",
          "A DNS resolver",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Data cleaning should preserve:",
        options: [
          "Meaning: document assumptions about missing values and dtypes",
          "Ambiguity for flexibility",
          "Random row drops without logging",
          "Duplicate keys silently merged always",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "EDA aims to:",
        options: [
          "Understand distributions, relationships, and data quality before modeling",
          "Skip visualization entirely",
          "Fit a model before looking",
          "Publish results before checks",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "A case study should end with:",
        options: [
          "Actionable conclusions tied to metrics and limitations",
          "Only screenshots without takeaways",
          "Vague statements",
          "No reproducible steps",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Reproducible analysis includes:",
        options: [
          "Pinned deps, clear transforms, and stable random seeds where relevant",
          "Different results each run as a feature",
          "Manual edits in Excel only with no record",
          "Deleting intermediate tables silently",
        ],
        correctIndex: 0,
      },
    ],
  },
  "data-visualization": {
    title: "Data Visualization — mastery check",
    questions: [
      {
        id: "m1",
        question: "A good chart choice depends on:",
        options: [
          "The question you are answering and the audience decision",
          "The prettiest color palette only",
          "Always using pie charts for time series",
          "Maximizing 3D effects",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "Dashboards fail most often when:",
        options: [
          "They show vanity metrics without actions",
          "They load in under a second",
          "They include filters",
          "They use consistent units",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "Storytelling with data requires:",
        options: [
          "A narrative arc: context → insight → implication",
          "Only raw tables",
          "Random ordering of charts",
          "Hiding uncertainty always",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Accessibility considerations include:",
        options: [
          "Contrast, labels, and not relying on color alone",
          "Tiny fonts for density",
          "Removing axis labels for minimalism",
          "Only red/green palettes always",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Tool choice (Tableau/Power BI) matters less than:",
        options: [
          "Metric definitions, governance, and refresh reliability",
          "Logo size on the export",
          "Animation duration always",
          "Number of gradients",
        ],
        correctIndex: 0,
      },
    ],
  },
  "business-intelligence": {
    title: "Business Intelligence — mastery check",
    questions: [
      {
        id: "m1",
        question: "A warehouse supports BI by:",
        options: [
          "Integrating and modeling data for consistent reporting",
          "Replacing operational OLTP systems for transactions",
          "Storing only raw JSON forever without schema",
          "Eliminating governance",
        ],
        correctIndex: 0,
      },
      {
        id: "m2",
        question: "ETL vs ELT trade-offs often hinge on:",
        options: [
          "Where transforms run and team skill with the warehouse engine",
          "Always using spreadsheets only",
          "Avoiding SQL forever",
          "Only batch loads with zero orchestration",
        ],
        correctIndex: 0,
      },
      {
        id: "m3",
        question: "KPI trees help because they:",
        options: [
          "Connect metrics to drivers and avoid conflicting definitions",
          "Maximize metrics count",
          "Hide definitions from stakeholders",
          "Guarantee causation from correlation",
        ],
        correctIndex: 0,
      },
      {
        id: "m4",
        question: "Dimensional modeling supports:",
        options: [
          "Consistent slicing/dicing for business questions",
          "Only one static report forever",
          "Random grain per query without documentation",
          "Deleting history for storage",
        ],
        correctIndex: 0,
      },
      {
        id: "m5",
        question: "Trusted BI requires:",
        options: [
          "Ownership, lineage, and change management for metrics",
          "Everyone editing production dashboards ad hoc",
          "No testing of refresh jobs",
          "Secret metric definitions",
        ],
        correctIndex: 0,
      },
    ],
  },
};

export function getMasteryQuiz(slug: string) {
  return MASTERY_BY_SLUG[slug] ?? null;
}
