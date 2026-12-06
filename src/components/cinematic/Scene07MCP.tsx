"use client";

import { Wrench, Bot, Workflow, FolderTree, Cable } from "lucide-react";

const MCP_ELEMENTS = [
  {
    title: "Tools",
    tagline: "Deterministic Execution",
    desc: "Sandboxed executable functions (SQL, shell, code parser) with strict schema validation.",
    icon: Wrench,
    accent: "#C87D55",
  },
  {
    title: "Agents",
    tagline: "Autonomous Reasoning",
    desc: "Self-correcting coordinators decomposing complex goals into deterministic sub-plans.",
    icon: Bot,
    accent: "#7D9D8B",
  },
  {
    title: "Workflows",
    tagline: "Stateful Orchestration",
    desc: "DAG pipelines chaining multi-agent tasks with rollback recovery and evaluation gates.",
    icon: Workflow,
    accent: "#D6C7B2",
  },
  {
    title: "Resources",
    tagline: "Contextual Telemetry",
    desc: "Dynamic file descriptors, vector snapshots, and database streaming channels.",
    icon: FolderTree,
    accent: "#E8E6DF",
  },
  {
    title: "Connections",
    tagline: "Typed Protocol Bus",
    desc: "Universal JSON-RPC 2.0 communication enabling zero-friction agent-to-tool routing.",
    icon: Cable,
    accent: "#C87D55",
  },
];

export default function Scene07MCP() {
  return (
    <section
      id="scene-07"
      className="relative w-full min-h-screen py-32 px-8 sm:px-16 lg:px-28 bg-transparent z-10 select-none flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full space-y-16">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-6">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span className="text-xs font-mono tracking-widest text-[#C87D55] uppercase font-semibold">
              07 // Agentic Protocol Ecosystem
            </span>
          </div>
          <span className="text-xs font-mono text-[#8E8D8A]">
            JSON-RPC 2.0 COMPLIANT
          </span>
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h2 className="hero-title-editorial text-gradient-warm leading-none tracking-tight">
            MODEL CONTEXT PROTOCOL
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl text-[#D6C7B2] font-light max-w-2xl">
            Open Interoperability for Agents, Tools, and Workflows
          </p>
        </div>

        {/* 5 Architecture Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {MCP_ELEMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-3xl glass-editorial space-y-4 transition-all duration-300 hover:border-[#E8E6DF]/25"
              >
                <div
                  className="w-10 h-10 rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/10 flex items-center justify-center"
                  style={{ color: item.accent }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div>
                  <h4 className="font-serif text-lg text-[#F5F5F7] font-medium">
                    {item.title}
                  </h4>
                  <span className="text-[10px] font-mono text-[#8E8D8A] block uppercase tracking-wider">
                    {item.tagline}
                  </span>
                </div>

                <p className="text-xs font-light text-[#8E8D8A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Architecture Summary Bar */}
        <div className="p-6 rounded-3xl bg-[#161618] border border-[#E8E6DF]/08 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#8E8D8A]">
          <span>HOST ↔ CLIENT ↔ SERVER JSON-RPC TRANSPORT</span>
          <span className="text-[#D6C7B2]">ZERO HALLUCINATED ACTIONS // STRICT SCHEMA VALIDATION</span>
        </div>
      </div>
    </section>
  );
}
