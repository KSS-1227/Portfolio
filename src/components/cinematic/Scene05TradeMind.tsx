"use client";

import { TrendingUp, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function Scene05TradeMind() {
  return (
    <section
      id="scene-05"
      className="relative w-full min-h-screen py-32 px-8 sm:px-16 lg:px-28 bg-transparent z-10 select-none flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16">
        {/* Editorial Section Pill */}
        <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span className="text-xs font-mono tracking-widest text-[#C87D55] uppercase font-semibold">
              05 // Flagship System
            </span>
          </div>
          <span className="text-xs font-mono text-[#8E8D8A]">
            PRODUCTION READY
          </span>
        </div>

        {/* Large Typography Title */}
        <div className="space-y-4">
          <h2 className="hero-title-editorial text-gradient-warm leading-none tracking-tight">
            TRADEMIND
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#D6C7B2] font-light max-w-2xl">
            AI-Powered Financial Research & Quantitative Synthesis
          </p>
        </div>

        {/* Case Study Grid: 2 Columns with Generous Whitespace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Problem & Engineering Solution */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E8D8A] block">
                The Core Problem
              </span>
              <p className="text-base sm:text-lg text-[#E8E6DF] font-light leading-relaxed">
                Institutional equity research requires parsing hundreds of dense, unstructured SEC 10-K filings, earnings call transcripts, and live market data. Traditional manual analysis is slow, while naive LLM inference suffers from numerical hallucinations.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#C87D55] block">
                The Engineering Solution
              </span>
              <p className="text-sm sm:text-base text-[#8E8D8A] font-light leading-relaxed">
                TradeMind anchors probabilistic LLM reasoning directly to audited regulatory tables. It utilizes an asynchronous FastAPI worker cluster with recursive document chunking, semantic vector search, and cross-encoder re-ranking to deliver verifiable macro and micro equity synthesis.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Python", "FastAPI", "React", "Vector Embeddings", "SSE Streaming", "LLM Reasoning"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#161618] text-xs font-mono text-[#D6C7B2] border border-[#E8E6DF]/08"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Quantitative Telemetry Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl glass-editorial space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8E6DF]/08 pb-3">
                <span className="text-xs font-mono text-[#8E8D8A]">TELEMETRY</span>
                <span className="text-xs font-mono text-[#7D9D8B]">99.2% ACCURACY</span>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-3xl sm:text-4xl font-serif text-[#F5F5F7]">
                    &lt; 420ms
                  </span>
                  <span className="text-xs font-mono text-[#8E8D8A] block mt-0.5">
                    Query Synthesis Latency
                  </span>
                </div>

                <div className="border-t border-[#E8E6DF]/06 pt-3">
                  <span className="text-2xl font-serif text-[#C87D55]">
                    100+ pgs/min
                  </span>
                  <span className="text-xs font-mono text-[#8E8D8A] block mt-0.5">
                    Document Ingestion & Chunking
                  </span>
                </div>

                <div className="border-t border-[#E8E6DF]/06 pt-3">
                  <span className="text-2xl font-serif text-[#7D9D8B]">
                    Zero Hallucination
                  </span>
                  <span className="text-xs font-mono text-[#8E8D8A] block mt-0.5">
                    Audited Table Cross-Verification
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#161618] border border-[#E8E6DF]/08 flex items-center justify-between">
              <span className="text-xs font-mono text-[#8E8D8A]">ARCHITECTURE CODE</span>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E8E6DF] hover:text-[#C87D55] transition-colors"
              >
                <span>View Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
