"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";
import { Project } from "@/lib/types";
import { sound } from "@/lib/sound";
import {
  ExternalLink,
  Github,
  Network,
  Cpu,
  Layers,
  ArrowUpRight,
  Sparkles,
  Terminal,
  Activity,
} from "lucide-react";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("all");

  return (
    <section id="projects" className="relative w-full py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mb-16">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-4">
            <span className="h-1.5 w-8 bg-accent" />
            <span>SECTION 03 // PORTFOLIO WORK</span>
          </div>
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            FEATURED <span className="text-gradient-cyan">PROJECTS</span>
          </h2>
          <p className="mt-3 font-mono text-xs sm:text-sm text-textMuted max-w-xl">
            Intelligent architectures, neural retrieval systems, and end-to-end full-stack products.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-textMuted">
          <Activity className="h-4 w-4 text-accent animate-pulse" />
          <span>3 CORE FLAGSHIPS DEPLOYED</span>
        </div>
      </div>

      {/* Project Showcase Cards (Awwwards / Lando Norris Inspired Presentation) */}
      <div className="space-y-16">
        {PROJECTS.map((project, index) => {
          const isEven = index % 2 === 0;

          return (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-surface/70 p-8 sm:p-10 md:p-12 backdrop-blur-2xl transition-all duration-500 hover:border-accent/40 hover:shadow-glow-subtle"
            >
              {/* Top Card Reticle */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-accent">
                    0{index + 1} // {project.id.toUpperCase()}
                  </span>
                  <span className="rounded-full bg-accent/10 px-3 py-0.5 font-mono text-[10px] text-accent uppercase font-semibold">
                    {project.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      sound.playPulse();
                      onSelectProject(project);
                    }}
                    className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-mono text-xs font-semibold text-accent transition-all hover:bg-accent hover:text-background"
                    data-cursor="INSPECT"
                  >
                    <Network className="h-3.5 w-3.5" />
                    <span>View Architecture</span>
                  </button>
                </div>
              </div>

              {/* Main Content Layout */}
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Text Column */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white group-hover:text-gradient-cyan transition-all">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs sm:text-sm text-accent/90">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-base sm:text-lg font-light leading-relaxed text-textMain/90">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 border-l border-white/10 pl-4">
                    {project.highlights.slice(0, 2).map((item, i) => (
                      <div key={i} className="text-xs sm:text-sm text-textMuted flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/5 bg-surfaceLight/80 px-3 py-1 font-mono text-xs text-textMain transition-colors hover:border-white/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Interactive Telemetry Console */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-background/80 p-6 backdrop-blur-xl">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <div className="flex items-center gap-2 font-mono text-xs text-textMuted">
                        <Terminal className="h-3.5 w-3.5 text-accent" />
                        <span>RUNTIME BENCHMARKS</span>
                      </div>
                      <span className="font-mono text-[10px] text-emerald-400">OPTIMIZED</span>
                    </div>

                    {/* Metrics Bars */}
                    <div className="mt-4 space-y-4">
                      {project.metrics.map((metric, mIdx) => (
                        <div key={mIdx} className="space-y-1">
                          <div className="flex justify-between font-mono text-xs">
                            <span className="text-textMuted">{metric.label}</span>
                            <span className="font-bold text-accent">{metric.value}</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-accent to-secondary"
                              style={{ width: `${80 + mIdx * 8}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* System Insight Quote */}
                    <div className="mt-6 rounded-xl border border-accent/20 bg-accent/5 p-4 font-mono text-xs text-textMain">
                      <div className="text-[10px] font-bold uppercase text-accent mb-1">
                        System Takeaway:
                      </div>
                      <p className="text-[11px] leading-relaxed text-textMuted">
                        {project.architecture.insight}
                      </p>
                    </div>

                    {/* Deep-Dive Action Button */}
                    <button
                      onClick={() => {
                        sound.playPulse();
                        onSelectProject(project);
                      }}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-surfaceLight py-3 font-mono text-xs font-bold text-textMain transition-all hover:bg-accent hover:text-background"
                      data-cursor="EXPAND"
                    >
                      <span>Deep Dive Specifications</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

