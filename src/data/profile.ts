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
  cv: "/Ahnaf_Samin_CV.pdf",
  github: "https://github.com/saminista7",
  linkedin: "https://www.linkedin.com/in/ahnafsaminbd7/",
  raiseme: "https://raiseme.io",
  scholar: "https://scholar.google.com/citations?user=47pPaFUAAAAJ",
  orcid: "https://orcid.org/0009-0004-1047-6632",

  typed: ["AI products", "agentic AI", "RAG systems", "voice agents", "LLM evals"],

  summary:
    "I build AI products that solve real problems, and I take them from zero to product-ready: framing the problem, architecture, the full-stack build, evaluation and deployment. I built RAISE-Me that way, on my own: four agents across OpenAI, Anthropic and Gemini, with retrieval, real-time voice and evals. Before that, at Huawei, I led an AI energy-optimisation rollout across most of Robi Axiata's national network that cut power use by 7.79%, and won four Galloping Horse Awards in under two years.",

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
        "Python ETL pipelines joining LTE and GSM datasets, cutting reporting time by about 70% and manual workload by about half.",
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
    { value: "7.79%", label: "power saved by PowerStar 2.0 on Robi Axiata's network", note: "power" },
    { value: "4", label: "AI agents in RAISE-Me, built solo", note: "agents" },
    { value: "70%", label: "less time spent on network reporting after I automated it", note: "reporting" },
    { value: "4×", label: "Galloping Horse Awards at Huawei, in under two years", note: "horse" },
  ],

  projects: [
    {
      name: "Zero-Downtime Delivery on Kubernetes",
      description:
        "A Helm chart and pipeline that roll out a new version under live traffic on a three node cluster and fail the build if one request is dropped. A broken release rolls itself back.",
      tech: ["Kubernetes", "Helm", "GitHub Actions", "Docker", "PostgreSQL"],
      thumbnail: null as string | null,
      link: "https://github.com/saminista7/k8s-zero-downtime-delivery",
      tone: "yellow" as Tone,
    },
    {
      name: "Serverless Ingest on AWS with Terraform",
      description:
        "A Terraform module for an S3, SQS, Lambda and DynamoDB pipeline. CI creates it on an AWS emulator, pushes files through it, checks the dead letter path, and tears it down.",
      tech: ["Terraform", "AWS", "Lambda", "Python", "checkov"],
      thumbnail: null as string | null,
      link: "https://github.com/saminista7/terraform-serverless-ingest",
      tone: "pink" as Tone,
    },
    {
      name: "Chat App with Docker Compose",
      description:
        "A real-time chat app run the way a small service would be: nginx in front, two app containers sharing messages through Redis, Prometheus and Grafana, and a deploy script that rolls back.",
      tech: ["Docker Compose", "nginx", "Redis", "Prometheus", "Grafana"],
      thumbnail: null as string | null,
      link: "https://github.com/saminista7/chat-app-docker-deploy",
      tone: "lavender" as Tone,
    },
    {
      name: "Quran Ustaad",
      description:
        "A prototype for learning Quran recitation. Tap any word to hear that exact word and get its tajweed rules explained, built on a Python pipeline with a rule engine I wrote for tajweed.",
      tech: ["Python", "JavaScript", "Web Audio API", "Text to speech"],
      thumbnail: "/images/projects/project-quran-ustaad.png" as string | null,
      link: "https://github.com/saminista7/quran-ustaad",
      tone: "lime" as Tone,
    },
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


  /** Short labels on the page open these on click. Facts only, from CV v10 and the master profile. */
  notes: {
    power: {
      kicker: "Huawei · 2025 to 2026",
      title: "PowerStar 2.0: 7.79% less power",
      body: "PowerStar 2.0 is Huawei's AI-powered energy optimisation solution for mobile networks. As project lead, I used KPI analytics and predictive modelling to take it from pilot to permanent rollout across most of Robi Axiata's national network. Robi is one of Bangladesh's largest mobile operators. Network power use fell by 7.79%.",
    },
    agents: {
      kicker: "D-Ready · 2026",
      title: "Four agents, one developer",
      body: "RAISE-Me runs four AI agents. Evaluate-Me assesses skills by voice and documents, Train-Me builds the learning path, Jobify-Me matches roles to evidence and Place-Me supports the placement. I designed and built all of it as the sole developer, from concept to working product.",
      link: { href: "https://raiseme.io", label: "raiseme.io" },
    },
    llm: {
      kicker: "RAISE-Me",
      title: "Three LLM providers, one inference layer",
      body: "The agents run on OpenAI, Anthropic and Gemini models behind one inference layer I built. Each task goes to the model that suits it, with automatic fallback if a provider fails, streaming responses and schema-validated outputs.",
    },
    reporting: {
      kicker: "Huawei",
      title: "About 70% less reporting time",
      body: "Network KPI reporting was manual. I replaced it with Python ETL pipelines that join LTE and GSM data and generate the KPIs and reports automatically. Reporting time dropped by about 70% and manual workload by about half.",
    },
    horse: {
      kicker: "Huawei · 2024 to 2026",
      title: "Four Galloping Horse Awards",
      body: "The Galloping Horse Award is an award Huawei gives internally to recognise standout work. I received four in under two years: SEC Rising Star (2024), Best Insight Presentation (2025), PowerStar 2.0 Project Leader (2026) and CX Swap Dashboard (2026).",
    },
    spin: {
      kicker: "What I build",
      title: "Agents, RAG, voice, evals",
      body: "Agent systems that plan and call tools, retrieval that cites its sources, real-time voice and avatar interfaces, and evaluation harnesses that measure quality instead of hoping for it.",
    },
  },

  /** Notes for the names in the trust strip. */
  trustNotes: {
    "Huawei Technologies": {
      kicker: "Jul 2024 to Apr 2026 · Dhaka",
      title: "Huawei Technologies",
      body: "System Engineer (Analytics and AI Automation). Forecasting, anomaly detection, KPI analytics and automation for mobile network operators, plus a natural-language KPI query system for engineers.",
    },
    "Robi Axiata": {
      kicker: "Operator, Bangladesh",
      title: "Robi Axiata",
      body: "One of Bangladesh's largest mobile operators. For Robi I led the PowerStar 2.0 rollout (7.79% power saved), built KPI tooling and the CX Swap dashboard for its Dhaka modernisation, and my traffic forecast fed the proposal that won a 2025 purchase order.",
    },
    "TashiCell, Bhutan": {
      kicker: "Operator, Bhutan",
      title: "TashiCell",
      body: "A mobile operator in Bhutan. The 50+ module KPI management tool I built at Huawei served TashiCell alongside Robi, covering LTE, GSM, NR and UMTS counters.",
    },
    "D-Ready, UK": {
      kicker: "Apr 2026 to now · remote",
      title: "D-Ready",
      body: "Digital Readiness & Intelligent Systems Ltd, a UK-based company. I'm its AI Engineer, working remotely, and the sole developer and technical lead of RAISE-Me.",
      link: { href: "https://raiseme.io", label: "raiseme.io" },
    },
    "Scientific Reports": {
      kicker: "Nature Portfolio · 2026",
      title: "Scientific Reports",
      body: "Hybrid deep learning for smart-grid SCADA intrusion detection, with mutual-information feature selection.",
      link: { href: "https://doi.org/10.1038/s41598-026-70577-4", label: "Read the paper" },
    },
    "Frontiers in Medicine": {
      kicker: "2026",
      title: "Frontiers in Medicine",
      body: "PruDensNet, a parameter-efficient CNN for MRI brain tumour classification, reaching 96.05% test accuracy on a four-class benchmark.",
      link: { href: "https://doi.org/10.3389/fmed.2026.1743015", label: "Read the paper" },
    },
    "IEEE ICCIT": {
      kicker: "2025",
      title: "IEEE ICCIT",
      body: "Emoji-aware Bengali sarcasm and offensive-language detection, introducing AUST-Sarc, a public dataset of 2,649 sentences.",
      link: { href: "https://doi.org/10.1109/ICCIT68739.2025.11491479", label: "Read the paper" },
    },
  } as Record<string, { kicker: string; title: string; body: string; link?: { href: string; label: string } }>,

  /** What each tool pill means in my work. */
  toolNotes: {
    OpenAI: "One of the three model providers behind RAISE-Me's inference layer.",
    "Anthropic Claude": "A model provider in RAISE-Me, and Claude Code is at the core of how I build.",
    "Google Gemini": "The third model provider in RAISE-Me, routed per task with automatic fallback.",
    LangGraph: "Agentic framework for building and orchestrating multi-step agents.",
    LangChain: "Framework for tool calling, retrieval and agent pipelines.",
    MCP: "Model Context Protocol: a standard way to connect agents to tools and data.",
    pgvector: "Vector search inside PostgreSQL. RAISE-Me's semantic search and citation-grounded answers run on it.",
    FastAPI: "Python API backend, used in RAISE-Me and the ASR evaluation system.",
    "Next.js": "RAISE-Me's front end (and this site).",
    LiveKit: "Real-time speech and avatar conversations in RAISE-Me.",
    WebRTC: "The real-time media layer under RAISE-Me's voice and avatar sessions.",
    PyTorch: "Deep learning: CNNs, RNNs and transformers for forecasting, classification and research.",
    "Hugging Face": "Transformer models for NLP, such as mBERT for Bangla sarcasm detection.",
    Docker: "Containers for shipping RAISE-Me to GCP and for reproducible evaluation pipelines.",
    GCP: "Where RAISE-Me is deployed.",
    PostgreSQL: "RAISE-Me's database, with Alembic migrations and pgvector.",
  } as Record<string, string>,

  /** Problem, what I built, result. */
  cases: [
    {
      where: "D-Ready · RAISE-Me",
      problem: "Skills assessment, training and job matching ran as separate, form-based steps.",
      built: "A four-agent platform that assesses skills by voice and documents, builds the learning path, matches roles to evidence and supports placement.",
      result: "Taken from concept to a working product by one developer: me.",
      tone: "lime",
    },
    {
      where: "Huawei · for Robi Axiata",
      problem: "Running a national mobile network uses a great deal of energy.",
      built: "Led the rollout of PowerStar 2.0, Huawei's AI-powered energy optimisation, guided by KPI analytics and predictive modelling.",
      result: "7.79% power saved across most of Robi Axiata's national network.",
      tone: "yellow",
    },
    {
      where: "Huawei",
      problem: "Engineers needed SQL or a report request to answer simple network questions.",
      built: "A natural-language KPI query system that answers plain-language questions straight from telecom datasets.",
      result: "No manual SQL or report requests; recognised with the SEC Rising Star award.",
      tone: "pink",
    },
    {
      where: "Huawei · for Robi Axiata",
      problem: "The operator needed evidence for where to add sites and cells.",
      built: "Statistical and ML forecasts of suppressed LTE traffic from six months of daily and a week of hourly KPI data.",
      result: "Fed the proposal that won a 2025 Robi purchase order for new sites and cell expansions.",
      tone: "lavender",
    },
    {
      where: "Huawei · Dhaka modernisation",
      problem: "Swapping Ericsson for Huawei equipment across Dhaka made root-cause analysis slow.",
      built: "ML forecasting and anomaly detection surfaced in a CX KPI dashboard.",
      result: "Faster root-cause analysis through the swap, and a Galloping Horse Award.",
      tone: "lime",
    },
    {
      where: "Huawei",
      problem: "KPI reporting across LTE and GSM was manual.",
      built: "Python ETL pipelines that join the datasets and generate KPIs and reports automatically.",
      result: "About 70% less reporting time and about half the manual workload.",
      tone: "yellow",
    },
  ],

  /** Zero to product-ready, as I did it for RAISE-Me. */
  process: [
    {
      step: "Frame the problem",
      text: "Turn a fuzzy need into requirements, user flows and what success looks like.",
      proof: "RAISE-Me started as a concept; I shaped it into four agents with clear jobs.",
    },
    {
      step: "Architect",
      text: "Design the system: agents and their tools, data model, retrieval, model routing and fallbacks.",
      proof: "One inference layer over OpenAI, Anthropic and Gemini, with per-task routing.",
    },
    {
      step: "Build the full stack",
      text: "Front end, APIs, database and real-time media, built and wired together.",
      proof: "Next.js, FastAPI, Node.js, PostgreSQL with pgvector and Alembic, LiveKit and WebRTC.",
    },
    {
      step: "Evaluate",
      text: "Measure quality before users do, and keep measuring after every change.",
      proof: "Rubric-based LLM scoring and regression tests over fixed scenarios.",
    },
    {
      step: "Ship",
      text: "Containerise, deploy and keep the release path repeatable.",
      proof: "Docker on GCP, Git, with Claude Code and Cursor in the workflow.",
    },
    {
      step: "Run responsibly",
      text: "Keep it explainable, fair, auditable and affordable once it is live.",
      proof: "Explainability, bias monitoring, audit trails and context-window budgeting.",
    },
  ],

  /** Scannable skills, from CV v10. */
  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "PHP"] },
    { group: "Generative AI", items: ["OpenAI, Claude, Gemini APIs", "RAG", "Embeddings", "Hybrid search", "Reranking", "Citation grounding", "Structured outputs", "LLM evaluation", "Context engineering"] },
    { group: "Agents", items: ["Multi-agent orchestration", "LangGraph", "LangChain", "Tool calling", "MCP", "Guardrails", "Human-in-the-loop"] },
    { group: "Machine learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face", "Forecasting", "Anomaly detection", "NLP"] },
    { group: "Engineering", items: ["Next.js", "React", "FastAPI", "Node.js", "REST APIs", "LiveKit", "WebRTC", "PostgreSQL", "pgvector", "Alembic", "Docker", "GCP", "Git"] },
    { group: "Data", items: ["pandas", "numpy", "ETL pipelines", "Power BI", "Tableau", "Advanced Excel"] },
  ],

  glance: [
    { k: "Role", v: "AI Engineer, full stack" },
    { k: "Experience", v: "2+ years in industry, since 2024" },
    { k: "Works", v: "Remote with UK teams since 2024 · Dhaka, UTC+6" },
    { k: "Education", v: "B.Sc. Computer Science and Engineering, AUST (2020 to 2024)" },
    { k: "Languages", v: "English (fluent), Bangla (native)" },
    { k: "Research", v: "3 peer-reviewed papers, incl. Scientific Reports" },
  ],

  /** Quotes are verbatim from signed recommendation letters (Nov 2026), trimmed only with […].
   *  Sifat Sikder's are his own words (grammar tidied) plus a paragraph he approved, 28 Nov 2026. */
  testimonials: [
    {
      quote:
        "He is reliable. Late tasks were usually done before I had to ask, and he picks up new tools fast.",
      more:
        "“I made him the person in charge of PowerStar 2.0, an energy-saving project across most of Robi Axiata's network. He took it from a year-long trial to a permanent rollout […] He is reliable. Late tasks were usually done before I had to ask, and he picks up new tools fast. When he first told me he wanted to leave […], I asked him to stay, because he was not easy to replace.”",
      name: "Chando Shagar",
      role: "Director, South Asia Service Experience Consulting & System Integration, Huawei Technologies (Bangladesh)",
      relation: "His direct manager at Huawei",
      initials: "CS",
      tone: "lime",
    },
    {
      quote:
        "Ahnaf took RAISE-Me from an idea on a whiteboard to a working product on his own. He thinks about the problem before the code, ships fast without cutting corners, and keeps quality measurable. A competent worker who takes responsibility: if I hand some of my worries to Ahnaf, I never have to worry about them again.",
      more:
        "“A competent worker who takes responsibility. If I hand some of my worries to Ahnaf, I never have to worry about them again. Ahnaf took RAISE-Me from an idea on a whiteboard to a working product on his own: four AI agents, voice and avatar conversations, retrieval and evaluation, and the full stack underneath. He thinks about the problem before the code, ships fast without cutting corners, and keeps quality measurable. Working with him felt like working with a small team.”",
      name: "Sifat Sikder",
      role: "CTO, D-Ready (Digital Readiness & Intelligent Systems Ltd)",
      relation: "Works with him on RAISE-Me",
      initials: "SS",
      tone: "pink",
    },
    {
      quote:
        "It was a simple idea, but it showed clear thinking about the problem. […] He tends to finish what he starts.",
      more:
        "“Rather than removing them or treating them as plain symbols, they converted each emoji into its meaning and used that as context for the model, and they showed that the same model did noticeably worse on the same data without this step. It was a simple idea, but it showed clear thinking about the problem. […] I have found him sincere and hard-working, and he tends to finish what he starts.”",
      name: "Prof. Dr. Mohammad Shafiul Alam",
      role: "Professor, Computer Science and Engineering, AUST",
      relation: "Chaired his thesis defence board",
      initials: "MA",
      tone: "yellow",
    },
    {
      quote: "He is hard-working and keeps improving his work after it is graded, not only before.",
      more:
        "“Combining image processing, sequence learning and simple language modelling in one pipeline was a fresh idea for a student project. It was ranked first among the 20 projects in the lab that semester […] He is hard-working and keeps improving his work after it is graded, not only before.”",
      name: "Md. Reasad Zaman Chowdhury",
      role: "Lecturer, Computer Science and Engineering, AUST",
      relation: "Taught his Soft Computing Lab",
      initials: "RC",
      tone: "lavender",
    },
  ],

  education: {
    degree: "B.Sc. in Computer Science and Engineering",
    school: "Ahsanullah University of Science and Technology",
    period: "2020 – 2024",
  },
};
