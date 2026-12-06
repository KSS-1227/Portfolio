"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/sound";
import { Cpu, Terminal, Network, Sparkles, Orbit } from "lucide-react";

interface SkillItem {
  id: string;
  name: string;
  category: "ai" | "backend" | "frontend" | "tools";
  level: number;
  angle: number; // Angle around center (0 to 360)
  distance: number; // Distance in pixels
  role: string;
}

const SKILLS: SkillItem[] = [
  { id: "python", name: "Python", category: "ai", level: 95, angle: 270, distance: 220, role: "Core AI & Algorithmic Engineering" },
  { id: "ml", name: "Machine Learning", category: "ai", level: 90, angle: 305, distance: 240, role: "Supervised/Unsupervised Modeling & Scikit" },
  { id: "dl", name: "Deep Learning", category: "ai", level: 88, angle: 340, distance: 230, role: "PyTorch, Transformers & Neural Networks" },
  { id: "langchain", name: "LangChain", category: "ai", level: 90, angle: 15, distance: 245, role: "Multi-Agent Workflows & RAG Chains" },
  { id: "fastapi", name: "FastAPI", category: "backend", level: 92, angle: 50, distance: 225, role: "High-Throughput Async Inference APIs" },
  { id: "nodejs", name: "Node.js", category: "backend", level: 88, angle: 85, distance: 235, role: "Event-Driven Microservices & Tooling" },
  { id: "react", name: "React", category: "frontend", level: 92, angle: 120, distance: 220, role: "Next.js & Reactive Fluid Frontends" },
  { id: "supabase", name: "Supabase", category: "backend", level: 86, angle: 155, distance: 240, role: "pgvector, Auth & Realtime Database" },
  { id: "docker", name: "Docker", category: "tools", level: 84, angle: 185, distance: 230, role: "Containerized Reproducible AI Pipelines" },
  { id: "git", name: "Git", category: "tools", level: 92, angle: 215, distance: 225, role: "Atomic Version Control & Branch Architecture" },
  { id: "java", name: "Java", category: "backend", level: 85, angle: 240, distance: 245, role: "Enterprise Architecture & Algorithms" },
];

