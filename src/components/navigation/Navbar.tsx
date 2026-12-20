"use client";

import { useState, useEffect } from "react";
import { sound } from "@/lib/sound";
import { Volume2, VolumeX, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open,setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown",close);
    return () => window.removeEventListener("keydown",close);
  }, []);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [timeUTC, setTimeUTC] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    const updateTime = () => {
      const now = new Date();
      setTimeUTC(now.toISOString().substring(11, 19) + " UTC");
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleAudioToggle = () => {
    const next = sound.toggle();
    setAudioEnabled(next);
  };

  const navLinks = [
    { label: "About", href: "#who-i-am" },
    { label: "TradeMind", href: "#trademind" },
    { label: "GraphRAG", href: "#graphrag" },
    { label: "MCP", href: "#mcp" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center p-4 transition-all duration-300">
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? "glass-editorial bg-[#161618]/90 shadow-2xl"
            : "border border-[#E8E6DF]/10 bg-[#161618]/60 backdrop-blur-md"
        }`}
      >
        {/* Brand identifier */}
        <a
          href="#hero"
          onClick={() => sound.playClick()}
          className="group flex items-center gap-2.5 text-xs font-mono tracking-widest text-[#F5F5F7] transition-all hover:text-[#C87D55]"
          data-cursor="KS"
        >
          <span className="flex h-2 w-2 items-center justify-center rounded-full bg-[#C87D55] animate-pulse" />
          <span className="font-bold">KARTHIK SHERIGARA</span>
          <span className="text-[#8E8D8A]/60 text-[10px] hidden sm:inline">// AI</span>
        </a>

        {/* Center Nav Anchors */}
        <div className="hidden lg:flex items-center gap-1 font-mono text-[11px]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => sound.playClick()}
              className="rounded-full px-3.5 py-1.5 text-[#8E8D8A] transition-all hover:bg-white/5 hover:text-[#E8E6DF]"
              data-cursor="GO"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Telemetry & Actions */}
        <div className="flex items-center gap-2.5">
          {/* UTC Clock pill */}
          <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-[#E8E6DF]/08 bg-[#0F0F10]/60 px-3 py-1 font-mono text-[10px] text-[#8E8D8A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7D9D8B] animate-ping" />
            <span>{timeUTC || "SYS.SYNC"}</span>
          </div>

          {/* Chapter menu */}
          <button
            onClick={() => {
              sound.playPulse();
              setOpen(!open);
            }}
            className="flex items-center gap-1.5 rounded-full border border-[#E8E6DF]/10 bg-[#1D1D20]/80 px-3 py-1 font-mono text-[11px] text-[#E8E6DF] transition-all hover:border-[#C87D55]/50 hover:text-[#C87D55]"
            aria-label="Menu" aria-expanded={open}
            data-cursor="CMD"
          >
            {open ? <X size={18}/> : <Menu size={18}/>}
          </button>

          {/* Sound Synthesizer Toggle */}
          <button
            onClick={handleAudioToggle}
            className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
              audioEnabled
                ? "border-[#C87D55]/40 bg-[#C87D55]/10 text-[#C87D55]"
                : "border-[#E8E6DF]/10 bg-[#1D1D20]/60 text-[#8E8D8A] hover:text-white"
            }`}
            title={audioEnabled ? "Audio Enabled" : "Audio Muted"}
            data-cursor="AUDIO"
          >
            {audioEnabled ? (
              <Volume2 className="h-3 w-3" />
            ) : (
              <VolumeX className="h-3 w-3" />
            )}
          </button>
        </div>
      </nav>
      {open && <div className="chapter-menu" onClick={()=>setOpen(false)}>
        <div>{navLinks.map((link,i)=><a key={link.href} href={link.href}><small>0{i+1}</small>{link.label} ↗</a>)}</div>
      </div>}
    </header>
  );
}
