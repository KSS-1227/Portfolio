"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type CinematicSceneId =
  | "canvas_01" // Canvas 01: Ambient Drift (3-4s, pure particles, no UI)
  | "canvas_02" // Canvas 02: Organizing toward invisible points ("What is forming?")
  | "canvas_03" // Canvas 03: Facial landmarks forming (hair, silhouette, jawline, eyes)
  | "canvas_04" // Canvas 04: Face fully reconstructed from particles (pause 2-3s, hero moment)
  | "canvas_05" // Canvas 05: Typography enters
  | "canvas_06" // Canvas 06: Scroll begins. Camera moves toward face, face becomes portal!
  | "canvas_07" // Canvas 07: Particle tunnel
  | "canvas_08" // Canvas 08: TradeMind reveal (TradeMind alone)
  | "canvas_09" // Canvas 09: GraphRAG reveal (GraphRAG alone)
  | "canvas_10" // Canvas 10: MCP reveal (MCP alone)
  | "canvas_11" // Canvas 11: Timeline (1 year at a time: 2024 -> 2025 -> 2026)
  | "canvas_12" // Canvas 12: Final reconstruction & narrative closure + Contact
  // Backward compatibility aliases
  | "scene_01"
  | "scene_02"
  | "scene_03"
  | "scene_04"
  | "scene_05"
  | "scene_06"
  | "scene_07"
  | "scene_08"
  | "scene_09"
  | "scene_10"
  | "scene_11"
  | "scene_12";

interface CinematicParticleSystemProps {
  currentScene: CinematicSceneId;
  introProgress?: number;       // 0.0 to 1.0 (Canvases 01 to 05)
  portalProgress?: number;      // 0.0 to 1.0 (Canvas 06 portal flythrough)
  reconstructProgress?: number; // 0.0 to 1.0 (Canvas 12 return & reformation)
  scrollProgress?: number;      // global scroll
  formationProgress?: number;   // backward compatibility
  dissolveProgress?: number;    // backward compatibility
}

