"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Sparkles, Layers, Cpu, Terminal } from "lucide-react";

interface PhysicalProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  githubUrl?: string;
}

const PROJECTS_DATA: PhysicalProject[] = [
  {
    id: "ai-research",
    number: "01",
    title: "AI Research Assistant",
    subtitle: "Autonomous Information Synthesis Engine",
    category: "Research AI",
    description:
      "Research-focused AI assistant engineered to retrieve academic papers from arXiv, parse mathematical formulations and tables, and generate comparative citation-verified synthesis.",
    tags: ["Python", "LangChain", "FastAPI", "Hybrid Search", "React"],
    metrics: [
      { label: "Time Saved", value: "70% / Paper" },
      { label: "Math Parsing", value: "LaTeX Ready" },
      { label: "Synthesis", value: "12s / 20pgs" },
    ],
    accentColor: "#C87D55",
    githubUrl: "https://github.com/KSS-1227/ai-research-assistant",
  },
  {
    id: "semantic-cache",
    number: "02",
    title: "High-Throughput Semantic Cache",
    subtitle: "Low-Latency Vector Routing Layer",
    category: "Infrastructure",
    description:
      "Distributed embedding cache engine built to eliminate redundant LLM inference costs. Leverages quantized vector indexing and cosine margin clustering to serve cached responses with sub-8ms latency.",
    tags: ["Rust / Python", "Redis", "Vector Quantization", "FastAPI"],
    metrics: [
      { label: "Cache Hit Rate", value: "42%" },
      { label: "Latency", value: "Sub-8ms" },
      { label: "Cost Reduction", value: "64%" },
    ],
    accentColor: "#7D9D8B",
  },
  {
    id: "agentic-orchestrator",
    number: "03",
    title: "Self-Healing Multi-Agent Cluster",
    subtitle: "Autonomous Debugging & Verification",
    category: "Agent Architecture",
    description:
      "Multi-agent coordination DAG where specialized worker agents decompose complex software tasks, execute unit tests in isolated sandboxes, inspect stack traces, and submit verified pull requests.",
    tags: ["TypeScript", "Python", "Docker", "Git AST", "LLM Agents"],
    metrics: [
      { label: "Fix Accuracy", value: "89.4%" },
      { label: "Loop Isolation", value: "100% Sandbox" },
      { label: "Cycle Time", value: "< 45s" },
    ],
    accentColor: "#D6C7B2",
  },
];

