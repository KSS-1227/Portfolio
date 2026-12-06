"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface SkillNode {
  name: string;
  category: "AI & ML" | "Core Engineering" | "Infrastructure" | "Architecture";
  level: string;
  description: string;
}

const SKILLS_LIST: SkillNode[] = [
  { name: "Python", category: "Core Engineering", level: "Production", description: "FastAPI, PyTorch, async worker clusters, data pipelines" },
  { name: "Machine Learning", category: "AI & ML", level: "Advanced", description: "Transformer architectures, embeddings, model evaluation" },
  { name: "GraphRAG", category: "AI & ML", level: "Specialist", description: "Bipartite relationship graphs, multi-hop reasoning, Neo4j" },
  { name: "LLMs", category: "AI & ML", level: "Production", description: "Prompt engineering, structured outputs, fine-tuning, latency optimization" },
  { name: "RAG Systems", category: "AI & ML", level: "Specialist", description: "Hybrid vector search, cross-encoder re-ranking, source auditing" },
  { name: "Deep Learning", category: "AI & ML", level: "Research", description: "Neural network design, attention mechanisms, loss optimization" },
  { name: "System Design", category: "Architecture", level: "Advanced", description: "Distributed caching, decoupled services, microservices, scaling" },
  { name: "React", category: "Core Engineering", level: "Production", description: "Modern React 18, concurrent features, custom hooks, micro-interactions" },
  { name: "Next.js", category: "Core Engineering", level: "Production", description: "App Router, Server Components, edge runtime, streaming SSR" },
  { name: "Node.js", category: "Core Engineering", level: "Production", description: "Event loop optimization, high-throughput microservices, CLI engines" },
  { name: "Java", category: "Core Engineering", level: "Proficient", description: "Object-oriented design, concurrency, enterprise algorithms" },
  { name: "Docker", category: "Infrastructure", level: "Production", description: "Containerized sandbox execution, CI/CD orchestration, multi-stage builds" },
  { name: "PostgreSQL", category: "Infrastructure", level: "Production", description: "Relational modeling, pgvector indexing, query execution tuning" },
  { name: "Supabase", category: "Infrastructure", level: "Production", description: "Realtime data sync, row-level security, edge functions" },
];

