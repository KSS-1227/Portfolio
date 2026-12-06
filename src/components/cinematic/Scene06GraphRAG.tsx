"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Scene06GraphRAG() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((p) => p + 1);
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="scene-06"
      className="relative w-full min-h-screen py-32 px-8 sm:px-16 lg:px-28 bg-transparent z-10 select-none flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7D9D8B]" />
            <span className="text-xs font-mono tracking-widest text-[#7D9D8B] uppercase font-semibold">
              06 // Deep Retrieval Architecture
            </span>
          </div>
          <span className="text-xs font-mono text-[#8E8D8A]">
            RESEARCH & BENCHMARKED
          </span>
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h2 className="hero-title-editorial text-gradient-warm leading-none tracking-tight">
            GRAPHRAG
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#97B4A4] font-light max-w-2xl">
            Knowledge Graph-Enhanced Multi-Hop Retrieval
          </p>
        </div>

        {/* Visual Pipeline Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
          {[
            { step: "01", label: "DOCUMENTS", desc: "Corpus ingestion" },
            { step: "02", label: "EMBEDDINGS", desc: "Vector representations" },
            { step: "03", label: "GRAPH", desc: "Entity resolution" },
            { step: "04", label: "RETRIEVER", desc: "Hybrid PageRank" },
            { step: "05", label: "RESPONSE", desc: "Multi-hop answer" },
          ].map((item, idx) => (
            <div
              key={item.step}
              className="p-4 rounded-2xl bg-[#161618] border border-[#E8E6DF]/08 space-y-1"
            >
              <span className="text-[10px] text-[#7D9D8B] font-bold block">
                STEP {item.step}
              </span>
              <h5 className="text-sm font-semibold text-[#F5F5F7]">
                {item.label}
              </h5>
              <p className="text-[11px] text-[#8E8D8A] font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Knowledge Graph Simulation */}
        <div className="rounded-3xl glass-editorial p-8 sm:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* SVG Visual Graph */}
            <div className="lg:col-span-7 h-[300px] sm:h-[360px] rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 flex items-center justify-center p-6 relative">
              <svg className="w-full h-full" viewBox="0 0 460 260">
                <line x1="60" y1="130" x2="160" y2="70" stroke="rgba(125,157,139,0.35)" strokeWidth="1.5" />
                <line x1="60" y1="130" x2="160" y2="190" stroke="rgba(125,157,139,0.35)" strokeWidth="1.5" />
                <line x1="160" y1="70" x2="280" y2="100" stroke="rgba(125,157,139,0.45)" strokeWidth="1.5" />
                <line x1="160" y1="190" x2="280" y2="160" stroke="rgba(125,157,139,0.45)" strokeWidth="1.5" />
                <line x1="280" y1="100" x2="280" y2="160" stroke="rgba(200,125,85,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="280" y1="100" x2="390" y2="130" stroke="rgba(125,157,139,0.6)" strokeWidth="2" />
                <line x1="280" y1="160" x2="390" y2="130" stroke="rgba(125,157,139,0.6)" strokeWidth="2" />

                {/* Pulse */}
                <circle
                  cx={60 + ((pulse * 35) % 330)}
                  cy={130 - Math.sin((pulse * 35) % 330) * 35}
                  r="3.5"
                  fill="#7D9D8B"
                  className="animate-ping"
                />

                {/* Nodes */}
                <g>
                  <circle cx="60" cy="130" r="22" fill="#161618" stroke="#7D9D8B" strokeWidth="2" />
                  <text x="60" y="133" fill="#E8E6DF" fontSize="9" fontFamily="monospace" textAnchor="middle">QUERY</text>
                </g>
                <g>
                  <circle cx="160" cy="70" r="20" fill="#161618" stroke="rgba(232,230,223,0.3)" strokeWidth="1.5" />
                  <text x="160" y="73" fill="#D6C7B2" fontSize="8" fontFamily="monospace" textAnchor="middle">ENTITY A</text>
                </g>
                <g>
                  <circle cx="160" cy="190" r="20" fill="#161618" stroke="rgba(232,230,223,0.3)" strokeWidth="1.5" />
                  <text x="160" y="193" fill="#D6C7B2" fontSize="8" fontFamily="monospace" textAnchor="middle">ENTITY B</text>
                </g>
                <g>
                  <circle cx="280" cy="100" r="24" fill="#1D1D20" stroke="#C87D55" strokeWidth="2" />
                  <text x="280" y="103" fill="#E8E6DF" fontSize="8" fontFamily="monospace" textAnchor="middle">RELATION</text>
                </g>
                <g>
                  <circle cx="280" cy="160" r="24" fill="#1D1D20" stroke="#7D9D8B" strokeWidth="2" />
                  <text x="280" y="163" fill="#E8E6DF" fontSize="8" fontFamily="monospace" textAnchor="middle">VECTOR</text>
                </g>
                <g>
                  <circle cx="390" cy="130" r="26" fill="#161618" stroke="#E8E6DF" strokeWidth="2" />
                  <text x="390" y="133" fill="#F5F5F7" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">RESPONSE</text>
                </g>
              </svg>

              <div className="absolute bottom-3 left-4 text-[10px] font-mono text-[#8E8D8A]">
                SUB-50MS GRAPH RANDOM-WALK TRAVERSAL
              </div>
            </div>

            {/* Narrative Insight */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-serif text-2xl text-[#E8E6DF] leading-snug">
                Traversing Beyond Single Paragraph Embeddings
              </h3>

              <p className="text-sm text-[#8E8D8A] font-light leading-relaxed">
                Traditional RAG fragments information across isolated vector chunks. GraphRAG connects dense embeddings with an explicit bipartite graph, resolving multi-hop relationships across 50,000+ entities with +38% benchmarked accuracy over standard vector search.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {["Neo4j", "Python", "Graph Reasoning", "FastAPI", "Cosine Metric", "PageRank"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-[#161618] text-xs font-mono text-[#D6C7B2] border border-[#E8E6DF]/08"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
