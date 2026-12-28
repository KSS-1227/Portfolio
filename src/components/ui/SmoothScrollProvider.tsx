"use client";
import { media } from "@/lib/media";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let tickerCallback: ((time: number) => void) | null = null;
    let gsapInstance: any = null;

    let cleanup = () => {};
    let disposed = false;
    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger")
    ]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      gsapInstance = gsap;

      const wheel = matchMedia(media.desktop + " and (pointer: fine) and (prefers-reduced-motion: no-preference)");
      const sync = () => {
        if (lenisRef.current) lenisRef.current.options.smoothWheel = wheel.matches;
        ScrollTrigger.refresh();
      };
      wheel.addEventListener("change", sync);
      cleanup = () => wheel.removeEventListener("change", sync);
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: wheel.matches,
        anchors: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      cleanup();
      disposed = true;
      if (gsapInstance && tickerCallback) {
        gsapInstance.ticker.remove(tickerCallback);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