function ProjectUseCaseVisual({ id, accentColor }: { id: string; accentColor: string }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 100);
    }, 65);
    return () => clearInterval(timer);
  }, []);

  const progressX = 28 + ((step * 2.2) % 224);

  if (id === "ai-research") {
    return (
      <div className="mt-5 rounded-2xl bg-[#0F0F10]/85 border border-[#E8E6DF]/08 p-3">
        <svg className="w-full h-16" viewBox="0 0 280 56">
          <line x1="48" y1="28" x2="140" y2="28" stroke="rgba(232,230,223,0.18)" strokeWidth="1.5" />
          <line x1="140" y1="28" x2="232" y2="28" stroke="rgba(200,125,85,0.3)" strokeWidth="1.5" />
          <circle cx={progressX} cy="28" r="3" fill={accentColor} />
          <rect x="10" y="12" width="44" height="32" rx="6" fill="#161618" stroke="rgba(232,230,223,0.2)" />
          <text x="32" y="31" fill="#E8E6DF" fontSize="8" fontFamily="monospace" textAnchor="middle">arXiv</text>
          <rect x="114" y="12" width="52" height="32" rx="6" fill="#1D1D20" stroke={accentColor} />
          <text x="140" y="31" fill="#F5F5F7" fontSize="8" fontFamily="monospace" textAnchor="middle">PARSE</text>
          <rect x="218" y="12" width="52" height="32" rx="6" fill="#161618" stroke="#7D9D8B" />
          <text x="244" y="31" fill="#7D9D8B" fontSize="8" fontFamily="monospace" textAnchor="middle">CITED</text>
        </svg>
      </div>
    );
  }

  if (id === "semantic-cache") {
    const hitX = 36 + ((step * 2.4) % 208);
    return (
      <div className="mt-5 rounded-2xl bg-[#0F0F10]/85 border border-[#E8E6DF]/08 p-3">
        <svg className="w-full h-16" viewBox="0 0 280 56">
          <path d="M 48,28 Q 140,8 232,28" fill="none" stroke="rgba(125,157,139,0.4)" strokeWidth="1.5" />
          <path d="M 48,28 Q 140,48 232,28" fill="none" stroke="rgba(232,230,223,0.12)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={hitX} cy={28 - Math.sin(((hitX - 36) / 208) * Math.PI) * 10} r="3" fill="#7D9D8B" />
          <rect x="10" y="14" width="44" height="28" rx="6" fill="#161618" stroke="rgba(232,230,223,0.2)" />
          <text x="32" y="31" fill="#E8E6DF" fontSize="8" fontFamily="monospace" textAnchor="middle">QUERY</text>
          <rect x="112" y="6" width="56" height="20" rx="5" fill="#1D1D20" stroke="#7D9D8B" />
          <text x="140" y="19" fill="#7D9D8B" fontSize="7.5" fontFamily="monospace" textAnchor="middle">HIT &lt;8ms</text>
          <rect x="224" y="14" width="46" height="28" rx="6" fill="#161618" stroke="#D6C7B2" />
          <text x="247" y="31" fill="#D6C7B2" fontSize="8" fontFamily="monospace" textAnchor="middle">SERVE</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-2xl bg-[#0F0F10]/85 border border-[#E8E6DF]/08 p-3">
      <svg className="w-full h-16" viewBox="0 0 280 56">
        <line x1="42" y1="28" x2="238" y2="28" stroke="rgba(214,199,178,0.25)" strokeWidth="1.5" />
        <circle cx={progressX} cy="28" r="3" fill="#D6C7B2" />
        {["PLAN", "TEST", "TRACE", "PR"].map((lbl, i) => {
          const cx = 34 + i * 70;
          return (
            <g key={lbl}>
              <rect x={cx - 22} y="14" width="44" height="28" rx="6" fill="#161618" stroke={i === 3 ? "#7D9D8B" : "rgba(214,199,178,0.3)"} />
              <text x={cx} y="31" fill={i === 3 ? "#7D9D8B" : "#E8E6DF"} fontSize="7.5" fontFamily="monospace" textAnchor="middle">{lbl}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function TactileProjectCard({ project }: { project: PhysicalProject }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 14, y: -y * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="rounded-3xl glass-editorial p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 relative group select-none"
      style={{
        transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) ${
          isHovered ? "translateY(-6px)" : "translateY(0px)"
        }`,
        boxShadow: isHovered
          ? "0 35px 70px -20px rgba(0, 0, 0, 0.8), 0 0 35px -10px rgba(200, 125, 85, 0.12)"
          : "0 20px 40px -15px rgba(0, 0, 0, 0.6)",
      }}
    >
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-4 mb-6">
          <span className="font-mono text-xs text-[#8E8D8A]">
            PROJ // {project.number}
          </span>
          <span
            className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider"
            style={{
              backgroundColor: "rgba(22, 22, 24, 0.8)",
              color: project.accentColor,
              border: `1px solid rgba(232, 230, 223, 0.1)`,
            }}
          >
            {project.category}
          </span>
        </div>

        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F5F7] group-hover:text-[#E8E6DF] transition-colors leading-tight">
          {project.title}
        </h3>

        <p className="text-xs font-mono text-[#D6C7B2]/80 mt-1 uppercase tracking-wider">
          {project.subtitle}
        </p>

        <p className="text-sm font-light leading-relaxed text-[#8E8D8A] mt-5">
          {project.description}
        </p>

        <ProjectUseCaseVisual id={project.id} accentColor={project.accentColor} />
      </div>

      {/* Metrics & Tags */}
      <div className="mt-8 pt-6 border-t border-[#E8E6DF]/10 space-y-6">
        <div className="grid grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div key={m.label} className="p-3 rounded-xl bg-[#0F0F10]/60 border border-[#E8E6DF]/05">
              <span className="text-[9px] font-mono text-[#8E8D8A] uppercase tracking-wider block">
                {m.label}
              </span>
              <span className="text-sm sm:text-base font-serif text-[#E8E6DF] mt-0.5 block">
                {m.value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-[#161618] text-[10px] font-mono text-[#8E8D8A] border border-[#E8E6DF]/06"
              >
                {tag}
              </span>
            ))}
          </div>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#E8E6DF]/15 bg-[#161618] px-3 py-1 font-mono text-[10px] text-[#E8E6DF] hover:border-[#C87D55]/60 transition-colors"
            >
              <span>Repo</span>
              <ArrowUpRight className="h-3 w-3 text-[#C87D55]" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectObjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent z-10"
    >
      {/* Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E6DF]/10 pb-8 mb-16">
        <div>
          <div className="editorial-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6C7B2]" />
            <span>04 // Tactile Works</span>
          </div>

          <h2 className="section-title-editorial text-gradient-warm">
            Physical <span className="font-serif italic font-normal text-[#D6C7B2]">Objects</span>
          </h2>

          <p className="mt-3 max-w-xl text-base sm:text-lg text-[#8E8D8A] font-light leading-relaxed">
            Engineering solutions built like physical artifacts — tactile, weighted, and engineered with zero friction.
          </p>
        </div>

        <div className="text-xs font-mono text-[#8E8D8A]">
          <span>INTERACTION // TACTILE 3D DEPTH</span>
        </div>
      </div>

      {/* Grid of Tactile Objects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS_DATA.map((proj) => (
          <TactileProjectCard key={proj.id} project={proj} />
        ))}
      </div>
    </section>
  );
}
