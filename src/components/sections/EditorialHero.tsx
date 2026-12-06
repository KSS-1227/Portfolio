"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";

interface EditorialHeroProps {
  isFaceMerged: boolean;
  dissolveProgress: number;
  onDissolveUpdate: (p: number) => void;
  onScrollToNext: () => void;
}

export default function EditorialHero({
  isFaceMerged,
  dissolveProgress,
  onDissolveUpdate,
  onScrollToNext,
}: EditorialHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const portraitTargetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Pin hero for 1 viewport height while scroll drives dissolution
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=120%",
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        onDissolveUpdate(self.progress);

        // Fade & parallax the editorial text upward
        if (textRef.current) {
          gsap.set(textRef.current, {
            y: -self.progress * 180,
            opacity: Math.max(0, 1 - self.progress * 2.2),
          });
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onDissolveUpdate]);

  // High-res portrait opacity:
  // Visible once merged, and fades to 0 as dissolution begins on scroll
  const portraitOpacity = isFaceMerged
    ? Math.max(0, 1 - dissolveProgress * 3.5)
    : 0;

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex h-screen w-full flex-col justify-between overflow-hidden bg-transparent px-6 pt-24 pb-12 sm:px-12 md:px-16 lg:px-24 select-none"
    >
      {/* Top Quiet Editorial Bar */}
      <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-4 text-[11px] font-mono tracking-widest text-[#8E8D8A] uppercase z-20">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
          <span>Karthik Sherigara</span>
          <span className="text-[#8E8D8A]/40">•</span>
          <span>Portfolio 2026</span>
        </div>

        <div className="hidden sm:flex items-center gap-6">
          <span>AI Systems & Product Engineering</span>
          <span className="text-[#8E8D8A]/40">•</span>
          <span className="text-[#D6C7B2]">Available for Visionary Roles</span>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-20">
        {/* Left Column: Apple Keynote Meets Luxury Magazine Typography */}
        <div ref={textRef} className="lg:col-span-7 space-y-6">
          <div className="editorial-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span>AI Engineer</span>
          </div>

          <h1 className="hero-title-editorial text-gradient-warm tracking-tight">
            KARTHIK
            <br />
            SHERIGARA
          </h1>

          <p className="max-w-xl font-serif text-lg sm:text-2xl font-normal leading-relaxed text-[#D6C7B2] opacity-90">
            Building Intelligent Systems Through Engineering, AI, and Product Thinking.
          </p>

          <p className="max-w-lg text-sm sm:text-base font-normal leading-relaxed text-[#8E8D8A]">
            Designing deterministic architectures and generative reasoning pipelines where technical precision meets editorial design.
          </p>

          <div className="flex items-center gap-6 pt-2">
            <button
              onClick={onScrollToNext}
              className="group inline-flex items-center gap-3 rounded-full bg-[#E8E6DF] px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#0F0F10] transition-all duration-300 hover:bg-[#F5F5F7] hover:shadow-subtleGlow hover:scale-[1.02]"
              data-cursor="EXPLORE"
            >
              <span>Explore The System</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1" />
            </button>

            <a
              href="#trademind"
              className="text-xs sm:text-sm font-mono tracking-wider text-[#8E8D8A] hover:text-[#E8E6DF] transition-colors"
            >
              Featured Works ↓
            </a>
          </div>
        </div>

        {/* Right Column: Dominant Portrait Container */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            id="hero-portrait-target"
            ref={portraitTargetRef}
            className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] aspect-[3/4] flex items-center justify-center"
          >
            {/* High-Resolution Professional Portrait */}
            <div
              className="relative w-full h-full rounded-2xl overflow-hidden transition-all duration-500 ease-out animate-breathe"
              style={{
                opacity: portraitOpacity,
                // Soft organic vignette mask so the portrait melts into #0F0F10
                maskImage:
                  "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
                filter: "drop-shadow(0 0 50px rgba(200, 125, 85, 0.15))",
              }}
            >
              <Image
                src="/karthik.png"
                alt="Karthik Sherigara"
                fill
                className="object-cover object-top"
                priority
              />

              {/* Bottom organic fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-transparent to-transparent opacity-80" />
            </div>

            {/* Subtle Editorial Frame Reticles */}
            <div
              className={`absolute -inset-3 pointer-events-none transition-opacity duration-700 ${
                isFaceMerged && dissolveProgress < 0.25 ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="absolute top-0 left-0 h-3 w-3 border-t border-l border-[#E8E6DF]/20" />
              <div className="absolute top-0 right-0 h-3 w-3 border-t border-r border-[#E8E6DF]/20" />
              <div className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#E8E6DF]/20" />
              <div className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#E8E6DF]/20" />

              {/* Minimal caption */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-[#8E8D8A] uppercase whitespace-nowrap">
                {dissolveProgress > 0.05
                  ? "DISSOLVING INTO UNIVERSE"
                  : "IDENTITY CRYSTALLIZED"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Specifications */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#E8E6DF]/10 pt-4 text-[11px] font-mono tracking-wider text-[#8E8D8A] z-20">
        <div>
          <span className="text-[#8E8D8A]/50 block text-[9px] uppercase tracking-widest">
            Architecture
          </span>
          <span className="text-[#E8E6DF] mt-0.5 block font-medium">
            Agentic Systems & GraphRAG
          </span>
        </div>
        <div>
          <span className="text-[#8E8D8A]/50 block text-[9px] uppercase tracking-widest">
            Core Stack
          </span>
          <span className="text-[#E8E6DF] mt-0.5 block font-medium">
            Python • Next.js • FastAPI
          </span>
        </div>
        <div>
          <span className="text-[#8E8D8A]/50 block text-[9px] uppercase tracking-widest">
            Philosophy
          </span>
          <span className="text-[#E8E6DF] mt-0.5 block font-medium">
            Restraint & High Polish
          </span>
        </div>
        <div>
          <span className="text-[#8E8D8A]/50 block text-[9px] uppercase tracking-widest">
            Scroll Experience
          </span>
          <span className="text-[#C87D55] mt-0.5 block font-medium">
            3D Particle Journey ↓
          </span>
        </div>
      </div>
    </section>
  );
}
