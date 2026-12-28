"use client";
import { media } from "@/lib/media";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/sound";
import { ArrowRight, Sparkles, Cpu, Layers, Zap, Code2, Compass } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

const STATEMENTS = [
  {
    index: "01",
    shortTitle: "Foundation",
    label: "Chapter 01",
    role: "Computer Engineering Student",
    description:
      "Grounded in computer architecture, operating systems, data structures, and algorithmic problem solving.",
    code: "FOUNDATION // CORE ARCHITECTURE",
    color: "#C87D55",
    icon: Cpu,
    metrics: [
      { label: "Systems", value: "OS & Architecture" },
      { label: "Discipline", value: "Algorithms & DSA" },
    ],
    tags: ["Systems Architecture", "Algorithms", "Low-Level Computing"],
  },
  {
    index: "02",
    shortTitle: "Applied AI",
    label: "Chapter 02",
    role: "AI Systems Builder",
    description:
      "Designing structured retrieval pipelines, knowledge graphs, and practical reasoning workflows that hold up in production.",
    code: "INTELLIGENCE // APPLIED AI",
    color: "#D6C7B2",
    icon: Sparkles,
    metrics: [
      { label: "Retrieval", value: "GraphRAG & Hybrid" },
      { label: "Reliability", value: "Citation-Backed" },
    ],
    tags: ["LLM Workflows", "GraphRAG", "Vector Search"],
  },
  {
    index: "03",
    shortTitle: "Full Stack",
    label: "Chapter 03",
    role: "Full Stack Developer",
    description:
      "Connecting asynchronous Python and FastAPI services with responsive, tactile Next.js interfaces.",
    code: "RUNTIME // FASTAPI & NEXT.JS",
    color: "#7D9D8B",
    icon: Code2,
    metrics: [
      { label: "Backend", value: "FastAPI Async" },
      { label: "Frontend", value: "Next.js & React" },
    ],
    tags: ["FastAPI", "React / Next.js", "REST & SSE"],
  },
  {
    index: "04",
    shortTitle: "Execution",
    label: "Chapter 04",
    role: "Product Builder",
    description:
      "Turning ambitious ideas into clean, reliable software products through first-principles engineering.",
    code: "EXECUTION // IDEA TO PRODUCT",
    color: "#E8E6DF",
    icon: Zap,
    metrics: [
      { label: "Velocity", value: "0 → 1 Shipping" },
      { label: "Standard", value: "Production Craft" },
    ],
    tags: ["First-Principles", "Product Craft", "Scalable Systems"],
  },
];