export default function CenterSkillGraph() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [viewBoxSize, setViewBoxSize] = useState({ width: 700, height: 700 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animate lines drawing from center outward
      gsap.fromTo(
        ".synaptic-line",
        { strokeDashoffset: 300, strokeDasharray: 300, opacity: 0 },
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate nodes scaling from center
      gsap.fromTo(
        ".skill-node-wrapper",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          stagger: 0.06,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Center Karthik pulse
      gsap.fromTo(
        ".center-karthik-node",
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const centerX = viewBoxSize.width / 2;
  const centerY = viewBoxSize.height / 2;

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[650px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-surface/40 p-4 md:p-8 backdrop-blur-2xl"
    >
      {/* Top Header Tag */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between font-mono text-xs text-textMuted border-b border-white/5 pb-3">
        <div className="flex items-center gap-2 text-accent">
          <Network className="h-4 w-4" />
          <span className="font-bold tracking-wider">[SYS.GRAPH // CENTRAL AI KERNEL]</span>
        </div>
        <div className="hidden sm:inline font-mono text-[11px]">
          11 SYNAPTIC PERIPHERALS ATTACHED
        </div>
      </div>

      {/* SVG Canvas for Lines and Orbit Guides */}
      <div className="relative flex h-[580px] w-full max-w-[680px] items-center justify-center">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewBoxSize.width} ${viewBoxSize.height}`}
          className="absolute inset-0 h-full w-full pointer-events-none"
        >
          <defs>
            {/* Cyan laser gradient */}
            <linearGradient id="lineCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
            </linearGradient>

            {/* Glowing filter */}
            <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Concentric subtle orbit guide rings */}
          <circle
            cx={centerX}
            cy={centerY}
            r="160"
            fill="none"
            stroke="rgba(255, 255, 255, 0.04)"
            strokeDasharray="4 6"
          />
          <circle
            cx={centerX}
            cy={centerY}
            r="230"
            fill="none"
            stroke="rgba(0, 229, 255, 0.08)"
            strokeDasharray="6 8"
          />

          {/* Radiating lines from Karthik Center Node to each Skill */}
          {SKILLS.map((skill) => {
            const rad = (skill.angle * Math.PI) / 180;
            const x = centerX + Math.cos(rad) * skill.distance;
            const y = centerY + Math.sin(rad) * skill.distance;
            const isHovered = hoveredSkill?.id === skill.id;

            return (
              <g key={skill.id}>
                {/* Background line */}
                <line
                  x1={centerX}
                  y1={centerY}
                  x2={x}
                  y2={y}
                  stroke={isHovered ? "#00E5FF" : "rgba(255, 255, 255, 0.08)"}
                  strokeWidth={isHovered ? 2.5 : 1}
                  className="synaptic-line transition-all duration-300"
                  filter={isHovered ? "url(#glowFilter)" : undefined}
                />

                {/* Energy pulse node along line when hovered */}
                {isHovered && (
                  <circle
                    cx={(centerX + x) / 2}
                    cy={(centerY + y) / 2}
                    r="3"
                    fill="#00E5FF"
                    filter="url(#glowFilter)"
                  >
                    <animate
                      attributeName="r"
                      values="2;5;2"
                      dur="1s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Center Node: KARTHIK */}
        <div
          className="center-karthik-node z-20 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-accent bg-surface/90 shadow-[0_0_40px_rgba(0,229,255,0.4)] backdrop-blur-xl transition-all duration-300 hover:scale-105"
          style={{ position: "absolute", left: `${centerX}px`, top: `${centerY}px` }}
          data-cursor="CORE"
        >
          {/* Pulsing beacon aura */}
          <span className="absolute -inset-2 rounded-full border border-accent/40 animate-ping opacity-30" />
          <span className="absolute -inset-4 rounded-full border border-secondary/20 animate-pulse" />

          <div className="font-mono text-[9px] uppercase tracking-widest text-accent font-semibold">
            CENTRAL NODE
          </div>
          <div className="font-mono text-sm font-black tracking-tight text-white mt-0.5">
            KARTHIK
          </div>
          <div className="rounded-full bg-accent/20 px-2 py-0.5 font-mono text-[8px] text-accent font-bold mt-1">
            SYS.ORIGIN
          </div>
        </div>

        {/* Orbiting Skill Nodes */}
        {SKILLS.map((skill) => {
          const rad = (skill.angle * Math.PI) / 180;
          const x = centerX + Math.cos(rad) * skill.distance;
          const y = centerY + Math.sin(rad) * skill.distance;
          const isHovered = hoveredSkill?.id === skill.id;

          const isAI = skill.category === "ai";

          return (
            <div
              key={skill.id}
              className="skill-node-wrapper absolute -translate-x-1/2 -translate-y-1/2 z-20"
              style={{ left: `${x}px`, top: `${y}px` }}
              onMouseEnter={() => {
                setHoveredSkill(skill);
                sound.playHover();
              }}
              onMouseLeave={() => setHoveredSkill(null)}
              data-cursor="SYNAPSE"
            >
              <div
                className={`group flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold backdrop-blur-xl transition-all duration-300 cursor-pointer ${
                  isHovered
                    ? "border-2 border-accent bg-accent text-background shadow-[0_0_25px_#00E5FF] scale-110"
                    : isAI
                    ? "border border-accent/30 bg-surface/90 text-textMain hover:border-accent hover:text-white"
                    : "border border-white/10 bg-surface/85 text-textMuted hover:border-white/30 hover:text-white"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isHovered
                      ? "bg-background"
                      : isAI
                      ? "bg-accent shadow-[0_0_6px_#00E5FF]"
                      : "bg-secondary"
                  }`}
                />
                <span>{skill.name}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Synaptic Telemetry Inspection Bar at Bottom */}
      <div className="mt-4 flex w-full max-w-xl items-center justify-between rounded-2xl border border-accent/20 bg-background/80 p-4 font-mono text-xs backdrop-blur-xl">
        {hoveredSkill ? (
          <div className="flex w-full items-center justify-between animate-in fade-in">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-bold text-accent uppercase">
                  ACTIVE NODE: {hoveredSkill.name}
                </span>
                <span className="rounded bg-accent/10 px-2 py-0.5 text-[10px] text-accent uppercase">
                  {hoveredSkill.category}
                </span>
              </div>
              <div className="text-[11px] text-textMuted">
                {hoveredSkill.role}
              </div>
            </div>
            <div className="font-mono text-sm font-bold text-accent pl-4">
              {hoveredSkill.level}%
            </div>
          </div>
        ) : (
          <div className="flex w-full items-center justify-center gap-2 text-textMuted text-[11px]">
            <Orbit className="h-3.5 w-3.5 text-accent animate-spin" />
            <span>Hover or touch any skill node to inspect neural link & system capacity</span>
          </div>
        )}
      </div>
    </div>
  );
}

