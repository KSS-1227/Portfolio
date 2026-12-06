"use client";

import { useEffect, useState, useRef } from "react";
import { sound } from "@/lib/sound";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorText, setCursorText] = useState<string>("");
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    // Check if device has a fine pointer (mouse), not touch-only
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    setIsVisible(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const updateRing = () => {
      // Smooth lerp for trailing ring
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animId = requestAnimationFrame(updateRing);
    };

    animId = requestAnimationFrame(updateRing);
    window.addEventListener("mousemove", onMouseMove);

    // Interactive element listeners
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor], a, button, input, textarea");
      if (target) {
        setIsHovered(true);
        const customLabel = target.getAttribute("data-cursor");
        if (customLabel) {
          setCursorText(customLabel);
        } else {
          setCursorText("");
        }
        sound.playHover();
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-cursor], a, button, input, textarea");
      if (target) {
        setIsHovered(false);
        setCursorText("");
      }
    };

    const handleClick = () => {
      sound.playClick();
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mousedown", handleClick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Inner warm ivory dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#E8E6DF] shadow-[0_0_8px_rgba(232,230,223,0.4)] transition-opacity duration-300"
        style={{ willChange: "transform" }}
      />

      {/* Outer fluid trailing ring with subtle copper accent */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-200 ease-out ${
          isHovered
            ? "h-14 w-14 -ml-7 -mt-7 border-[#C87D55] bg-[rgba(200,125,85,0.08)] backdrop-blur-[2px]"
            : "h-8 w-8 -ml-4 -mt-4 border-[rgba(232,230,223,0.22)] bg-transparent"
        }`}
        style={{ willChange: "transform" }}
      >
        {cursorText && (
          <span className="text-[8px] font-mono tracking-widest uppercase text-[#C87D55] font-semibold">
            {cursorText}
          </span>
        )}
      </div>
    </div>
  );
}
