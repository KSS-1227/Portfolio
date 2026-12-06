"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Scene03Props {
  dissolveProgress: number;
  onDissolveUpdate: (p: number) => void;
}

export default function Scene03Dissolution({
  dissolveProgress,
  onDissolveUpdate,
}: Scene03Props) {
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
        onDissolveUpdate(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onDissolveUpdate]);

  // Photo dissolves into 3D particles on scroll
  const faceOpacity = Math.max(0, 1 - dissolveProgress * 3.5);

  return (
    <section
      ref={containerRef}
      id="scene-03"
      className="relative w-full h-screen flex flex-col items-center justify-center p-8 bg-transparent z-10 select-none"
    >
      {/* Dissolving Portrait Face */}
      <div className="flex flex-col items-center justify-center">
        <div
          className="relative h-[42vh] max-h-[480px] aspect-[3/4] rounded-3xl overflow-hidden transition-all duration-300 ease-out"
          style={{
            opacity: faceOpacity,
            maskImage:
              "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
            filter: "drop-shadow(0 0 50px rgba(200, 125, 85, 0.15))",
          }}
        >
          <Image
            src="/karthik.png"
            alt="Karthik Sherigara Dissolving"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-transparent to-transparent opacity-80" />
        </div>

        {/* Minimal Dissolution Status Indicator */}
        <div className="mt-8 text-center">
          <span className="font-mono text-[10px] tracking-[0.25em] text-[#8E8D8A]/70 uppercase">
            {dissolveProgress < 0.2
              ? "DECONSTRUCTING FACIAL PIXELS"
              : dissolveProgress < 0.7
              ? "IDENTITY TRANSFORMING INTO PARTICLES"
              : "PARTICLE UNIVERSE ACTIVE"}
          </span>
        </div>
      </div>
    </section>
  );
}
