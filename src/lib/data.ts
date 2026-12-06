import { Project, SkillNode, TimelineMilestone, AchievementItem } from "./types";

export const PERSONAL_INFO = {
  name: "Karthik Sherigara",
  roles: [
    "AI Engineer",
    "Full Stack Developer",
    "Computer Engineering Student",
    "Builder",
  ],
  tagline: "Building AI systems, intelligent products, and scalable software.",
  altTagline: "Turning ideas into intelligent systems.",
  heroSubtext: "Building AI systems, intelligent workflows, and scalable products.",
  about: {
    lead: "I am a Computer Engineering student focused on Artificial Intelligence, Full Stack Development, and intelligent systems.",
    paragraph2: "I enjoy turning ideas into real products through code, experimentation, and problem solving.",
    paragraph3: "I actively work on AI projects, developer tools, and modern web applications.",
    statement: "Engineering intelligent software from first principles — where deterministic systems meet probabilistic AI reasoning.",
  },
  socials: {
    github: "https://github.com/KSS-1227",
    linkedin: "https://www.linkedin.com/in/karthik-sherigara-406449453",
    email: "sherigarakarthik17@gmail.com",
  },
  location: "India // Remote Available",
  status: "Available for High-Impact Roles & Collaborations",
};

export const PROJECTS: Project[] = [
  {
    id: "trademind",
    title: "TradeMind",
    subtitle: "AI-Powered Trading & Market Intelligence",
    tagline: "Real-time market comprehension, sentiment signals, and quantitative equity analysis",
    description: "AI-powered trading and market intelligence platform built to analyze price action, market sentiment, and portfolio risk.",
    longDescription: "TradeMind unifies live market telemetry, technical indicator pipelines, and sentiment analysis into an interactive decision-support workspace for traders and analysts.",
    tags: ["React", "Python", "FastAPI", "Market Data", "Technical Analysis", "LLMs"],
    metrics: [
      { label: "Signal Latency", value: "< 350ms" },
      { label: "Market Coverage", value: "Equities & ETFs" },
      { label: "Risk Engine", value: "Live Telemetry" },
    ],
    architecture: {
      input: "Live OHLCV Market Feeds, Technical Indicators, Market News Sentiment",
      processing: [
        "FastAPI async market data ingestion and indicator computation",
        "Multi-factor momentum, volatility, and sentiment scoring pipeline",
        "Streaming LLM market commentary anchored to real price metrics",
      ],
      output: "Interactive trading workspace with signal alerts, risk ratios, and equity breakdown",
      insight: "Combines deterministic quantitative indicators with contextual market reasoning instead of opaque black-box calls.",
    },
    highlights: [
      "Built custom FastAPI backend streaming live market signals and indicator metrics to the frontend",
      "Engineered technical + sentiment fusion pipelines for clear, verifiable trade setups",
      "Designed an interactive React dashboard with price charts, risk metrics, and watchlist tracking",
    ],
    status: "Production",
    color: "#C87D55",
    githubUrl: "https://github.com/KSS-1227/TradeMind",
    demoUrl: "#",
  },
  {
    id: "graphrag",
    title: "Multi-Modal GraphRAG Chatbot",
    subtitle: "AWS Hackathon // Multi-Modal Knowledge Graph Assistant",
    tagline: "Connecting multi-modal embeddings with structural relationship graphs",
    description: "Multi-modal GraphRAG chatbot built for the AWS Hackathon, combining text and visual document understanding with knowledge graph traversal.",
    longDescription: "Built for the AWS Hackathon, this Multi-Modal GraphRAG Chatbot bridges dense cross-modal embeddings with explicit knowledge graphs so users can query across documents, diagrams, and images with grounded multi-hop reasoning.",
    tags: ["Python", "AWS", "Multi-Modal", "GraphRAG", "Vector Databases", "FastAPI"],
    metrics: [
      { label: "Multi-Hop Accuracy", value: "+38% vs Dense RAG" },
      { label: "Graph Traversal", value: "Sub-50ms" },
      { label: "Input Modalities", value: "Text + Visual" },
    ],
    architecture: {
      input: "Text queries, PDFs, diagrams, and multi-modal document corpora",
      processing: [
        "Multi-modal parsing & entity-relation extraction",
        "Knowledge graph construction with community clustering",
        "Dual retrieval: dense vector proximity + graph traversal",
      ],
      output: "Grounded conversational responses with relationship path evidence",
      insight: "Solves global and cross-modal questions that standard single-chunk vector RAG misses.",
    },
    highlights: [
      "Built multi-modal GraphRAG chatbot pipeline for the AWS Hackathon",
      "Combined graph relevance traversal with dense semantic similarity",
      "Delivered grounded conversational responses across mixed text and visual sources",
    ],
    status: "Active Research",
    color: "#C87D55",
    githubUrl: "https://github.com/KSS-1227/awshackathon",
    demoUrl: "#",
  },
  {
    id: "ai-research-assistant",
    title: "AI Research Assistant",
    subtitle: "Autonomous Information Synthesis Engine",
    tagline: "Distilling complex academic literature into actionable research intelligence",
    description: "Research-focused AI system built to simplify information retrieval and synthesis.",
    longDescription: "Engineered to drastically shorten literature review cycles for engineers and researchers. The system autonomously retrieves preprint papers from arXiv, extracts mathematical formulation bounds, compares experimental baselines, and drafts comparative analysis matrices.",
    tags: ["Python", "LangChain", "FastAPI", "Hybrid Search", "React", "Vector Embeddings"],
    metrics: [
      { label: "Time Saved", value: "70% per paper" },
      { label: "Math OCR & Parsing", value: "LaTeX Ready" },
      { label: "Synthesis Speed", value: "12s / 20-page doc" },
    ],
    architecture: {
      input: "arXiv IDs, PDF Research Papers, Conference Proceeding DOIs",
      processing: [
        "Multi-modal document parser preserving formulas, tables, and figure captions",
        "LangChain agentic workflow with self-reflection and source citation verification",
        "Recursive summarization preserving core methodology differences and benchmark tables",
      ],
      output: "Comprehensive comparative briefing with clickable LaTeX proofs and code implementations",
      insight: "Employs an iterative verification loop where an evaluator agent tests generated claims against the original paper text.",
    },
    highlights: [
      "Built multi-agent research workflow featuring search, synthesis, and fact-checking sub-agents",
      "Integrated LaTeX rendering and code snippet extraction for instant algorithmic reproducibility",
      "Optimized document embeddings using hybrid BM25 + dense semantic retrieval for rare terminology",
    ],
    status: "Prototype",
    color: "#D6C7B2",
    githubUrl: "https://github.com/KSS-1227/ai-research-assistant",
    demoUrl: "#",
  },
];

