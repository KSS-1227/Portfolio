"use client";

import Image from "next/image";
import { sound } from "@/lib/sound";
import { Cpu, Terminal, Sparkles, Code2, Layers, Lightbulb } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      {/* Section Identifier */}
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-4">
        <span className="h-1.5 w-8 bg-accent" />
        <span>SECTION 02 // MANIFESTO</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Storytelling Narrative & Large Typography */}
        <div className="lg:col-span-7 space-y-8">
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            WHO <span className="text-gradient-cyan">I AM</span>
          </h2>

          <div className="space-y-6 text-base sm:text-lg lg:text-xl font-light leading-relaxed text-textMain/90">
            <p className="border-l-2 border-accent pl-5 text-white font-normal">
              {PERSONAL_INFO.about.lead}
            </p>

            <p className="text-textMuted">
              {PERSONAL_INFO.about.paragraph2}
            </p>

            <p className="text-textMuted">
              {PERSONAL_INFO.about.paragraph3}
            </p>
          </div>

          {/* Core Builder Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="rounded-xl border border-white/5 bg-surface/60 p-4 backdrop-blur-md transition-all hover:border-accent/40">
              <Cpu className="h-5 w-5 text-accent mb-2" />
              <div className="font-mono text-xs font-bold text-white uppercase">AI Engineering</div>
              <p className="text-xs text-textMuted mt-1">
                LLM pipelines, vector databases, multi-agent frameworks, and retrieval systems.
              </p>
            </div>

            <div className="rounded-xl border border-white/5 bg-surface/60 p-4 backdrop-blur-md transition-all hover:border-secondary/40">
              <Layers className="h-5 w-5 text-secondary mb-2" />
              <div className="font-mono text-xs font-bold text-white uppercase">Full Stack Systems</div>
              <p className="text-xs text-textMuted mt-1">
                Modern responsive web apps with Next.js, robust FastAPI backends, and cloud APIs.
              </p>
            </div>

            <div className="rounded-xl border border-white/5 bg-surface/60 p-4 backdrop-blur-md transition-all hover:border-white/30">
              <Lightbulb className="h-5 w-5 text-white mb-2" />
              <div className="font-mono text-xs font-bold text-white uppercase">Product Mindset</div>
              <p className="text-xs text-textMuted mt-1">
                Relentless attention to user experience, speed, and real-world utility.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Holographic Portrait with Cybernetic Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-sm">
            {/* Ambient Back Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-accent/20 to-secondary/20 blur-2xl opacity-70" />

            {/* Cybernetic Container Frame */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/90 p-3 shadow-2xl backdrop-blur-xl">
              {/* Corner HUD Reticles */}
              <div className="absolute top-2 left-2 font-mono text-[9px] text-accent">
                [SYS.ID: KS-ENG-01]
              </div>
              <div className="absolute top-2 right-2 font-mono text-[9px] text-textMuted">
                BIO.SCAN
              </div>

              {/* Portrait Image Container */}
              <div className="relative mt-4 aspect-[4/5] w-full overflow-hidden rounded-xl bg-background border border-white/5">
                <Image
                  src="/karthik.png"
                  alt="Karthik Sherigara"
                  fill
                  className="object-cover object-center filter contrast-105 brightness-95 transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />

                {/* Scanline Effect */}
                <div className="pointer-events-none absolute inset-0 scanline-overlay opacity-30" />

                {/* Cyber Gradient Fade at Bottom */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface to-transparent" />

                {/* Floating Bio Label on Image */}
                <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-white/10 bg-surface/85 p-3 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-white">
                      KARTHIK SHERIGARA
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="font-mono text-[10px] text-accent mt-0.5">
                    COMPUTER ENGINEERING // AI BUILDER
                  </div>
                </div>
              </div>

              {/* Bottom Card Telemetry */}
              <div className="mt-3 flex items-center justify-between px-2 font-mono text-[10px] text-textMuted">
                <span>STATUS: ACTIVE EXPERIMENTATION</span>
                <span>VER: 2026.11</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

