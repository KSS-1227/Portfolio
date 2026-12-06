"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { sound } from "@/lib/sound";
import { Terminal, Shield, Sparkles, ChevronRight, Check } from "lucide-react";

interface PreloaderSequenceProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "INITIALIZING SYSTEM...",
  "LOADING AI CORE...",
  "ESTABLISHING NEURAL NETWORK...",
  "SCANNING KNOWLEDGE GRAPH...",
  "IDENTITY DETECTED...",
  "SYSTEM ONLINE.",
];

interface Particle2D {
  x: number;
  y: number;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
}

export default function PreloaderSequence({ onComplete }: PreloaderSequenceProps) {
  // Phase state: 1 (boot) -> 2 (name) -> 3 (morph) -> 4 (portrait) -> 5 (hero/exit)
  const [phase, setPhase] = useState<number>(1);
  const [typedLogs, setTypedLogs] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [currentCharIndex, setCurrentCharIndex] = useState<number>(0);
  const [isSkipped, setIsSkipped] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle2D[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const isFinishedRef = useRef<boolean>(false);

  // Skip handler
  const handleSkip = () => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    setIsSkipped(true);
    sound.playPowerOn();
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  // Phase 1: Terminal Typing Animation
  useEffect(() => {
    if (phase !== 1) return;

    if (currentLineIndex < BOOT_LOGS.length) {
      const fullLine = BOOT_LOGS[currentLineIndex];
      if (currentCharIndex < fullLine.length) {
        const timeout = setTimeout(() => {
          setCurrentCharIndex((prev) => prev + 1);
          if (currentCharIndex % 4 === 0) sound.playClick();
        }, 28);
        return () => clearTimeout(timeout);
      } else {
        // Line completed, push to list and move to next line
        const timeout = setTimeout(() => {
          setTypedLogs((prev) => [...prev, fullLine]);
          setCurrentLineIndex((prev) => prev + 1);
          setCurrentCharIndex(0);
        }, 120);
        return () => clearTimeout(timeout);
      }
    } else {
      // All boot logs finished -> transition to Phase 2 (Name Formation)
      const timeout = setTimeout(() => {
        sound.playPulse();
        setPhase(2);
      }, 350);
      return () => clearTimeout(timeout);
    }
  }, [phase, currentLineIndex, currentCharIndex]);

  // Phase 2, 3, 4: Particle Name Formation -> Identity Morph -> Portrait
  useEffect(() => {
    if (phase < 2) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // 1. Generate text target points for "KARTHIK" & "SHERIGARA"
    const textCanvas = document.createElement("canvas");
    textCanvas.width = width;
    textCanvas.height = height;
    const textCtx = textCanvas.getContext("2d");
    if (!textCtx) return;

    const fontSize = Math.min(width * 0.1, 72);
    textCtx.font = `900 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
    textCtx.fillStyle = "#FFFFFF";
    textCtx.textAlign = "center";
    textCtx.textBaseline = "middle";

    textCtx.fillText("KARTHIK", width / 2, height / 2 - fontSize * 0.65);
    textCtx.fillText("SHERIGARA", width / 2, height / 2 + fontSize * 0.65);

    const textData = textCtx.getImageData(0, 0, width, height).data;
    const nameTargets: { x: number; y: number }[] = [];
    const step = width < 768 ? 4 : 5;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const idx = (y * width + x) * 4;
        if (textData[idx + 3] > 128) {
          nameTargets.push({ x, y });
        }
      }
    }

    // 2. Generate portrait target points in center right
    const portraitTargets: { x: number; y: number; color: string }[] = [];
    const portraitWidth = Math.min(width * 0.38, 280);
    const portraitHeight = portraitWidth * 1.25;
    const portraitX = width / 2 - portraitWidth / 2;
    const portraitY = height / 2 - portraitHeight / 2;

    const portraitRows = 45;
    const portraitCols = 36;
    for (let r = 0; r < portraitRows; r++) {
      for (let c = 0; c < portraitCols; c++) {
        const px = portraitX + (c / portraitCols) * portraitWidth;
        const py = portraitY + (r / portraitRows) * portraitHeight;
        const isRim = c < 4 || c > portraitCols - 4 || r < 3;
        const color = isRim ? "#00E5FF" : (Math.random() > 0.5 ? "#8B5CF6" : "#E2E8F0");
        portraitTargets.push({ x: px, y: py, color });
      }
    }

    // 3. Initialize Particles
    const totalParticles = Math.max(nameTargets.length, portraitTargets.length);
    const particles: Particle2D[] = [];

    for (let i = 0; i < totalParticles; i++) {
      // Random ambient initial position
      const ox = Math.random() * width;
      const oy = Math.random() * height;

      // Name target
      const nTarget = nameTargets[i % nameTargets.length];
      const pTarget = portraitTargets[i % portraitTargets.length];

      const isCyan = Math.random() > 0.35;
      const color = isCyan ? "#00E5FF" : "#8B5CF6";

      particles.push({
        x: ox,
        y: oy,
        originX: ox,
        originY: oy,
        targetX: nTarget.x,
        targetY: nTarget.y,
        vx: 0,
        vy: 0,
        color,
        size: Math.random() * 2.2 + 1.2,
        alpha: Math.random() * 0.6 + 0.4,
      });
    }

    particlesRef.current = particles;

    // Timeline control:
    // Phase 2: hold name for 1.3s
    const morphTimeout = setTimeout(() => {
      // Phase 3: Morph to Portrait
      setPhase(3);
      sound.playPulse();

      // Switch target from Name to Portrait
      particles.forEach((p, i) => {
        const pt = portraitTargets[i % portraitTargets.length];
        p.targetX = pt.x + (Math.random() - 0.5) * 8;
        p.targetY = pt.y + (Math.random() - 0.5) * 8;
        p.color = pt.color;
      });

      // Phase 4: Portrait fully generated after 1.2s
      const portraitTimeout = setTimeout(() => {
        setPhase(4);
        sound.playPowerOn();

        // Phase 5: Smooth Hero Activation after 1.2s
        const heroTimeout = setTimeout(() => {
          setPhase(5);
          setTimeout(() => {
            if (!isFinishedRef.current) {
              isFinishedRef.current = true;
              onComplete();
            }
          }, 800);
        }, 1200);

        return () => clearTimeout(heroTimeout);
      }, 1200);

      return () => clearTimeout(portraitTimeout);
    }, 1300);

    // Particle render loop
    const render = () => {
      ctx.fillStyle = "rgba(5, 8, 22, 0.28)";
      ctx.fillRect(0, 0, width, height);

      const parts = particlesRef.current;
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];

        // Spring acceleration to target
        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;
        p.vx = p.vx * 0.84 + dx * 0.08;
        p.vy = p.vy * 0.84 + dy * 0.08;

        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      clearTimeout(morphTimeout);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [phase, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#050816] p-6 sm:p-12 transition-opacity duration-1000 ${
        phase === 5 || isSkipped ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Telemetry Header */}
      <div className="flex w-full max-w-6xl items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-textMuted">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2 w-2 items-center justify-center rounded-full bg-accent animate-ping" />
          <span className="font-bold text-accent uppercase tracking-wider">
            AI_SYSTEM_PRELOADER // V2.0
          </span>
        </div>

        <button
          onClick={handleSkip}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-surfaceLight/80 px-4 py-1.5 font-mono text-xs text-textMain transition-all hover:border-accent hover:text-accent"
          data-cursor="SKIP"
        >
          <span>SKIP SEQUENCE</span>
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>

      {/* Main Center Area: Phase 1 Terminal OR Phase 2-4 Particle Formation */}
      <div className="relative my-auto flex h-full w-full max-w-4xl flex-col items-center justify-center">
        {phase === 1 && (
          <div className="w-full max-w-lg rounded-2xl border border-accent/30 bg-surface/85 p-6 backdrop-blur-2xl shadow-2xl animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-accent">
                <Terminal className="h-3.5 w-3.5" />
                <span>BOOT_SEQUENCE_TERMINAL</span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400">STATUS: INITIALIZING</span>
            </div>

            <div className="space-y-2 font-mono text-xs sm:text-sm">
              {typedLogs.map((log, idx) => (
                <div key={idx} className="flex items-center gap-2 text-textMain">
                  <Check className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>{log}</span>
                </div>
              ))}

              {currentLineIndex < BOOT_LOGS.length && (
                <div className="flex items-center gap-2 text-accent font-semibold">
                  <ChevronRight className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>{BOOT_LOGS[currentLineIndex].substring(0, currentCharIndex)}</span>
                  <span className="inline-block h-4 w-2 bg-accent animate-pulse" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Canvas for Particle Name Formation & Identity Morph (Phases 2, 3, 4) */}
        {phase >= 2 && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <canvas ref={canvasRef} className="block h-full w-full" />

            {/* In Phase 4, soft high-tech atmospheric scanline and overlay card */}
            {phase === 4 && (
              <div className="absolute flex flex-col items-center justify-center space-y-3 pointer-events-none animate-in fade-in zoom-in-95 duration-700">
                <div className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1 font-mono text-xs text-accent">
                  [IDENTITY RECONSTRUCTED // KARTHIK SHERIGARA]
                </div>
                <div className="font-mono text-[11px] text-textMuted tracking-widest uppercase">
                  AI ENGINEER • FULL STACK DEVELOPER • BUILDER
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Telemetry Status */}
      <div className="flex w-full max-w-6xl items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] text-textMuted">
        <div>
          PHASE {phase} OF 5 // {phase === 1 ? "SYSTEM BOOT" : phase === 2 ? "NAME FORMATION" : phase === 3 ? "IDENTITY MORPH" : phase === 4 ? "PORTRAIT GENERATION" : "HERO ACTIVATION"}
        </div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          <span>GPU PARTICLE SYNTHESIS ENGINE</span>
        </div>
      </div>
    </div>
  );
}

