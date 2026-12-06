"use client";

import { ArrowDown } from "lucide-react";

interface Scene01Props {
  onExplore: () => void;
}

export default function Scene01Typography({ onExplore }: Scene01Props) {
  return (
    <section
      id="scene-01"
      className="relative w-full h-screen flex flex-col items-center justify-between p-8 sm:p-14 bg-transparent z-10 select-none"
    >
      {/* Top Quiet Year/Category Indicator */}
      <div className="w-full flex justify-between items-center text-[11px] font-mono tracking-widest text-[#8E8D8A]/60 uppercase">
        <span>Karthik Sherigara</span>
        <span>2026 // Inception</span>
      </div>

      {/* Center Monumental Typography */}
      <div className="text-center space-y-6 max-w-4xl mx-auto my-auto">
        <h1 className="hero-title-editorial text-gradient-warm tracking-tight">
          KARTHIK
          <br />
          SHERIGARA
        </h1>

        <div className="flex items-center justify-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
          <span className="text-sm sm:text-base font-mono tracking-[0.25em] text-[#D6C7B2] uppercase font-semibold">
            AI Engineer
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
        </div>

        <p className="font-serif italic text-lg sm:text-2xl text-[#8E8D8A] font-light max-w-xl mx-auto pt-2">
          Building Intelligent Systems
        </p>
      </div>

      {/* Bottom Minimal Scroll Indicator */}
      <button
        onClick={onExplore}
        className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#8E8D8A] hover:text-[#E8E6DF] transition-colors group"
      >
        <span>SCROLL TO ENTER</span>
        <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1 text-[#C87D55]" />
      </button>
    </section>
  );
}
