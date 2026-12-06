"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sound } from "@/lib/sound";
import Image from "next/image";
import {
  ArrowDown,
  ChevronRight,
  TrendingUp,
  BookOpen,
  Layers,
  ArrowUpRight,
} from "lucide-react";

const ParticleFaceCanvas = dynamic(
  () => import("@/components/canvas/ParticleFaceCanvas"),
  { ssr: false }
);

const NeuralBackground = dynamic(
  () => import("@/components/canvas/NeuralBackground"),
  { ssr: false }
);

interface CinematicHeroProps {
  onIntroComplete?: () => void;
}

const ROLE_PILLARS = [
  {
    id: "ai",
    label: "AI Engineer",
    color: "#C87D55",
    detail: "Applied machine learning, retrieval systems, and structured reasoning.",
  },
  {
    id: "fullstack",
    label: "Full Stack Developer",
    color: "#D6C7B2",
    detail: "Async Python / FastAPI services paired with tactile Next.js interfaces.",
  },
  {
    id: "builder",
    label: "Product Builder",
    color: "#E8E6DF",
    detail: "Turning complex technical ideas into clean, reliable software products.",
  },
];

const QUICK_SYSTEMS = [
  {
    index: "01",
    name: "TradeMind",
    tag: "Market Intelligence",
    target: "#trademind",
    icon: TrendingUp,
    accent: "#C87D55",
  },
  {
    index: "02",
    name: "GraphRAG Bot",
    tag: "Multi-Modal AWS",
    target: "#graphrag",
    icon: BookOpen,
    accent: "#D6C7B2",
  },
  {
    index: "03",
    name: "MCP Core",
    tag: "Tool Protocols",
    target: "#mcp",
    icon: Layers,
    accent: "#7D9D8B",
  },
];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function CinematicHero({ onIntroComplete }: CinematicHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const introTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const onIntroCompleteRef = useRef(onIntroComplete);
  onIntroCompleteRef.current = onIntroComplete;

  // Morph & Reveal Progression
  const [morphProgress, setMorphProgress] = useState<number>(0);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isPhotoVisible, setIsPhotoVisible] = useState<boolean>(false);
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(false);

  // Interactive UI states
  const [mouseTilt, setMouseTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [heroCursor, setHeroCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [activeRoleIdx, setActiveRoleIdx] = useState<number>(0);
  const [scrambledRole, setScrambledRole] = useState<string>(ROLE_PILLARS[0].detail);
  const [primaryBtnOffset, setPrimaryBtnOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [secondaryBtnOffset, setSecondaryBtnOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // 1. 3D Morph Particle Emergence -> Simultaneous Scan & Photo Reveal (runs ONCE on mount)
  useEffect(() => {
    let isCancelled = false;
    let soundTriggered = false;

    const morphObj = { val: 0.0 };
    const scanObj = { val: 0.0 };

    const tl = gsap.timeline({
      onComplete: () => {
        if (!isCancelled) {
          setIsIntroComplete(true);
          if (onIntroCompleteRef.current) onIntroCompleteRef.current();
        }
      },
    });

    introTimelineRef.current = tl;

    tl.to(
      morphObj,
      {
        val: 1.0,
        duration: 2.3,
        ease: "power2.out",
        onUpdate: () => {
          if (!isCancelled) {
            setMorphProgress(morphObj.val);
          }
        },
      },
      0
    );

    tl.to(
      scanObj,
      {
        val: 1.0,
        duration: 1.25,
        ease: "power1.inOut",
        onStart: () => {
          if (!isCancelled && !soundTriggered) {
            soundTriggered = true;
            setIsPhotoVisible(true);
            sound.playPowerOn();
          }
        },
        onUpdate: () => {
          if (!isCancelled) {
            setScanProgress(scanObj.val);
          }
        },
      },
      1.5
    );

    return () => {
      isCancelled = true;
      tl.kill();
    };
  }, []);

  // Scramble decode effect when switching active role pillar
  useEffect(() => {
    const target = ROLE_PILLARS[activeRoleIdx].detail;
    let frame = 0;
    const totalFrames = 14;
    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const revealCount = Math.floor(progress * target.length);
      let next = "";
      for (let i = 0; i < target.length; i++) {
        if (target[i] === " " || target[i] === "." || target[i] === ",") {
          next += target[i];
        } else if (i < revealCount) {
          next += target[i];
        } else {
          next += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      setScrambledRole(next);
      if (frame >= totalFrames) {
        setScrambledRole(target);
        clearInterval(interval);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [activeRoleIdx]);

  // Fast skip if user clicks skip
  const handleSkipIntro = () => {
    if (introTimelineRef.current) {
      introTimelineRef.current.kill();
    }
    setMorphProgress(1.0);
    setScanProgress(1.0);
    setIsPhotoVisible(true);
    setIsIntroComplete(true);
    sound.playClick();
    if (onIntroCompleteRef.current) onIntroCompleteRef.current();
  };

  // 2. Scroll-Driven Particle Dissolution
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: "top top",
        endTrigger: "#who-i-am",
        end: "top top",
        scrub: 0.5,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      gsap.to(textContainerRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
        y: -120,
        opacity: 0,
        ease: "none",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (selector: string) => {
    sound.playClick();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHeroCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isIntroComplete) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ x: x * 6, y: -y * 6 });
  };

  const handlePortraitMouseLeave = () => {
    setMouseTilt({ x: 0, y: 0 });
  };

  const handleMagneticMove = (
    e: React.MouseEvent<HTMLElement>,
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    setter({ x, y });
  };

  const getPortraitStatus = () => {
    if (scrollProgress < 0.05) {
      return isIntroComplete
        ? "KARTHIK SHERIGARA // IN"
        : isPhotoVisible
        ? "ASSEMBLING PORTRAIT"
        : "PARTICLE FORMATION";
    }
    if (scrollProgress < 0.35) return "TRANSITIONING TO WORK";
    return "ENTERING ARCHITECTURE";
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={() => setHeroCursor((prev) => ({ ...prev, active: false }))}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0F0F10] px-6 pt-24 pb-10 sm:px-12 md:px-16 lg:px-24"
    >
      {/* Subtle Ambient Background */}
      <NeuralBackground />

      {/* Cursor-Reactive Warm Architectural Grid & Radial Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          opacity: heroCursor.active ? 0.9 : 0.3,
          backgroundImage:
            "radial-gradient(rgba(200, 125, 85, 0.14) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: heroCursor.active
            ? `radial-gradient(380px circle at ${heroCursor.x}px ${heroCursor.y}px, black 0%, transparent 100%)`
            : "radial-gradient(450px circle at 25% 50%, rgba(0,0,0,0.4) 0%, transparent 100%)",
          WebkitMaskImage: heroCursor.active
            ? `radial-gradient(380px circle at ${heroCursor.x}px ${heroCursor.y}px, black 0%, transparent 100%)`
            : "radial-gradient(450px circle at 25% 50%, rgba(0,0,0,0.4) 0%, transparent 100%)",
        }}
      />
      {heroCursor.active && (
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: `radial-gradient(520px circle at ${heroCursor.x}px ${heroCursor.y}px, rgba(200, 125, 85, 0.08), rgba(214, 199, 178, 0.03) 40%, transparent 75%)`,
          }}
        />
      )}

      {/* SKIP BUTTON */}
      {!isIntroComplete && (
        <div className="fixed top-6 right-6 z-50">
          <button
            onClick={handleSkipIntro}
            className="flex items-center gap-2 rounded-full border border-[#E8E6DF]/15 bg-[#161618]/80 px-4 py-1.5 font-mono text-xs text-[#8E8D8A] transition-all hover:border-[#C87D55] hover:text-[#E8E6DF] backdrop-blur-md"
            data-cursor="SKIP"
          >
            <span>SKIP INTRO</span>
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* TOP EDITORIAL BAR */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E6DF]/10 pb-4 font-mono text-[11px] text-[#8E8D8A] z-40 relative transition-opacity duration-700 ${
          morphProgress > 0.4 ? "opacity-100" : "opacity-30"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 text-[#E8E6DF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span className="font-medium tracking-wider">AVAILABLE FOR ROLES</span>
          </span>
          <span className="text-[#E8E6DF]/20">|</span>
          <span>INDIA // REMOTE</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">
            SOFTWARE &amp; APPLIED AI ENGINEERING
          </span>
          <span className="text-[#E8E6DF]/20 hidden sm:inline">|</span>
          <span className="text-[#C87D55]">EDITION 2026</span>
        </div>
      </div>

      {/* MAIN HERO CONTENT */}
      <div
        ref={textContainerRef}
        className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-6 z-20 relative"
      >
        {/* Left Typography Column */}
        <div
          className="lg:col-span-7 space-y-7 transition-all duration-500 ease-out"
          style={{
            opacity: Math.min(1, Math.max(0.05, (morphProgress - 0.15) * 1.4)),
            transform: `translateY(${Math.max(0, (1 - morphProgress) * 24)}px)`,
          }}
        >
          {/* Editorial Pill */}
          <div className="editorial-pill relative overflow-hidden">
            <span className="pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-border-beam" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span>Karthik Sherigara // Portfolio</span>
          </div>

          {/* Massive Fluid Editorial Headline */}
          <h1 className="hero-headline uppercase text-[#F5F5F7] select-none">
            <span className="block text-gradient-silver">KARTHIK</span>
            <span className="block text-gradient-cyan font-serif italic font-normal tracking-tight">
              SHERIGARA
            </span>
          </h1>

          {/* Interactive Role Selector Pills + Smooth Readout */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-medium">
              {ROLE_PILLARS.map((role, idx) => {
                const isActive = activeRoleIdx === idx;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onMouseEnter={() => {
                      if (activeRoleIdx !== idx) {
                        setActiveRoleIdx(idx);
                        sound.playHover();
                      }
                    }}
                    onClick={() => {
                      setActiveRoleIdx(idx);
                      sound.playClick();
                    }}
                    className={`flex items-center gap-2 rounded-full border px-4 py-1.5 transition-all duration-300 ${
                      isActive
                        ? "border-[#C87D55]/60 bg-[#1D1D20] text-[#F5F5F7] shadow-[0_10px_25px_-10px_rgba(200,125,85,0.35)]"
                        : "border-[#E8E6DF]/10 bg-[#161618]/60 text-[#8E8D8A] hover:border-[#E8E6DF]/25 hover:text-[#E8E6DF]"
                    }`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: role.color }}
                    />
                    <span>{role.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="min-h-[26px] max-w-2xl font-mono text-xs sm:text-sm text-[#D6C7B2]">
              {scrambledRole}
            </p>
          </div>

          <p className="max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#8E8D8A]">
            Crafting clean software architecture, applied AI workflows, and tactile web
            products built with precision and restraint.
          </p>

          {/* Magnetic CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => scrollToSection("#who-i-am")}
              onMouseMove={(e) => handleMagneticMove(e, setPrimaryBtnOffset)}
              onMouseLeave={() => setPrimaryBtnOffset({ x: 0, y: 0 })}
              style={{
                transform: `translate(${primaryBtnOffset.x}px, ${primaryBtnOffset.y}px)`,
              }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#E8E6DF] px-8 py-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0F0F10] transition-all duration-200 hover:bg-[#F5F5F7] hover:shadow-[0_15px_35px_-10px_rgba(200,125,85,0.35)]"
              data-cursor="EXPLORE"
            >
              <span className="pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#C87D55]/30 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-border-beam" />
              <span>Explore Journey</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </button>

            <button
              onClick={() => scrollToSection("#trademind")}
              onMouseMove={(e) => handleMagneticMove(e, setSecondaryBtnOffset)}
              onMouseLeave={() => setSecondaryBtnOffset({ x: 0, y: 0 })}
              style={{
                transform: `translate(${secondaryBtnOffset.x}px, ${secondaryBtnOffset.y}px)`,
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#E8E6DF]/15 bg-[#161618]/80 px-6 py-4 font-mono text-xs sm:text-sm text-[#E8E6DF] transition-all duration-200 hover:border-[#C87D55]/60 hover:text-[#F5F5F7] backdrop-blur-md"
              data-cursor="WORK"
            >
              <span>Selected Work</span>
              <ChevronRight className="h-4 w-4 text-[#C87D55] transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Interactive Flagship Quick-Jump Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-2xl">
            {QUICK_SYSTEMS.map((sys) => {
              const Icon = sys.icon;
              return (
                <button
                  key={sys.name}
                  type="button"
                  onClick={() => scrollToSection(sys.target)}
                  onMouseEnter={() => sound.playHover()}
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-[#E8E6DF]/10 bg-[#161618]/75 px-4 py-3 text-left backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C87D55]/50 hover:bg-[#1D1D20]"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#E8E6DF]/10 bg-[#0F0F10]"
                      style={{ color: sys.accent }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] text-[#8E8D8A]">
                        {sys.index} // {sys.tag}
                      </div>
                      <div className="text-sm font-semibold text-[#F5F5F7] group-hover:text-[#D8936E] transition-colors">
                        {sys.name}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8E8D8A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C87D55]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Dominant Hero Portrait Container */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            id="hero-portrait-target"
            ref={portraitRef}
            onMouseMove={handlePortraitMouseMove}
            onMouseLeave={handlePortraitMouseLeave}
            className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[450px] aspect-[3/4] flex items-center justify-center select-none"
            style={{
              perspective: "1000px",
            }}
          >
            {/* 1. REAL HERO PHOTOGRAPH */}
            <div
              className="absolute inset-0 rounded-3xl overflow-hidden transition-opacity duration-500 ease-out z-10"
              style={{
                transform: `rotateY(${mouseTilt.x}deg) rotateX(${mouseTilt.y}deg)`,
                opacity: isPhotoVisible
                  ? Math.max(0, 1 - scrollProgress * 3.5)
                  : 0,
                clipPath:
                  scanProgress < 1
                    ? `inset(0 0 ${Math.max(0, (1 - scanProgress) * 100)}% 0)`
                    : "none",
                maskImage:
                  "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
                filter: "drop-shadow(0 25px 45px rgba(0, 0, 0, 0.7))",
              }}
            >
              <Image
                src="/karthik.png"
                alt="Karthik Sherigara"
                fill
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-[#0F0F10]/20 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-[#C87D55]/30 rounded-3xl pointer-events-none" />
            </div>

            {/* 2. Warm Copper Scan Line during crystallization */}
            {scanProgress > 0 && scanProgress < 1 && (
              <div
                className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D8936E] to-transparent shadow-[0_0_20px_#C87D55] pointer-events-none z-30"
                style={{
                  top: `${Math.min(100, Math.max(0, scanProgress * 100))}%`,
                }}
              />
            )}

            {/* 3. Subtle Editorial Corner Brackets */}
            <div
              className={`absolute -inset-4 pointer-events-none transition-opacity duration-1000 z-30 ${
                morphProgress > 0.5 ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[#C87D55]/60" />
              <div className="absolute top-0 right-0 h-4 w-4 border-t border-r border-[#C87D55]/60" />
              <div className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#C87D55]/60" />
              <div className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#C87D55]/60" />

              <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#E8E6DF]/12 bg-[#161618]/90 px-4 py-1 font-mono text-[10px] text-[#D6C7B2] backdrop-blur-md whitespace-nowrap shadow-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
                <span>{getPortraitStatus()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FULL VIEWPORT 3D MORPH PARTICLES (z-30 ABOVE the portrait image z-20) */}
      <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
        <ParticleFaceCanvas
          morphProgress={morphProgress}
          scanProgress={scanProgress}
          scrollProgress={scrollProgress}
          isInteractive={true}
        />
      </div>

      {/* BOTTOM EDITORIAL SPEC BAR */}
      <div
        className={`grid grid-cols-2 gap-4 border-t border-[#E8E6DF]/10 pt-5 sm:grid-cols-4 font-mono text-xs z-40 relative transition-opacity duration-1000 ${
          morphProgress > 0.5 ? "opacity-100" : "opacity-40"
        }`}
      >
        <div className="border-l border-[#C87D55]/60 pl-3">
          <div className="text-[10px] uppercase text-[#8E8D8A]">Focus</div>
          <div className="font-medium text-[#F5F5F7] mt-0.5">
            Applied AI &amp; Systems
          </div>
        </div>

        <div className="border-l border-[#D6C7B2]/40 pl-3">
          <div className="text-[10px] uppercase text-[#8E8D8A]">Core Stack</div>
          <div className="font-medium text-[#F5F5F7] mt-0.5">
            Python • Next.js • FastAPI
          </div>
        </div>

        <div className="border-l border-[#E8E6DF]/20 pl-3">
          <div className="text-[10px] uppercase text-[#8E8D8A]">Craft</div>
          <div className="font-medium text-[#F5F5F7] mt-0.5">
            Editorial Polish • Precision
          </div>
        </div>

        <div className="border-l border-[#7D9D8B]/60 pl-3">
          <div className="text-[10px] uppercase text-[#8E8D8A]">Status</div>
          <div className="font-medium text-[#7D9D8B] mt-0.5">
            Open to Opportunities
          </div>
        </div>
      </div>
    </section>
  );
}
