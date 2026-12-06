"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/sound";
import { Calendar, Brain, Rocket, Cpu, CheckCircle2, ChevronRight, Activity } from "lucide-react";

const MILESTONES = [
  {
    year: "2025",
    phase: "PHASE 01 // FOUNDATIONS",
    title: "AI & ML Training Program",
    tagline: "Mathematical Intuition & First-Principles Implementation",
    description: "Deep immersion into machine learning theory, supervised/unsupervised architectures, statistical modeling, and implementing fundamental neural networks from scratch.",
    highlights: [
      "Rigorous study of linear algebra, calculus, and probabilistic modeling for AI",
      "Built custom neural architectures in Python and NumPy",
      "Hands-on labs across computer vision and NLP representations",
    ],
    status: "Completed & Verified",
    color: "#10B981",
  },
  {
    year: "2026",
    phase: "PHASE 02 // EXECUTION & SHIPPING",
    title: "Building Projects • Hackathons • Product Creation",
    tagline: "High-Velocity Systems Engineering & Autonomous Systems",
    description: "Intense shipping cycle: architecting TradeMind and GraphRAG, participating in cutting-edge hackathons, and deploying full-stack AI applications with Next.js, FastAPI, and vector databases.",
    highlights: [
      "Engineered GraphRAG knowledge graph retrieval engine",
      "Shipped TradeMind financial research assistant with async SSE streaming",
      "Active participant in competitive AI hackathons and open-source ecosystems",
    ],
    status: "In Flight (Active)",
    color: "#00E5FF",
  },
  {
    year: "2027",
    phase: "PHASE 03 // LEADERSHIP & EXPANSION",
    title: "AI Engineer • Software Developer • Builder",
    tagline: "Frontier Systems & Startup Aspirations",
    description: "Graduation and launching into full-time roles as an AI Engineer and Software Developer. Architecting scalable autonomous agent networks and frontier neuro-symbolic systems.",
    highlights: [
      "Building resilient, distributed production AI infrastructure",
      "Pushing boundaries in autonomous reasoning and knowledge graphs",
      "Startup aspirations and shipping products at the intersection of intelligence and design",
    ],
    status: "Vision Horizon",
    color: "#8B5CF6",
  },
];

export default function PinnedTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const laserRef = useRef<HTMLDivElement>(null);
  const [activeYearIndex, setActiveYearIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = cardsContainerRef.current?.querySelectorAll(".timeline-year-card");
      if (!cards || cards.length === 0) return;

      // PIN THE TIMELINE SECTION: Years appear one at a time on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.8,
          onUpdate: (self) => {
            const idx = Math.min(
              MILESTONES.length - 1,
              Math.floor(self.progress * MILESTONES.length)
            );
            setActiveYearIndex(idx);
          },
        },
      });

      // Animate vertical laser beam filling down
      if (laserRef.current) {
        tl.fromTo(
          laserRef.current,
          { height: "0%" },
          { height: "100%", ease: "none", duration: 3 },
          0
        );
      }

      // Hide all except first initially
      cards.forEach((card, i) => {
        if (i > 0) {
          gsap.set(card, { opacity: 0, y: 60, scale: 0.95, display: "none" });
        }
      });

      // Sequentially fade out previous year card and reveal the next
      for (let i = 0; i < cards.length; i++) {
        if (i < cards.length - 1) {
          tl.to(
            cards[i],
            { opacity: 0, y: -40, scale: 0.95, duration: 0.6, ease: "power2.in" },
            i * 1 + 0.6
          )
            .set(cards[i], { display: "none" })
            .set(cards[i + 1], { display: "block" })
            .fromTo(
              cards[i + 1],
              { opacity: 0, y: 60, scale: 0.95 },
              { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power2.out" }
            )
            .to({}, { duration: 0.5 });
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden px-6 py-20 sm:px-12 md:px-16 lg:px-24 bg-background"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-8">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-8 bg-accent" />
          <span className="font-mono text-xs font-bold text-accent uppercase tracking-widest">
            SECTION 05 // PINNED TRAJECTORY TIMELINE
          </span>
        </div>
        <div className="font-mono text-xs text-textMuted flex items-center gap-2">
          <Calendar className="h-4 w-4 text-accent" />
          <span>YEAR {MILESTONES[activeYearIndex].year} ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Huge Interactive Year Counter & Laser Beam */}
        <div className="lg:col-span-4 space-y-6">
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            THE <br />
            <span className="text-gradient-cyan">JOURNEY</span>
          </h2>

          {/* Huge Dynamic Year Text */}
          <div className="font-mono text-6xl sm:text-7xl lg:text-8xl font-black text-accent tracking-tighter shadow-glow-cyan">
            {MILESTONES[activeYearIndex].year}
          </div>

          <p className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">
            {MILESTONES[activeYearIndex].phase}
          </p>

          {/* Stepper Dots */}
          <div className="flex items-center gap-3 pt-2">
            {MILESTONES.map((m, i) => (
              <div
                key={m.year}
                className={`flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                  activeYearIndex === i
                    ? "border border-accent bg-accent/20 text-accent font-bold shadow-glow-cyan"
                    : "border border-white/5 bg-surfaceLight/50 text-textMuted"
                }`}
              >
                <span>{m.year}</span>
              </div>
            ))}
          </div>

          <div className="font-mono text-[11px] text-textMuted">
            Scroll smoothly down to advance each year milestone.
          </div>
        </div>

        {/* Right Column: Pinned Year Cards Swapping One by One */}
        <div className="lg:col-span-8 relative">
          <div ref={cardsContainerRef} className="relative min-h-[420px]">
            {MILESTONES.map((item, idx) => (
              <div
                key={item.year}
                className={`timeline-year-card rounded-3xl border border-white/10 bg-surface/90 p-8 sm:p-10 backdrop-blur-2xl shadow-2xl transition-all duration-300 ${
                  idx === 0 ? "block" : "hidden"
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <span className="font-mono text-xs font-bold uppercase text-accent">
                    [{item.phase}]
                  </span>
                  <span
                    className="rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase"
                    style={{
                      backgroundColor: `${item.color}15`,
                      color: item.color,
                      border: `1px solid ${item.color}40`,
                    }}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-2 font-mono text-xs sm:text-sm text-secondary font-medium">
                  {item.tagline}
                </p>

                {/* Description */}
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-textMain/90 font-light">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="mt-6 space-y-2.5 border-t border-white/5 pt-5">
                  <div className="font-mono text-xs text-textMuted uppercase tracking-wider">
                    Core Milestones:
                  </div>
                  {item.highlights.map((h, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-textMain"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 text-accent shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

