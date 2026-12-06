"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type WorldParticleMode =
  | "ks_preloader" // 0.0: Forming initials 'KS'
  | "hero_gather"   // 1.0: Gathering into face
  | "hero_merged"   // 2.0: Face merged, particles absorbed into photo
  | "dissolving"    // 3.0: Scroll dissolution into universe
  | "flythrough"    // 4.0: 3D cinematic flythrough environment
  | "reforming";    // 5.0: Final section particle reformation loop

interface WorldParticleSystemProps {
  mode: WorldParticleMode;
  preloaderProgress: number;   // 0.0 to 1.0
  heroGatherProgress: number;  // 0.0 to 1.0
  dissolveProgress: number;    // 0.0 to 1.0 (driven by scroll)
  reformationProgress: number; // 0.0 to 1.0 (in final section)
  scrollProgress: number;      // global 0.0 to 1.0
  onFaceReady?: () => void;
}

export default function WorldParticleSystem({
  mode,
  preloaderProgress,
  heroGatherProgress,
  dissolveProgress,
  reformationProgress,
  scrollProgress,
  onFaceReady,
}: WorldParticleSystemProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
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

    // 3. Generate KS Initials on offscreen canvas
    const ksCanvas = document.createElement("canvas");
    ksCanvas.width = 300;
    ksCanvas.height = 300;
    const ksCtx = ksCanvas.getContext("2d");
    if (ksCtx) {
      ksCtx.fillStyle = "#000000";
      ksCtx.fillRect(0, 0, 300, 300);
      ksCtx.fillStyle = "#FFFFFF";
      ksCtx.font = "bold 130px -apple-system, BlinkMacSystemFont, Georgia, serif";
      ksCtx.textAlign = "center";
      ksCtx.textBaseline = "middle";
      ksCtx.fillText("KS", 150, 150);
    }
    const ksData = ksCtx?.getImageData(0, 0, 300, 300).data;

    // 4. Sample Karthik Portrait
    const img = new Image();
    img.src = "/karthik.png";
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const sampleWidth = 130;
      const sampleHeight = 165;
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const ctx = offscreen.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleWidth, sampleHeight);
      const imgData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imgData.data;

      // Studio background reference color
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];

      const facePositions: number[] = [];
      const ksPositions: number[] = [];
      const scatterPositions: number[] = [];
      const flyPositions: number[] = [];
      const colors: number[] = [];
      const stages: number[] = [];
      const detachments: number[] = [];
      const randoms: number[] = [];
      const sizes: number[] = [];

      // Determine on-screen portrait target
      const targetEl = document.getElementById("hero-portrait-target");
      let worldCenterX = 0;
      let worldCenterY = 0;
      let targetWorldHeight = 145;

      const visibleWorldHeight = 2.0 * Math.tan((45 * Math.PI) / 360) * 240; // ~198.8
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
          (rect.height / contRect.height) * visibleWorldHeight * 0.95;
      } else {
        worldCenterX = width >= 1024 ? 48 : 0;
        worldCenterY = 2;
        targetWorldHeight = width < 768 ? 125 : 145;
      }

      const particleScale = targetWorldHeight / sampleHeight;
      const centerX = sampleWidth / 2;
      const centerY = sampleHeight / 2;

      // Collect valid KS points
      const validKsPoints: { x: number; y: number }[] = [];
      if (ksData) {
        for (let ky = 0; ky < 300; ky += 3) {
          for (let kx = 0; kx < 300; kx += 3) {
            const kidx = (ky * 300 + kx) * 4;
            if (ksData[kidx] > 120) {
              validKsPoints.push({
                x: (kx - 150) * 0.45,
                y: -(ky - 150) * 0.45,
              });
            }
          }
        }
      }

      let ksIndex = 0;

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

          // Exclude studio background (dark navy)
          const distFromBg = Math.hypot(r - bgR, g - bgG, b - bgB);
          const isDarkNavy =
            (b > r * 1.12 && r < 60 && g < 70) ||
            (distFromBg < 35 && luminance < 0.16);

          const inHead = normY >= 0.04 && normY <= 0.35 && normX >= 0.22 && normX <= 0.78;
          const inFace = normY > 0.35 && normY <= 0.60 && normX >= 0.22 && normX <= 0.78;
          const inTorso = normY > 0.60 && normX >= 0.06 && normX <= 0.94;

          if (isDarkNavy && !inHead && !inFace && !inTorso) continue;
          if (isDarkNavy && luminance < 0.09) continue;

          // 1. Face Coordinates (in 3D)
          const fX = worldCenterX + (x - centerX) * particleScale;
          const fY = worldCenterY - (y - centerY) * particleScale;
          const fZ = (luminance - 0.5) * 14.0;
          facePositions.push(fX, fY, fZ);

          // 2. KS Initial Coordinates
          if (validKsPoints.length > 0) {
            const kp = validKsPoints[ksIndex % validKsPoints.length];
            ksIndex++;
            ksPositions.push(
              kp.x + (Math.random() - 0.5) * 1.5,
              kp.y + (Math.random() - 0.5) * 1.5,
              (Math.random() - 0.5) * 6.0
            );
          } else {
            ksPositions.push(fX * 0.4, fY * 0.4, 0);
          }

          // 3. Scatter Coordinates (Universe Dissolution)
          const scRadius = 110 + Math.random() * 320;
          const scTheta = Math.random() * Math.PI * 2;
          const scPhi = (Math.random() - 0.5) * Math.PI * 0.85;
          scatterPositions.push(
            scRadius * Math.cos(scPhi) * Math.cos(scTheta),
            scRadius * Math.sin(scPhi),
            scRadius * Math.cos(scPhi) * Math.sin(scTheta)
          );

          // 4. Flythrough Corridor Coordinates (Shopify Editions-style structured stream)
          const flyZ = -100 - Math.random() * 800;
          const flyAngle = Math.random() * Math.PI * 2;
          const flyRadius = 50 + Math.random() * 180;
          flyPositions.push(
            Math.cos(flyAngle) * flyRadius,
            Math.sin(flyAngle) * flyRadius * 0.7,
            flyZ
          );

          // Dissolution Stage & Order:
          // Hair (1.0) breaks first, head outline (2.0), face (3.0), eyes/lips (4.0)
          let stage = 3.0;
          if (normY < 0.32 && luminance < 0.40) {
            stage = 1.0;
          } else if (normX < 0.28 || normX > 0.72 || normY > 0.65) {
            stage = 2.0;
          } else if (normY >= 0.32 && normY <= 0.56 && Math.abs(normX - 0.5) < 0.2) {
            stage = 4.0;
          }
          stages.push(stage);

          // Detachment threshold
          const detachment =
            stage === 1.0
              ? 0.12 + Math.random() * 0.15
              : stage === 2.0
              ? 0.28 + Math.random() * 0.20
              : 0.50 + Math.random() * 0.35;
          detachments.push(detachment);

          // Natural Human Color with subtle warm copper boost
          colors.push(r / 255, g / 255, b / 255);
          randoms.push(Math.random());
          sizes.push(Math.random() * 1.6 + 1.2);
        }
      }

      // 5. Buffer Geometry
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(facePositions, 3));
      geometry.setAttribute("aKsPos", new THREE.Float32BufferAttribute(ksPositions, 3));
      geometry.setAttribute("aScatterPos", new THREE.Float32BufferAttribute(scatterPositions, 3));
      geometry.setAttribute("aFlyPos", new THREE.Float32BufferAttribute(flyPositions, 3));
      geometry.setAttribute("aColor", new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute("aStage", new THREE.Float32BufferAttribute(stages, 1));
      geometry.setAttribute("aDetachment", new THREE.Float32BufferAttribute(detachments, 1));
      geometry.setAttribute("aRandom", new THREE.Float32BufferAttribute(randoms, 1));
      geometry.setAttribute("aSize", new THREE.Float32BufferAttribute(sizes, 1));

      // 6. Custom Master Shader
      const vertexShader = `
        attribute vec3 aKsPos;
        attribute vec3 aScatterPos;
        attribute vec3 aFlyPos;
        attribute vec3 aColor;
        attribute float aStage;
        attribute float aDetachment;
        attribute float aRandom;
        attribute float aSize;

        uniform float uMode;             // 0.0=KS, 1.0=HeroGather, 2.0=HeroMerged, 3.0=Dissolve, 4.0=Flythrough, 5.0=Reforming
        uniform float uPreloaderProgress;// 0.0 to 1.0
        uniform float uHeroGatherProgress;// 0.0 to 1.0
        uniform float uDissolveProgress; // 0.0 to 1.0
        uniform float uReformationProgress; // 0.0 to 1.0
        uniform float uScrollProgress;   // 0.0 to 1.0
        uniform float uTime;
        uniform vec2 uMouse;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          float alpha = 1.0;
          vec3 col = aColor;

          // Gentle breathing noise
          vec3 noise = vec3(
            sin(uTime * 1.5 + position.y * 0.04 + aRandom * 6.28) * 1.2,
            cos(uTime * 1.5 + position.x * 0.04 + aRandom * 6.28) * 1.2,
            sin(uTime * 1.0 + aRandom * 6.28) * 1.5
          );

          // ----------------------------------------------------
          // MODE 0: KS PRELOADER INITIALS
          // ----------------------------------------------------
          if (uMode < 0.5) {
            float p = uPreloaderProgress;
            // Particles emerge and form KS
            vec3 scatterIn = aKsPos + vec3(
              sin(aRandom * 12.0) * 120.0 * (1.0 - p),
              cos(aRandom * 12.0) * 120.0 * (1.0 - p),
              sin(aRandom * 6.0) * 80.0 * (1.0 - p)
            );
            pos = mix(scatterIn, aKsPos + noise * 0.4, p);

            // Elegant copper / warm ivory palette during KS intro
            col = mix(vec3(0.78, 0.49, 0.33), vec3(0.95, 0.93, 0.90), aRandom);
            alpha = smoothstep(0.05, 0.35, p) * 0.95;
          }
          // ----------------------------------------------------
          // MODE 1: HERO FACE FORMATION (Gathering into portrait)
          // ----------------------------------------------------
          else if (uMode < 1.5) {
            float p = uHeroGatherProgress;
            // Transition from KS / surrounding space directly into face coordinates
            vec3 startPos = aKsPos * 1.8 + noise * 8.0;
            // Stagger arrival by feature: hair (1.0), outline (2.0), face (3.0), eyes (4.0)
            float stageStart = (aStage - 1.0) * 0.16;
            float arrival = smoothstep(stageStart, stageStart + 0.36, p);

            pos = mix(startPos, position + noise * 0.2, arrival);
            // Color transitions from warm amber dust to true natural portrait pixels
            vec3 dustCol = vec3(0.85, 0.78, 0.70);
            col = mix(dustCol, aColor, smoothstep(0.4, 0.95, arrival));
            alpha = mix(0.6, 0.95, arrival);
          }
          // ----------------------------------------------------
          // MODE 2: HERO MERGED (Face Complete -> Absorbed into Real Photo)
          // ----------------------------------------------------
          else if (uMode < 2.5) {
            pos = position;
            col = aColor;
            // CRITICAL: Once merged, particles disappear completely so only face image remains!
            alpha = 0.0;
          }
          // ----------------------------------------------------
          // MODE 3: SCROLL DISSOLUTION (Face breaks apart into particles)
          // ----------------------------------------------------
          else if (uMode < 3.5) {
            float d = uDissolveProgress;
            // Re-emerge from 0.0 as user begins scrolling
            float reemerge = smoothstep(0.01, 0.12, d);

            // Dissolve threshold: hair & shoulders break first, then eyes & face
            float detach = smoothstep(aDetachment - 0.22, aDetachment + 0.22, d);

            vec3 targetUniverse = aScatterPos + noise * 6.0;
            pos = mix(position, targetUniverse, detach);

            // Color transitions to warm starlight copper/sand
            vec3 particleUnivCol = mix(aColor, vec3(0.84, 0.78, 0.70), detach * 0.65);
            col = particleUnivCol;
            alpha = reemerge * mix(0.95, 0.35, detach);
          }
          // ----------------------------------------------------
          // MODE 4: 3D FLYTHROUGH (Cinematic digital environment)
          // ----------------------------------------------------
          else if (uMode < 4.5) {
            // Camera travels through flythrough corridor
            float flyZOffset = mod(uScrollProgress * 650.0 + aRandom * 400.0, 750.0);
            pos = vec3(
              aFlyPos.x + sin(uTime * 0.4 + aRandom * 6.28) * 8.0,
              aFlyPos.y + cos(uTime * 0.4 + aRandom * 6.28) * 8.0,
              -flyZOffset + 60.0
            );
            col = mix(vec3(0.78, 0.49, 0.33), vec3(0.91, 0.88, 0.82), aRandom);
            alpha = smoothstep(0.0, 40.0, flyZOffset) * smoothstep(750.0, 680.0, flyZOffset) * 0.45;
          }
          // ----------------------------------------------------
          // MODE 5: FINAL NARRATIVE REFORMATION (Particles return to reform face)
          // ----------------------------------------------------
          else {
            float rProgress = uReformationProgress;
            // Particles converge back from all directions across the universe into face
            vec3 startPos = aScatterPos * 1.4 + noise * 8.0;
            float arrival = smoothstep(0.05, 0.95, rProgress);
            pos = mix(startPos, position + noise * 0.3, arrival);

            col = mix(vec3(0.85, 0.78, 0.70), aColor, arrival);
            alpha = mix(0.35, 0.95, arrival);
          }

          // Mouse tilt parallax
          pos.x += uMouse.x * 10.0;
          pos.y += uMouse.y * 10.0;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float pSize = aSize * (175.0 / -mvPosition.z);
          gl_PointSize = max(1.4, pSize);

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

          float glow = smoothstep(0.5, 0.0, dist);
          gl_FragColor = vec4(vColor, vAlpha * glow);
        }
      `;

      const modeValue =
        mode === "ks_preloader"
          ? 0.0
          : mode === "hero_gather"
          ? 1.0
          : mode === "hero_merged"
          ? 2.0
          : mode === "dissolving"
          ? 3.0
          : mode === "flythrough"
          ? 4.0
          : 5.0;

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uMode: { value: modeValue },
          uPreloaderProgress: { value: preloaderProgress },
          uHeroGatherProgress: { value: heroGatherProgress },
          uDissolveProgress: { value: dissolveProgress },
          uReformationProgress: { value: reformationProgress },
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
      setIsReady(true);
      if (onFaceReady) onFaceReady();
    };

    // 7. Mouse handling
    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width - 0.5;
      const y = (e.clientY - rect.top) / height - 0.5;
      mouseRef.current.targetX = x * 2;
      mouseRef.current.targetY = -y * 2;
    };

    window.addEventListener("mousemove", onMouseMove);

    // 8. Resize
    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", onResize);

    // 9. Render Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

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

  // Update uniforms when props change
  useEffect(() => {
    if (materialRef.current) {
      const modeValue =
        mode === "ks_preloader"
          ? 0.0
          : mode === "hero_gather"
          ? 1.0
          : mode === "hero_merged"
          ? 2.0
          : mode === "dissolving"
          ? 3.0
          : mode === "flythrough"
          ? 4.0
          : 5.0;

      materialRef.current.uniforms.uMode.value = modeValue;
      materialRef.current.uniforms.uPreloaderProgress.value = preloaderProgress;
      materialRef.current.uniforms.uHeroGatherProgress.value = heroGatherProgress;
      materialRef.current.uniforms.uDissolveProgress.value = dissolveProgress;
      materialRef.current.uniforms.uReformationProgress.value = reformationProgress;
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
    }
  }, [
    mode,
    preloaderProgress,
    heroGatherProgress,
    dissolveProgress,
    reformationProgress,
    scrollProgress,
  ]);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
    />
  );
}
