"use client";

import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Scene12Contact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="scene-12"
      className="relative w-full h-screen flex flex-col justify-between p-8 sm:p-16 lg:p-24 bg-transparent z-10 select-none"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6 text-xs font-mono text-[#8E8D8A]">
        <span>12 // CONTACT</span>
        <span>KARTHIK SHERIGARA</span>
      </div>

      {/* Center Monumental Typography & 4 Minimalist Links */}
      <div className="max-w-4xl mx-auto my-auto w-full space-y-12">
        <h2 className="hero-title-editorial text-gradient-warm leading-[0.95] tracking-tight">
          LET&apos;S BUILD
          <br />
          <span className="font-serif italic font-normal text-[#D6C7B2]">
            SOMETHING
          </span>
          <br />
          MEANINGFUL.
        </h2>

        {/* 4 Clean Editorial Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-[#E8E6DF]/10">
          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-widest block mb-1">
              Email
            </span>
            <a
              href="mailto:karthiksherigara@gmail.com"
              className="text-sm sm:text-base font-serif text-[#E8E6DF] hover:text-[#C87D55] transition-colors block truncate"
            >
              karthiksherigara@gmail.com
            </a>
          </div>

          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-widest block mb-1">
              Network
            </span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm sm:text-base font-serif text-[#E8E6DF] hover:text-[#C87D55] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-widest block mb-1">
              Code
            </span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm sm:text-base font-serif text-[#E8E6DF] hover:text-[#C87D55] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-widest block mb-1">
              Curriculum Vitae
            </span>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm sm:text-base font-serif text-[#E8E6DF] hover:text-[#C87D55] transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Minimal Copyright & Return to Top */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E8E6DF]/10 pt-6 text-xs font-mono text-[#8E8D8A]">
        <span>© 2026 KARTHIK SHERIGARA</span>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 hover:text-[#E8E6DF] transition-colors"
        >
          <span>RETURN TO TOP</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#C87D55]" />
        </button>
      </div>
    </section>
  );
}
