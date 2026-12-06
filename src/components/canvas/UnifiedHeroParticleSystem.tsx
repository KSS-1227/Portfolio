"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface UnifiedHeroParticleSystemProps {
  scrollProgress: number; // 0.0 to 1.0 (driven by scroll)
  introPhase: number; // 1 to 6
  introProgress: number; // 0.0 to 1.0 within phase
  scanProgress: number; // 0.0 to 1.0 (for laser scan beam)
  onFaceAssembled?: () => void;
}

export default function UnifiedHeroParticleSystem({
  scrollProgress,
  introPhase,
  introProgress,
  scanProgress,
  onFaceAssembled,
}: UnifiedHeroParticleSystemProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const ambientMaterialRef = useRef<THREE.PointsMaterial | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Points | null>(null);
  const ambientMeshRef = useRef<THREE.Points | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1500);
    camera.position.z = 260;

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

    // 3. Create Ambient Deep-Space Neural Particles (Separate from face)
    // ~140 particles drifting in the distant background
    const ambientCount = 140;
    const ambientPositions = new Float32Array(ambientCount * 3);
    for (let i = 0; i < ambientCount; i++) {
      const i3 = i * 3;
      // Scatter broadly, keeping center-right clear of dense clusters
      const angle = Math.random() * Math.PI * 2;
      const radius = 80 + Math.random() * 260;
      ambientPositions[i3] = Math.cos(angle) * radius;
      ambientPositions[i3 + 1] = Math.sin(angle) * (radius * 0.75);
      ambientPositions[i3 + 2] = -50 - Math.random() * 140; // deep in background
    }
    const ambientGeometry = new THREE.BufferGeometry();
    ambientGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(ambientPositions, 3)
    );
    const ambientMaterial = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 2.2,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    ambientMaterialRef.current = ambientMaterial;
    const ambientMesh = new THREE.Points(ambientGeometry, ambientMaterial);
    scene.add(ambientMesh);
    ambientMeshRef.current = ambientMesh;

    // 4. Sample portrait to create human-only particles
    const img = new Image();
    img.src = "/karthik.png";
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const sampleWidth = 140;
      const sampleHeight = 180;
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const ctx = offscreen.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const imgData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imgData.data;

      // Sample studio background color from corners
      const bgR = (data[0] + data[(sampleWidth - 1) * 4]) / 2;
      const bgG = (data[1] + data[(sampleWidth - 1) * 4 + 1]) / 2;
      const bgB = (data[2] + data[(sampleWidth - 1) * 4 + 2]) / 2;

      // Determine where on screen the portrait DOM element lives
      const targetEl = document.getElementById("hero-portrait-target");
      let worldCenterX = 0;
      let worldCenterY = 0;
      let targetWorldHeight = 150;

      const visibleWorldHeight = 2.0 * Math.tan((45 * Math.PI) / 360) * 260; // ~215.4
      const visibleWorldWidth = visibleWorldHeight * (width / height);

      if (targetEl && container) {
        const rect = targetEl.getBoundingClientRect();
        const contRect = container.getBoundingClientRect();
        const pixelOffsetX =
          rect.left + rect.width / 2 - (contRect.left + contRect.width / 2);
        const pixelOffsetY = -(
          rect.top +
          rect.height / 2 -
          (contRect.top + contRect.height / 2)
        );

        worldCenterX = (pixelOffsetX / contRect.width) * visibleWorldWidth;
        worldCenterY = (pixelOffsetY / contRect.height) * visibleWorldHeight;
        targetWorldHeight =
          (rect.height / contRect.height) * visibleWorldHeight * 0.98;
      } else {
        worldCenterX = width >= 1024 ? 52 : 0;
        worldCenterY = 4;
        targetWorldHeight = width < 768 ? 135 : 155;
      }

      const particleScale = targetWorldHeight / sampleHeight;
      const centerX = sampleWidth / 2;
      const centerY = sampleHeight / 2;

      const facePositions: number[] = [];
      const networkPositions: number[] = [];
      const scatterPositions: number[] = [];
      const naturalColors: number[] = [];
      const energyColors: number[] = [];
      const stages: number[] = [];
      const normYs: number[] = [];
      const detachments: number[] = [];
      const randoms: number[] = [];
      const sizes: number[] = [];

      for (let y = 0; y < sampleHeight; y++) {
        const normY = y / sampleHeight; // 0.0 (top) to 1.0 (bottom)
        for (let x = 0; x < sampleWidth; x++) {
          const normX = x / sampleWidth; // 0.0 (left) to 1.0 (right)
          const idx = (y * sampleWidth + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 30) continue;

          const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Background Navy Blue Filter:
          // The background is dark studio blue where b > r and luminance is low
          const distFromBg = Math.hypot(r - bgR, g - bgG, b - bgB);
          const isDarkNavy =
            (b > r * 1.12 && r < 60 && g < 70) ||
            (distFromBg < 35 && luminance < 0.16);

          // Bounds of Karthik in the photo:
          const inHeadBounds =
            normY >= 0.04 && normY <= 0.35 && normX >= 0.22 && normX <= 0.78;
          const inFaceBounds =
            normY > 0.35 && normY <= 0.60 && normX >= 0.22 && normX <= 0.78;
          const inTorsoBounds = normY > 0.60 && normX >= 0.06 && normX <= 0.94;

          // Reject background pixels so ZERO background particles exist!
          if (isDarkNavy && !inHeadBounds && !inFaceBounds && !inTorsoBounds) {
            continue;
          }
          if (isDarkNavy && luminance < 0.09) {
            continue;
          }

          // Exact pixel target position on the face in 3D:
          const posX = worldCenterX + (x - centerX) * particleScale;
          const posY = worldCenterY - (y - centerY) * particleScale;
          const posZ = (luminance - 0.5) * 16.0;
          facePositions.push(posX, posY, posZ);

          // 1. Hair silhouette (Stage 1.0)
          // 2. Head outline & shoulders (Stage 2.0)
          // 3. Facial structure (Stage 3.0)
          // 4. Fine details (Stage 4.0: eyes, nose, mouth)
          let stage = 3.0;
          if (normY < 0.32 && luminance < 0.40) {
            stage = 1.0; // Hair forms first
          } else if (
            normX < 0.28 ||
            normX > 0.72 ||
            (normY > 0.65 && (normX < 0.18 || normX > 0.82))
          ) {
            stage = 2.0; // Outline & shoulders form second
          } else if (
            normY >= 0.32 &&
            normY <= 0.56 &&
            Math.abs(normX - 0.5) < 0.2
          ) {
            if (luminance < 0.42 || luminance > 0.78) {
              stage = 4.0; // Eyes, eyebrows, mustache, lips sharpen in stage 4
            } else {
              stage = 3.0; // Cheeks, forehead, chin midtones in stage 3
            }
          } else {
            stage = 2.5; // Torso & collar
          }
          stages.push(stage);

          // Normalized Y for laser scan beam (1.0 = top of head, 0.0 = bottom of shirt)
          normYs.push(1.0 - normY);

          // Phase 2 Organic Neural Network Position (wide vortex)
          const netRadius = 40 + Math.random() * 240;
          const netAngle = Math.random() * Math.PI * 2;
          const netZ = (Math.random() - 0.5) * 140;
          networkPositions.push(
            Math.cos(netAngle) * netRadius,
            Math.sin(netAngle) * netRadius * 0.7,
            netZ
          );

          // Scroll Scatter Position (disperses across full screen on scroll)
          const scRadius = 140 + Math.random() * 320;
          const scTheta = Math.random() * Math.PI * 2;
          const scPhi = (Math.random() - 0.5) * Math.PI;
          scatterPositions.push(
            scRadius * Math.cos(scPhi) * Math.cos(scTheta),
            scRadius * Math.sin(scPhi),
            scRadius * Math.cos(scPhi) * Math.sin(scTheta)
          );

          // Detachment: Hair and shoulders detach first on scroll down
          const distFromCenter = Math.hypot(
            (x - centerX) / centerX,
            (y - centerY) / centerY
          );
          const detachment =
            stage === 1.0
              ? 0.15 + Math.random() * 0.15 // Hair breaks first!
              : stage === 2.0
              ? 0.25 + Math.random() * 0.2
              : 0.5 + Math.random() * 0.35; // Face dissolves later
          detachments.push(detachment);

          // Natural human RGB color
          naturalColors.push(r / 255, g / 255, b / 255);

          // Cyber energy color (Electric Cyan / Electric Violet)
          if (Math.random() > 0.4) {
            energyColors.push(0.0, 0.9, 1.0); // Cyan
          } else {
            energyColors.push(0.55, 0.36, 0.96); // Violet
          }

          randoms.push(Math.random());
          sizes.push(Math.random() * 1.5 + 1.2);
        }
      }

      // 5. Geometry
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(facePositions, 3)
      );
      geometry.setAttribute(
        "aNetworkPos",
        new THREE.Float32BufferAttribute(networkPositions, 3)
      );
      geometry.setAttribute(
        "aScatterPos",
        new THREE.Float32BufferAttribute(scatterPositions, 3)
      );
      geometry.setAttribute(
        "aNaturalColor",
        new THREE.Float32BufferAttribute(naturalColors, 3)
      );
      geometry.setAttribute(
        "aEnergyColor",
        new THREE.Float32BufferAttribute(energyColors, 3)
      );
      geometry.setAttribute(
        "aStage",
        new THREE.Float32BufferAttribute(stages, 1)
      );
      geometry.setAttribute(
        "aNormY",
        new THREE.Float32BufferAttribute(normYs, 1)
      );
      geometry.setAttribute(
        "aDetachment",
        new THREE.Float32BufferAttribute(detachments, 1)
      );
      geometry.setAttribute(
        "aRandom",
        new THREE.Float32BufferAttribute(randoms, 1)
      );
      geometry.setAttribute("aSize", new THREE.Float32BufferAttribute(sizes, 1));

      // 6. Shader Material for Organic Particle Convergence & 100% Photo Crystallization
      const vertexShader = `
        attribute vec3 aNetworkPos;
        attribute vec3 aScatterPos;
        attribute vec3 aNaturalColor;
        attribute vec3 aEnergyColor;
        attribute float aStage;
        attribute float aNormY;
        attribute float aDetachment;
        attribute float aRandom;
        attribute float aSize;

        uniform float uPhase;          // 1.0 to 6.0
        uniform float uIntroProgress;  // 0.0 to 1.0 within phase
        uniform float uScrollProgress; // 0.0 to 1.0
        uniform float uScanProgress;   // 0.0 to 1.0 (top to bottom)
        uniform float uTime;
        uniform vec2 uMouse;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vScanHighlight;

        void main() {
          // Organic breathing noise (diminishes as particles lock in)
          float noiseFactor = (uPhase >= 4.0 && uPhase < 6.0) ? (1.0 - uIntroProgress) : 1.0;
          vec3 noise = vec3(
            sin(uTime * 1.8 + position.y * 0.04 + aRandom * 6.28) * 1.4,
            cos(uTime * 1.8 + position.x * 0.04 + aRandom * 6.28) * 1.4,
            sin(uTime * 1.2 + aRandom * 6.28) * 1.8
          ) * noiseFactor;

          vec3 pos = position;
          float alpha = 1.0;
          vec3 col = aEnergyColor;
          float scanHighlight = 0.0;

          // PHASE 1: Single Center Node Energy
          if (uPhase < 1.5) {
            pos = noise * 6.0;
            alpha = smoothstep(0.0, 0.35, uIntroProgress) * (0.8 + 0.2 * sin(uTime * 4.0));
            col = aEnergyColor;
          }
          // PHASE 2: Expanding Organic Neural Network
          else if (uPhase < 2.5) {
            float p = uIntroProgress;
            pos = mix(noise * 6.0, aNetworkPos + noise * 2.5, p);
            alpha = mix(0.4, 0.85, p);
            col = aEnergyColor;
          }
          // PHASE 3: Converging Vortex toward Portrait Location
          else if (uPhase < 3.5) {
            float p = uIntroProgress;
            float angle = p * 6.28318 * aRandom;
            vec3 vortex = vec3(
              aNetworkPos.x * cos(angle) - aNetworkPos.y * sin(angle),
              aNetworkPos.x * sin(angle) + aNetworkPos.y * cos(angle),
              aNetworkPos.z
            ) * (1.0 - p * 0.65);
            pos = mix(vortex, position + noise * 3.0, p * p);
            alpha = mix(0.85, 0.95, p);
            col = aEnergyColor;
          }
          // PHASE 4: Human Reconstruction (Hair -> Outline -> Face -> Details)
          else if (uPhase < 4.5) {
            float t = uIntroProgress;
            // Arrival sequence by stage:
            // 1.0 (Hair) -> 2.0 (Outline) -> 3.0 (Face) -> 4.0 (Details)
            float stageStart = (aStage - 1.0) * 0.18;
            float arrival = smoothstep(stageStart, stageStart + 0.32, t);

            vec3 incomingPos = aNetworkPos * 0.25 + noise * 4.0;
            vec3 targetPos = position + noise * 0.5;
            pos = mix(incomingPos, targetPos, arrival);

            // Color transitions from cyber energy into exact natural photo color
            col = mix(aEnergyColor, aNaturalColor, smoothstep(0.35, 0.95, arrival));
            alpha = mix(0.65, 0.95, arrival);
          }
          // PHASE 5: Laser Scan & Crystallization into Photo
          else if (uPhase < 5.5) {
            pos = position;
            col = aNaturalColor;

            // Scan beam travels from top (1.0) to bottom (0.0)
            float scanLine = 1.0 - uScanProgress;
            float scanDist = abs(aNormY - scanLine);
            scanHighlight = smoothstep(0.06, 0.0, scanDist);

            // Behind the scan beam: particles dissolve cleanly into the real photo!
            if (aNormY > scanLine) {
              float distAbove = aNormY - scanLine;
              // Smooth rapid absorption to 0 opacity
              alpha = mix(0.95, 0.0, smoothstep(0.0, 0.10, distAbove));
            } else {
              alpha = 0.95;
            }
          }
          // PHASE 6: Complete Hero State (Portrait Dominant, Reconstruction Particles Vanish)
          else {
            pos = position;
            col = aNaturalColor;
            scanHighlight = 0.0;

            // CRITICAL: Reconstruction particles are 100% absorbed at 0 scroll!
            alpha = 0.0;

            // SCROLL DISSOLUTION: Particles re-emerge from the photo as user scrolls down!
            if (uScrollProgress > 0.005) {
              float reemerge = smoothstep(0.0, 0.10, uScrollProgress);
              float detach = smoothstep(aDetachment - 0.22, aDetachment + 0.22, uScrollProgress);

              vec3 scattered = aScatterPos + noise * 6.0;
              pos = mix(position, scattered, detach);
              col = mix(aNaturalColor, aEnergyColor, detach);

              // Fade slightly as particles scatter across space into background
              alpha = reemerge * mix(0.95, 0.40, detach);
            }
          }

          // Subtle mouse tilt
          pos.x += uMouse.x * 12.0;
          pos.y += uMouse.y * 12.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          // Point size: tighter and crisper when assembled
          float pSize = aSize * (180.0 / -mvPosition.z);
          gl_PointSize = max(1.5, pSize * (1.0 + scanHighlight * 0.8));

          vColor = col;
          vAlpha = alpha;
          vScanHighlight = scanHighlight;
        }
      `;

      const fragmentShader = `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vScanHighlight;

        void main() {
          // If particle has faded to zero, discard immediately to save GPU
          if (vAlpha <= 0.01) discard;

          vec2 center = gl_PointCoord - vec2(0.5);
          float dist = length(center);
          if (dist > 0.5) discard;

          float glow = smoothstep(0.5, 0.0, dist);

          // Boost color with electric cyan highlight when hit by laser scan
          vec3 finalColor = vColor + vec3(0.0, 0.9, 1.0) * vScanHighlight * 0.9;

          gl_FragColor = vec4(finalColor, vAlpha * glow);
        }
      `;

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uPhase: { value: introPhase },
          uIntroProgress: { value: introProgress },
          uScrollProgress: { value: scrollProgress },
          uScanProgress: { value: scanProgress },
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
      meshRef.current = points;
      setIsReady(true);
      if (onFaceAssembled) onFaceAssembled();
    };

    // 7. Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      mouseRef.current.targetX = x * 2;
      mouseRef.current.targetY = -y * 2;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 8. Resize Observer
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // 9. Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouseRef.current.x +=
        (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y +=
        (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      if (materialRef.current) {
        materialRef.current.uniforms.uTime.value = elapsedTime;
        materialRef.current.uniforms.uMouse.value.set(
          mouseRef.current.x,
          mouseRef.current.y
        );
      }

      // Slowly rotate ambient background particles for living depth
      if (ambientMeshRef.current) {
        ambientMeshRef.current.rotation.y = elapsedTime * 0.04;
        ambientMeshRef.current.rotation.x = Math.sin(elapsedTime * 0.03) * 0.02;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update uniforms
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uPhase.value = introPhase;
      materialRef.current.uniforms.uIntroProgress.value = introProgress;
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
      materialRef.current.uniforms.uScanProgress.value = scanProgress;
    }
  }, [scrollProgress, introPhase, introProgress, scanProgress]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      style={{ top: "68px", zIndex: 1 }}
    />
  );
}
