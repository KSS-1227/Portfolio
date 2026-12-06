"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Briefcase, Award, Sparkles, Layers } from "lucide-react";

interface Milestone {
  year: string;
  category: "Education" | "Research" | "Production" | "Achievement";
  title: string;
  role: string;
  description: string;
  metrics: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2024",
    category: "Education",
    title: "Computer Engineering Foundations",
    role: "Engineering Student",
    description:
      "Deep-dive mastery into algorithmic complexity, concurrent systems, operating systems, linear algebra, and statistical machine learning.",
    metrics: "Data Structures • Operating Systems • Neural Nets",
  },
  {
    year: "2025",
    category: "Research",
    title: "GraphRAG & Multi-Hop Reasoning",
    role: "AI Systems Researcher",
    description:
      "Engineered hybrid retrieval architecture linking high-dimensional vector spaces with bipartite relationship graphs to solve global corpus synthesis.",
    metrics: "+38% Multi-Hop Precision • Sub-50ms Graph Traversal",
  },
  {
    year: "2026",
    category: "Production",
    title: "TradeMind Market Intelligence",
    role: "Lead Systems Architect",
    description:
      "Constructed an AI-powered trading and market intelligence platform with FastAPI async workers, live technical + sentiment scoring, and risk-guarded equity telemetry.",
    metrics: "Sub-350ms Signals • Live Technical & Sentiment Fusion",
  },
  {
    year: "2026",
    category: "Achievement",
    title: "Custom Model Context Protocol (MCP)",
    role: "Tooling & Protocol Developer",
    description:
      "Designed and deployed custom MCP servers enabling autonomous multi-agent code orchestration, sandboxed execution, and typed JSON-RPC pipes.",
    metrics: "Zero Friction Agent Interoperability",
  },
];

export default function EditorialTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -Math.max(0, track.scrollWidth - container.clientWidth + 96),
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }, containerRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full h-[220vh] bg-transparent z-10 select-none"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-20">
        {/* Chapter Header */}
        <div className="px-6 sm:px-12 md:px-16 lg:px-24">
          <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6">
            <div>
              <div className="editorial-pill mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7D9D8B]" />
                <span>06 // Trajectory</span>
              </div>
              <h2 className="section-title-editorial text-gradient-warm">
                Experience <span className="font-serif italic font-normal text-[#D6C7B2]">Timeline</span>
              </h2>
            </div>
            <span className="text-xs font-mono text-[#8E8D8A] hidden sm:block">
              HORIZONTAL SCROLL STORYTELLING →
            </span>
          </div>
        </div>

        {/* Horizontal Milestone Cards Track */}
        <div className="w-full overflow-hidden my-auto py-8">
          <div
            ref={trackRef}
            className="flex gap-8 px-6 sm:px-12 md:px-16 lg:px-24 will-change-transform"
          >
            {MILESTONES.map((m) => (
              <div
                key={m.title}
                className="w-[340px] sm:w-[420px] shrink-0 rounded-3xl bg-[#161618]/95 border border-[#E8E6DF]/10 shadow-editorial p-8 sm:p-10 flex flex-col justify-between transition-transform duration-300 hover:scale-[1.01]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-4 mb-6">
                    <span className="font-serif text-3xl text-[#E8E6DF]">
                      {m.year}
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#0F0F10] text-[#C87D55] border border-[#E8E6DF]/10">
                      {m.category}
                    </span>
                  </div>

                  <h4 className="font-serif text-2xl font-medium text-[#F5F5F7] leading-snug">
                    {m.title}
                  </h4>

                  <p className="text-xs font-mono text-[#D6C7B2]/80 mt-1 uppercase tracking-wider">
                    {m.role}
                  </p>

                  <p className="text-sm font-light leading-relaxed text-[#8E8D8A] mt-5">
                    {m.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E8E6DF]/10">
                  <span className="text-[11px] font-mono text-[#7D9D8B]">
                    {m.metrics}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom status */}
        <div className="px-6 sm:px-12 md:px-16 lg:px-24 flex justify-between items-center text-xs font-mono text-[#8E8D8A]">
          <span>CONTINUOUS SYSTEM EVOLUTION</span>
          <span>2024 → 2026+</span>
        </div>
      </div>
    </section>
  );
}
