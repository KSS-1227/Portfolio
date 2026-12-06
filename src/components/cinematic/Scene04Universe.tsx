"use client";

import { ArrowDown } from "lucide-react";

export default function Scene04Universe() {
  return (
    <section
      id="scene-04"
      className="relative w-full h-screen flex flex-col items-center justify-between p-8 sm:p-16 bg-transparent z-10 select-none"
    >
      <div className="w-full text-left text-[11px] font-mono tracking-widest text-[#8E8D8A]/50 uppercase">
        <span>04 // Transition Space</span>
      </div>

      {/* Anticipation Statement */}
      <div className="text-center max-w-2xl mx-auto my-auto space-y-4">
        <h3 className="font-serif italic text-3xl sm:text-5xl text-[#E8E6DF] font-light leading-tight">
          Entering the Architecture.
        </h3>
        <p className="text-sm sm:text-base font-light text-[#8E8D8A] max-w-md mx-auto leading-relaxed">
          Where deterministic software engineering meets generative machine intelligence.
        </p>
      </div>

      <div className="text-center text-xs font-mono text-[#8E8D8A]/60 flex items-center gap-2">
        <span>FLYTHROUGH ACTIVE</span>
        <ArrowDown className="h-3.5 w-3.5 text-[#C87D55] animate-bounce" />
      </div>
    </section>
  );
}
