"use client";

import { media } from "@/lib/media";
import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  pulsePhase: number;
  connections: number[];
}

export default function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: -1000,
      y: -1000,
      radius: 160,
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNodes();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Warm, restrained luxury palette (Ivory, Sand, Soft Copper, Muted Sage)
    const colorPalette = [
      "rgba(232, 230, 223, 0.22)", // Warm Ivory
      "rgba(214, 199, 178, 0.18)", // Sand
      "rgba(200, 125, 85, 0.20)",  // Soft Copper
      "rgba(125, 157, 139, 0.16)", // Muted Sage
    ];

    let nodes: Node[] = [];
    const reduced = matchMedia(media.reduced);

    const initNodes = () => {
      const count = Math.min(Math.floor(width * height / (matchMedia(media.phone).matches ? 44000 : 22000)),55);
      const dpr = Math.min(window.devicePixelRatio,1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr,0,0,dpr,0,0);
      nodes = [];
      for (let i = 0; i < count; i++) {
        const radius = Math.random() * 1.5 + 0.8;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          radius,
          baseRadius: radius,
          color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
          pulsePhase: Math.random() * Math.PI * 2,
          connections: [],
        });
      }
    };

    initNodes();

    let time = 0;
    const maxDistance = 140;

    const animate = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Update positions & find connections
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        node.x += node.vx;
        node.y += node.vy;

        // Bounce gently at borders
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Subtle organic breathing
        node.radius = node.baseRadius + Math.sin(time + node.pulsePhase) * 0.4;

        // Mouse avoidance/attraction
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.hypot(dx, dy);

        if (dist < mouse.radius) {
          const force = (1 - dist / mouse.radius) * 1.5;
          node.x -= (dx / dist) * force;
          node.y -= (dy / dist) * force;
        }

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const distNodes = Math.hypot(node.x - other.x, node.y - other.y);

          if (distNodes < maxDistance) {
            const alpha = (1 - distNodes / maxDistance) * 0.08;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(232, 230, 223, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Draw subtle node
        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(0.2, node.radius), 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    let visible = false;
    const sync = () => {
      cancelAnimationFrame(animationFrameId);
      if (visible && !reduced.matches) animate();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas.closest("section") || canvas);
    reduced.addEventListener("change",sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change",sync);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  );
}