export const SKILL_NODES: SkillNode[] = [
  { id: "python", name: "Python", category: "ai", level: 95, connections: ["ml", "dl", "fastapi", "langchain"], description: "Core weapon for AI pipelines, deep learning modeling, async workers, and algorithm design." },
  { id: "java", name: "Java", category: "backend", level: 85, connections: ["sql", "docker", "rest"], description: "Object-oriented systems, data structures, concurrent algorithms, and enterprise engineering." },
  { id: "ml", name: "Machine Learning", category: "ai", level: 90, connections: ["python", "dl", "fastapi"], description: "Supervised & unsupervised algorithms, feature engineering, statistical modeling, Scikit-learn." },
  { id: "dl", name: "Deep Learning", category: "ai", level: 88, connections: ["python", "ml", "langchain"], description: "Transformers, neural network architectures, PyTorch, embedding spaces, and attention mechanisms." },
  { id: "react", name: "React", category: "frontend", level: 92, connections: ["nodejs", "rest", "supabase"], description: "Next.js, reactive state architectures, high-performance web applications, fluid micro-interactions." },
  { id: "nodejs", name: "Node.js", category: "backend", level: 88, connections: ["react", "rest", "mongodb", "docker"], description: "Event-driven backend services, serverless execution, real-time WebSockets, and tooling." },
  { id: "fastapi", name: "FastAPI", category: "backend", level: 92, connections: ["python", "docker", "rest", "ml"], description: "High-throughput asynchronous Python microservices, Pydantic validation, OpenAPI specifications." },
  { id: "docker", name: "Docker", category: "tools", level: 84, connections: ["fastapi", "nodejs", "python"], description: "Containerized reproducible environments, multi-stage builds, production deployment pipelines." },
  { id: "git", name: "Git", category: "tools", level: 92, connections: ["docker", "python", "react"], description: "Version control workflows, atomic commits, branch orchestration, and collaborative development." },
  { id: "rest", name: "REST APIs", category: "backend", level: 94, connections: ["fastapi", "nodejs", "react"], description: "Stateless API design, JWT auth, rate limiting, clean contract architecture, and SSE streaming." },
  { id: "supabase", name: "Supabase", category: "backend", level: 86, connections: ["react", "sql"], description: "Postgres vector extensions (pgvector), row-level security, instant realtime subscriptions, Auth." },
  { id: "langchain", name: "LangChain", category: "ai", level: 90, connections: ["python", "dl", "fastapi"], description: "LLM application orchestration, autonomous agent loops, prompt templates, RAG chains." },
  { id: "mongodb", name: "MongoDB", category: "backend", level: 84, connections: ["nodejs", "rest"], description: "Flexible document store architectures, aggregation pipelines, dynamic indexing for rapid iteration." },
  { id: "sql", name: "SQL", category: "backend", level: 88, connections: ["supabase", "java", "python"], description: "Relational modeling, complex joins, query optimization, ACID transactions, PostgreSQL." },
];

