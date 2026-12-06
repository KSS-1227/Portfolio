"use client";

import { useEffect, useRef } from "react";
import { TIMELINE } from "@/lib/data";
import { sound } from "@/lib/sound";
import { Calendar, Brain, Rocket, Cpu, CheckCircle2, CircleDashed, ChevronRight } from "lucide-react";

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return {
          label: "EXECUTED & VERIFIED",
          badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
          icon: CheckCircle2,
        };
      case "In Flight":
        return {
          label: "CURRENT OPERATIONAL PHASE",
          badgeClass: "border-accent/40 bg-accent/10 text-accent animate-pulse",
          icon: CircleDashed,
        };
      default:
        return {
          label: "TARGET HORIZON",
          badgeClass: "border-secondary/40 bg-secondary/10 text-secondary",
          icon: ChevronRight,
        };
    }
  };

  return (
    <section id="journey" className="relative w-full py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mb-16">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-4">
            <span className="h-1.5 w-8 bg-accent" />
            <span>SECTION 05 // TRAJECTORY TIMELINE</span>
          </div>
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            THE <span className="text-gradient-cyan">JOURNEY</span>
          </h2>
          <p className="mt-3 font-mono text-xs sm:text-sm text-textMuted max-w-xl">
            From foundational machine learning algorithms to shipping autonomous AI systems and software products.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-textMuted">
          <Calendar className="h-4 w-4 text-accent" />
          <span>CHRONOLOGY: 2025 — 2027</span>
        </div>
      </div>

      {/* Timeline Container */}
      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* Central glowing laser timeline path */}
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-emerald-400 via-accent to-secondary shadow-[0_0_12px_#00E5FF]" />

        <div className="space-y-16">
          {TIMELINE.map((milestone, idx) => {
            const isLeft = idx % 2 === 0;
            const statusConfig = getStatusBadge(milestone.status);
            const StatusIcon = statusConfig.icon;

            return (
              <div
                key={milestone.year}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                  isLeft ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Central glowing node marker */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-accent bg-surface shadow-glow-cyan z-10">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent animate-ping" />
                </div>

                {/* Content Card */}
                <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                  <div className="group rounded-2xl border border-white/10 bg-surface/75 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:shadow-glow-subtle">
                    {/* Header: Year + Status */}
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="font-mono text-2xl sm:text-3xl font-black text-white group-hover:text-accent transition-colors">
                        {milestone.year}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase ${statusConfig.badgeClass}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        <span>{statusConfig.label}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {milestone.title}
                    </h3>

                    {/* Tagline */}
                    <p className="mt-1 font-mono text-xs text-secondary font-medium">
                      {milestone.tagline}
                    </p>

                    {/* Narrative Description */}
                    <p className="mt-4 text-sm leading-relaxed text-textMain/90">
                      {milestone.description}
                    </p>

                    {/* Highlights */}
                    <div className="mt-5 space-y-2 border-t border-white/5 pt-4">
                      {milestone.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-textMuted">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

