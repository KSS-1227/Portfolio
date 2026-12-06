"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Scene10Props {
  onReconstructUpdate: (p: number) => void;
}

export default function Scene10ParticlesReturn({
  onReconstructUpdate,
}: Scene10Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top 70%",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        onReconstructUpdate(self.progress * 0.7); // 0.0 to 0.7 during return
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onReconstructUpdate]);

  return (
    <section
      ref={containerRef}
      id="scene-10"
      className="relative w-full h-screen flex flex-col items-center justify-between p-8 sm:p-16 bg-transparent z-10 select-none"
    >
      <div className="w-full text-left text-[11px] font-mono tracking-widest text-[#8E8D8A]/50 uppercase">
        <span>10 // Reconvergence</span>
      </div>

      <div className="text-center max-w-xl mx-auto my-auto space-y-4">
        <h3 className="font-serif italic text-3xl sm:text-5xl text-[#E8E6DF] font-light leading-tight">
          Particles Return.
        </h3>
        <p className="text-sm font-light text-[#8E8D8A] leading-relaxed">
          Gathering back from the systems, workflows, and codebases across the digital universe.
        </p>
      </div>

      <div className="text-center text-xs font-mono text-[#8E8D8A]/60">
        <span>CONVERGING TOWARD CENTER</span>
      </div>
    </section>
  );
}
