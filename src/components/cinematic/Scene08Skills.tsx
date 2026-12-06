"use client";

const SKILL_COLUMNS = [
  {
    category: "AI & Reasoning",
    skills: [
      { name: "Machine Learning", detail: "Transformers, Evaluation, Embeddings" },
      { name: "GraphRAG", detail: "Multi-Hop Knowledge Graphs, Neo4j" },
      { name: "Large Language Models", detail: "Prompt Engineering, Structured Output" },
      { name: "RAG Systems", detail: "Hybrid Dense Retrieval, Re-ranking" },
      { name: "Deep Learning", detail: "Neural Architecture Design, Optimization" },
    ],
  },
  {
    category: "Core Engineering",
    skills: [
      { name: "Python", detail: "FastAPI, PyTorch, Async Concurrency" },
      { name: "Next.js", detail: "App Router, Streaming SSR, Edge Runtime" },
      { name: "React", detail: "Component Architecture, Modern React 18" },
      { name: "Node.js", detail: "Event Loop Tuning, High-Throughput APIs" },
      { name: "Java", detail: "Algorithms, Object-Oriented Design" },
    ],
  },
  {
    category: "Systems & Data",
    skills: [
      { name: "System Design", detail: "Distributed Caching, Decoupled Scaling" },
      { name: "Docker", detail: "Containerized Sandboxes, Multi-Stage Builds" },
      { name: "PostgreSQL", detail: "Relational Modeling, pgvector Search" },
      { name: "Supabase", detail: "Realtime Data Sync, Row Level Security" },
      { name: "Git AST & MCP", detail: "Tool Protocol Engines, CI/CD" },
    ],
  },
];

export default function Scene08Skills() {
  return (
    <section
      id="scene-08"
      className="relative w-full min-h-screen py-32 px-8 sm:px-16 lg:px-28 bg-transparent z-10 select-none flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6C7B2]" />
            <span className="text-xs font-mono tracking-widest text-[#D6C7B2] uppercase font-semibold">
              08 // Technical Capabilities
            </span>
          </div>
          <span className="text-xs font-mono text-[#8E8D8A]">
            SYSTEMS & MODELS
          </span>
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h2 className="hero-title-editorial text-gradient-warm leading-none tracking-tight">
            TECHNICAL EXPERTISE
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#D6C7B2] font-light max-w-2xl">
            A Structured Index of Engineering Depth & AI Modeling
          </p>
        </div>

        {/* Elegant Editorial 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SKILL_COLUMNS.map((col) => (
            <div key={col.category} className="space-y-6">
              <div className="border-b border-[#E8E6DF]/10 pb-3">
                <span className="text-xs font-mono text-[#C87D55] uppercase tracking-widest font-semibold">
                  {col.category}
                </span>
              </div>

              <div className="space-y-6">
                {col.skills.map((skill) => (
                  <div key={skill.name} className="space-y-1">
                    <h4 className="font-serif text-xl text-[#F5F5F7] font-medium">
                      {skill.name}
                    </h4>
                    <p className="text-xs font-mono text-[#8E8D8A] font-light">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