export const TIMELINE: TimelineMilestone[] = [
  {
    year: "2025",
    title: "AI & ML Training Program",
    tagline: "Foundations & Deep Conceptual Immersion",
    description: "Focused on practical AI and machine learning concepts. Mastered mathematical intuition behind neural networks, probability theory, deep learning frameworks, and hands-on algorithm implementations.",
    highlights: [
      "Deep dive into supervised/unsupervised machine learning mathematics",
      "Implementation of core neural architectures from first principles",
      "Hands-on computer vision and natural language processing labs",
    ],
    status: "Completed",
    icon: "Brain",
  },
  {
    year: "2026",
    title: "Hackathons • AI Projects • Product Building",
    tagline: "High-Velocity Engineering & Autonomous Product Creation",
    description: "Intense execution phase focused on shipping full-stack AI products, competing in cutting-edge hackathons, and architecting systems like TradeMind and GraphRAG. Bridging academic AI into tangible user-facing systems.",
    highlights: [
      "Engineered GraphRAG knowledge graph retrieval system",
      "Built TradeMind financial research assistant with async streaming backend",
      "Participated in high-intensity engineering hackathons and open-source contributions",
      "Mastered production Next.js, FastAPI, vector embeddings, and LLM orchestration",
    ],
    status: "In Flight",
    icon: "Rocket",
  },
  {
    year: "2027",
    title: "AI Engineer • Software Developer • Builder",
    tagline: "Next-Gen Intelligent Systems & High-Impact Leadership",
    description: "Graduation and launching into full-time roles as an AI Engineer and Software Developer. Building enterprise-scale autonomous agents, neuro-symbolic reasoning pipelines, and software that shapes tomorrow's AI landscape.",
    highlights: [
      "Engineering resilient, large-scale distributed AI infrastructure",
      "Pushing boundaries in autonomous reasoning and contextual knowledge graphs",
      "Shipping products at the intersection of intelligence, design, and systems engineering",
    ],
    status: "Vision Horizon",
    icon: "Cpu",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "projects",
    metric: "15+",
    label: "Projects Built",
    sublabel: "End-to-End Systems",
    category: "Software & AI",
    detail: "Spanning AI financial assistants, graph retrieval engines, developer tools, and responsive web applications.",
  },
  {
    id: "hackathons",
    metric: "Active",
    label: "Hackathons Participated",
    sublabel: "Rapid Prototyping",
    category: "Competition & Innovation",
    detail: "Collaborating with high-performing peers under tight deadlines to formulate novel software solutions.",
  },
  {
    id: "experiments",
    metric: "50+",
    label: "AI Experiments",
    sublabel: "Models & Architectures",
    category: "Machine Learning Labs",
    detail: "Systematic benchmarks across embeddings, prompt topologies, quantization, and vector distance algorithms.",
  },
  {
    id: "degree",
    metric: "In Progress",
    label: "Engineering Degree",
    sublabel: "Computer Engineering",
    category: "Academic Foundation",
    detail: "Rigorous training in computer architecture, operating systems, data structures, and algorithmic complexity.",
  },
  {
    id: "trajectory",
    metric: "2027",
    label: "Future Goals",
    sublabel: "Autonomous AI Frontier",
    category: "Vision & Trajectory",
    detail: "Focused on bridging deterministic software reliability with cutting-edge frontier model capabilities.",
  },
];

