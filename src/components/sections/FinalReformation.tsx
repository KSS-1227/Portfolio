"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";

interface FinalReformationProps {
  onReformationUpdate: (p: number) => void;
}

export default function FinalReformation({
  onReformationUpdate,
}: FinalReformationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top 80%",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        setProgress(self.progress);
        onReformationUpdate(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onReformationUpdate]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      id="reformation"
      className="relative min-h-screen w-full flex flex-col items-center justify-between py-24 px-6 sm:px-12 bg-transparent z-10 select-none"
    >
      {/* Top Header of the Final Chapter */}
      <div className="text-center">
        <div className="editorial-pill mb-4 mx-auto">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
          <span>Final Loop // 08</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-4xl text-[#E8E6DF] font-light">
          Particles Return Home
        </h3>
        <p className="mt-2 text-xs font-mono text-[#8E8D8A] tracking-widest uppercase">
          Reforming the Human from the Universe
        </p>
      </div>

      {/* Center Stage: Neural Network Convergence Loop (NO duplicate photo!) */}
      <div className="relative my-auto flex flex-col items-center justify-center">
        {/* Glowing Neural Ring Convergence */}
        <div className="relative flex items-center justify-center h-48 w-48 sm:h-64 sm:w-64">
          {/* Outer Pulsing Aura */}
          <div
            className="absolute inset-0 rounded-full border border-[#C87D55]/30 transition-transform duration-700"
            style={{
              transform: `scale(${0.6 + progress * 0.4}) rotate(${progress * 180}deg)`,
              boxShadow: "0 0 60px rgba(200, 125, 85, 0.15)",
            }}
          />
          {/* Inner Cyan Core */}
          <div
            className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-gradient-to-tr from-[#C87D55] to-[#7D9D8B] opacity-80 blur-md transition-all duration-500"
            style={{
              transform: `scale(${0.5 + progress * 0.5})`,
            }}
          />
          <div className="h-4 w-4 rounded-full bg-white shadow-[0_0_25px_#fff] relative z-10" />
        </div>

        {/* Status indicator */}
        <div className="mt-8 text-center font-mono text-xs text-[#8E8D8A] space-y-1">
          <div className="flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7D9D8B] animate-ping" />
            <span className="text-[#E8E6DF] tracking-widest uppercase">
              {progress > 0.85
                ? "NARRATIVE LOOP COMPLETE"
                : "PARTICLES GATHERING..."}
            </span>
          </div>
          <span className="text-[10px] text-[#8E8D8A]/70 block">
            Data → Intelligence → Architecture → Production
          </span>
        </div>
      </div>

      {/* Bottom Back-to-Top CTA & Final Copyright */}
      <div className="w-full max-w-4xl border-t border-[#E8E6DF]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8E8D8A]">
        <span>© 2026 KARTHIK SHERIGARA • DESIGN & ENGINEERING</span>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#E8E6DF]/10 bg-[#161618] hover:border-[#E8E6DF]/30 text-[#E8E6DF] transition-all hover:bg-[#1D1D20]"
          data-cursor="TOP"
        >
          <span>Return to Top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}
