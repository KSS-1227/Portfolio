"use client";

import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  color: string;
  size: number;
}

export default function AISphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    // Generate 3D Fibonacci sphere points
    const numPoints = 220;
    const points: Point3D[] = [];
    const radius = Math.min(width, height) * 0.38;

    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const isCyan = Math.random() > 0.4;
      const color = isCyan ? "#00E5FF" : "#8B5CF6";
      const size = Math.random() * 1.8 + 1.2;

      points.push({ x, y, z, baseX: x, baseY: y, baseZ: z, color, size });
    }

    let angleX = 0;
    let angleY = 0;
    let scrollSpeed = 0;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      scrollSpeed = (currentScrollY - lastScrollY) * 0.003;
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - width / 2) * 0.0005;
      mouseY = (e.clientY - rect.top - height / 2) * 0.0005;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const fov = 350;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Auto rotation + scroll impulse
      angleY += 0.008 + scrollSpeed * 0.05 + mouseX;
      angleX += 0.005 + mouseY;
      scrollSpeed *= 0.92; // Damping

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projectedPoints: { x: number; y: number; z: number; color: string; size: number }[] = [];

      // Rotate points
      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Rotate Y
        const x1 = p.baseX * cosY - p.baseZ * sinY;
        const z1 = p.baseZ * cosY + p.baseX * sinY;

        // Rotate X
        const y1 = p.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.baseY * sinX;

        // Perspective projection
        const scale = fov / (fov + z2 + radius);
        const projX = width / 2 + x1 * scale;
        const projY = height / 2 + y1 * scale;

        projectedPoints.push({
          x: projX,
          y: projY,
          z: z2,
          color: p.color,
          size: p.size * scale,
        });
      }

      // Draw neural arcs between near points
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projectedPoints.length; i++) {
        const p1 = projectedPoints[i];
        if (p1.z < -radius * 0.4) continue; // Skip back half for cleaner depth

        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p2 = projectedPoints[j];
          if (p2.z < -radius * 0.4) continue;

          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 45) {
            const alpha = (1 - dist / 45) * 0.28 * ((p1.z + radius) / (radius * 2));
            ctx.strokeStyle = p1.color === "#00E5FF" 
              ? `rgba(0, 229, 255, ${alpha})` 
              : `rgba(139, 92, 246, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw points with depth fading
      for (let i = 0; i < projectedPoints.length; i++) {
        const p = projectedPoints[i];
        const depthAlpha = Math.max(0.15, Math.min(1, (p.z + radius) / (radius * 1.8)));

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.8, p.size), 0, Math.PI * 2);

        if (p.z > 0) {
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = `rgba(148, 163, 184, ${depthAlpha * 0.4})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none block h-full w-full opacity-80"
    />
  );
}

