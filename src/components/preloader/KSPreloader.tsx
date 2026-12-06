"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";

interface KSPreloaderProps {
  onProgress: (p: number) => void;
  onComplete: () => void;
}

export default function KSPreloader({
  onProgress,
  onComplete,
}: KSPreloaderProps) {
  const [visible, setVisible] = useState(true);
  const onProgressRef = useRef(onProgress);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onProgressRef.current = onProgress;
    onCompleteRef.current = onComplete;
  });

  const finish = () => {
    setVisible(false);
    setTimeout(() => {
      onCompleteRef.current?.();
    }, 400);
  };

  useEffect(() => {
    let cancelled = false;

    const runSequence = async () => {
      // 1. Initial short pause (~200ms)
      await new Promise((r) => setTimeout(r, 200));
      if (cancelled) return;

      // 2. Animate KS particle formation (~1.5s)
      const obj = { val: 0 };
      gsap.to(obj, {
        val: 1,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          if (!cancelled && onProgressRef.current) {
            onProgressRef.current(obj.val);
          }
        },
      });

      await new Promise((r) => setTimeout(r, 1800));
      if (cancelled) return;

      // 3. Fade out preloader and activate hero
      finish();
    };

    runSequence();

    return () => {
      cancelled = true;
    };
  }, []); // Run ONCE on mount!

  if (!visible) return null;

  return (
    <div
      onClick={finish}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between p-8 sm:p-12 bg-[#0F0F10] transition-opacity duration-500 cursor-pointer select-none ${
        visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Top subtle branding & Skip button */}
      <div className="w-full flex justify-between items-center text-[11px] font-mono tracking-widest text-[#8E8D8A] uppercase">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
          <span>Karthik Sherigara</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            finish();
          }}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#E8E6DF]/15 hover:border-[#C87D55] text-[#D6C7B2] hover:text-[#F5F5F7] transition-all bg-[#161618]/60"
        >
          <span>Enter Portfolio</span>
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>

      {/* Center initials typography accent */}
      <div className="flex flex-col items-center justify-center">
        <div className="text-center">
          <span className="font-serif italic text-sm tracking-widest text-[#D6C7B2]/80 block mb-2">
            Identity Synthesis
          </span>
          <div className="h-0.5 w-14 bg-gradient-to-r from-transparent via-[#C87D55] to-transparent mx-auto" />
        </div>
      </div>

      {/* Bottom minimal tag */}
      <div className="text-center font-mono text-[10px] tracking-[0.25em] text-[#8E8D8A] uppercase">
        <span>Click anywhere to begin • 2026 Editorial</span>
      </div>
    </div>
  );
}