export default function SkillsGalaxyCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILLS_LIST[0]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 800;
    let height = container.clientHeight || 550;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 210;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. 3D Pivot Group for smooth spherical drag physics
    const galaxyGroup = new THREE.Group();
    scene.add(galaxyGroup);

    // 4. Fibonacci Sphere Distribution for 14 Skills
    const radius = 68;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle

    const nodeObjects: {
      mesh: THREE.Mesh;
      skill: SkillNode;
      pos: THREE.Vector3;
    }[] = [];

    const nodeGeo = new THREE.SphereGeometry(2.4, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xc87d55, // Warm Copper
    });

    const positions: THREE.Vector3[] = [];

    SKILLS_LIST.forEach((skill, i) => {
      const y = 1 - (i / (SKILLS_LIST.length - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const pos = new THREE.Vector3(x * radius, y * radius, z * radius);
      positions.push(pos);

      // Node Mesh
      const mesh = new THREE.Mesh(nodeGeo, nodeMat.clone());
      mesh.position.copy(pos);
      galaxyGroup.add(mesh);

      nodeObjects.push({ mesh, skill, pos });
    });

    // 5. Connective Filaments between nearby nodes
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe8e6df,
      transparent: true,
      opacity: 0.12,
    });

    const lineGeo = new THREE.BufferGeometry();
    const linePoints: number[] = [];

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        if (positions[i].distanceTo(positions[j]) < 75) {
          linePoints.push(positions[i].x, positions[i].y, positions[i].z);
          linePoints.push(positions[j].x, positions[j].y, positions[j].z);
        }
      }
    }

    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    galaxyGroup.add(lines);

    // 6. Interactive Drag Physics with Smooth Momentum
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    let rotationVelocity = { x: 0.002, y: 0.003 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMousePos.x;
      const deltaY = e.clientY - prevMousePos.y;

      rotationVelocity.y = deltaX * 0.005;
      rotationVelocity.x = deltaY * 0.005;

      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // 7. Raycasting for hover & click (deduped to avoid React re-render lag)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-1000, -1000);
    let lastHoveredName: string | null = null;

    const onHoverCheck = (e: MouseEvent) => {
      const rect = dom.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(
        nodeObjects.map((n) => n.mesh)
      );

      let nextName: string | null = null;
      if (intersects.length > 0) {
        const hit = nodeObjects.find((n) => n.mesh === intersects[0].object);
        if (hit) nextName = hit.skill.name;
      }

      if (nextName !== lastHoveredName) {
        lastHoveredName = nextName;
        setHoveredSkill(nextName);
        dom.style.cursor = nextName ? "pointer" : "grab";
      }
    };

    const onClickCheck = () => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(
        nodeObjects.map((n) => n.mesh)
      );
      if (intersects.length > 0) {
        const hit = nodeObjects.find((n) => n.mesh === intersects[0].object);
        if (hit) setSelectedSkill(hit.skill);
      }
    };

    dom.addEventListener("mousemove", onHoverCheck);
    dom.addEventListener("click", onClickCheck);

    // 8. Pause WebGL loop when offscreen to keep scroll silky smooth
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    // 9. Render Loop with Inertia Damping
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      if (!isDragging) {
        rotationVelocity.x *= 0.95;
        rotationVelocity.y *= 0.95;
        rotationVelocity.y += 0.0012;
      }

      galaxyGroup.rotation.y += rotationVelocity.y;
      galaxyGroup.rotation.x += rotationVelocity.x;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      dom.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      dom.removeEventListener("mousemove", onHoverCheck);
      dom.removeEventListener("click", onClickCheck);
      renderer.dispose();
      if (container.contains(dom)) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative w-full rounded-3xl glass-editorial p-6 sm:p-10 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: 3D Galaxy Canvas */}
        <div className="lg:col-span-8 h-[380px] sm:h-[480px] rounded-2xl bg-[#0F0F10] border border-[#E8E6DF]/08 relative overflow-hidden flex items-center justify-center">
          <div ref={mountRef} className="w-full h-full" />

          {/* Interactive Hint */}
          <div className="absolute top-4 left-4 font-mono text-[10px] text-[#8E8D8A] flex items-center gap-2 pointer-events-none">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55] animate-ping" />
            <span>DRAG TO ROTATE 3D UNIVERSE // CLICK NODE TO INSPECT</span>
          </div>

          {/* Hover indicator */}
          {hoveredSkill && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#161618] border border-[#C87D55]/40 text-xs font-mono text-[#E8E6DF] pointer-events-none shadow-tactile animate-in fade-in">
              {hoveredSkill}
            </div>
          )}
        </div>

        {/* Right Column: Active Skill Detailed Telemetry */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center justify-between border-b border-[#E8E6DF]/10 pb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C87D55]">
              {selectedSkill.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#161618] text-[#7D9D8B] border border-[#E8E6DF]/08">
              {selectedSkill.level}
            </span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-[#F5F5F7] font-medium">
            {selectedSkill.name}
          </h3>

          <p className="text-sm font-light leading-relaxed text-[#8E8D8A]">
            {selectedSkill.description}
          </p>

          <div className="border-t border-[#E8E6DF]/10 pt-6">
            <span className="text-[10px] font-mono text-[#8E8D8A] uppercase tracking-wider block mb-3">
              QUICK SELECT A NODE
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS_LIST.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setSelectedSkill(s)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all ${
                    selectedSkill.name === s.name
                      ? "bg-[#E8E6DF] text-[#0F0F10] font-semibold"
                      : "bg-[#161618] text-[#8E8D8A] hover:text-[#E8E6DF] border border-[#E8E6DF]/05"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
