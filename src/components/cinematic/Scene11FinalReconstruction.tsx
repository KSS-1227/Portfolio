"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Scene11Props {
  onReconstructUpdate: (p: number) => void;
}

export default function Scene11FinalReconstruction({
  onReconstructUpdate,
}: Scene11Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [photoOpacity, setPhotoOpacity] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top 80%",
      end: "center center",
      scrub: 1,
      onUpdate: (self) => {
        onReconstructUpdate(0.7 + self.progress * 0.3); // 0.7 to 1.0
        setPhotoOpacity(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [onReconstructUpdate]);

  return (
    <section
      ref={containerRef}
      id="scene-11"
      className="relative w-full h-screen flex flex-col items-center justify-center p-8 bg-transparent z-10 select-none"
    >
      <div className="flex flex-col items-center justify-center">
        {/* Reconstructed Portrait (45% of screen height) */}
        <div
          className="relative h-[42vh] max-h-[480px] aspect-[3/4] rounded-3xl overflow-hidden transition-all duration-500 ease-out"
          style={{
            opacity: photoOpacity,
            maskImage:
              "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 95% 90% at 50% 46%, black 50%, rgba(0,0,0,0.85) 75%, transparent 100%)",
            filter: "drop-shadow(0 0 50px rgba(200, 125, 85, 0.2))",
          }}
        >
          <Image
            src="/karthik.png"
            alt="Karthik Sherigara Reconstructed"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F10] via-transparent to-transparent opacity-80" />
        </div>

        {/* Narrative Loop Closure */}
        <div className="mt-8 text-center space-y-2">
          <span className="text-xs font-mono tracking-[0.25em] text-[#C87D55] uppercase block">
            Narrative Loop Complete
          </span>
          <p className="font-serif italic text-sm text-[#8E8D8A]">
            Typography → Face → Particles → Systems → Journey → Face
          </p>
        </div>
      </div>
    </section>
  );
}
