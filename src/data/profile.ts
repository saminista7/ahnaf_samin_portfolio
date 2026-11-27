// Every fact here comes from CV v9.0 (Nov 2026) and the master profile.
// Wording rules carried over from the profile's "Forbidden claims" block:
// PowerStar scope is "most of Robi Axiata's national network", never "nationwide";
// the Huawei title is System Engineer, never "AI Engineer"; D-Ready is UK based, remote.

export type Tone = "lime" | "yellow" | "pink" | "lavender";

export const profile = {
  name: "Ahnaf Samin",
  role: "AI Engineer",
  location: "Dhaka, Bangladesh",
  email: "ahnaf.samin7@gmail.com",
  github: "https://github.com/saminista7",
  linkedin: "https://www.linkedin.com/in/ahnafsaminbd7/",
  raiseme: "https://raiseme.io",
  scholar: "https://scholar.google.com/citations?user=47pPaFUAAAAJ",
  orcid: "https://orcid.org/0009-0004-1047-6632",

  typed: ["agentic AI", "RAG systems", "voice agents", "LLM evals", "forecasts"],

  summary:
    "I take agentic AI products from idea to working software. I built RAISE-Me on my own, concept to product: four agents across OpenAI, Anthropic and Gemini, with retrieval, real-time voice and evals. Before that, at Huawei, I led an AI energy-optimisation rollout across most of Robi Axiata's national network that cut power use by 7.79%, and won four Galloping Horse Awards in under two years.",

  trust: [
    "Huawei Technologies",
    "Robi Axiata",
    "TashiCell, Bhutan",
    "D-Ready, UK",
    "Scientific Reports",
    "Frontiers in Medicine",
    "IEEE ICCIT",
  ],

  proof: ["4 agents shipped solo", "4× Galloping Horse Award"],

  tools: [
    "OpenAI",
    "Anthropic Claude",
    "Google Gemini",
    "LangGraph",
    "LangChain",
    "MCP",
    "pgvector",
    "FastAPI",
    "Next.js",
    "LiveKit",
    "WebRTC",
    "PyTorch",
    "Hugging Face",
    "Docker",
    "GCP",
    "PostgreSQL",
  ],

  capabilities: [
    {
      kicker: "Orchestration",
      title: "Multi-agent systems that route themselves",
      text: "Four agents across OpenAI, Anthropic and Gemini behind one inference layer: per-task model routing, automatic fallback, streaming, and schema-validated structured outputs.",
      visual: "routing",
      tone: "lime" as Tone,
    },
    {
      kicker: "Retrieval",
      title: "Answers you can trace back to a source",
      text: "Ingestion, chunking, embeddings and semantic search over PostgreSQL with pgvector, with every answer grounded in citations to the evidence it came from.",
      visual: "citations",
      tone: "yellow" as Tone,
    },
    {
      kicker: "Multimodal",
      title: "Talk to it instead of filling in a form",
      text: "Text, uploaded documents, real-time speech and avatar-driven conversation over LiveKit and WebRTC, replacing form-based assessment with natural spoken interaction.",
      visual: "voice",
      tone: "pink" as Tone,
    },
    {
      kicker: "Evaluation",
      title: "Quality you measure, not hope for",
      text: "Rubric-based LLM scoring and regression tests over fixed scenarios, plus explainability, bias monitoring and audit trails. Context engineering keeps long sessions accurate and affordable.",
      visual: "evals",
      tone: "lavender" as Tone,
    },
  ],

  experience: [
    {
      id: "dready",
      tab: "D-Ready",
      title: "AI Engineer",
      org: "Digital Readiness & Intelligent Systems Ltd (D-Ready)",
      where: "Remote, UK based",
      period: "Apr 2026 – Present",
      points: [
        "Sole developer and technical lead for RAISE-Me, an agentic AI platform for skills assessment, training and employment, taken from concept to working product.",
        "Four-agent system orchestrated across OpenAI, Anthropic and Gemini behind a unified inference layer with per-task routing, automatic fallback and streaming.",
        "Retrieval end to end: document ingestion, chunking, embeddings, semantic search over pgvector, and citation-grounded answers.",
        "Multimodal inference with real-time speech and avatar conversation via LiveKit and WebRTC.",
        "Evaluation harness with rubric-based LLM scoring and regression tests; explainability, bias monitoring and audit trails.",
        "Shipped the full stack solo (Next.js, FastAPI, Node.js, PostgreSQL on GCP with Docker), with Claude Code and Cursor at the core of the workflow.",
      ],
    },
    {
      id: "huawei",
      tab: "Huawei",
      title: "System Engineer (Analytics and AI Automation)",
      org: "Huawei Technologies Co., Ltd.",
      where: "Dhaka, Bangladesh",
      period: "Jul 2024 – Apr 2026",
      points: [
        "Built a natural-language KPI query system: engineers ask network-performance questions in plain language and get answers generated straight from telecom datasets, no manual SQL.",
        "Project lead for PowerStar 2.0 across most of Robi Axiata's national network, using KPI analytics and predictive modelling to reach 7.79% energy savings from pilot to permanent rollout.",
        "Forecast suppressed LTE traffic with statistical and ML models (WinsCloud); the forecast fed the proposal that won a 2025 Robi purchase order for new sites and cell expansions.",
        "Built a 50+ module KPI management tool for Robi Axiata and TashiCell (Bhutan) across LTE, GSM, NR and UMTS counters, automating ingestion and reporting.",
        "ML models for KPI forecasting and anomaly detection, surfaced in a CX KPI dashboard that sped up root-cause analysis during the Ericsson-to-Huawei swap in Dhaka.",
        "Python ETL pipelines joining LTE and GSM datasets, cutting reporting time by about 40% and manual workload by about half.",
      ],
    },
    {
      id: "growth",
      tab: "Growth and Analytics",
      title: "Associate Growth Engineer",
      org: "Growth and Analytics Ltd.",
      where: "Remote, UK based",
      period: "May 2024 – Jun 2024",
      points: [
        "Built and instrumented web platforms with Webflow, Framer and Figma.",
        "Analysed user behaviour with Mixpanel, Google Tag Manager and JavaScript.",
      ],
    },
  ],

  stats: [
    { value: "7.79%", label: "power saved by PowerStar 2.0 on Robi Axiata's network" },
    { value: "4", label: "production agents in RAISE-Me, built solo" },
    { value: "40%", label: "less time spent on network reporting after I automated it" },
    { value: "4×", label: "Galloping Horse Awards at Huawei, in under two years" },
  ],

  projects: [
    {
      name: "Autonomous Trading Agentic AI",
      description:
        "An agentic workflow with typed tools, multi-step reasoning, validated outputs and deterministic guardrails on every action.",
      tech: ["Python", "Agents", "Tool calling", "Guardrails"],
      thumbnail: "/images/projects/project-trading-agent.png" as string | null,
      link: "https://github.com/saminista7/autonomous_trading_agentic_ai_mvp",
      tone: "lime" as Tone,
    },
    {
      name: "ENF Timestamp Forensics",
      description:
        "Parses open power-grid frequency data and matches short frequency traces against long references fast, using FFT cross-correlation and prefix sums.",
      tech: ["Python", "Signal processing", "FFT"],
      thumbnail: null as string | null,
      link: "https://github.com/saminista7/enf-timestamp-forensics",
      tone: "yellow" as Tone,
    },
    {
      name: "ASR Evaluation System",
      description:
        "Reproducible pipelines for benchmarking Bangla and English speech recognition models, with text normalisation and automated WER/CER scoring.",
      tech: ["Python", "Whisper", "FastAPI", "Docker"],
      thumbnail: "/images/projects/asr_system.png" as string | null,
      link: "https://github.com/saminista7/asr-evaluation-system",
      tone: "pink" as Tone,
    },
    {
      name: "Bangla Sarcasm and Emoji NLP",
      description:
        "Transformer-based Bengali sarcasm and offensive-language detection that reads emoji as context instead of stripping them.",
      tech: ["Transformers", "mBERT", "NLP"],
      thumbnail: "/images/projects/project-bangla-nlp.jpg" as string | null,
      link: "https://github.com/saminista7/bangla-sarcasm-emoji-nlp",
      tone: "lavender" as Tone,
    },
  ],

  earlierWork: [
    { name: "GlowForge churn analysis (SQL)", link: "https://github.com/saminista7/glowForge_churn_analysis_sql" },
    { name: "AUST canteen web app", link: "https://github.com/saminista7/aust_canteen_website" },
    { name: "e-Ghatak Android app", link: "https://github.com/saminista7/e-ghatak-android-app" },
    { name: "Surviving AUST, a C++/OpenGL game", link: "https://github.com/saminista7/surviving-aust-game" },
    { name: "My Event Planner (Java)", link: "https://github.com/saminista7/my_event_planner_java" },
  ],

  publications: [
    {
      title: "Hybrid Deep Learning for Smart Grid SCADA Intrusion Detection with Mutual Information Feature Selection",
      venue: "Scientific Reports (Nature Portfolio)",
      year: "2026",
      note: "CNN-Transformer-BiGRU hybrid with mutual-information feature selection; 0.94 ROC-AUC.",
      doi: "10.1038/s41598-026-70577-4",
    },
    {
      title: "PruDensNet: A Parameter Efficient Depthwise Separable CNN for MRI Based Brain Tumor Classification",
      venue: "Frontiers in Medicine",
      year: "2026",
      note: "Depthwise separable CNN with SE blocks and SpatialGate; 96.05% test accuracy on a four-class MRI benchmark.",
      doi: "10.3389/fmed.2026.1743015",
    },
    {
      title: "Emoji Infused Bengali Sarcasm and Offensive Language Analysis",
      venue: "IEEE ICCIT",
      year: "2025",
      note: "Introduced AUST-Sarc, a public Bengali dataset of 2,649 sentences with emoji-based context.",
      doi: "10.1109/ICCIT68739.2025.11491479",
    },
  ],

  awards: [
    {
      title: "PowerStar 2.0 Project Leader",
      year: "2026",
      text: "Led the pilot and rollout of Huawei's AI-powered energy optimisation solution: 7.79% power savings on Robi Axiata's network.",
    },
    {
      title: "CX Swap Dashboard",
      year: "2026",
      text: "A KPI dashboard for Robi Axiata's Dhaka modernisation, supporting the Ericsson-to-Huawei vendor swap.",
    },
    {
      title: "Best Insight Presentation",
      year: "2025",
      text: "Found energy-saving opportunities in KPI data and turned them into decisions the business could act on.",
    },
    {
      title: "SEC Rising Star",
      year: "2024",
      text: "Analytics automation and a natural-language KPI query system that made network data easy to reach.",
    },
  ],

  education: {
    degree: "B.Sc. in Computer Science and Engineering",
    school: "Ahsanullah University of Science and Technology",
    period: "2020 – 2024",
  },
};