// Interactive Live Topology Canvas inside the Right Panel
function InteractiveTopologyCanvas({
  accentColor,
  stageIndex,
}: {
  accentColor: string;
  stageIndex: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -999, y: -999, active: false });
  const pulseRef = useRef<{ x: number; y: number; radius: number; alpha: number } | null>(null);
  const accentRef = useRef(accentColor);
  const stageRef = useRef(stageIndex);

  accentRef.current = accentColor;
  stageRef.current = stageIndex;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const nodeCount = 26;
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
      const angle = (i / nodeCount) * Math.PI * 2;
      const ring = i % 3 === 0 ? 0.35 : i % 2 === 0 ? 0.65 : 0.88;
      return {
        x: 160 + Math.cos(angle) * 90 * ring,
        y: 110 + Math.sin(angle) * 70 * ring,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: i % 4 === 0 ? 3.0 : 1.8,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const reduced = matchMedia(media.reduced);
    let t = 0;
    const draw = () => {
      if (!reduced.matches) animId = requestAnimationFrame(draw);
      t += 0.018;

      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 220;
      ctx.clearRect(0, 0, w, h);

      const color = accentRef.current;
      const speedMult = 1 + stageRef.current * 0.18;

      for (const n of nodes) {
        n.x += n.vx * speedMult;
        n.y += n.vy * speedMult;

        if (n.x < 16 || n.x > w - 16) n.vx *= -1;
        if (n.y < 16 || n.y > h - 16) n.vy *= -1;

        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - n.x;
          const dy = mouseRef.current.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 6) {
            n.x += (dx / dist) * 0.65;
            n.y += (dy / dist) * 0.65;
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 84) {
            const alpha = (1 - dist / 84) * 0.4;
            ctx.strokeStyle = color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if ((i + j) % 7 === 0) {
              const p = (Math.sin(t * 1.6 + i) + 1) * 0.5;
              const px = a.x + (b.x - a.x) * p;
              const py = a.y + (b.y - a.y) * p;
              ctx.globalAlpha = 0.8;
              ctx.fillStyle = "#F5F5F7";
              ctx.beginPath();
              ctx.arc(px, py, 1.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      for (const n of nodes) {
        const pulse = 0.7 + 0.3 * Math.sin(t * 2.2 + n.phase);
        let boost = 0;
        if (mouseRef.current.active) {
          const d = Math.hypot(mouseRef.current.x - n.x, mouseRef.current.y - n.y);
          if (d < 90) boost = (1 - d / 90) * 1.6;
        }
        ctx.globalAlpha = 0.85 * pulse;
        ctx.fillStyle = boost > 0.6 ? "#F5F5F7" : color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + boost, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pulseRef.current) {
        const p = pulseRef.current;
        ctx.globalAlpha = p.alpha;
        ctx.strokeStyle = "#E8E6DF";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
        p.radius += 4.2;
        p.alpha *= 0.92;
        if (p.alpha < 0.03) pulseRef.current = null;
      }

      ctx.globalAlpha = 1;
    };

    const sync = () => {
      cancelAnimationFrame(animId);
      draw();
    };
    reduced.addEventListener("change",sync);
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      reduced.removeEventListener("change",sync);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={event => {
        if (event.pointerType !== "touch") return;
        event.preventDefault();
        mouseRef.current.active = false;
        const rect = event.currentTarget.getBoundingClientRect();
        pulseRef.current = {x:event.clientX-rect.left,y:event.clientY-rect.top,radius:4,alpha:0.9};
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pulseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 4,
          alpha: 0.9,
        };
        sound.playClick();
      }}
      className="h-44 w-full cursor-crosshair rounded-2xl border border-[#E8E6DF]/10 bg-[#0F0F10]/90"
      title="Hover to attract nodes or click to send a pulse"
    />
  );
}

export default function WhoIAmPinned() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const networkCoreRef = useRef<HTMLDivElement>(null);
  const [activeStatementIndex, setActiveStatementIndex] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  // 3D Card Tilt & Spotlight State
  const [cardSpotlight, setCardSpotlight] = useState({
    x: 0,
    y: 0,
    tiltX: 0,
    tiltY: 0,
    hovering: false,
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.matchMedia();
    ctx.add(media.desktop, () => {
      gsap.fromTo(
        titleRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        networkCoreRef.current,
        { x: 80, opacity: 0, scale: 0.94 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );

      const desktop = gsap.matchMedia();
      desktop.add({
        all: "all",
        desktop: "(min-height:720px) and (prefers-reduced-motion:no-preference)"
      }, context => {
        const pin = !!context.conditions?.desktop;
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: pin ? "top top" : "top 55%",
          end: pin ? "+=150%" : "bottom 55%",
          pin,
          scrub: 0.4,
          anticipatePin: 1,
          fastScrollEnd: true,
          onUpdate: (self) => {
            const idx = Math.min(
              STATEMENTS.length - 1,
              Math.floor(self.progress * STATEMENTS.length)
            );
            setManualOverride(null);
            setActiveStatementIndex(idx);
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentIdx = manualOverride !== null ? manualOverride : activeStatementIndex;
  const activeStmt = STATEMENTS[currentIdx];
  const ActiveIcon = activeStmt.icon;

  const handleSelectStage = (idx: number) => {
    setManualOverride(idx);
    sound.playClick();
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = x / rect.width - 0.5;
    const normY = y / rect.height - 0.5;
    setCardSpotlight({
      x,
      y,
      tiltX: -normY * 6,
      tiltY: normX * 6,
      hovering: true,
    });
  };

  return (
    <section
      id="who-i-am"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden px-6 py-20 sm:px-12 md:px-16 lg:px-24 bg-[#0F0F10]"
    >
      {/* Subtle Warm Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 68% 48%, ${activeStmt.color}14 0%, rgba(200,125,85,0.04) 40%, transparent 72%)`,
        }}
      />

      {/* Editorial Pill */}
      <div className="editorial-pill mb-5 self-start z-10">
        <span
          className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
          style={{ backgroundColor: activeStmt.color }}
        />
        <span>00 // Identity &amp; Craft</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center z-10">
        {/* Left Column: Interactive Statement Stage + 3D Spotlight Card */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <h2
              ref={titleRef}
              className="section-headline uppercase text-[#F5F5F7]"
            >
              WHO <span className="text-gradient-cyan font-serif italic font-normal">I AM</span>
            </h2>
            <p className="text-base sm:text-lg text-[#8E8D8A] max-w-xl font-light leading-relaxed">
              {PERSONAL_INFO.about.lead}
            </p>
          </div>

          {/* Interactive Clickable Stage Selector Tabs */}
          <div className="chapter-strip flex flex-wrap items-center gap-2">
            {STATEMENTS.map((stmt, idx) => {
              const isSelected = currentIdx === idx;
              return (
                <button
                  key={stmt.index} aria-pressed={isSelected}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  onMouseEnter={() => sound.playHover()}
                  className={`group flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs transition-all duration-300 ${
                    isSelected
                      ? "border-[#C87D55]/60 bg-[#1D1D20] text-[#F5F5F7] shadow-[0_10px_25px_-10px_rgba(200,125,85,0.35)]"
                      : "border-[#E8E6DF]/10 bg-[#161618]/60 text-[#8E8D8A] hover:border-[#E8E6DF]/25 hover:text-[#E8E6DF]"
                  }`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-transform"
                    style={{
                      backgroundColor: stmt.color,
                      transform: isSelected ? "scale(1.25)" : "scale(0.9)",
                    }}
                  />
                  <span className="font-bold">{stmt.index}</span>
                  <span className="hidden sm:inline">{stmt.shortTitle}</span>
                </button>
              );
            })}
          </div>

          {/* 3D Tilt + Cursor Spotlight Identity Card */}
          <div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={() =>
              setCardSpotlight((prev) => ({
                ...prev,
                tiltX: 0,
                tiltY: 0,
                hovering: false,
              }))
            }
            style={{ perspective: "1200px" }}
            className="relative"
          >
            <div
              className="relative overflow-hidden rounded-3xl glass-editorial p-6 sm:p-8 transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${cardSpotlight.tiltX}deg) rotateY(${cardSpotlight.tiltY}deg)`,
                boxShadow:
                  "0 25px 60px -15px rgba(0,0,0,0.75), 0 0 40px -15px rgba(200,125,85,0.18)",
              }}
            >
              {/* Cursor-tracking Spotlight Overlay */}
              {cardSpotlight.hovering && (
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(360px circle at ${cardSpotlight.x}px ${cardSpotlight.y}px, rgba(200, 125, 85, 0.14), transparent 70%)`,
                  }}
                />
              )}

              {/* Card Header */}
              <div className="relative flex items-center justify-between border-b border-[#E8E6DF]/10 pb-3.5 font-mono text-xs">
                <span
                  className="flex items-center gap-2 font-semibold"
                  style={{ color: activeStmt.color }}
                >
                  <ActiveIcon className="h-4 w-4" />
                  <span>
                    [{activeStmt.index} // {activeStmt.label.toUpperCase()}]
                  </span>
                </span>
                <span className="text-[#8E8D8A]">{activeStmt.code}</span>
              </div>

              {/* Active Statement Body */}
              <div className="relative mt-5 space-y-4">
                <div className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-tight tracking-tight text-[#F5F5F7]">
                  {activeStmt.role}
                </div>

                <p className="text-sm sm:text-base text-[#E8E6DF]/85 font-light leading-relaxed">
                  {activeStmt.description}
                </p>

                {/* Live Domain Metrics Row */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  {activeStmt.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#E8E6DF]/10 bg-[#0F0F10]/70 px-3.5 py-2.5 font-mono"
                    >
                      <div className="text-[10px] uppercase text-[#8E8D8A]">
                        {m.label}
                      </div>
                      <div
                        className="text-xs sm:text-sm font-semibold mt-0.5"
                        style={{ color: activeStmt.color }}
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Interactive Capability Tags */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-[#E8E6DF]/10">
                  {activeStmt.tags.map((tag) => (
                    <span
                      key={tag}
                      onMouseEnter={() => sound.playHover()}
                      className="capability cursor-default rounded-full border border-[#E8E6DF]/10 bg-[#1D1D20] px-3.5 py-1 font-mono text-[11px] text-[#D6C7B2] transition-all duration-200 hover:border-[#C87D55]/50 hover:text-[#F5F5F7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar + Hint */}
          <div className="flex items-center gap-2 pt-1">
            {STATEMENTS.map((stmt, i) => (
              <button
                key={stmt.index}
                type="button"
                aria-label={`Select ${stmt.role}`}
                onClick={() => handleSelectStage(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIdx === i ? "w-12" : "w-3 bg-[#E8E6DF]/15 hover:bg-[#E8E6DF]/30"
                }`}
                style={{
                  backgroundColor: currentIdx === i ? stmt.color : undefined,
                }}
              />
            ))}
            <span className="ml-3 font-mono text-[11px] text-[#8E8D8A]">
              SCROLL OR CLICK CHAPTER // {currentIdx + 1} OF 4
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Topology Studio Panel */}
        <div ref={networkCoreRef} className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            <div
              className="absolute -inset-2 rounded-3xl blur-2xl opacity-45 transition-all duration-700"
              style={{
                background: `linear-gradient(135deg, ${activeStmt.color}30, rgba(214,199,178,0.12), transparent)`,
              }}
            />

            <div className="relative overflow-hidden rounded-3xl glass-editorial p-6 shadow-2xl space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-3 font-mono text-xs">
                <div
                  className="flex items-center gap-2 font-semibold transition-colors"
                  style={{ color: activeStmt.color }}
                >
                  <Compass className="h-4 w-4" />
                  <span>SYSTEMS_TOPOLOGY</span>
                </div>
                <span className="rounded bg-[#C87D55]/15 px-2.5 py-0.5 font-medium text-[10px] text-[#C87D55]">
                  INTERACTIVE
                </span>
              </div>

              {/* LIVE INTERACTIVE CONSTELLATION CANVAS */}
              <div className="relative space-y-2">
                <InteractiveTopologyCanvas
                  accentColor={activeStmt.color}
                  stageIndex={currentIdx}
                />
                <div className="flex items-center justify-between font-mono text-[10px] text-[#8E8D8A]">
                  <span className="hover-hint">HOVER TO ATTRACT NODES</span>
                  <span>CLICK TO PULSE</span>
                </div>
              </div>

              {/* Progression Bar */}
              <div className="rounded-2xl border border-[#E8E6DF]/10 bg-[#0F0F10]/80 p-4 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#F5F5F7] font-medium">FIRST PRINCIPLES</span>
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    style={{ color: activeStmt.color }}
                  />
                  <span
                    className="font-medium"
                    style={{ color: activeStmt.color }}
                  >
                    PRODUCTION SYSTEMS
                  </span>
                </div>

                <div className="h-1.5 w-full rounded-full bg-[#E8E6DF]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${(currentIdx + 1) * 25}%`,
                      background: "linear-gradient(90deg, #C87D55, #D6C7B2, #F5F5F7)",
                    }}
                  />
                </div>
              </div>

              {/* Active Readouts */}
              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-2 text-[#8E8D8A]">
                  <span>FOCUS:</span>
                  <span className="font-semibold text-[#F5F5F7]">
                    {activeStmt.role}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-2 text-[#8E8D8A]">
                  <span>DISCIPLINE:</span>
                  <span className="text-[#D6C7B2] font-semibold">
                    {activeStmt.code}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#8E8D8A]">
                  <span>DELIVERY:</span>
                  <span className="text-[#7D9D8B] font-semibold">
                    PRODUCTION READY
                  </span>
                </div>
              </div>

              {/* Action Footer */}
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  const tm = document.getElementById("trademind");
                  if (tm) tm.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full flex items-center justify-between rounded-xl border border-[#E8E6DF]/12 bg-[#1D1D20]/80 px-4 py-2.5 font-mono text-[11px] text-[#E8E6DF] transition-all hover:border-[#C87D55]/60 hover:text-[#F5F5F7]"
              >
                <span className="flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-[#C87D55]" />
                  <span>EXPLORE FLAGSHIP WORK</span>
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
