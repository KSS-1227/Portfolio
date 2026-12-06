"use client";

import { useState, useEffect } from "react";
import {
  GitBranch,
  Network,
  Share2,
  Cpu,
  FileText,
  Search,
  Sparkles,
  ArrowRight,
  Database,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const PIPELINE_STEPS = [
  {
    id: "docs",
    title: "01. Multi-Modal Input",
    desc: "Text queries, PDFs, charts, and visual diagrams ingested together",
    icon: FileText,
  },
  {
    id: "embeddings",
    title: "02. Embeddings",
    desc: "Cross-modal semantic chunking & dense vector representations",
    icon: Database,
  },
  {
    id: "graph",
    title: "03. Knowledge Graph",
    desc: "Entity extraction, relationship edges & community clustering",
    icon: Network,
  },
  {
    id: "retriever",
    title: "04. Hybrid Retriever",
    desc: "Graph traversal combined with dense cosine proximity scoring",
    icon: Search,
  },
  {
    id: "llm",
    title: "05. Multi-Modal LLM",
    desc: "Grounded conversational reasoning with graph path context",
    icon: Cpu,
  },
  {
    id: "response",
    title: "06. Grounded Answer",
    desc: "Accurate multi-hop chatbot response with source graph evidence",
    icon: CheckCircle2,
  },
];

export default function GraphRAGShowcase() {
  const [activeStep, setActiveStep] = useState(2);
  const [pulseTime, setPulseTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseTime((t) => t + 1);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="graphrag"
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent z-10"
    >
      {/* Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E6DF]/10 pb-8 mb-16">
        <div>
          <div className="editorial-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span>02 // AWS Hackathon</span>
          </div>

          <h2 className="section-title-editorial text-gradient-warm">
            Multi-Modal <span className="font-serif italic font-normal text-[#D6C7B2]">GraphRAG Chatbot</span>
          </h2>

          <p className="mt-3 max-w-xl text-base sm:text-lg text-[#8E8D8A] font-light leading-relaxed">
            Conversational multi-modal assistant combining visual &amp; document understanding with structural knowledge graphs for grounded multi-hop answers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#8E8D8A]">
          <span>MULTI-HOP ACCURACY: <span className="text-[#C87D55]">+38% VS DENSE RAG</span></span>
          <span>•</span>
          <a
            href="https://github.com/KSS-1227/awshackathon"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E6DF]/15 bg-[#161618] px-4 py-1.5 text-[#E8E6DF] hover:border-[#C87D55]/60 transition-all"
          >
            <span>Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C87D55]" />
          </a>
        </div>
      </div>

      {/* Visual Pipeline Stepper (Documents -> Embeddings -> Graph -> Retriever -> LLM -> Response) */}
      <div className="mb-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {PIPELINE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;

          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-2xl text-left transition-all duration-300 relative border ${
                isActive
                  ? "bg-[#1D1D20] border-[#7D9D8B] shadow-tactile"
                  : isPassed
                  ? "bg-[#161618]/80 border-[#E8E6DF]/10 hover:border-[#E8E6DF]/20"
                  : "bg-[#161618]/40 border-[#E8E6DF]/05 text-[#8E8D8A]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-[#7D9D8B]" : "text-[#8E8D8A]"
                  }`}
                />
                <span className="text-[10px] font-mono text-[#8E8D8A]">
                  0{idx + 1}
                </span>
              </div>
              <h5
                className={`text-xs font-semibold ${
                  isActive ? "text-[#F5F5F7]" : "text-[#D6C7B2]"
                }`}
              >
                {step.title.split(". ")[1]}
              </h5>
              <p className="text-[10px] text-[#8E8D8A] mt-1 line-clamp-2 font-light">
                {step.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Living Graph Network Simulation */}
      <div className="rounded-3xl glass-editorial p-6 sm:p-10 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Canvas: Living Graph Visualizer */}
          <div className="lg:col-span-7 h-[360px] sm:h-[420px] rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 relative overflow-hidden flex items-center justify-center p-6">
            <svg className="w-full h-full" viewBox="0 0 500 340">
              {/* Connecting Lines */}
              <line x1="80" y1="170" x2="180" y2="90" stroke="rgba(125,157,139,0.3)" strokeWidth="1.5" />
              <line x1="80" y1="170" x2="180" y2="250" stroke="rgba(125,157,139,0.3)" strokeWidth="1.5" />
              <line x1="180" y1="90" x2="300" y2="120" stroke="rgba(125,157,139,0.4)" strokeWidth="1.5" />
              <line x1="180" y1="250" x2="300" y2="210" stroke="rgba(125,157,139,0.4)" strokeWidth="1.5" />
              <line x1="300" y1="120" x2="300" y2="210" stroke="rgba(200,125,85,0.4)" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="300" y1="120" x2="420" y2="170" stroke="rgba(125,157,139,0.5)" strokeWidth="2" />
              <line x1="300" y1="210" x2="420" y2="170" stroke="rgba(125,157,139,0.5)" strokeWidth="2" />

              {/* Data Flow Pulse Animation */}
              <circle
                cx={80 + ((pulseTime * 35) % 340)}
                cy={170 - Math.sin((pulseTime * 35) % 340) * 40}
                r="3.5"
                fill="#7D9D8B"
                className="animate-ping"
              />

              {/* Nodes */}
              {/* Input Document Node */}
              <g>
                <circle cx="80" cy="170" r="26" fill="#161618" stroke="#7D9D8B" strokeWidth="2" />
                <text x="80" y="174" fill="#E8E6DF" fontSize="10" fontFamily="monospace" textAnchor="middle">
                  DOCS
                </text>
              </g>

              {/* Entity Node 1 */}
              <g>
                <circle cx="180" cy="90" r="22" fill="#161618" stroke="rgba(232,230,223,0.3)" strokeWidth="1.5" />
                <text x="180" y="94" fill="#D6C7B2" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  ENTITY A
                </text>
              </g>

              {/* Entity Node 2 */}
              <g>
                <circle cx="180" cy="250" r="22" fill="#161618" stroke="rgba(232,230,223,0.3)" strokeWidth="1.5" />
                <text x="180" y="254" fill="#D6C7B2" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  ENTITY B
                </text>
              </g>

              {/* Relationship Cluster 1 */}
              <g>
                <circle cx="300" cy="120" r="28" fill="#1D1D20" stroke="#C87D55" strokeWidth="2" />
                <text x="300" y="123" fill="#E8E6DF" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  RELATION
                </text>
                <text x="300" y="135" fill="#8E8D8A" fontSize="7" fontFamily="monospace" textAnchor="middle">
                  PAGERANK
                </text>
              </g>

              {/* Relationship Cluster 2 */}
              <g>
                <circle cx="300" cy="210" r="28" fill="#1D1D20" stroke="#7D9D8B" strokeWidth="2" />
                <text x="300" y="213" fill="#E8E6DF" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  VECTOR
                </text>
                <text x="300" y="225" fill="#8E8D8A" fontSize="7" fontFamily="monospace" textAnchor="middle">
                  COSINE
                </text>
              </g>

              {/* Synthesized Output Node */}
              <g>
                <circle cx="420" cy="170" r="32" fill="#161618" stroke="#E8E6DF" strokeWidth="2" />
                <text x="420" y="172" fill="#F5F5F7" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  LLM
                </text>
                <text x="420" y="184" fill="#7D9D8B" fontSize="8" fontFamily="monospace" textAnchor="middle">
                  VERIFIED
                </text>
              </g>
            </svg>

            {/* Bottom Left Status */}
            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-[#8E8D8A] flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7D9D8B] animate-ping" />
              <span>LIVE RELATION TRAVERSAL // 50,000+ RESOLVED NODES</span>
            </div>
          </div>

          {/* Right Column: Narrative Insight */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="font-serif text-2xl text-[#E8E6DF]">
              Solving the Global Question Paradox
            </h4>

            <p className="text-sm text-[#8E8D8A] font-light leading-relaxed">
              Standard vector RAG isolates chunks in semantic isolation. When asked macro questions like <span className="text-[#D6C7B2] font-serif italic">&ldquo;What systemic risks link these 20 supplier reports?&rdquo;</span>, naive embeddings fail because no single paragraph contains the answer.
            </p>

            <div className="p-4 rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between text-[#7D9D8B]">
                <span>DUAL RETRIEVAL SCORING</span>
                <span>SUB-50MS</span>
              </div>
              <p className="text-[#8E8D8A] leading-relaxed">
                GraphRAG constructs hierarchical entity clusters using modular community summaries, then traverses paths via random-walk heuristics.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Python", "Neo4j", "Graph Reasoning", "Vector Embeddings", "FastAPI", "LLM Chains"].map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full bg-[#161618] text-[10px] font-mono text-[#D6C7B2] border border-[#E8E6DF]/08"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
