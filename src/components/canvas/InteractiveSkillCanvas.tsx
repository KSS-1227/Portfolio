"use client";

import { useEffect, useRef, useState } from "react";
import { SKILL_NODES } from "@/lib/data";
import { SkillNode } from "@/lib/types";
import { sound } from "@/lib/sound";

interface PhysicsNode extends SkillNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  radius: number;
}

export default function InteractiveSkillCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedNode, setSelectedNode] = useState<PhysicsNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<PhysicsNode | null>(null);

  const nodesRef = useRef<PhysicsNode[]>([]);
  const isDraggingRef = useRef<boolean>(false);
  const draggedNodeRef = useRef<PhysicsNode | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 900);
    let height = (canvas.height = 540);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = Math.max(480, Math.min(600, window.innerHeight * 0.65));
      initPositions();
    };

    // Calculate cluster centers by category
    const getClusterTarget = (cat: string, index: number, total: number) => {
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.35;
      const angle = (index / total) * Math.PI * 2;
      
      return {
        x: centerX + Math.cos(angle) * radius + (Math.random() - 0.5) * 40,
        y: centerY + Math.sin(angle) * radius + (Math.random() - 0.5) * 40,
      };
    };

    const initPositions = () => {
      nodesRef.current = SKILL_NODES.map((skill, i) => {
        const target = getClusterTarget(skill.category, i, SKILL_NODES.length);
        return {
          ...skill,
          x: target.x,
          y: target.y,
          vx: 0,
          vy: 0,
          targetX: target.x,
          targetY: target.y,
          radius: 36,
        };
      });
    };

    initPositions();
    window.addEventListener("resize", handleResize);

    const getMousePos = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseDown = (e: MouseEvent) => {
      const { x, y } = getMousePos(e);
      const clicked = nodesRef.current.find((node) => {
        const dist = Math.hypot(node.x - x, node.y - y);
        return dist <= node.radius;
      });

      if (clicked) {
        isDraggingRef.current = true;
        draggedNodeRef.current = clicked;
        setSelectedNode(clicked);
        sound.playPulse();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { x, y } = getMousePos(e);

      if (isDraggingRef.current && draggedNodeRef.current) {
        draggedNodeRef.current.x = x;
        draggedNodeRef.current.y = y;
        draggedNodeRef.current.vx = 0;
        draggedNodeRef.current.vy = 0;
        return;
      }

      const hovered = nodesRef.current.find((node) => {
        const dist = Math.hypot(node.x - x, node.y - y);
        return dist <= node.radius;
      });

      if (hovered !== hoveredNode) {
        setHoveredNode(hovered || null);
        if (hovered) sound.playHover();
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      draggedNodeRef.current = null;
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const currentHovered = hoveredNode || selectedNode;

      // Physics: Spring to target + Node-Node Repulsion
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        if (n1 === draggedNodeRef.current) continue;

        // Gentle spring to target position
        const dx = n1.targetX - n1.x;
        const dy = n1.targetY - n1.y;
        n1.vx += dx * 0.02;
        n1.vy += dy * 0.02;

        // Repulsion from other nodes to prevent clustering overlap
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const distDx = n2.x - n1.x;
          const distDy = n2.y - n1.y;
          const dist = Math.hypot(distDx, distDy) || 1;
          const minDist = n1.radius + n2.radius + 15;

          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.05;
            const nx = distDx / dist;
            const ny = distDy / dist;
            n1.vx -= nx * overlap;
            n1.vy -= ny * overlap;
            n2.vx += nx * overlap;
            n2.vy += ny * overlap;
          }
        }

        // Float oscillation
        n1.vx += Math.sin(frame * 0.02 + i) * 0.05;
        n1.vy += Math.cos(frame * 0.02 + i) * 0.05;

        // Damping
        n1.vx *= 0.88;
        n1.vy *= 0.88;

        n1.x += n1.vx;
        n1.y += n1.vy;
      }

      // 1. Draw connection lines
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = 0; j < nodes.length; j++) {
          const n2 = nodes[j];
          if (n1.connections.includes(n2.id)) {
            const isHighlighted =
              currentHovered &&
              (currentHovered.id === n1.id || currentHovered.id === n2.id);

            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);

            if (isHighlighted) {
              ctx.strokeStyle = "rgba(0, 229, 255, 0.85)";
              ctx.lineWidth = 2.5;
              ctx.shadowColor = "#00E5FF";
              ctx.shadowBlur = 8;
            } else {
              ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
              ctx.lineWidth = 1;
              ctx.shadowBlur = 0;
            }
            ctx.stroke();
            ctx.shadowBlur = 0;
          }
        }
      }

      // 2. Draw nodes
      nodes.forEach((node) => {
        const isHovered = currentHovered?.id === node.id;
        const isConnected = currentHovered?.connections.includes(node.id);
        const isDimmed =
          activeCategory !== "all" && node.category !== activeCategory;

        const effectiveRadius = isHovered ? node.radius * 1.15 : node.radius;

        // Node circle background
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, effectiveRadius, 0, Math.PI * 2);

        if (isHovered) {
          ctx.fillStyle = "#0D1117";
          ctx.strokeStyle = "#00E5FF";
          ctx.lineWidth = 3;
          ctx.shadowColor = "#00E5FF";
          ctx.shadowBlur = 18;
        } else if (isConnected) {
          ctx.fillStyle = "rgba(13, 17, 23, 0.95)";
          ctx.strokeStyle = "#8B5CF6";
          ctx.lineWidth = 2;
          ctx.shadowColor = "#8B5CF6";
          ctx.shadowBlur = 12;
        } else {
          ctx.fillStyle = isDimmed ? "rgba(13, 17, 23, 0.3)" : "rgba(13, 17, 23, 0.85)";
          ctx.strokeStyle = isDimmed ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.15)";
          ctx.lineWidth = 1.2;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Node label
        ctx.save();
        ctx.font = isHovered ? "bold 13px 'JetBrains Mono', monospace" : "12px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (isHovered) {
          ctx.fillStyle = "#00E5FF";
        } else if (isConnected) {
          ctx.fillStyle = "#FFFFFF";
        } else {
          ctx.fillStyle = isDimmed ? "rgba(226, 232, 240, 0.3)" : "#E2E8F0";
        }

        ctx.fillText(node.name, node.x, node.y);
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activeCategory, hoveredNode, selectedNode]);

  return (
    <div className="relative w-full rounded-2xl border border-white/10 bg-surface/60 p-6 backdrop-blur-xl">
      {/* HUD Header Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            [SYS.GRAPH // SYNAPTIC NETWORK]
          </span>
          <p className="text-xs text-textMuted mt-0.5">
            Click, drag, or hover nodes to inspect synergies and architectural connections.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All Nodes" },
            { id: "ai", label: "AI & ML" },
            { id: "backend", label: "Backend & Systems" },
            { id: "frontend", label: "Frontend & Reactive" },
            { id: "tools", label: "DevOps & Core" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                sound.playClick();
              }}
              className={`rounded-full px-3 py-1 font-mono text-xs transition-all ${
                activeCategory === cat.id
                  ? "bg-accent text-background font-bold shadow-glow-cyan"
                  : "bg-surfaceLight/80 text-textMuted hover:text-white hover:border-white/20 border border-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Physics Canvas Area */}
      <div className="relative w-full overflow-hidden rounded-xl bg-background/50 border border-white/5 cursor-grab active:cursor-grabbing">
        <canvas ref={canvasRef} className="block w-full h-[520px]" />

        {/* Selected or Hovered Node Live Telemetry Overlay */}
        {(hoveredNode || selectedNode) && (
          <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md rounded-xl border border-accent/40 bg-surface/95 p-4 backdrop-blur-xl shadow-glow-subtle animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-xs font-bold text-accent">
                NODE: {(hoveredNode || selectedNode)?.name}
              </span>
              <span className="rounded bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent uppercase">
                {(hoveredNode || selectedNode)?.category}
              </span>
            </div>
            <p className="text-xs text-textMain/90 mb-3">
              {(hoveredNode || selectedNode)?.description}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/5">
              <span className="font-mono text-[10px] text-textMuted mr-1">
                SYNAPSES:
              </span>
              {(hoveredNode || selectedNode)?.connections.map((connId) => {
                const target = SKILL_NODES.find((s) => s.id === connId);
                return (
                  <span
                    key={connId}
                    className="rounded bg-secondary/20 px-2 py-0.5 font-mono text-[10px] text-secondary font-medium"
                  >
                    {target?.name || connId}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

