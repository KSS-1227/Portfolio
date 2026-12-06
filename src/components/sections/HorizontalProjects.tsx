"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/lib/data";
import { Project } from "@/lib/types";
import { sound } from "@/lib/sound";
import {
  Network,
  Cpu,
  Terminal,
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
  ChevronRight,
  Activity,
} from "lucide-react";

interface HorizontalProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function HorizontalProjects({ onSelectProject }: HorizontalProjectsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const scrollWrapper = scrollWrapperRef.current;
      const container = containerRef.current;
      if (!scrollWrapper || !container) return;

      const totalCards = PROJECTS.length;
      // Calculate total horizontal translation width
      const getScrollAmount = () => {
        return -(scrollWrapper.scrollWidth - window.innerWidth);
      };

      // 1. PIN THE ENTIRE SECTION AND CONVERT VERTICAL SCROLL TO HORIZONTAL
      const horizontalTween = gsap.to(scrollWrapper, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scrollWrapper.scrollWidth - window.innerWidth + 800}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              totalCards - 1,
              Math.floor(self.progress * totalCards)
            );
            setCurrentProjectIndex(idx);
          },
        },
      });

      // 2. Multi-step scroll reveal inside each card (Title -> Description -> Tech -> Impact)
      const cards = scrollWrapper.querySelectorAll(".project-full-card");
      cards.forEach((card) => {
        const desc = card.querySelector(".project-reveal-desc");
        const tech = card.querySelector(".project-reveal-tech");
        const impact = card.querySelector(".project-reveal-impact");

        gsap.fromTo(
          desc,
          { opacity: 0.2, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 70%",
              end: "left 40%",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          tech,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 55%",
              end: "left 25%",
              scrub: 0.8,
            },
          }
        );

        gsap.fromTo(
          impact,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 40%",
              end: "left 10%",
              scrub: 0.8,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-background"
    >
      {/* Top Fixed HUD Banner */}
      <div className="absolute top-6 left-6 right-6 z-30 flex items-center justify-between font-mono text-xs text-textMuted border-b border-white/5 pb-3">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-6 bg-accent" />
          <span className="font-bold text-accent uppercase tracking-widest">
            SECTION 03 // HORIZONTAL PROJECT STORYTELLING
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Activity className="h-3.5 w-3.5 text-accent animate-pulse" />
          <span>PROJECT {currentProjectIndex + 1} OF {PROJECTS.length}</span>
        </div>
      </div>

      {/* Horizontal Cards Wrapper */}
      <div
        ref={scrollWrapperRef}
        className="flex h-full w-max flex-row items-center will-change-transform"
      >
        {PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            className="project-full-card relative flex h-screen w-screen flex-shrink-0 items-center justify-center px-6 sm:px-12 md:px-16 lg:px-24"
          >
            {/* Background Atmosphere Matrix */}
            <div className="absolute inset-0 bg-radial-gradient opacity-60 pointer-events-none" />

            {/* Giant Watermark Title for Depth Parallax */}
            <div className="pointer-events-none absolute bottom-8 left-12 select-none font-mono text-[14vw] font-black uppercase text-white/[0.02] tracking-tighter leading-none">
              {project.title}
            </div>

            {/* Main Showcase Panel */}
            <div className="relative z-10 w-full max-w-6xl rounded-3xl border border-white/10 bg-surface/85 p-8 sm:p-12 md:p-14 shadow-2xl backdrop-blur-2xl">
              {/* Header HUD */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-accent">
                    0{idx + 1} // {project.id.toUpperCase()}
                  </span>
                  <span className="rounded-full bg-accent/10 px-3 py-0.5 font-mono text-xs text-accent uppercase font-medium">
                    {project.status}
                  </span>
                </div>

                <button
                  onClick={() => {
                    sound.playPulse();
                    onSelectProject(project);
                  }}
                  className="flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs font-bold text-accent transition-all hover:bg-accent hover:text-background"
                  data-cursor="INSPECT"
                >
                  <Network className="h-3.5 w-3.5" />
                  <span>Inspect Architecture</span>
                </button>
              </div>

              {/* Main Grid: Left Narrative + Right Telemetry */}
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left: Progressive Storytelling */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Step 1: Large Title */}
                  <div>
                    <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs sm:text-sm text-accent font-semibold">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Step 2: Description Appears on Scroll */}
                  <p className="project-reveal-desc text-base sm:text-lg font-light leading-relaxed text-textMain/90">
                    {project.description}
                  </p>

                  {/* Step 3: Tech Stack Appears on Scroll */}
                  <div className="project-reveal-tech space-y-2">
                    <div className="font-mono text-xs text-textMuted uppercase tracking-wider">
                      Engineered With:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-surfaceLight/80 px-3 py-1 font-mono text-xs text-textMain"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Step 4 - Impact Telemetry Appears on Scroll */}
                <div className="lg:col-span-5">
                  <div className="project-reveal-impact rounded-2xl border border-accent/30 bg-background/80 p-6 backdrop-blur-xl shadow-glow-subtle">
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="font-mono text-xs font-bold uppercase text-accent">
                        System Impact Benchmarks
                      </span>
                      <span className="font-mono text-[10px] text-emerald-400">
                        PRODUCTION GRADE
                      </span>
                    </div>

                    {/* Metrics List */}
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

                    {/* Architectural Insight */}
                    <div className="mt-5 rounded-xl border border-white/5 bg-surface/60 p-3.5 text-xs text-textMuted">
                      <span className="font-mono font-bold text-white block mb-1 text-[11px]">
                        Architectural Advantage:
                      </span>
                      {project.architecture.insight}
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => {
                        sound.playPulse();
                        onSelectProject(project);
                      }}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 font-mono text-xs font-bold text-background transition-all hover:shadow-glow-cyan"
                      data-cursor="EXPAND"
                    >
                      <span>Deep Dive Specification</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Scroll Guide */}
              <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-4 font-mono text-[10px] text-textMuted">
                <span>SCROLL DOWN TO PROGRESS CARDS HORIZONTALLY</span>
                <span className="flex items-center gap-1 text-accent">
                  NEXT PROJECT <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

