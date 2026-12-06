"use client";

import { sound } from "@/lib/sound";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    sound.playClick();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-[#E8E6DF]/10 bg-[#0F0F10] px-6 py-12 sm:px-12 md:px-16 lg:px-24 select-none z-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand and Coordinates */}
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-[#F5F5F7]">
            <span className="h-2 w-2 rounded-full bg-[#C87D55]" />
            <span>KARTHIK SHERIGARA</span>
          </div>
          <span className="hidden sm:inline text-[#8E8D8A]/30">|</span>
          <span className="font-mono text-xs text-[#8E8D8A]">
            PORTFOLIO EDITORIAL // 2026
          </span>
        </div>

        {/* Center Tagline */}
        <div className="font-serif italic text-xs sm:text-sm text-[#D6C7B2]/80 text-center max-w-md">
          &ldquo;Building intelligent systems through engineering, AI, and product thinking.&rdquo;
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 rounded-full border border-[#E8E6DF]/10 bg-[#161618] px-4 py-2 font-mono text-xs text-[#E8E6DF] transition-all hover:border-[#C87D55] hover:text-[#F5F5F7]"
          data-cursor="TOP"
        >
          <span>Return Top</span>
          <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 text-[#C87D55]" />
        </button>
      </div>

      {/* Bottom copyright notice */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#E8E6DF]/05 pt-6 font-mono text-[10px] text-[#8E8D8A]">
        <div>
          © {new Date().getFullYear()} Karthik Sherigara. All rights reserved.
        </div>
        <div className="flex items-center gap-4 text-[#8E8D8A]/70">
          <span>DESIGN PHILOSOPHY: EDITORIAL RESTRAINT</span>
          <span>STACK: NEXT.JS • THREE.JS • GSAP • LENIS</span>
        </div>
      </div>
    </footer>
  );
}
