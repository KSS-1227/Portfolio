"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

interface CinematicOpeningHeroProps {
  currentStage: number; // 1 to 6
  onStageChange: (stage: number) => void;
  onPortalProgress: (progress: number) => void;
}

export default function CinematicOpeningHero({
  currentStage,
  onStageChange,
  onPortalProgress,
}: CinematicOpeningHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Auto-play timer for the initial theatrical opening (Canvases 01 to 05)
  useEffect(() => {
    let t1: NodeJS.Timeout;
    let t2: NodeJS.Timeout;
    let t3: NodeJS.Timeout;
    let t4: NodeJS.Timeout;

    // Canvas 01: Black screen with drifting particles (0s - 3.5s)
    onStageChange(1);

    // Canvas 02: Particles begin organizing toward invisible points (3.5s - 6.0s)
    t1 = setTimeout(() => {
      onStageChange(2);
    }, 3500);

    // Canvas 03: Facial landmarks forming (6.0s - 8.5s)
    t2 = setTimeout(() => {
      onStageChange(3);
    }, 6000);

    // Canvas 04: Face fully reconstructed from particles! Hero moment pause (8.5s - 11.0s)
    t3 = setTimeout(() => {
      onStageChange(4);
    }, 8500);

    // Canvas 05: Typography enters (11.0s+)
    t4 = setTimeout(() => {
      onStageChange(5);
    }, 11000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onStageChange]);

  // GSAP ScrollTrigger for Canvas 06 (Portal Flythrough) & Scrubbing
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=220%",
      pin: true,
      scrub: 0.7,
      onUpdate: (self) => {
        const p = self.progress;

        // User started scrolling
        if (p > 0.02) {
          setHasScrolled(true);
        }

        // Scrubbing stages:
        // 0.00 - 0.15: Canvas 01 (Ambient)
        // 0.15 - 0.30: Canvas 02 (Organizing)
        // 0.30 - 0.45: Canvas 03 (Landmarks)
        // 0.45 - 0.60: Canvas 04 & 05 (Face fully reconstructed + Typography)
        // 0.60 - 1.00: Canvas 06 (Face becomes portal, camera flies through!)
        if (p < 0.15) {
          onStageChange(1);
          onPortalProgress(0);
        } else if (p < 0.30) {
          onStageChange(2);
          onPortalProgress(0);
        } else if (p < 0.45) {
          onStageChange(3);
          onPortalProgress(0);
        } else if (p < 0.60) {
          onStageChange(5);
          onPortalProgress(0);
        } else {
          // Canvas 06: Portal Flythrough
          onStageChange(6);
          const portalP = (p - 0.60) / 0.40;
          onPortalProgress(Math.min(1.0, Math.max(0, portalP)));
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onStageChange, onPortalProgress]);

  // Show typography only in Canvas 05 & 06 (fades out as portal opens)
  const showTypography = currentStage >= 5;
  const isPortal = currentStage === 6;

  return (
    <section
      ref={containerRef}
      id="opening-hero"
      className="relative w-full h-screen flex flex-col items-center justify-between p-8 sm:p-14 bg-transparent z-10 select-none pointer-events-none"
    >
      {/* Canvas 01 to 04: Pure particles in 3D WebGL, typography is visually hidden */}
      {/* Canvas 05 & 06: Typography smoothly transitions in without DOM re-insertion */}
      <div
        className={`my-auto text-center space-y-6 max-w-4xl mx-auto transition-all duration-700 ${
          showTypography && !isPortal
            ? "opacity-100 scale-100 blur-0 pointer-events-auto"
            : "opacity-0 scale-95 blur-sm pointer-events-none"
        }`}
      >
        {/* Subtle Category Pill */}
        <div className="flex items-center justify-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
          <span className="text-xs sm:text-sm font-mono tracking-[0.25em] text-[#D6C7B2] uppercase font-semibold">
            AI Engineer
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
        </div>

        {/* Monumental Headline */}
        <h1 className="hero-title-editorial text-gradient-warm tracking-tight leading-none">
          KARTHIK
          <br />
          SHERIGARA
        </h1>

        {/* Core Philosophy Statement */}
        <p className="font-serif italic text-lg sm:text-2xl text-[#E8E6DF] font-light max-w-2xl mx-auto pt-2 leading-relaxed">
          Building Intelligent Systems Through
          <br />
          <span className="text-[#C87D55] not-italic font-mono text-base sm:text-lg tracking-wide uppercase">
            Engineering, AI &amp; Product Thinking
          </span>
        </p>

        {/* Minimal Scroll Cue */}
        <div className="pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-black/40 backdrop-blur-md text-[11px] font-mono tracking-widest text-[#8E8D8A] hover:text-[#F5F5F7] transition-all group">
            <span>SCROLL TO ENTER PORTAL</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5 text-[#C87D55]" />
          </div>
        </div>
      </div>

      {/* Bottom Status Indicator (Quietly shows the current synthesis state) */}
      <div className="w-full flex justify-between items-center text-[10px] font-mono tracking-widest text-[#8E8D8A]/50 uppercase">
        <span>2026 // PORTFOLIO</span>
        <span>
          {currentStage === 1
            ? "AMBIENT GENESIS"
            : currentStage === 2
            ? "ATTRACTOR GRAVITY ACTIVE"
            : currentStage === 3
            ? "SYNTHESIZING FACIAL TOPOLOGY"
            : currentStage === 4
            ? "IDENTITY COMPLETE // HUMAN"
            : currentStage === 5
            ? "NEURAL ARCHITECTURE READY"
            : "PORTAL WARP ACCELERATION"}
        </span>
      </div>
    </section>
  );
}
