"use client";

import dynamic from "next/dynamic";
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
        <Navbar onOpenCommand={() => {}} />

        {/* 1. 3D Unified Particle Face & Neural Network Hero Experience */}
        <CinematicHero />

        {/* 2. Interactive Pinned Narrative with Live Particle Dissolution Telemetry */}
        <div id="who-i-am">
          <WhoIAmPinned />
        </div>

        {/* 3. TradeMind Flagship Showcase (Tactile 3D Console & Live Telemetry) */}
        <div id="trademind">
          <TradeMindShowcase />
        </div>

        {/* 4. GraphRAG Showcase (Interactive Knowledge Graph & Multi-Hop Pipeline) */}
        <div id="graphrag">
          <GraphRAGShowcase />
        </div>

        {/* 5. Model Context Protocol Showcase (Agent Nodes & Tool Ecosystem) */}
        <div id="mcp">
          <MCPShowcase />
        </div>

        {/* 6. Skills Galaxy (3D Fibonacci Orbit Canvas) */}
        <div id="skills">
          <SkillsUniverse />
        </div>

        {/* 7. Experience Trajectory (2024 -> 2025 -> 2026 Editorial Timeline) */}
        <div id="experience">
          <EditorialTimeline />
        </div>

        {/* 8. Final Reformation (Narrative Loop Complete: Particles Return Home) */}
        <div id="reformation">
          <FinalReformation onReformationUpdate={() => {}} />
        </div>

        {/* 9. Minimalist Editorial Contact Finale */}
        <div id="contact">
          <EditorialContact />
        </div>
      </main>
    </SmoothScrollProvider>
  );
}
