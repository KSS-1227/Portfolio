"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Terminal, Cpu } from "lucide-react";

const AISphereCanvas = dynamic(
  () => import("@/components/canvas/AISphereCanvas"),
  { ssr: false }
);

export default function FutureSphereSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Staggered reveal of massive text lines
      gsap.fromTo(
        ".future-text-line",
        { y: 80, opacity: 0, rotateX: -30 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );

      // Parallax sphere movement on scroll
      gsap.to(".future-sphere-wrapper", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
        y: -120,
        scale: 1.15,
        ease: "none",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-32 sm:px-12 md:px-16 lg:px-24 bg-background"
    >
      {/* Background 3D Rotating AI Sphere */}
      <div className="future-sphere-wrapper absolute inset-0 z-0 flex items-center justify-center opacity-70 pointer-events-none">
        <div className="h-[650px] w-[650px] max-w-full">
          <AISphereCanvas />
        </div>
      </div>

      {/* Atmospheric center radial glow */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      {/* Foreground Content with Massive Typography */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto max-w-5xl text-center space-y-8"
      >
        {/* Reticle Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-xs text-accent backdrop-blur-md">
          <Cpu className="h-3.5 w-3.5 text-accent animate-spin" />
          <span>FUTURE HORIZON // NEXT-GEN INTELLIGENCE</span>
        </div>

        {/* Large Statement Typography */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-tight">
          <span className="future-text-line block text-gradient-silver">
            BUILDING THE NEXT
          </span>
          <span className="future-text-line block text-gradient-cyan">
            GENERATION OF
          </span>
          <span className="future-text-line block text-gradient-silver">
            INTELLIGENT SYSTEMS.
          </span>
        </h2>

        {/* Subtitle Statement */}
        <p className="mx-auto max-w-2xl text-base sm:text-xl font-light leading-relaxed text-textMuted">
          Where deterministic code meets autonomous reasoning — solving high-dimensional challenges with speed, clarity, and precision.
        </p>

        {/* Tech Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 font-mono text-xs text-textMuted">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
            AUTONOMOUS AGENTS
          </span>
          <span className="text-white/20">•</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            GRAPH-ENHANCED RAG
          </span>
          <span className="text-white/20">•</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            PRODUCTION SYSTEMS
          </span>
        </div>
      </div>
    </section>
  );
}

