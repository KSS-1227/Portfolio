"use client";

import InteractiveSkillCanvas from "@/components/canvas/InteractiveSkillCanvas";
import { SKILL_NODES } from "@/lib/data";
import { sound } from "@/lib/sound";
import { Cpu, Terminal, Network, ShieldCheck, Database, Code, Globe } from "lucide-react";

export default function SkillsSection() {
  const categories = [
    {
      title: "Artificial Intelligence & ML",
      icon: Cpu,
      color: "text-accent border-accent/30 bg-accent/5",
      skills: ["Python", "Machine Learning", "Deep Learning", "LangChain"],
    },
    {
      title: "Backend & Systems Architecture",
      icon: Database,
      color: "text-secondary border-secondary/30 bg-secondary/5",
      skills: ["FastAPI", "Node.js", "Java", "REST APIs", "SQL", "MongoDB", "Supabase"],
    },
    {
      title: "Frontend & Infrastructure",
      icon: Globe,
      color: "text-white border-white/20 bg-white/5",
      skills: ["React", "Docker", "Git"],
    },
  ];

  return (
    <section id="skills" className="relative w-full py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8 mb-16">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent mb-4">
            <span className="h-1.5 w-8 bg-accent" />
            <span>SECTION 04 // CAPABILITY SPECTRUM</span>
          </div>
          <h2 className="section-headline font-black uppercase tracking-tight text-white">
            INTERACTIVE <span className="text-gradient-cyan">SKILL NETWORK</span>
          </h2>
          <p className="mt-3 font-mono text-xs sm:text-sm text-textMuted max-w-xl">
            Simulated neural graph representing synergistic proficiency across AI modeling, systems engineering, and scalable web frameworks.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-textMuted">
          <Network className="h-4 w-4 text-accent animate-pulse" />
          <span>14 SYNAPTIC NODES ACTIVE</span>
        </div>
      </div>

      {/* Physics-driven interactive canvas */}
      <div className="mb-14">
        <InteractiveSkillCanvas />
      </div>

      {/* Category Breakdown Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-white/10 bg-surface/60 p-6 backdrop-blur-xl transition-all hover:border-white/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${cat.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-mono text-sm font-bold text-white uppercase">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skillName) => {
                  const node = SKILL_NODES.find((s) => s.name === skillName);
                  return (
                    <div
                      key={skillName}
                      onMouseEnter={() => sound.playHover()}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-background/60 px-3 py-2 font-mono text-xs text-textMain transition-all hover:border-accent/40 hover:bg-accent/5"
                    >
                      <span className="font-medium group-hover:text-accent">
                        {skillName}
                      </span>
                      {node && (
                        <span className="text-[10px] text-textMuted">
                          {node.level}%
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

