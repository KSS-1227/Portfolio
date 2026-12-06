"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/sound";
import { TrendingUp, Award, Cpu, Code2, GraduationCap, Zap } from "lucide-react";

interface MetricCounter {
  id: string;
  targetValue: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: any;
  color: string;
}

const METRICS: MetricCounter[] = [
  {
    id: "projects",
    targetValue: 15,
    suffix: "+",
    label: "Projects Built",
    sublabel: "End-to-end full stack & AI architectures",
    icon: Code2,
    color: "#00E5FF",
  },
  {
    id: "ai-systems",
    targetValue: 3,
    suffix: "+",
    label: "Major AI Systems",
    sublabel: "TradeMind, GraphRAG & AI Assistant",
    icon: Cpu,
    color: "#8B5CF6",
  },
  {
    id: "experiments",
    targetValue: 50,
    suffix: "+",
    label: "AI Experiments",
    sublabel: "Vector embeddings, LLM prompt topologies",
    icon: Zap,
    color: "#00E5FF",
  },
  {
    id: "grad-year",
    targetValue: 2027,
    suffix: "",
    label: "Graduation Year",
    sublabel: "Computer Engineering Degree",
    icon: GraduationCap,
    color: "#10B981",
  },
];

export default function MetricsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Smooth GSAP counters animating upward
      METRICS.forEach((metric) => {
        const counterEl = document.getElementById(`metric-val-${metric.id}`);
        if (!counterEl) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: metric.targetValue,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: counterEl,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          onUpdate: () => {
            counterEl.textContent = Math.floor(obj.val).toString() + metric.suffix;
          },
        });
      });

      // Stagger card reveals
      gsap.fromTo(
        ".metric-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full py-28 px-6 sm:px-12 md:px-16 lg:px-24 bg-background"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mb-16">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-4">
            <span className="h-1.5 w-8 bg-accent" />
            <span>SECTION 06 // BUILDER TELEMETRY</span>
          </div>
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            PROVEN <span className="text-gradient-cyan">METRICS</span>
          </h2>
          <p className="mt-3 font-mono text-xs sm:text-sm text-textMuted max-w-xl">
            Verifiable numbers reflecting hands-on execution, machine learning experiments, and production development.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-textMuted">
          <TrendingUp className="h-4 w-4 text-accent animate-pulse" />
          <span>AUTHENTIC GSAP TELEMETRY COUNTERS</span>
        </div>
      </div>

      {/* 4 Big Animated Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              onMouseEnter={() => sound.playHover()}
              className="metric-card group relative overflow-hidden rounded-3xl border border-white/10 bg-surface/70 p-8 backdrop-blur-2xl transition-all duration-300 hover:border-accent/40 hover:shadow-glow-subtle"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <Icon
                  className="h-6 w-6"
                  style={{ color: metric.color }}
                />
                <span className="font-mono text-[10px] text-textMuted uppercase">
                  VERIFIED
                </span>
              </div>

              {/* Counter Number */}
              <div className="mt-8 font-mono text-5xl sm:text-6xl font-black tracking-tight text-white group-hover:text-accent transition-colors">
                <span id={`metric-val-${metric.id}`}>0{metric.suffix}</span>
              </div>

              {/* Title & Subtitle */}
              <div className="mt-3">
                <h3 className="text-lg font-bold text-white">{metric.label}</h3>
                <p className="text-xs text-textMuted mt-1 font-light leading-relaxed">
                  {metric.sublabel}
                </p>
              </div>

              {/* Ambient bottom line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1 opacity-40 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: metric.color }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

