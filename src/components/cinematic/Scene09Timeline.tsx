"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const TIMELINE_CARDS = [
  {
    year: "2024",
    title: "Computer Engineering Foundations",
    role: "Engineering Student",
    description:
      "Deep-dive mastery into algorithmic complexity, concurrent systems, operating systems, linear algebra, and statistical machine learning.",
    metrics: "Algorithms • Distributed Systems • Deep Learning Theory",
    accent: "#C87D55",
  },
  {
    year: "2025",
    title: "GraphRAG & Multi-Hop Reasoning",
    role: "AI Systems Researcher",
    description:
      "Engineered hybrid retrieval architecture linking high-dimensional vector spaces with bipartite relationship graphs to solve global corpus synthesis.",
    metrics: "+38% Multi-Hop Precision • Sub-50ms Graph Traversal",
    accent: "#7D9D8B",
  },
  {
    year: "2026",
    title: "TradeMind & Model Context Protocol",
    role: "Lead Systems Architect",
    description:
      "Constructed institutional-grade financial intelligence assistant with FastAPI worker clusters, streaming SSE inference, and custom Model Context Protocol (MCP) servers.",
    metrics: "Production Financial Engine • Sub-420ms Streaming Latency",
    accent: "#D6C7B2",
  },
];

export default function Scene09Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Pin timeline section while user scrolls through cards one at a time
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=180%",
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        const progress = self.progress;
        if (progress < 0.33) {
          setActiveIndex(0);
        } else if (progress < 0.66) {
          setActiveIndex(1);
        } else {
          setActiveIndex(2);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const activeCard = TIMELINE_CARDS[activeIndex];

  return (
    <section
      ref={containerRef}
      id="scene-09"
      className="relative w-full h-screen flex flex-col justify-between p-8 sm:p-16 lg:p-24 bg-transparent z-10 select-none"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7D9D8B]" />
          <span className="text-xs font-mono tracking-widest text-[#7D9D8B] uppercase font-semibold">
            09 // Trajectory & Journey
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono text-[#8E8D8A]">
          {TIMELINE_CARDS.map((card, idx) => (
            <span
              key={card.year}
              className={`transition-colors ${
                idx === activeIndex
                  ? "text-[#F5F5F7] font-semibold border-b border-[#C87D55]"
                  : "text-[#8E8D8A]/40"
              }`}
            >
              {card.year}
            </span>
          ))}
        </div>
      </div>

      {/* Center: Exactly ONE Card Visible at a Time with Vast Breathing Room */}
      <div className="max-w-2xl mx-auto my-auto w-full text-center space-y-8 animate-in fade-in duration-500 key={activeCard.year}">
        <span
          className="font-serif text-7xl sm:text-9xl font-light text-gradient-warm block tracking-tight"
          style={{ opacity: 0.95 }}
        >
          {activeCard.year}
        </span>

        <div className="space-y-3">
          <h3 className="font-serif text-2xl sm:text-4xl text-[#F5F5F7] font-medium leading-snug">
            {activeCard.title}
          </h3>
          <span className="text-xs font-mono tracking-widest uppercase text-[#C87D55] block">
            {activeCard.role}
          </span>
        </div>

        <p className="text-sm sm:text-base font-light text-[#8E8D8A] leading-relaxed max-w-xl mx-auto">
          {activeCard.description}
        </p>

        <div className="pt-4 border-t border-[#E8E6DF]/08">
          <span className="text-xs font-mono text-[#7D9D8B]">
            {activeCard.metrics}
          </span>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="flex justify-between items-center text-xs font-mono text-[#8E8D8A]/60">
        <span>SCROLL TO ADVANCE YEARS</span>
        <span>CARD {activeIndex + 1} OF 3</span>
      </div>
    </section>
  );
}
