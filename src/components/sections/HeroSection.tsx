"use client";

import { useEffect, useRef } from "react";
import { sound } from "@/lib/sound";
import { ArrowDown, Sparkles, Terminal, Activity, Compass, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  const handleExplore = () => {
    sound.playClick();
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col justify-between px-6 pt-28 pb-12 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Top Telemetry Ticker */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[11px] text-textMuted">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-accent">
            <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
            <span className="font-bold">SYSTEM ACTIVE</span>
          </span>
          <span className="text-white/20">|</span>
          <span>LOCATION: IN // GLOBAL REMOTE</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">ARCHITECTURE: DETERMINISTIC + PROBABILISTIC AI</span>
          <span className="text-white/20 hidden sm:inline">|</span>
          <span className="text-accent/90">KERNEL: V3.8-AI</span>
        </div>
      </div>

      {/* Main Fluid Typography Hero */}
      <div className="my-auto py-12">
        {/* Sub-badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 font-mono text-xs text-accent backdrop-blur-md">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          <span>PORTFOLIO SPECIFICATION // 2026-2027</span>
        </div>

        {/* Hero Title with fluid clamp typography */}
        <h1 className="hero-headline font-black uppercase tracking-tighter text-white">
          <span className="block text-gradient-silver">KARTHIK</span>
          <span className="block text-gradient-cyan">SHERIGARA</span>
        </h1>

        {/* Roles Ticker */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm sm:text-base md:text-lg font-bold text-textMain">
          <span className="text-accent flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            AI ENGINEER
          </span>
          <span className="text-white/20">•</span>
          <span className="text-secondary flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            FULL STACK DEVELOPER
          </span>
          <span className="text-white/20">•</span>
          <span className="text-white flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            BUILDER
          </span>
        </div>

        {/* Subtext Statement */}
        <p className="mt-6 max-w-2xl text-base sm:text-xl font-light leading-relaxed text-textMuted">
          Building AI systems, intelligent workflows, and scalable products.
        </p>

        {/* CTA & Telemetry Metrics */}
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            onClick={handleExplore}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-8 py-4 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-background transition-all duration-300 hover:shadow-glow-cyan hover:scale-[1.02]"
            data-cursor="EXPLORE"
          >
            <span>Explore Journey</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
          </button>

          <a
            href="#projects"
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-6 py-4 font-mono text-xs sm:text-sm text-textMain transition-all hover:border-accent/40 hover:text-accent backdrop-blur-md"
            data-cursor="PROJECTS"
          >
            <span>View Architecture</span>
          </a>
        </div>
      </div>

      {/* Bottom Telemetry HUD Matrix */}
      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-4 font-mono text-xs">
        <div className="border-l border-accent/40 pl-3">
          <div className="text-[10px] uppercase text-textMuted">Core Focus</div>
          <div className="font-bold text-white mt-0.5">Neuro-Symbolic & Agentic AI</div>
        </div>

        <div className="border-l border-secondary/40 pl-3">
          <div className="text-[10px] uppercase text-textMuted">Stack Paradigm</div>
          <div className="font-bold text-white mt-0.5">Python • Next.js • FastAPI</div>
        </div>

        <div className="border-l border-white/20 pl-3">
          <div className="text-[10px] uppercase text-textMuted">Design Philosophy</div>
          <div className="font-bold text-white mt-0.5">Apple Polish • Stripe Clarity</div>
        </div>

        <div className="border-l border-emerald-500/40 pl-3">
          <div className="text-[10px] uppercase text-textMuted">Inference State</div>
          <div className="font-bold text-emerald-400 mt-0.5">Ready for Production</div>
        </div>
      </div>
    </section>
  );
}

