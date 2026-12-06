"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Scene02Props {
  formationProgress: number;
  onFormationUpdate: (p: number) => void;
}

export default function Scene02Portrait({
  formationProgress,
  onFormationUpdate,
}: Scene02Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=120%",
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        onFormationUpdate(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onFormationUpdate]);

  // Image emerges as particles assemble detail:
  // 0–65%: invisible (particles form hair, outline, structure)
  // 65–95%: photo emerges smoothly from under particle convergence
  // 95–100%: 100% crisp portrait, particles gone
  const imageOpacity =
    formationProgress < 0.65
      ? 0
      : Math.min(1, (formationProgress - 0.65) / 0.30);

  // Neural scan sweeps face when formation reaches 82% → 98%
  const isScanning = formationProgress >= 0.82 && formationProgress <= 0.98;
  const scanPosition =
    formationProgress >= 0.82
      ? ((formationProgress - 0.82) / 0.16) * 100
      : 0;

  return (
    <section
      ref={containerRef}
      id="scene-02"
      className="relative w-full h-screen flex flex-col items-center justify-center p-8 bg-transparent z-10 select-none"
    >
      <div className="flex flex-col items-center justify-center">
        {/* Portrait container — no rectangular card, blends via mask */}
        <div
          className="relative h-[42vh] max-h-[480px] aspect-[3/4] rounded-3xl overflow-hidden"
          style={{
            maskImage:
              "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
            filter: "drop-shadow(0 0 50px rgba(200, 125, 85, 0.18))",
          }}
        >
          {/* Portrait — emerges from particle convergence */}
          <div
            className="w-full h-full relative"
            style={{ opacity: imageOpacity, transition: "opacity 0.15s ease-out" }}
          >
            <Image
              src="/karthik.png"
              alt="Karthik Sherigara"
              fill
              className="object-cover object-top"
              priority
            />
          </div>

          {/* Neural scan line — sweeps across face on completion */}
          {isScanning && (
            <div
              className="absolute left-0 right-0 h-[2px] pointer-events-none z-20"
              style={{
                top: `${scanPosition}%`,
                background:
                  "linear-gradient(90deg, transparent 0%, #C87D55 40%, #F5F5F7 50%, #C87D55 60%, transparent 100%)",
                boxShadow:
                  "0 0 15px 2px rgba(200, 125, 85, 0.8), 0 0 30px 4px rgba(200, 125, 85, 0.4)",
              }}
            />
          )}

          {/* Bottom fade into bg */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-transparent to-transparent opacity-80 pointer-events-none" />
        </div>

        {/* Minimal editorial text below face */}
        <div className="mt-8 text-center space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F5F7] tracking-tight">
            Karthik Sherigara
          </h2>
          <div className="flex items-center justify-center gap-2">
            <span
              className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
              style={{
                backgroundColor:
                  formationProgress >= 0.95 ? "#7D9D8B" : "#C87D55",
              }}
            />
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#C87D55] uppercase">
              {formationProgress < 0.4
                ? "Converging Silhouette Data"
                : formationProgress < 0.7
                ? "Synthesizing Facial Topology"
                : formationProgress < 0.92
                ? "Neural Detail Locking"
                : "Data Became Human"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
