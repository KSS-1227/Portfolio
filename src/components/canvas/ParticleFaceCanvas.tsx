"use client";

import { useEffect, useRef, useState } from "react";
import { media } from "@/lib/media";
import * as THREE from "three";

interface ParticleFaceCanvasProps {
  morphProgress?: number; // 0.0 = scattered across full screen, 1.0 = face fully formed
  scanProgress?: number;  // 0.0 to 1.0 (laser scan highlight & crystallization handoff)
  scrollProgress: number; // 0.0 = face formed, 1.0 = dissolved on scroll
  isInteractive?: boolean;
  onFaceAssembled?: () => void;
}

export default function ParticleFaceCanvas({
  morphProgress = 1.0,
  scanProgress = 0.0,
  scrollProgress = 0.0,
  isInteractive = true,
  onFaceAssembled,
}: ParticleFaceCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const ambientMaterialRef = useRef<THREE.PointsMaterial | null>(null);
  const ambientMeshRef = useRef<THREE.Points | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Points | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const [, setIsLoaded] = useState(false);

  const progress = useRef({scrollProgress, morphProgress, scanProgress, onFaceAssembled});
  progress.current = {scrollProgress, morphProgress, scanProgress, onFaceAssembled};
  const [phone,setPhone] = useState<boolean | null>(null);
  useEffect(() => {
    const query = matchMedia(media.phone);
    const sync = () => setPhone(query.matches);
    sync();
    query.addEventListener("change",sync);
    return () => query.removeEventListener("change",sync);
  }, []);

  useEffect(() => {
    if (phone === null) return;
    const reduced = matchMedia(media.reduced);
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, phone ? 1.5 : 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Ambient distant background particles (depth universe)
    const ambientCount = phone ? 45 : 120;
    const ambientPositions = new Float32Array(ambientCount * 3);
    for (let i = 0; i < ambientCount; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const radius = 60 + Math.random() * 280;
      ambientPositions[i3] = Math.cos(angle) * radius;
      ambientPositions[i3 + 1] = Math.sin(angle) * (radius * 0.7);
      ambientPositions[i3 + 2] = -60 - Math.random() * 160;
    }
    const ambientGeometry = new THREE.BufferGeometry();
    ambientGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(ambientPositions, 3)
    );
    const ambientMaterial = new THREE.PointsMaterial({
      color: 0xc87d55,
      size: 2.0,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    ambientMaterialRef.current = ambientMaterial;
    const ambientMesh = new THREE.Points(ambientGeometry, ambientMaterial);
    scene.add(ambientMesh);
    ambientMeshRef.current = ambientMesh;

    // 4. Sample portrait to create authentic human particles matched 1:1 to #hero-portrait-target
    const img = new Image();
    img.src = "/karthik.png";
    img.crossOrigin = "anonymous";

    let alignPortrait: (() => void) | undefined;
    img.onload = () => {
      // Visible 3D world frustum dimensions at z = 0
      const visibleWorldHeight = 2.0 * Math.tan((45 * Math.PI) / 360) * 260; // ~215.4
      const visibleWorldWidth = visibleWorldHeight * (width / height);

      // Locate #hero-portrait-target on screen to align face coordinates pixel-for-pixel
      const targetEl = document.getElementById("hero-portrait-target");
      let worldCenterX = 0;
      let worldCenterY = 0;
      let targetWorldHeight = 150;
      let boxAspect = 3 / 4;
      let cornerRadiusRatio = 24 / 420;

      if (targetEl && container) {
        const rect = targetEl.getBoundingClientRect();
        const contRect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && contRect.width > 0 && contRect.height > 0) {
          const pixelOffsetX =
            rect.left + rect.width / 2 - (contRect.left + contRect.width / 2);
          const pixelOffsetY = -(
            rect.top +
            rect.height / 2 -
            (contRect.top + contRect.height / 2)
          );

          worldCenterX = (pixelOffsetX / contRect.width) * visibleWorldWidth;
          worldCenterY = (pixelOffsetY / contRect.height) * visibleWorldHeight;
          targetWorldHeight = (rect.height / contRect.height) * visibleWorldHeight;
          boxAspect = rect.width / rect.height;
          cornerRadiusRatio = 24 / rect.width;
        }
      } else {
        worldCenterX = width >= 1024 ? visibleWorldWidth * 0.24 : 0;
        worldCenterY = 0;
        targetWorldHeight = width < 768 ? 135 : 155;
      }

      // Match exact object-cover object-top crop of <Image className="object-cover object-top" />
      const sampleHeight = phone ? 110 : 180;
      const sampleWidth = Math.max(phone ? 1 : 100, Math.round(sampleHeight * boxAspect));
      const offscreen = document.createElement("canvas");
      offscreen.width = sampleWidth;
      offscreen.height = sampleHeight;
      const ctx = offscreen.getContext("2d");
      if (!ctx) return;

      const natW = img.naturalWidth || sampleWidth;
      const natH = img.naturalHeight || sampleHeight;
      const imgAspect = natW / natH;

      let sx = 0;
      let sy = 0;
      let sw = natW;
      let sh = natH;
      if (imgAspect > boxAspect) {
        sw = natH * boxAspect;
        sx = (natW - sw) / 2;
      } else {
        sh = natW / boxAspect;
        sy = 0; // object-top alignment
      }

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sampleWidth, sampleHeight);
      const imgData = ctx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imgData.data;

      // Sample background color from top corners
      const bgR = (data[0] + data[(sampleWidth - 1) * 4]) / 2;
      const bgG = (data[1] + data[(sampleWidth - 1) * 4 + 1]) / 2;
      const bgB = (data[2] + data[(sampleWidth - 1) * 4 + 2]) / 2;

      const particleScale = targetWorldHeight / sampleHeight;
      const centerX = sampleWidth / 2;
      const centerY = sampleHeight / 2;

      const facePositions: number[] = [];
      const scatterPositions: number[] = [];
      const naturalColors: number[] = [];
      const energyColors: number[] = [];
      const stages: number[] = [];
      const normYs: number[] = [];
      const rimWeights: number[] = [];
      const detachments: number[] = [];
      const randoms: number[] = [];
      const sizes: number[] = [];

      for (let y = 0; y < sampleHeight; y++) {
        const normY = y / sampleHeight; // 0.0 (top) to 1.0 (bottom)
        for (let x = 0; x < sampleWidth; x++) {
          const normX = x / sampleWidth; // 0.0 (left) to 1.0 (right)

          // Clip strictly inside the rounded-3xl box (inset 1.5% so particles never poke outside frame)
          const insetX = Math.abs(normX - 0.5);
          const insetY = Math.abs(normY - 0.5);
          if (insetX > 0.485 || insetY > 0.485) continue;

          const dxCorner = Math.max(0, insetX - (0.485 - cornerRadiusRatio));
          const dyCorner = Math.max(
            0,
            insetY * (1 / boxAspect) - (0.485 / boxAspect - cornerRadiusRatio)
          );
          if (Math.hypot(dxCorner, dyCorner) > cornerRadiusRatio) {
            continue;
          }

          // Radial distance from portrait center (for subtle cyber rim highlight weight)
          const ellipseDist = Math.hypot((normX - 0.5) / 0.475, (normY - 0.46) / 0.45);

          const idx = (y * sampleWidth + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 30) continue;

          const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Background Navy Blue Filter (zero studio background particles)
          const distFromBg = Math.hypot(r - bgR, g - bgG, b - bgB);
          const isDarkNavy =
            (b > r * 1.12 && r < 60 && g < 70) ||
            (distFromBg < 38 && luminance < 0.17);

          const inHeadBounds =
            normY >= 0.04 && normY <= 0.35 && normX >= 0.22 && normX <= 0.78;
          const inFaceBounds =
            normY > 0.35 && normY <= 0.60 && normX >= 0.22 && normX <= 0.78;
          const inTorsoBounds = normY > 0.60 && normX >= 0.06 && normX <= 0.94;

          if (isDarkNavy && !inHeadBounds && !inFaceBounds && !inTorsoBounds) {
            continue;
          }
          if (isDarkNavy && luminance < 0.10) {
            continue;
          }

          // Exact pixel target position aligned to #hero-portrait-target
          const posX = worldCenterX + (x - centerX) * particleScale;
          const posY = worldCenterY - (y - centerY) * particleScale;
          const posZ = (luminance - 0.5) * 14.0;
          facePositions.push(posX, posY, posZ);

          // Staged convergence priority
          let stage = 3.0;
          if (normY < 0.32 && luminance < 0.40) {
            stage = 1.0; // Hair arrives first
          } else if (
            normX < 0.24 ||
            normX > 0.76 ||
            (normY > 0.65 && (normX < 0.16 || normX > 0.84))
          ) {
            stage = 2.0; // Silhouette & shoulders arrive second
          } else if (
            normY >= 0.32 &&
            normY <= 0.56 &&
            Math.abs(normX - 0.5) < 0.22
          ) {
            if (luminance < 0.42 || luminance > 0.78) {
              stage = 4.0; // Eyes, eyebrows, mustache, lips sharpen last
            } else {
              stage = 3.0; // Face midtones
            }
          } else {
            stage = 2.5; // Torso
          }
          stages.push(stage);

          // Normalized Y (1.0 = top of portrait, 0.0 = bottom of portrait)
          normYs.push(1.0 - normY);

          // Rim weight (higher on silhouette edges for subtle cyber hologram aura)
          const rim = stage <= 2.0 ? 1.0 : Math.max(0.0, (ellipseDist - 0.55) / 0.4);
          rimWeights.push(Math.min(1.0, rim));

          // SCATTERED ALL OVER THE SCREEN:
          // Spans full viewport width & height in 3D space
          const scX = (Math.random() - 0.5) * visibleWorldWidth * 1.35;
          const scY = (Math.random() - 0.5) * visibleWorldHeight * 1.35;
          const scZ = (Math.random() - 0.5) * 180;
          scatterPositions.push(scX, scY, scZ);

          // Detachment factor for scroll dissolution
          const detachment =
            stage === 1.0
              ? 0.15 + Math.random() * 0.15
              : stage === 2.0
              ? 0.28 + Math.random() * 0.2
              : 0.52 + Math.random() * 0.35;
          detachments.push(detachment);

          // Authentic sampled RGB color
          naturalColors.push(r / 255, g / 255, b / 255);

          // Warm Luxury Chocolate/Copper & Ivory energy tones
          if (Math.random() > 0.45) {
            energyColors.push(0.784, 0.490, 0.333); // #C87D55 Chocolate Copper
          } else {
            energyColors.push(0.910, 0.902, 0.875); // #E8E6DF Warm Ivory White
          }

          randoms.push(Math.random());
          sizes.push(Math.random() * 1.4 + 1.1);
        }
      }

      // 5. BufferGeometry & Attributes
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(facePositions, 3)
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
        "aRim",
        new THREE.Float32BufferAttribute(rimWeights, 1)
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

      // 6. Custom Shaders for Morph Convergence, Laser Scan Handoff & Scroll Dissolution
      const vertexShader = `
        attribute vec3 aScatterPos;
        attribute vec3 aNaturalColor;
        attribute vec3 aEnergyColor;
        attribute float aStage;
        attribute float aNormY;
        attribute float aRim;
        attribute float aDetachment;
        attribute float aRandom;
        attribute float aSize;

        uniform float uMorphProgress;
        uniform float uScrollProgress;
        uniform float uScanProgress;
        uniform float uTime;
        uniform vec2 uMouse;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vScanHighlight;

        void main() {
          // Floating wave noise that calms down when particles lock into the face
          float motionMask = mix(1.0, 0.12, smoothstep(0.65, 1.0, uMorphProgress));
          motionMask = max(motionMask, smoothstep(0.0, 0.25, uScrollProgress));

          vec3 noise = vec3(
            sin(uTime * 1.6 + position.y * 0.04 + aRandom * 6.28) * 1.2,
            cos(uTime * 1.6 + position.x * 0.04 + aRandom * 6.28) * 1.2,
            sin(uTime * 1.2 + aRandom * 6.28) * 1.6
          ) * motionMask;

          // Staged arrival: hair & silhouette first, then facial features
          float stageThreshold = (aStage - 1.0) * 0.16;
          float arrival = smoothstep(
            max(0.0, stageThreshold - 0.2),
            min(1.0, stageThreshold + 0.35),
            uMorphProgress
          );

          // Organic swirl curve toward target position
          float swirlAngle = (1.0 - arrival) * 2.5 * (aRandom - 0.5);
          vec3 delta = aScatterPos - position;
          vec3 swirledScatter = position + vec3(
            delta.x * cos(swirlAngle) - delta.y * sin(swirlAngle),
            delta.x * sin(swirlAngle) + delta.y * cos(swirlAngle),
            delta.z
          );

          vec3 formedPos = mix(swirledScatter + noise * 3.5, position + noise, arrival);

          // Scroll dissolution: hair & outline detach first into space
          float dissolveFactor = smoothstep(aDetachment - 0.2, aDetachment + 0.25, uScrollProgress);
          vec3 currentPos = mix(formedPos, aScatterPos + noise * 4.5, dissolveFactor);

          // Subtle parallax when formed so particles stay locked inside the portrait frame;
          // wider parallax when scattered/dissolving
          float parallaxScale = mix(14.0, 2.0, arrival * (1.0 - dissolveFactor));
          currentPos.x += uMouse.x * parallaxScale;
          currentPos.y += uMouse.y * parallaxScale;

          vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float pointSize = aSize * (195.0 / -mvPosition.z);
          gl_PointSize = max(1.3, pointSize * (1.0 + dissolveFactor * 0.4));

          // Color transition: electric cyan/violet in flight -> natural/cyber tones on face
          vec3 baseColor = mix(aEnergyColor, aNaturalColor, arrival * arrival);

          // Laser scan sweep highlight (top aNormY=1 -> bottom aNormY=0)
          float scanLineY = 1.0 - uScanProgress;
          float scanDist = abs(aNormY - scanLineY);
          float scanHighlight = (uScanProgress > 0.0 && uScanProgress < 1.0 && arrival > 0.65)
            ? smoothstep(0.10, 0.0, scanDist)
            : 0.0;
          vScanHighlight = scanHighlight;
          vColor = mix(baseColor, aEnergyColor, scanHighlight * 0.6);

          // Alpha choreography:
          // - Bright & vivid while scattering/converging (arrival < 1)
          // - As scan beam sweeps down, particles above the beam hand off cleanly to the crisp photo,
          //   leaving a subtle cyber shimmer (stronger on rim edges, clean over skin/shirt)
          // - Immediately re-ignites to full brightness when scroll dissolution begins
          float morphAlpha = mix(0.45, 0.92, arrival);
          float scanned = (uScanProgress > 0.0)
            ? smoothstep(scanLineY + 0.05, scanLineY - 0.08, aNormY) * smoothstep(0.0, 0.15, uScanProgress)
            : 0.0;
          float settledShimmer = mix(0.08, 0.30, aRim) + (aRandom > 0.85 ? 0.14 : 0.0);
          float activeAlpha = mix(morphAlpha, settledShimmer, scanned);

          // Re-ignite particles dramatically as soon as user starts scrolling
          float scrollIgnite = smoothstep(0.0, 0.08, uScrollProgress);
          float preDissolveAlpha = mix(activeAlpha, 0.92, scrollIgnite);

          // Fade gracefully once fully scattered far into next section
          vAlpha = mix(preDissolveAlpha, 0.05, dissolveFactor * 0.9) + scanHighlight * 0.55;
        }
      `;

      const fragmentShader = `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vScanHighlight;

        void main() {
          if (vAlpha <= 0.01) discard;

          vec2 center = gl_PointCoord - vec2(0.5);
          float dist = length(center);
          if (dist > 0.5) discard;

          float glow = smoothstep(0.5, 0.0, dist);
          vec3 finalColor = vColor + vec3(0.85, 0.58, 0.42) * vScanHighlight * 0.75;

          gl_FragColor = vec4(finalColor, min(1.0, vAlpha) * glow);
        }
      `;

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uMorphProgress: { value: progress.current.morphProgress },
          uScrollProgress: { value: progress.current.scrollProgress },
          uScanProgress: { value: progress.current.scanProgress },
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      materialRef.current = material;

      const points = new THREE.Points(geometry, material);
      // The sampled coordinates include the initial portrait offset. Rebase
      // the mesh when the layout changes without resampling the photograph.
      alignPortrait = () => {
        if (!targetEl || !targetWorldHeight) return;
        const frame = container.getBoundingClientRect();
        const face = targetEl.getBoundingClientRect();
        if (!frame.height || !face.height) return;
        const units = visibleWorldHeight / frame.height;
        const scale = face.height * units / targetWorldHeight;
        points.scale.setScalar(scale);
        points.position.set(
          (face.left + face.width / 2 - frame.left - frame.width / 2) * units - worldCenterX * scale,
          (frame.top + frame.height / 2 - face.top - face.height / 2) * units - worldCenterY * scale,
          0
        );
      };
      scene.add(points);
      meshRef.current = points;
      setIsLoaded(true);
      progress.current.onFaceAssembled?.();
    };

    // 7. Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      if (!isInteractive) return;
      const x = (e.clientX / width - 0.5) * 2;
      const y = -(e.clientY / height - 0.5) * 2;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    if (!phone) window.addEventListener("mousemove", handleMouseMove);

    // 8. Resize handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      alignPortrait?.();
    };

    const layoutObserver = new ResizeObserver(handleResize);
    layoutObserver.observe(container);
    const portrait = document.getElementById("hero-portrait-target");
    if (portrait) layoutObserver.observe(portrait);

    // 9. Animation loop (pauses when hero is off-screen to prevent scroll lag)
    let visible = false;
    let tapped = -Infinity;
    const onTap = (event: PointerEvent) => {
      if (event.pointerType === "touch") tapped = performance.now();
    };
    portrait?.addEventListener("pointerup",onTap);
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);


      const elapsedTime = clock.getElapsedTime();

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      if (materialRef.current) {
        const age = (performance.now() - tapped) / 950;
        const pulse = age < 1 ? 0.38 * Math.sin(Math.PI * Math.sqrt(age)) : 0;
        materialRef.current.uniforms.uScrollProgress.value = Math.max(progress.current.scrollProgress,pulse);
        materialRef.current.uniforms.uTime.value = elapsedTime;
        materialRef.current.uniforms.uMouse.value.set(
          mouseRef.current.x,
          mouseRef.current.y
        );
      }

      if (ambientMeshRef.current) {
        ambientMeshRef.current.rotation.y = elapsedTime * 0.02;
        ambientMeshRef.current.rotation.x = Math.sin(elapsedTime * 0.015) * 0.05;
      }

      renderer.render(scene, camera);
    };

    const sync = () => {
      cancelAnimationFrame(animationId);
      if (visible && !reduced.matches) animate();
      else renderer.clear();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(container);
    reduced.addEventListener("change",sync);

    return () => {
      reduced.removeEventListener("change",sync);
      portrait?.removeEventListener("pointerup",onTap);
      meshRef.current?.geometry.dispose();
      materialRef.current?.dispose();
      ambientMesh.geometry.dispose();
      ambientMesh.material.dispose();
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      layoutObserver.disconnect();
      img.onload = null;
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [phone, isInteractive]);

  // Update uniforms dynamically from props
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uMorphProgress.value = morphProgress;
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
      materialRef.current.uniforms.uScanProgress.value = scanProgress;
    }
  }, [morphProgress, scrollProgress, scanProgress]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
