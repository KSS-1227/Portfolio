"use client";

import { ACHIEVEMENTS } from "@/lib/data";
import { sound } from "@/lib/sound";
import { Award, Terminal, CheckCircle2, Sparkles, TrendingUp, Cpu, Compass } from "lucide-react";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative w-full py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mb-16">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-4">
            <span className="h-1.5 w-8 bg-accent" />
            <span>SECTION 06 // SYSTEM METRICS</span>
          </div>
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            BUILDER <span className="text-gradient-cyan">TELEMETRY</span>
          </h2>
          <p className="mt-3 font-mono text-xs sm:text-sm text-textMuted max-w-xl">
            Verifiable metrics, engineering experiments, academic foundation, and forward-looking trajectory.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-textMuted">
          <TrendingUp className="h-4 w-4 text-accent" />
          <span>AUTHENTIC TELEMETRY ONLY</span>
        </div>
      </div>

      {/* Grid of Authentic Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((item, idx) => (
          <div
            key={item.id}
            onMouseEnter={() => sound.playHover()}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface/65 p-6 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:bg-surface/80 hover:shadow-glow-subtle"
          >
            {/* Top Reticle */}
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                {item.category}
              </span>
              <span className="font-mono text-[10px] text-textMuted">
                [ID: {item.id.toUpperCase()}]
              </span>
            </div>

            {/* Metric Display */}
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-mono text-4xl sm:text-5xl font-black tracking-tight text-white group-hover:text-accent transition-colors">
                {item.metric}
              </span>
            </div>

            {/* Label & Sublabel */}
            <div className="mt-2">
              <h3 className="text-lg font-bold text-white">
                {item.label}
              </h3>
              <p className="font-mono text-xs text-secondary font-medium mt-0.5">
                {item.sublabel}
              </p>
            </div>

            {/* Detailed Description */}
            <p className="mt-4 text-xs leading-relaxed text-textMuted border-t border-white/5 pt-3">
              {item.detail}
            </p>

            {/* Subtle corner light indicator */}
            <div className="absolute bottom-2 right-2 h-1 w-1 rounded-full bg-accent opacity-40 group-hover:opacity-100 group-hover:scale-150 transition-all" />
          </div>
        ))}
      </div>

      {/* Engineering Pledge / Philosophy Banner */}
      <div className="mt-12 rounded-2xl border border-accent/20 bg-gradient-to-r from-accent/5 via-surface/80 to-secondary/5 p-8 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
              ENGINEERING PHILOSOPHY
            </span>
            <h4 className="text-xl sm:text-2xl font-bold text-white">
              Deterministic Software × Frontier Machine Intelligence
            </h4>
            <p className="text-xs sm:text-sm text-textMuted max-w-2xl">
              Clean abstractions, rigorous algorithmic correctness, and zero boilerplate fluff. Designing systems that endure under production loads.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
            <span className="text-white font-semibold">OPEN FOR HIGH-IMPACT COLLABORATIONS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

