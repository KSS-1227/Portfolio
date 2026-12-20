"use client";

import "./motion.css";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import Navbar from "@/components/navigation/Navbar";

// High-Fidelity 3D Cinematic Systems & Showcases
import CinematicHero from "@/components/sections/CinematicHero";
import WhoIAmPinned from "@/components/sections/WhoIAmPinned";
import TradeMindShowcase from "@/components/sections/TradeMindShowcase";
import GraphRAGShowcase from "@/components/sections/GraphRAGShowcase";
import MCPShowcase from "@/components/sections/MCPShowcase";
import SkillsUniverse from "@/components/sections/SkillsUniverse";
import EditorialTimeline from "@/components/sections/EditorialTimeline";
import FinalReformation from "@/components/sections/FinalReformation";
import EditorialContact from "@/components/sections/EditorialContact";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative flex w-full flex-col overflow-x-clip bg-[#0F0F10] text-[#F5F5F7] select-none">
        {/* Luxury Navigation Bar with Audio Controls & Live UTC Clock */}
        <Navbar />

        {/* 1. 3D Unified Particle Face & Neural Network Hero Experience */}
        <CinematicHero />
        <div className="manifesto">
          <div className="motion-stage">
            <div aria-hidden="true" className="reel">
              <div>Machine learning • Machine learning • Machine learning</div>
              <div>Product design • Product design • Product design</div>
            </div>
            <div aria-hidden="true" className="monogram">KS</div>
            <p>I build <em>AI tools</em> that help people make sense of <em>markets, documents</em> and code.</p>
          </div>
        </div>

        {/* 2. Interactive Pinned Narrative with Live Particle Dissolution Telemetry */}
        <WhoIAmPinned />

        <div className="work-index">
          <div className="motion-stage">
            <div className="track">
              {["TradeMind", "GraphRAG", "MCP"].map((name,i) => (
                <a key={name} href={"#"+name.toLowerCase()}>
                  <small>0{i+1} / {["Market intelligence","Document search","Agent tools"][i]}</small>
                  <strong>{name} ↗</strong>
                  <svg viewBox="-160 -160 320 320" aria-hidden="true">
                    {Array.from({length:48},(_,j)=>
                      <ellipse key={j} cx={34+i*12} rx={104-i*17} ry={36+i*11}
                        transform={`rotate(${j*7.5}) rotate(${j*(i+1)*3.75} 44 0)`}/>)}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* 3. TradeMind Flagship Showcase (Tactile 3D Console & Live Telemetry) */}
        <TradeMindShowcase />

        {/* 4. GraphRAG Showcase (Interactive Knowledge Graph & Multi-Hop Pipeline) */}
        <GraphRAGShowcase />

        {/* 5. Model Context Protocol Showcase (Agent Nodes & Tool Ecosystem) */}
        <MCPShowcase />

        {/* 6. Skills Galaxy (3D Fibonacci Orbit Canvas) */}
        <SkillsUniverse />

        {/* 7. Experience Trajectory (2024 -> 2025 -> 2026 Editorial Timeline) */}
        <EditorialTimeline />

        {/* 8. Final Reformation (Narrative Loop Complete: Particles Return Home) */}
        <FinalReformation onReformationUpdate={() => {}} />

        {/* 9. Minimalist Editorial Contact Finale */}
        <EditorialContact />
      </main>
    </SmoothScrollProvider>
  );
}
