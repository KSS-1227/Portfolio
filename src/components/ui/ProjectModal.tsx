"use client";

import { Project } from "@/lib/types";
import { sound } from "@/lib/sound";
import { X, ExternalLink, Github, CheckCircle2, Cpu, Network, ArrowRight } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
        onClick={() => {
          sound.playClick();
          onClose();
        }}
      />

      {/* Modal Dialog Content */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto rounded-3xl glass-editorial p-6 sm:p-10 shadow-2xl animate-in zoom-in-95 duration-300 border border-[#E8E6DF]/15">
        {/* Header HUD */}
        <div className="flex items-start justify-between border-b border-[#E8E6DF]/10 pb-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="editorial-pill text-[10px]">
                {project.id.toUpperCase()} // DEEP SPECIFICATION
              </span>
              <span className="rounded-full bg-[#1D1D20] px-2.5 py-0.5 font-mono text-[10px] text-[#7D9D8B] font-medium border border-[#E8E6DF]/08">
                {project.status}
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-medium tracking-tight text-[#F5F5F7]">
              {project.title}
            </h2>
            <p className="mt-1 font-mono text-xs sm:text-sm text-[#D6C7B2]/80">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E6DF]/10 bg-[#161618] text-[#8E8D8A] transition-all hover:border-[#C87D55] hover:text-[#F5F5F7]"
            data-cursor="CLOSE"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body content */}
        <div className="mt-6 space-y-8">
          {/* Detailed Narrative */}
          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block mb-2">
              System Narrative
            </span>
            <p className="text-sm sm:text-base font-light leading-relaxed text-[#D6C7B2]">
              {project.longDescription}
            </p>
          </div>

          {/* Performance Metrics */}
          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block mb-3">
              Telemetry & Quantitative Metrics
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl bg-[#0F0F10] p-4 border border-[#E8E6DF]/06"
                >
                  <span className="font-mono text-[10px] uppercase text-[#8E8D8A] block">
                    {metric.label}
                  </span>
                  <span className="font-serif text-2xl font-medium text-[#E8E6DF] mt-1 block">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Pipeline */}
          <div className="rounded-2xl bg-[#0F0F10] p-5 border border-[#E8E6DF]/08">
            <span className="text-[10px] font-mono text-[#C87D55] uppercase tracking-widest block mb-4">
              Pipeline Architecture
            </span>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex gap-2 text-[#8E8D8A]">
                <span className="text-[#C87D55] font-bold">INPUT:</span>
                <span className="text-[#E8E6DF] font-light">{project.architecture.input}</span>
              </div>
              <div className="text-[#8E8D8A] space-y-1">
                <span className="text-[#7D9D8B] font-bold block mb-1">EXECUTION FLOW:</span>
                {project.architecture.processing.map((step, idx) => (
                  <div key={idx} className="flex gap-2 pl-3 border-l border-[#E8E6DF]/10 font-light">
                    <span className="text-[#8E8D8A]/50">0{idx + 1}</span>
                    <span className="text-[#D6C7B2]">{step}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 text-[#8E8D8A] pt-2 border-t border-[#E8E6DF]/05">
                <span className="text-[#D6C7B2] font-bold">OUTPUT:</span>
                <span className="text-[#E8E6DF] font-light">{project.architecture.output}</span>
              </div>
            </div>
          </div>

          {/* Core Engineering Highlights */}
          <div>
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block mb-3">
              Key Engineering Highlights
            </span>
            <div className="space-y-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 text-xs sm:text-sm font-light text-[#D6C7B2]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7D9D8B] mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tags & Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E6DF]/10 pt-6">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#161618] px-3 py-1 font-mono text-[10px] text-[#8E8D8A] border border-[#E8E6DF]/08"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[#E8E6DF]/10 bg-[#161618] px-5 py-2.5 font-mono text-xs text-[#E8E6DF] hover:border-[#C87D55] transition-all"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
