"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type SkillCategory =
  | "Languages"
  | "Backend"
  | "Databases"
  | "Cloud & DevOps"
  | "AI & Agent Systems"
  | "Testing";

interface SkillNode {
  id: string;
  name: string;
  category: SkillCategory;
  usedIn: string;
  description: string;
  connections: string[];
}

const SKILLS_LIST: SkillNode[] = [
  {
    id: "python",
    name: "Python",
    category: "Languages",
    usedIn: "Used in: TradeMind, LLM Research Assistant, Multimodal GraphRAG Platform",
    description:
      "Primary backend and AI language powering FastAPI services, LangChain pipelines, and ML models.",
    connections: ["fastapi", "langchain", "rag", "ml", "pytest", "openai-gemini"],
  },
  {
    id: "ts-js",
    name: "TypeScript / JavaScript",
    category: "Languages",
    usedIn: "Used in: Agent Safety MCP, TradeMind",
    description:
      "Used for the TypeScript MCP server exposing 27 tools, TypeScript test suites, and frontend UI.",
    connections: ["nodejs", "react", "mcp-server", "pytest"],
  },
  {
    id: "sql",
    name: "SQL",
    category: "Languages",
    usedIn: "Used in: Agent Safety MCP",
    description:
      "Wrote 18 SQL migrations across 13 tables enforcing idempotency keys and CHECK constraints.",
    connections: ["postgres", "supabase", "java-dsa"],
  },
  {
    id: "java-dsa",
    name: "Java (DSA practice)",
    category: "Languages",
    usedIn: "Used in: 100+ LeetCode problems",
    description:
      "Data structures and algorithms practice across 100+ LeetCode problems.",
    connections: ["python", "sql"],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend",
    usedIn: "Used in: TradeMind, LLM Research Assistant, Multimodal GraphRAG Platform",
    description:
      "REST API backend serving trading signals, hybrid retrieval routes, and multimodal ingestion.",
    connections: ["python", "rest-jwt", "docker", "rag", "multi-agent"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    usedIn: "Used in: Agent Safety MCP",
    description:
      "Runtime for the TypeScript MCP server and exactly-once action execution protocol.",
    connections: ["ts-js", "rest-jwt", "mcp-server"],
  },
  {
    id: "rest-jwt",
    name: "REST APIs & JWT Auth",
    category: "Backend",
    usedIn: "Used in: Agent Safety MCP, LLM Research Assistant",
    description:
      "Supabase JWT authentication, per-tool authorization, and default-deny access controls.",
    connections: ["fastapi", "nodejs", "supabase", "react"],
  },
  {
    id: "react",
    name: "React",
    category: "Languages",
    usedIn: "Used in: TradeMind",
    description:
      "Frontend interface paired with FastAPI for NSE trading signals and portfolio analysis.",
    connections: ["ts-js", "rest-jwt", "multi-agent"],
  },
  {
    id: "postgres",
    name: "PostgreSQL & pgvector",
    category: "Databases",
    usedIn: "Used in: Agent Safety MCP",
    description:
      "13-table relational schema with pgvector support and idempotency keys preventing duplicate actions.",
    connections: ["sql", "supabase", "mcp-server", "rag"],
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Databases",
    usedIn: "Used in: Agent Safety MCP, TradeMind, LLM Research Assistant, Multimodal GraphRAG Platform",
    description:
      "Authentication, JWT validation, and row-level security across all four projects.",
    connections: ["postgres", "rest-jwt", "aws"],
  },
  {
    id: "aws",
    name: "AWS (S3, DynamoDB, EC2)",
    category: "Cloud & DevOps",
    usedIn: "Used in: Multimodal GraphRAG Platform",
    description:
      "Cloud storage and indexing with S3, DynamoDB, OpenSearch, and AWS Bedrock extraction.",
    connections: ["docker", "rag", "openai-gemini", "supabase"],
  },
  {
    id: "docker",
    name: "Docker",
    category: "Cloud & DevOps",
    usedIn: "Used in: LLM Research Assistant",
    description:
      "Containerized deployment for the FastAPI and LangChain research assistant.",
    connections: ["gh-actions", "fastapi", "aws"],
  },
  {
    id: "gh-actions",
    name: "GitHub Actions (CI/CD)",
    category: "Cloud & DevOps",
    usedIn: "Used in: LLM Research Assistant",
    description:
      "Automated CI/CD pipeline running pytest suites before containerized deployment.",
    connections: ["docker", "pytest"],
  },
  {
    id: "langchain",
    name: "LangChain",
    category: "AI & Agent Systems",
    usedIn: "Used in: LLM Research Assistant",
    description:
      "Orchestrates three-tier query routing and document-grounded citation verification.",
    connections: ["python", "rag", "openai-gemini", "multi-agent"],
  },
  {
    id: "rag",
    name: "RAG & GraphRAG",
    category: "AI & Agent Systems",
    usedIn: "Used in: LLM Research Assistant, Multimodal GraphRAG Platform",
    description:
      "Hybrid BM25 + FAISS retrieval and multimodal knowledge graph entity extraction.",
    connections: ["postgres", "langchain", "openai-gemini", "aws", "fastapi"],
  },
  {
    id: "multi-agent",
    name: "Multi-Agent Pipelines",
    category: "AI & Agent Systems",
    usedIn: "Used in: TradeMind, Agent Safety MCP",
    description:
      "Three-agent pipeline (Research, Signal, Explainer) and agent plan conflict reconciliation.",
    connections: ["fastapi", "langchain", "ml", "mcp-server", "react"],
  },
  {
    id: "mcp-server",
    name: "MCP Server",
    category: "AI & Agent Systems",
    usedIn: "Used in: Agent Safety MCP",
    description:
      "TypeScript MCP server exposing 27 tools with PostgreSQL idempotency and conflict detection.",
    connections: ["ts-js", "nodejs", "postgres", "multi-agent"],
  },
  {
    id: "ml",
    name: "Machine Learning",
    category: "AI & Agent Systems",
    usedIn: "Used in: TradeMind",
    description:
      "Random Forest, XGBoost, and LSTM models with FinBERT sentiment and confidence calibration.",
    connections: ["python", "multi-agent"],
  },
  {
    id: "openai-gemini",
    name: "OpenAI & Gemini APIs",
    category: "AI & Agent Systems",
    usedIn: "Used in: Multimodal GraphRAG Platform, LLM Research Assistant",
    description:
      "Entity and relationship extraction from PDF, DOCX, XLSX, and image files via Gemini and Bedrock.",
    connections: ["python", "langchain", "rag", "aws"],
  },
  {
    id: "pytest",
    name: "pytest / Testing",
    category: "Testing",
    usedIn: "Used in: Agent Safety MCP, LLM Research Assistant",
    description:
      "588 passing offline tests in Agent Safety MCP and pytest suites integrated into GitHub Actions.",
    connections: ["python", "ts-js", "gh-actions"],
  },
];

export default function SkillsGalaxyCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const nodeMeshesRef = useRef<{ mesh: THREE.Mesh; id: string }[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILLS_LIST[0]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 550;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 220;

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

    // 4. Fibonacci Sphere Distribution for SKILLS_LIST (non-overlapping)
    const radius = 74;
    const phi = Math.PI * (3 - Math.sqrt(5));

    const nodeObjects: {
      mesh: THREE.Mesh;
      skill: SkillNode;
      pos: THREE.Vector3;
    }[] = [];

    const posById = new Map<string, THREE.Vector3>();
    const nodeGeo = new THREE.SphereGeometry(2.4, 16, 16);

    SKILLS_LIST.forEach((skill, i) => {
      const y = 1 - (i / (SKILLS_LIST.length - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const pos = new THREE.Vector3(x * radius, y * radius, z * radius);
      posById.set(skill.id, pos);

      const mat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xf5f5f7 : 0xc87d55,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(pos);
      if (i === 0) mesh.scale.setScalar(1.45);
      galaxyGroup.add(mesh);

      nodeObjects.push({ mesh, skill, pos });
    });

    nodeMeshesRef.current = nodeObjects.map((n) => ({
      mesh: n.mesh,
      id: n.skill.id,
    }));

    // 5. Connective Edges from explicit resume relationships (connected graph)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe8e6df,
      transparent: true,
      opacity: 0.16,
    });

    const lineGeo = new THREE.BufferGeometry();
    const linePoints: number[] = [];
    const seenEdges = new Set<string>();

    SKILLS_LIST.forEach((skill) => {
      const p1 = posById.get(skill.id);
      if (!p1) return;

      skill.connections.forEach((targetId) => {
        const key = [skill.id, targetId].sort().join("--");
        if (seenEdges.has(key)) return;
        const p2 = posById.get(targetId);
        if (!p2) return;
        seenEdges.add(key);
        linePoints.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
      });
    });

    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePoints, 3)
    );
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    galaxyGroup.add(lines);

    // 6. Interactive Drag Physics with Smooth Momentum
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    let rotationVelocity = { x: 0.0018, y: 0.0028 };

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

    // 7. Raycasting for hover & click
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

    // 8. Pause WebGL loop when offscreen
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

  // Sync active node highlight in 3D when clicking either a 3D node or quick-select chip
  useEffect(() => {
    nodeMeshesRef.current.forEach(({ mesh, id }) => {
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (id === selectedSkill.id) {
        mat.color.setHex(0xf5f5f7);
        mesh.scale.setScalar(1.45);
      } else if (selectedSkill.connections.includes(id)) {
        mat.color.setHex(0xd6c7b2);
        mesh.scale.setScalar(1.15);
      } else {
        mat.color.setHex(0xc87d55);
        mesh.scale.setScalar(1.0);
      }
    });
  }, [selectedSkill]);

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
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8E6DF]/10 pb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C87D55]">
              {selectedSkill.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#161618] text-[#D6C7B2] border border-[#E8E6DF]/12">
              {selectedSkill.usedIn}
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
                  key={s.id}
                  onClick={() => setSelectedSkill(s)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-all ${
                    selectedSkill.id === s.id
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
