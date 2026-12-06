"use client";

import { useState, useEffect } from "react";
import {
  Wrench,
  Bot,
  Workflow,
  FolderTree,
  Cable,
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

const MCP_PILLARS = [
  {
    id: "tools",
    title: "Tools",
    tagline: "Deterministic Execution",
    desc: "Exposes sandboxed functions (SQL queries, terminal shell commands, code compilers, API webhooks) callable by LLMs with strict input validation.",
    icon: Wrench,
    color: "#C87D55",
    examples: ["execute_command()", "query_postgres()", "parse_filing()"],
  },
  {
    id: "agents",
    title: "Agents",
    tagline: "Autonomous Reasoning",
    desc: "Self-correcting reasoning loops that decompose complex goals into discrete sub-plans and monitor runtime execution state.",
    icon: Bot,
    color: "#7D9D8B",
    examples: ["ResearchCoordinator", "CodeArchitect", "DataValidator"],
  },
  {
    id: "workflows",
    title: "Workflows",
    tagline: "Stateful Orchestration",
    desc: "Deterministic DAG pipelines that chain multi-agent tasks, handle rollback recovery, and enforce safety boundaries.",
    icon: Workflow,
    color: "#D6C7B2",
    examples: ["Pipeline.parallel()", "AuditGatekeeper", "EvalReviewer"],
  },
  {
    id: "resources",
    title: "Resources",
    tagline: "Contextual Telemetry",
    desc: "Dynamic file descriptors, vector index snapshots, and database streaming channels exposed via uniform URI protocols.",
    icon: FolderTree,
    color: "#E8E6DF",
    examples: ["mcp://repo/diff", "mcp://vector/embeddings", "mcp://logs/live"],
  },
  {
    id: "connections",
    title: "Connections",
    tagline: "Typed Protocol Pipes",
    desc: "Universal JSON-RPC 2.0 communication bus enabling seamless zero-friction inter-process communication across heterogeneous AI hosts.",
    icon: Cable,
    color: "#C87D55",
    examples: ["stdio transport", "Server-Sent Events", "WebSocket Bridge"],
  },
];

export default function MCPShowcase() {
  const [activePillar, setActivePillar] = useState(MCP_PILLARS[0]);
  const [packetTick, setPacketTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPacketTick((t) => (t + 1) % 100);
    }, 60);
    return () => clearInterval(timer);
  }, []);

  const outboundX = 75 + ((packetTick * 2.5) % 250);
  const inboundX = 325 - ((packetTick * 2.5) % 250);

  return (
    <section
      id="mcp"
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent z-10"
    >
      {/* Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E6DF]/10 pb-8 mb-16">
        <div>
          <div className="editorial-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span>03 // Custom MCP Ecosystem</span>
          </div>

          <h2 className="section-title-editorial text-gradient-warm">
            Model Context <span className="font-serif italic font-normal text-[#D6C7B2]">Protocol</span>
          </h2>

          <p className="mt-3 max-w-xl text-base sm:text-lg text-[#8E8D8A] font-light leading-relaxed">
            Engineering open interoperability standards between LLM hosts, intelligent agents, and sandboxed developer toolchains.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-[#8E8D8A]">
          <span>PROTOCOL: JSON-RPC 2.0</span>
          <span>•</span>
          <span className="text-[#C87D55]">STANDARDS COMPLIANT</span>
        </div>
      </div>

      {/* Main MCP Architecture Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column: 5 Interactive Pillars */}
        <div className="lg:col-span-5 space-y-3">
          {MCP_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isSelected = activePillar.id === pillar.id;

            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar)}
                className={`w-full p-5 rounded-2xl text-left transition-all duration-300 border flex items-center justify-between ${
                  isSelected
                    ? "bg-[#1D1D20] border-[#E8E6DF]/20 shadow-tactile"
                    : "bg-[#161618]/60 border-[#E8E6DF]/06 hover:border-[#E8E6DF]/15"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="p-2.5 rounded-xl bg-[#0F0F10] border border-[#E8E6DF]/10"
                    style={{ color: pillar.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h5
                      className={`text-sm font-semibold ${
                        isSelected ? "text-[#F5F5F7]" : "text-[#D6C7B2]"
                      }`}
                    >
                      {pillar.title}
                    </h5>
                    <span className="text-[11px] font-mono text-[#8E8D8A] block">
                      {pillar.tagline}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isSelected
                      ? "text-[#C87D55] translate-x-1"
                      : "text-[#8E8D8A]/40"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right Column: Live Ecosystem Telemetry & Execution Simulation */}
        <div className="lg:col-span-7 rounded-3xl glass-editorial p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_100%_0%,rgba(200,125,85,0.06),transparent_70%)] pointer-events-none" />

          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-4">
              <div className="flex items-center gap-3 font-mono text-xs text-[#E8E6DF]">
                <span className="h-2 w-2 rounded-full bg-[#7D9D8B] animate-ping" />
                <span className="font-semibold uppercase tracking-wider">
                  MCP CORE // {activePillar.title.toUpperCase()} SPECIFICATION
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#C87D55] uppercase tracking-widest">
                ACTIVE SUBSYSTEM
              </span>
            </div>

            <div>
              <h4 className="font-serif text-2xl text-[#E8E6DF] mb-2">
                {activePillar.tagline}
              </h4>
              <p className="text-sm text-[#8E8D8A] font-light leading-relaxed">
                {activePillar.desc}
              </p>
            </div>

            {/* Live Animated Protocol Bus Visualizer */}
            <div className="rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-4">
              <svg className="w-full h-24" viewBox="0 0 400 90">
                {/* Bidirectional Bus Lines */}
                <line x1="75" y1="36" x2="325" y2="36" stroke="rgba(232,230,223,0.18)" strokeWidth="1.5" />
                <line x1="75" y1="54" x2="325" y2="54" stroke="rgba(200,125,85,0.25)" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* Traveling Request & Response Packets */}
                <circle cx={outboundX} cy="36" r="3.5" fill={activePillar.color} />
                <circle cx={inboundX} cy="54" r="3.5" fill="#7D9D8B" />

                {/* Host Node */}
                <rect x="12" y="20" width="66" height="50" rx="12" fill="#161618" stroke="rgba(232,230,223,0.25)" strokeWidth="1.5" />
                <text x="45" y="42" fill="#F5F5F7" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">HOST</text>
                <text x="45" y="55" fill="#8E8D8A" fontSize="7" fontFamily="monospace" textAnchor="middle">CLIENT</text>

                {/* JSON-RPC Bridge Node */}
                <rect x="155" y="24" width="90" height="42" rx="10" fill="#1D1D20" stroke={activePillar.color} strokeWidth="1.5" />
                <text x="200" y="43" fill="#E8E6DF" fontSize="8" fontFamily="monospace" fontWeight="bold" textAnchor="middle">JSON-RPC 2.0</text>
                <text x="200" y="55" fill="#C87D55" fontSize="7" fontFamily="monospace" textAnchor="middle">TYPED PIPE</text>

                {/* Target Subsystem Node */}
                <rect x="322" y="20" width="66" height="50" rx="12" fill="#161618" stroke={activePillar.color} strokeWidth="1.5" />
                <text x="355" y="42" fill="#F5F5F7" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">{activePillar.title.toUpperCase()}</text>
                <text x="355" y="55" fill="#7D9D8B" fontSize="7" fontFamily="monospace" textAnchor="middle">SANDBOX</text>
              </svg>
            </div>

            {/* Code / Protocol Packet Preview */}
            <div className="rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 p-5 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between text-[#8E8D8A] text-[10px] border-b border-[#E8E6DF]/05 pb-2">
                <span>JSON-RPC 2.0 PROTOCOL STREAM</span>
                <span className="text-[#7D9D8B]">200 OK // READY</span>
              </div>

              <div className="text-[#8E8D8A] space-y-1.5 text-[11px]">
                <p>
                  <span className="text-[#C87D55]">&gt; method:</span> &quot;tools/call&quot;
                </p>
                <p>
                  <span className="text-[#7D9D8B]">&gt; params:</span> &#123; name: &quot;{activePillar.examples[0]}&quot;, arguments: &#123; strict: true &#125; &#125;
                </p>
                <p>
                  <span className="text-[#D6C7B2]">&gt; response:</span> &#123; status: &quot;success&quot;, executionLatencyMs: 14 &#125;
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8E6DF]/05 flex flex-wrap gap-2">
                {activePillar.examples.map((ex) => (
                  <span
                    key={ex}
                    className="px-2.5 py-1 rounded bg-[#161618] text-[10px] text-[#E8E6DF] border border-[#E8E6DF]/08 font-mono"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E8E6DF]/10 pt-6 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#8E8D8A]">
            <span>ARCHITECTURE: DETERMINISTIC HOST + AGENT CLUSTERS</span>
            <span className="text-[#D6C7B2]">ZERO HALLUCINATED ACTIONS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
