export const PUBLIC_PROJECTS = [
  // AI Agents & LLM Infrastructure (9)
  {
    name: "OmniRoute-AI",
    repo: "omniroute-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "cobalt",
    featured: true,
    patchbay: true,
    tagline: "Dynamic Cost-Quality LLM Router & Predictive Cascade Dispatcher",
    summary: "Routes prompts across model tiers using predictive cost-quality cascades with offline-first dispatch and zero cloud lock-in.",
    stack: ["Python", "LLM Routing", "Cascade AI", "Pytest (45 passed)"],
    highlights: [
      "Predictive cost-quality cascade dispatch across model tiers",
      "Offline-first routing engine with zero cloud vendor lock-in",
      "Verified with 45 passing pytest unit and integration tests"
    ],
    url: "https://github.com/NiteshBen/omniroute-ai"
  },
  {
    name: "MemWeaver-AI",
    repo: "memweaver-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "tangerine",
    featured: true,
    patchbay: true,
    tagline: "Hierarchical Long-Term Memory & Belief Revision Engine",
    summary: "Production hierarchical memory and cognitive state engine for AI agents with sub-1.2ms retrieval latency and belief revision.",
    stack: ["Python", "Agent Memory", "Belief Revision", "Pytest (45 passed)"],
    highlights: [
      "Hierarchical long-term memory with structured belief revision",
      "Sub-1.2ms local retrieval latency for persistent agent state",
      "45 automated pytest checks covering memory consistency"
    ],
    url: "https://github.com/NiteshBen/memweaver-ai"
  },
  {
    name: "Nexus-GraphRAG",
    repo: "nexus-graphrag",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "marigold",
    featured: true,
    patchbay: true,
    tagline: "Local Knowledge Graph, Louvain Community & Tri-Modal RAG",
    summary: "100% local Graph-Augmented RAG engine combining knowledge graph construction, Louvain community detection, and Local/Global/Hybrid retrieval.",
    stack: ["Python", "GraphRAG", "Louvain", "Pytest (41 passed)"],
    highlights: [
      "Tri-modal retrieval (Local, Global, Hybrid) beyond naive top-k chunks",
      "Louvain community detection for macro-level thematic synthesis",
      "100% local execution with 41 passing pytest tests"
    ],
    url: "https://github.com/NiteshBen/nexus-graphrag"
  },
  {
    name: "AgentShield-AI",
    repo: "agentshield-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "emerald",
    featured: true,
    patchbay: true,
    tagline: "OWASP LLM Security Firewall & Tool Sandboxing Engine",
    summary: "Intercepts indirect prompt injections, sandboxes agent tool calls (Bash, Python, SQL, filesystem), and hardens multi-agent pipelines.",
    stack: ["Python", "OWASP LLM Top 10", "Tool Sandbox", "Pytest (70/70)"],
    highlights: [
      "Protects CrewAI, LangChain, and AutoGen tool pipelines from OWASP LLM threats",
      "Intercepts indirect prompt injections and unsafe shell/SQL/file operations",
      "100% offline-first firewall backed by 70/70 passing tests"
    ],
    url: "https://github.com/NiteshBen/agentshield-ai"
  },
  {
    name: "AgentChaos-AI",
    repo: "agentchaos-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "tangerine",
    featured: false,
    tagline: "Chaos Engineering & Tool-Calling Fault Injection for Agents",
    summary: "Autonomous agent chaos engineering framework that injects tool-calling faults and scores multi-agent pipeline resilience (A+ 0.942 GDI).",
    stack: ["Python", "Chaos Engineering", "Fault Injection", "Pytest (40 passed)"],
    highlights: [
      "Deterministic fault injection for tool timeouts, malformed payloads, and retries",
      "Computes resilience grades (0.942 GDI) across agent workflows",
      "40 passing pytest scenarios for multi-agent failure recovery"
    ],
    url: "https://github.com/NiteshBen/agentchaos-ai"
  },
  {
    name: "DriftPulse-AI",
    repo: "driftpulse-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "cobalt",
    featured: false,
    tagline: "Data Drift, Concept Drift & LLM Degradation Sentinel",
    summary: "Offline-first statistical drift sentinel tracking covariate shift and silent model decay with Power BI-inspired executive reporting.",
    stack: ["Python", "Drift Detection", "Statistical Monitoring", "Pytest (64/64)"],
    highlights: [
      "Detects covariate shift and concept drift before silent model decay hits users",
      "100% offline-first architecture with Power BI-style executive reporting",
      "64/64 passing pytest tests across statistical monitors"
    ],
    url: "https://github.com/NiteshBen/driftpulse-ai"
  },
  {
    name: "CacheMind-AI",
    repo: "cachemind-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "emerald",
    featured: false,
    tagline: "Semantic Caching & Sub-Millisecond Cost Optimizer",
    summary: "Production semantic caching layer minimizing LLM latency (p50 < 1.2ms) and cutting redundant token costs for AI agents.",
    stack: ["Python", "Semantic Cache", "<1.2ms p50", "Pytest (40 passed)"],
    highlights: [
      "Sub-millisecond (p50 < 1.2ms) semantic similarity cache hits",
      "Reduces repeated LLM API calls and token spend in agent loops",
      "Validated by 40 passing pytest cases"
    ],
    url: "https://github.com/NiteshBen/cachemind-ai"
  },
  {
    name: "AgentLens-AI",
    repo: "agentlens-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "cobalt",
    featured: false,
    tagline: "Multi-Agent Observability, Trajectory Eval & Loop Guard",
    summary: "Local-first observability engine diagnosing circular tool loops, tool hallucinations, context drift, and runaway token budgets.",
    stack: ["Python", "Observability", "Trajectory Eval", "Pytest (40 passed)"],
    highlights: [
      "Detects oscillating tool loops (Tool A -> Tool B -> Tool A) automatically",
      "Tracks reasoning drift and token budgets with zero cloud lock-in",
      "40 passing pytest benchmarks for CrewAI, LangGraph, and ReAct loops"
    ],
    url: "https://github.com/NiteshBen/agentlens-ai"
  },
  {
    name: "EvalGuard-AI",
    repo: "evalguard-ai",
    category: "ai-agents",
    categoryLabel: "AI Agents",
    accent: "indigo",
    featured: false,
    tagline: "LLM & RAG Evaluation, Hallucination Guardrails & CI Gates",
    summary: "Zero-vendor-lock-in evaluation framework halting hallucinations, validating retrieval ranking, and enforcing pytest/CI quality gates.",
    stack: ["Python", "RAG Eval", "CI/CD Gates", "Pytest (32 passed)"],
    highlights: [
      "Catches hallucinations, PII leakage, and prompt injection in CI/CD",
      "Validates RAG retrieval ranking quality before deployment",
      "Integrates into pytest with 32 passing evaluation checks"
    ],
    url: "https://github.com/NiteshBen/evalguard-ai"
  },

  // Data, BI & Multi-Agent Applications (6)
  {
    name: "Agentic Data Storyteller",
    repo: "agentic-data-storyteller",
    category: "data-bi",
    categoryLabel: "Data & BI",
    accent: "cobalt",
    featured: true,
    tagline: "Autonomous Multi-Agent BI & Visual Storytelling Engine",
    summary: "Transforms raw tabular datasets into interactive Plotly HTML dashboards, high-resolution SVG infographic cards, and Gemini-powered executive briefings.",
    stack: ["Python", "Google Gemini API", "Plotly", "SVG"],
    highlights: [
      "Statistically profiles raw datasets and discovers correlation drivers (|r| >= 0.45)",
      "Generates glassmorphic Plotly HTML dashboards and crisp SVG infographic cards",
      "Synthesizes automated executive narratives via Google Gemini API"
    ],
    url: "https://github.com/NiteshBen/agentic-data-storyteller"
  },
  {
    name: "Offline Face Finder",
    repo: "offline-face-finder",
    category: "data-bi",
    categoryLabel: "Data & BI",
    accent: "tangerine",
    featured: true,
    tagline: "100% Offline Privacy-First Facial Recognition App",
    summary: "Desktop and web biometric face recognition & search application built with OpenCV DNN, SQLite, and Docker—zero cloud uploads.",
    stack: ["Python", "OpenCV DNN", "SQLite", "Docker"],
    highlights: [
      "Runs 100% offline for strict privacy using OpenCV DNN embeddings",
      "Indexes face vectors in SQLite for fast local person search",
      "Containerized with Docker for reproducible desktop & web deployment"
    ],
    url: "https://github.com/NiteshBen/offline-face-finder"
  },
  {
    name: "SynthoTab",
    repo: "synthotab",
    category: "data-bi",
    categoryLabel: "Data & BI",
    accent: "emerald",
    featured: true,
    tagline: "(ε, δ)-Differentially Private Synthetic Tabular Engine",
    summary: "Generates privacy-guaranteed synthetic tabular data using multivariate Gaussian Copula dependency modeling—100% offline-first.",
    stack: ["Python", "Differential Privacy", "Gaussian Copula", "Pytest (36 passed)"],
    highlights: [
      "Mathematically bounded (ε, δ)-Differential Privacy guarantees",
      "Preserves multivariate statistical correlations via Gaussian Copulas",
      "Unblocks GDPR/HIPAA/DPDP-sensitive analytics with 36 passing tests"
    ],
    url: "https://github.com/NiteshBen/synthotab"
  },
  {
    name: "CrewAI Research Team",
    repo: "crewai-research-content-team",
    category: "data-bi",
    categoryLabel: "Data & BI",
    accent: "marigold",
    featured: false,
    tagline: "Two-Agent Researcher + Writer Content Pipeline",
    summary: "CrewAI 1.x + Google Gemini 2.0 multi-agent workflow where a Researcher produces structured briefs and a Writer crafts publication-ready posts.",
    stack: ["Python", "CrewAI 1.x", "Gemini 2.0", "Mock-LLM Demo"],
    highlights: [
      "Orchestrates specialized Researcher and Writer agents sequentially",
      "Integrates Google Gemini 2.0 with structured prompt handoffs",
      "Includes an offline mock-LLM demo mode for instant testing"
    ],
    url: "https://github.com/NiteshBen/crewai-research-content-team"
  },
  {
    name: "Remote Job Market Analyzer",
    repo: "remote-job-market-analyzer",
    category: "data-bi",
    categoryLabel: "Data & BI",
    accent: "cobalt",
    featured: false,
    tagline: "7-API Remote Job Aggregator & Excel BI Dashboard",
    summary: "End-to-end analytics pipeline pulling 7 public job APIs through eligibility filtering and resume matching into an Excel dashboard.",
    stack: ["Python", "Pandas", "SQLite", "Matplotlib"],
    highlights: [
      "Aggregates worldwide remote roles across 7 public APIs",
      "Stores and filters eligibility criteria cleanly in SQLite + Pandas",
      "Outputs visual analytics and structured Excel reporting"
    ],
    url: "https://github.com/NiteshBen/remote-job-market-analyzer"
  },
  {
    name: "Resume-JD Matcher",
    repo: "resume-jd-matcher",
    category: "data-bi",
    categoryLabel: "Data & BI",
    accent: "tangerine",
    featured: false,
    tagline: "TF-IDF Cosine + Weighted Skill Coverage Scorer",
    summary: "Scores how closely a resume answers a job description using TF-IDF cosine similarity and weighted required-skill coverage reports.",
    stack: ["Python", "scikit-learn", "TF-IDF", "NLP"],
    highlights: [
      "Combines TF-IDF cosine similarity with weighted required-skill coverage",
      "Generates an actionable missing-skills gap report for tailoring",
      "Built cleanly with Python and scikit-learn"
    ],
    url: "https://github.com/NiteshBen/resume-jd-matcher"
  },

  // CLI Utilities (4)
  {
    name: "dbpeek",
    repo: "dbpeek",
    category: "cli-tools",
    categoryLabel: "CLI Tools",
    accent: "marigold",
    featured: false,
    tagline: "Zero-Dependency Read-Only SQLite Inspector CLI",
    summary: "Orient inside any SQLite file in one command: table row counts, schemas, sample rows, and read-only SELECT queries impossible to mutate data.",
    stack: ["Python", "SQLite", "Zero-Deps CLI", "Read-Only"],
    highlights: [
      "Zero external dependencies—impossible for it to modify your database file",
      "Prints table row counts, schemas, and clean sample rows in one command",
      "Supports safe ad-hoc read-only SELECT queries"
    ],
    url: "https://github.com/NiteshBen/dbpeek"
  },
  {
    name: "xl-audit",
    repo: "xl-audit",
    category: "cli-tools",
    categoryLabel: "CLI Tools",
    accent: "emerald",
    featured: false,
    tagline: "Excel Formula Landmine Linter with CI Exit Codes",
    summary: "Lints Excel workbooks for SUM ranges silently missing rows, #REF! errors, broken column formulas, and hardcoded constants.",
    stack: ["Python", "openpyxl", "JSON Mode", "CI-Friendly"],
    highlights: [
      "Catches silent SUM range gaps, #REF! errors, and copy-paste formula breaks",
      "Flags hardcoded constants hiding inside calculated columns",
      "Provides JSON output mode and CI-friendly exit codes"
    ],
    url: "https://github.com/NiteshBen/xl-audit"
  },
  {
    name: "csv-doctor",
    repo: "csv-doctor",
    category: "cli-tools",
    categoryLabel: "CLI Tools",
    accent: "tangerine",
    featured: false,
    tagline: "Pre-Import CSV Diagnostics & Integrity Linter",
    summary: "Zero-dependency CLI catching ragged rows, duplicate keys, mixed column types, leading-zero loss, and stray whitespace before import.",
    stack: ["Python", "Zero-Deps CLI", "JSON Mode", "Data QA"],
    highlights: [
      "Detects ragged rows, mixed types, duplicates, and leading-zero loss",
      "Zero dependencies with fast pre-ETL validation",
      "Outputs structured JSON reports and CI exit codes"
    ],
    url: "https://github.com/NiteshBen/csv-doctor"
  },
  {
    name: "askcsv",
    repo: "askcsv",
    category: "cli-tools",
    categoryLabel: "CLI Tools",
    accent: "cobalt",
    featured: false,
    tagline: "Deterministic Offline Plain-English CSV Q&A CLI",
    summary: "Ask plain-English questions about any CSV—counts, sums, averages, group-by, top-N, and filters—answered offline with no API key.",
    stack: ["Python", "Deterministic NLP", "Zero-Deps", "100% Offline"],
    highlights: [
      "Answers counts, sums, averages, group-by, top-N, and filter queries",
      "Deterministic parsing—no LLM API key required and zero data leaves disk",
      "Zero external dependencies for instant local analytics"
    ],
    url: "https://github.com/NiteshBen/askcsv"
  },

  // Web App (1)
  {
    name: "Grahmitr (Astrology_app)",
    repo: "Astrology_app",
    category: "web",
    categoryLabel: "Web App",
    accent: "marigold",
    featured: true,
    liveUrl: "https://niteshben.github.io/Astrology_app/",
    tagline: "Bilingual Client-Side Vedic Astrology Web Platform",
    summary: "Mobile-friendly Vedic astrology web app (Grahmitr / ग्रह मित्र) with Janam Kundli, South Indian D1 chart, Today & Panchang, and 8-factor Kundli Matching running 100% in the browser.",
    stack: ["JavaScript", "HTML/CSS", "Client-Side", "Bilingual EN/HI"],
    highlights: [
      "Generates Janam Kundli, South Indian D1 charts, and graha placement tables locally",
      "Includes city-local Today & Panchang timings and 8-factor Kundli Matching",
      "Runs completely in-browser with zero account or server transmission of birth data"
    ],
    url: "https://github.com/NiteshBen/Astrology_app"
  }
];