export default function CinematicParticleSystem({
  currentScene,
  introProgress = 1.0,
  portalProgress = 0.0,
  reconstructProgress = 0.0,
  scrollProgress = 0.0,
  formationProgress = 1.0,
  dissolveProgress = 0.0,
}: CinematicParticleSystemProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const currentSceneRef = useRef<CinematicSceneId>(currentScene);
  const portalProgressRef = useRef<number>(portalProgress);

  currentSceneRef.current = currentScene;
  portalProgressRef.current = portalProgress;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 2000);
    camera.position.z = 240;
    cameraRef.current = camera;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Sample Face Image (Karthik Portrait)
    const img = new Image();
    img.src = "/karthik.png";
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const sampleWidth = 135;
      const sampleHeight = 175;
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const ctx = offscreen.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const imgData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imgData.data;

      // Studio background color sample (top-left pixel)
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];

      const facePositions: number[] = [];
      const ambientPositions: number[] = [];
      const organizePositions: number[] = [];
      const scatterPositions: number[] = [];
      const colors: number[] = [];
      const stages: number[] = [];
      const randoms: number[] = [];
      const sizes: number[] = [];

      // Target Face dimensions: ~44% of viewport height
      const visibleWorldHeight = 2.0 * Math.tan((45 * Math.PI) / 360) * 240; // ~198.8
      const targetFaceHeight = visibleWorldHeight * 0.44; // ~87 units in 3D
      const particleScale = targetFaceHeight / sampleHeight;

      const centerX = sampleWidth / 2;
      const centerY = sampleHeight / 2;

      for (let y = 0; y < sampleHeight; y++) {
        const normY = y / sampleHeight; // 0.0 (top) to 1.0 (bottom)
        for (let x = 0; x < sampleWidth; x++) {
          const normX = x / sampleWidth;
          const idx = (y * sampleWidth + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 30) continue;

          const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Exclude studio background
          const distFromBg = Math.hypot(r - bgR, g - bgG, b - bgB);
          const isDarkNavy =
            (b > r * 1.12 && r < 60 && g < 70) ||
            (distFromBg < 35 && luminance < 0.16);

          const inHead = normY >= 0.04 && normY <= 0.35 && normX >= 0.22 && normX <= 0.78;
          const inFace = normY > 0.35 && normY <= 0.60 && normX >= 0.22 && normX <= 0.78;
          const inTorso = normY > 0.60 && normX >= 0.08 && normX <= 0.92;

          if (isDarkNavy && !inHead && !inFace && !inTorso) continue;
          if (isDarkNavy && luminance < 0.09) continue;

          // 1. Target Face Position (Centered in 3D)
          const fX = (x - centerX) * particleScale;
          const fY = -(y - centerY) * particleScale + 4.0;
          const fZ = (luminance - 0.45) * 14.0;
          facePositions.push(fX, fY, fZ);

          // 2. Ambient Position (Canvas 01: drifting in wide cosmic space)
          const ambRadius = 80 + Math.random() * 280;
          const ambAngle = Math.random() * Math.PI * 2;
          const ambZ = -40 - Math.random() * 220;
          ambientPositions.push(
            Math.cos(ambAngle) * ambRadius,
            Math.sin(ambAngle) * ambRadius * 0.75,
            ambZ
          );

          // 3. Staged Landmarks:
          // Hair (1.0), Silhouette/Jaw/Collar (2.0), Facial structure (3.0), Eyes/Mouth (4.0)
          let stage = 3.0;
          if (normY < 0.32 && luminance < 0.40) {
            stage = 1.0;
          } else if (normX < 0.26 || normX > 0.74 || normY > 0.65) {
            stage = 2.0;
          } else if (normY >= 0.34 && normY <= 0.54 && Math.abs(normX - 0.5) < 0.22) {
            stage = 4.0;
          }
          stages.push(stage);

          // 4. Organize Position (Canvas 02: 6 invisible harmonic constellation nodes)
          const clusterAngle = (stage * Math.PI * 0.5) + (Math.random() - 0.5) * 1.4;
          const clusterRadius = 30.0 + Math.random() * 60.0;
          organizePositions.push(
            Math.cos(clusterAngle) * clusterRadius,
            Math.sin(clusterAngle) * clusterRadius * 0.85,
            -20.0 + (Math.random() - 0.5) * 40.0
          );

          // 5. Scatter Position (Canvas 07: Particle tunnel / universe)
          const scRadius = 110 + Math.random() * 320;
          const scTheta = Math.random() * Math.PI * 2;
          const scPhi = (Math.random() - 0.5) * Math.PI * 0.85;
          scatterPositions.push(
            scRadius * Math.cos(scPhi) * Math.cos(scTheta),
            scRadius * Math.sin(scPhi),
            scRadius * Math.cos(scPhi) * Math.sin(scTheta)
          );

          // Authentic RGB color from portrait
          colors.push(r / 255, g / 255, b / 255);
          randoms.push(Math.random());
          sizes.push(Math.random() * 1.5 + 1.4);
        }
      }

      // 4. Geometry & Custom Shader
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(facePositions, 3));
      geometry.setAttribute("aAmbientPos", new THREE.Float32BufferAttribute(ambientPositions, 3));
      geometry.setAttribute("aOrganizePos", new THREE.Float32BufferAttribute(organizePositions, 3));
      geometry.setAttribute("aScatterPos", new THREE.Float32BufferAttribute(scatterPositions, 3));
      geometry.setAttribute("aColor", new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute("aStage", new THREE.Float32BufferAttribute(stages, 1));
      geometry.setAttribute("aRandom", new THREE.Float32BufferAttribute(randoms, 1));
      geometry.setAttribute("aSize", new THREE.Float32BufferAttribute(sizes, 1));

      const vertexShader = `
        attribute vec3 aAmbientPos;
        attribute vec3 aOrganizePos;
        attribute vec3 aScatterPos;
        attribute vec3 aColor;
        attribute float aStage;
        attribute float aRandom;
        attribute float aSize;

        uniform float uSceneCode;        // 1 to 12
        uniform float uIntroProgress;    // 0.0 to 1.0 (Canvases 01 to 05)
        uniform float uPortalProgress;   // 0.0 to 1.0 (Canvas 06 portal flythrough)
        uniform float uReconstructProgress; // 0.0 to 1.0 (Canvas 12)
        uniform float uScrollProgress;   // global 0.0 to 1.0
        uniform float uTime;
        uniform vec2 uMouse;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float alpha = 1.0;
          vec3 col = aColor;

          // Organic breathing noise
          vec3 noise = vec3(
            sin(uTime * 1.4 + position.y * 0.04 + aRandom * 6.28) * 1.2,
            cos(uTime * 1.4 + position.x * 0.04 + aRandom * 6.28) * 1.2,
            sin(uTime * 1.0 + aRandom * 6.28) * 1.4
          );

          // ===========================================================
          // CANVAS 01: AMBIENT DRIFT (Black screen, stardust anticipation)
          // ===========================================================
          if (uSceneCode < 1.5) {
            pos = aAmbientPos + noise * 2.2;
            col = mix(vec3(0.78, 0.49, 0.33), vec3(0.91, 0.88, 0.82), aRandom);
            alpha = 0.35 + 0.15 * sin(uTime * 2.0 + aRandom * 6.28);
          }
          // ===========================================================
          // CANVAS 02: PARTICLES ORGANIZING TOWARD INVISIBLE POINTS
          // ===========================================================
          else if (uSceneCode < 2.5) {
            // Spiral vortex into harmonic cluster centroids
            vec3 vortex = vec3(
              -aOrganizePos.y * 0.25,
              aOrganizePos.x * 0.25,
              sin(uTime * 2.0 + aRandom * 6.28) * 4.0
            );
            pos = mix(aAmbientPos, aOrganizePos + vortex, 0.75) + noise * 1.5;
            col = mix(vec3(0.78, 0.49, 0.33), vec3(0.85, 0.78, 0.70), aRandom);
            alpha = 0.55 + 0.25 * sin(uTime * 2.5 + aRandom * 6.28);
          }
          // ===========================================================
          // CANVAS 03: FACIAL LANDMARKS FORMING (Hair, jawline, silhouette, eyes)
          // ===========================================================
          else if (uSceneCode < 3.5) {
            // Staged emergence: hair (1.0) & silhouette (2.0) lead, then facial structure & eyes
            float stageConverge = aStage == 1.0 ? 0.90 : aStage == 2.0 ? 0.75 : aStage == 3.0 ? 0.50 : 0.30;
            pos = mix(aOrganizePos, position + noise * 0.4, stageConverge);
            col = mix(vec3(0.78, 0.49, 0.33), aColor, stageConverge * 0.85);
            alpha = mix(0.50, 0.85, stageConverge);
          }
          // ===========================================================
          // CANVAS 04 & 05: FACE FULLY RECONSTRUCTED FROM PARTICLES (Hero Moment)
          // ===========================================================
          else if (uSceneCode < 5.5) {
            // Face is physically assembled in 3D pure particles!
            pos = position + noise * 0.12;
            col = aColor;
            alpha = 0.95;
          }
          // ===========================================================
          // CANVAS 06: SCROLL PORTAL FLYTHROUGH (Face becomes dimensional portal)
          // ===========================================================
          else if (uSceneCode < 6.5) {
            float p = uPortalProgress;
            // Center particles part outward like a stargate opening
            vec2 radial = pos.xy;
            float len = length(radial) + 0.001;
            pos.xy += (radial / len) * pow(p, 1.8) * 85.0;
            // Particles accelerate toward and past camera (wormhole flythrough)
            pos.z += p * 380.0 * (0.8 + aRandom * 0.6);
            col = mix(aColor, vec3(0.92, 0.86, 0.78), p * 0.7);
            alpha = mix(0.95, 0.20, p);
          }
          // ===========================================================
          // CANVAS 07: PARTICLE TUNNEL (Forward travel anticipation void)
          // ===========================================================
          else if (uSceneCode < 7.5) {
            float forwardOffset = mod(uScrollProgress * 550.0 + aRandom * 320.0, 600.0);
            pos = vec3(
              aScatterPos.x * 0.85 + sin(uTime * 0.5 + aRandom * 6.28) * 8.0,
              aScatterPos.y * 0.85 + cos(uTime * 0.5 + aRandom * 6.28) * 8.0,
              -forwardOffset + 80.0
            );
            col = mix(vec3(0.78, 0.49, 0.33), vec3(0.91, 0.88, 0.82), aRandom);
            alpha = smoothstep(0.0, 30.0, forwardOffset) * smoothstep(600.0, 520.0, forwardOffset) * 0.45;
          }
          // ===========================================================
          // CANVAS 08 TO 11: PROJECT WORLDS & TIMELINE (Deep subtle stardust)
          // ===========================================================
          else if (uSceneCode < 11.5) {
            pos = aAmbientPos + noise * 2.0;
            col = mix(vec3(0.78, 0.49, 0.33), vec3(0.88, 0.85, 0.80), aRandom);
            alpha = 0.16; // Pure subtle backdrop, zero distraction from single focus
          }
          // ===========================================================
          // CANVAS 12: FINAL RECONSTRUCTION (Particles return, face reforms)
          // ===========================================================
          else {
            float r = uReconstructProgress;
            vec3 scatterOrigin = aScatterPos * 1.5 + noise * 8.0;
            float returnProgress = smoothstep(0.0, 0.85, r);
            pos = mix(scatterOrigin, position + noise * 0.2, returnProgress);
            col = mix(vec3(0.85, 0.78, 0.70), aColor, returnProgress);
            alpha = mix(0.25, 0.95, returnProgress);
          }

          // Interactive 3D mouse parallax tilt
          pos.x += uMouse.x * 7.0;
          pos.y += uMouse.y * 7.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          // Adaptive particle size for high-density point cloud
          float baseScale = (uSceneCode >= 3.5 && uSceneCode <= 5.5) ? 200.0 : 170.0;
          float pSize = aSize * (baseScale / -mvPosition.z);
          gl_PointSize = max(1.6, pSize);

          vColor = col;
          vAlpha = alpha;
        }
      `;

      const fragmentShader = `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          if (vAlpha <= 0.015) discard;

          vec2 center = gl_PointCoord - vec2(0.5);
          float dist = length(center);
          if (dist > 0.5) discard;

          float glow = smoothstep(0.5, 0.05, dist);
          gl_FragColor = vec4(vColor, vAlpha * glow);
        }
      `;

      const sceneCodeMap: Record<CinematicSceneId, number> = {
        canvas_01: 1.0,
        canvas_02: 2.0,
        canvas_03: 3.0,
        canvas_04: 4.0,
        canvas_05: 5.0,
        canvas_06: 6.0,
        canvas_07: 7.0,
        canvas_08: 8.0,
        canvas_09: 9.0,
        canvas_10: 10.0,
        canvas_11: 11.0,
        canvas_12: 12.0,
        // Backward compatibility
        scene_01: 1.0,
        scene_02: 2.0,
        scene_03: 3.0,
        scene_04: 4.0,
        scene_05: 5.0,
        scene_06: 6.0,
        scene_07: 7.0,
        scene_08: 8.0,
        scene_09: 9.0,
        scene_10: 10.0,
        scene_11: 11.0,
        scene_12: 12.0,
      };

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uSceneCode: { value: sceneCodeMap[currentScene] || 1.0 },
          uIntroProgress: { value: introProgress },
          uPortalProgress: { value: portalProgress },
          uReconstructProgress: { value: reconstructProgress },
          uScrollProgress: { value: scrollProgress },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      materialRef.current = material;

      const points = new THREE.Points(geometry, material);
      scene.add(points);
    };

    // 5. Mouse tracking
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      mouseRef.current.targetX = x * 2;
      mouseRef.current.targetY = -y * 2;
    };

    window.addEventListener("mousemove", onMouseMove);

    // 6. Resize
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    // 7. Render Loop with Cinematic Camera Choreography
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Camera choreography:
      // In Canvas 06 (Portal), camera dollies forward right toward the face!
      let targetCamZ = 240;
      const activeScene = currentSceneRef.current;
      const pProgress = portalProgressRef.current;

      if (activeScene === "canvas_06" || activeScene === "scene_06" || activeScene === "scene_03") {
        targetCamZ = 240 - pProgress * 320; // 240 -> -80 (dolly through face)
      } else if (activeScene === "canvas_07" || activeScene === "scene_04" || activeScene === "scene_07") {
        targetCamZ = -60;
      } else {
        targetCamZ = 240;
      }

      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.rotation.y = mouseRef.current.x * 0.06;
      camera.rotation.x = -mouseRef.current.y * 0.06;

      if (materialRef.current) {
        materialRef.current.uniforms.uTime.value = elapsedTime;
        materialRef.current.uniforms.uMouse.value.set(
          mouseRef.current.x,
          mouseRef.current.y
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update uniforms on state change
  useEffect(() => {
    if (materialRef.current) {
      const sceneCodeMap: Record<CinematicSceneId, number> = {
        canvas_01: 1.0,
        canvas_02: 2.0,
        canvas_03: 3.0,
        canvas_04: 4.0,
        canvas_05: 5.0,
        canvas_06: 6.0,
        canvas_07: 7.0,
        canvas_08: 8.0,
        canvas_09: 9.0,
        canvas_10: 10.0,
        canvas_11: 11.0,
        canvas_12: 12.0,
        // Backward compatibility
        scene_01: 1.0,
        scene_02: 2.0,
        scene_03: 3.0,
        scene_04: 4.0,
        scene_05: 5.0,
        scene_06: 6.0,
        scene_07: 7.0,
        scene_08: 8.0,
        scene_09: 9.0,
        scene_10: 10.0,
        scene_11: 11.0,
        scene_12: 12.0,
      };

      materialRef.current.uniforms.uSceneCode.value = sceneCodeMap[currentScene] || 1.0;
      materialRef.current.uniforms.uIntroProgress.value = introProgress;
      materialRef.current.uniforms.uPortalProgress.value = portalProgress;
      materialRef.current.uniforms.uReconstructProgress.value = reconstructProgress;
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
    }
  }, [currentScene, introProgress, portalProgress, reconstructProgress, scrollProgress]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
    />
  );
}
