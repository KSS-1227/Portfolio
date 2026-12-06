"use client";

import dynamic from "next/dynamic";

const SkillsGalaxyCanvas = dynamic(
  () => import("@/components/canvas/SkillsGalaxyCanvas"),
  { ssr: false }
);

export default function SkillsUniverse() {
  return (
    <section
      id="skills"
      className="relative w-full py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-transparent z-10"
    >
      {/* Chapter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E6DF]/10 pb-8 mb-16">
        <div>
          <div className="editorial-pill mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            <span>05 // Technical Depth</span>
          </div>

          <h2 className="section-title-editorial text-gradient-warm">
            Skills <span className="font-serif italic font-normal text-[#D6C7B2]">Galaxy</span>
          </h2>

          <p className="mt-3 max-w-xl text-base sm:text-lg text-[#8E8D8A] font-light leading-relaxed">
            Core mathematical modeling, production backend infrastructure, and high-performance interface design.
          </p>
        </div>

        <div className="text-xs font-mono text-[#8E8D8A]">
          <span>INTERACTION // 3D FIBONACCI ORBIT</span>
        </div>
      </div>

      <SkillsGalaxyCanvas />
    </section>
  );
}
