"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { useThemeMood } from "@/context/ThemeMoodContext";
import type { MoodId } from "@/data/site-content";

const HUMMINGBIRD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 468.66 347.44">
  <path d="M224.47,186.92l26.82-23.72-22.02-22.87s-48.85-38.4-127.34,5.65l-101.93,1.98v7.92s82.45,5.64,129.88,40.08c0,0-39.39,171.25,177.46,136.94,0,0-33.67-56.12-14.61-104.61,19.06-48.49,83.36-107.44,83.36-107.44l54.07-67.91s11.01-24.56,4.24-52.94l-157.55,179.58s-48.14,67.76-9.74,128.19c0,0-132.56,16.24-103.76-128.61,0,0-16.09-14.82-34.73-12.71,0,0,70.16-24.28,95.86,20.47Z"/>
  <path d="M343.74,347.44l-21.39-29.87s-28.21-47.32-4.93-94.65c23.28-47.34,54.09-74.96,54.09-74.96l82.35-93.86s16.38,6.83,14.68,33.48l-86.99,100.33s-47.42,51.65-36.83,101.93c0,0,6.61,35.36,18.34,53.51,0,0,3.85,3.15-19.31,4.09Z"/>
</svg>`;

const MOOD_COLORS: Record<MoodId, [number, number, number]> = {
  default: [0x74a9f0, 0xe98bd0, 0xf76b9e],
  calm: [0x38bdf8, 0x2dd4bf, 0x818cf8],
  bold: [0xf76b9e, 0xffc4a8, 0xc9b8ea],
  playful: [0xe98bd0, 0xfff3a8, 0x74a9f0],
  luxurious: [0xd4af37, 0xffc4a8, 0xc9b8ea],
};

interface HummingbirdCanvasProps {
  variant?: "hero" | "inline" | "contact";
  launched?: boolean;
  scrollProgress?: number;
  className?: string;
}

export default function HummingbirdCanvas({
  variant = "hero",
  launched = false,
  scrollProgress = 0,
  className = "",
}: HummingbirdCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mood, reduceMotion, theme } = useThemeMood();
  const [webglFailed, setWebglFailed] = useState(false);

  const moodRef = useRef(mood);
  const reduceMotionRef = useRef(reduceMotion);
  const themeRef = useRef(theme);
  const launchedRef = useRef(launched);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    reduceMotionRef.current = reduceMotion;
  }, [reduceMotion]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    launchedRef.current = launched;
  }, [launched]);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === "hero" ? 8.8 : 7.8);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight1 = new THREE.PointLight(0x60a5fa, 18, 25);
    rimLight1.position.set(-5, 3, 4);
    scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(0xf472b6, 18, 25);
    rimLight2.position.set(5, -3, 4);
    scene.add(rimLight2);

    // Extrude Hummingbird from SVG
    const loader = new SVGLoader();
    const svgData = loader.parse(HUMMINGBIRD_SVG);
    const birdGroup = new THREE.Group();
    const wingGroup = new THREE.Group();

    const birdMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(MOOD_COLORS[moodRef.current][0]),
      side: THREE.DoubleSide,
      metalness: 0.2,
      roughness: 0.25,
    });

    svgData.paths.forEach((path, idx) => {
      const shapes = SVGLoader.createShapes(path);
      shapes.forEach((shape) => {
        const geometry = new THREE.ExtrudeGeometry(shape, {
          depth: idx === 0 ? 10 : 7,
          bevelEnabled: true,
          bevelThickness: 1.6,
          bevelSize: 1.1,
          bevelSegments: 3,
          curveSegments: 18,
        });
        // Center and flip Y
        geometry.translate(-234.33, -173.72, idx === 0 ? -5 : -3.5);
        geometry.scale(0.0115, -0.0115, 0.0115);

        const mesh = new THREE.Mesh(geometry, birdMaterial);
        if (idx === 1) {
          wingGroup.add(mesh);
        } else {
          birdGroup.add(mesh);
        }
      });
    });

    birdGroup.add(wingGroup);
    if (variant === "hero") {
      birdGroup.scale.setScalar(1.02);
    } else if (variant === "contact") {
      birdGroup.scale.setScalar(0.72);
    } else {
      birdGroup.scale.setScalar(0.84);
    }
    scene.add(birdGroup);

    // Hero floating 3D droplets, iridescent bubble & faceted crystal
    const floaters: { mesh: THREE.Mesh; basePos: THREE.Vector3; speed: number; offset: number }[] = [];
    let heroBubble: THREE.Mesh | null = null;
    let bubbleBasePos: Float32Array | null = null;

    if (variant === "hero") {
      const bubbleGeo = new THREE.IcosahedronGeometry(2.35, 5);
      bubbleBasePos = Float32Array.from(bubbleGeo.attributes.position.array);
      const bubbleMat = new THREE.MeshPhysicalMaterial({
        color: 0xfdeffa,
        transmission: 0.72,
        opacity: 0.92,
        transparent: true,
        roughness: 0.12,
        metalness: 0.05,
        ior: 1.42,
        thickness: 2.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 1.0,
        iridescenceIOR: 1.5,
        iridescenceThicknessRange: [180, 720],
      });
      heroBubble = new THREE.Mesh(bubbleGeo, bubbleMat);
      heroBubble.position.set(0, 0, -2.2);
      heroBubble.scale.set(1.22, 0.98, 0.85);
      scene.add(heroBubble);

      const dropletMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 0.88,
        opacity: 1,
        transparent: true,
        roughness: 0.06,
        ior: 1.38,
        thickness: 1.2,
        iridescence: 1.0,
        iridescenceIOR: 1.3,
      });

      const droplet1 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 32), dropletMat);
      droplet1.scale.set(1.05, 0.92, 0.78);
      droplet1.position.set(3.2, 1.25, -0.5);
      scene.add(droplet1);
      floaters.push({ mesh: droplet1, basePos: droplet1.position.clone(), speed: 0.9, offset: 0 });

      const droplet2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), dropletMat);
      droplet2.position.set(3.8, -1.55, -0.2);
      scene.add(droplet2);
      floaters.push({ mesh: droplet2, basePos: droplet2.position.clone(), speed: 1.2, offset: 1.8 });

      const crystalMat = new THREE.MeshPhysicalMaterial({
        color: 0xc9b8ea,
        metalness: 0.18,
        roughness: 0.08,
        clearcoat: 1,
        iridescence: 1,
      });
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), crystalMat);
      crystal.position.set(-1.55, -1.35, 0.9);
      scene.add(crystal);
      floaters.push({ mesh: crystal, basePos: crystal.position.clone(), speed: 1.4, offset: 3.1 });
    }

    // Pointer & Device Orientation Tracking
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      targetPointer.x = Math.max(-1.2, Math.min(1.2, nx));
      targetPointer.y = Math.max(-1.2, Math.min(1.2, ny));
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        targetPointer.x = Math.max(-1, Math.min(1, e.gamma / 35));
        targetPointer.y = Math.max(-1, Math.min(1, (e.beta - 45) / 35));
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("deviceorientation", handleOrientation, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let launchT = 0;
    const c1 = new THREE.Color();
    const c2 = new THREE.Color();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const reduced = reduceMotionRef.current;

      // Smooth pointer interpolation
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

      // Spectrum shift based on mood + pointer (crisp white in dark mode)
      const isDarkMode =
        themeRef.current === "dark" ||
        document.documentElement.classList.contains("dark");
      const palette = MOOD_COLORS[moodRef.current];
      if (isDarkMode) {
        ambient.intensity = 2.5;
        birdMaterial.color.setHex(0xffffff);
        birdMaterial.emissive.setHex(0xffffff);
        birdMaterial.emissiveIntensity = 0.85;
        birdMaterial.metalness = 0.0;
        birdMaterial.roughness = 0.35;
      } else {
        ambient.intensity = 1.4;
        const mixFactor = (Math.sin(elapsed * 0.7 + currentPointer.x * 2.2) + 1) * 0.5;
        c1.setHex(palette[0]);
        c2.setHex(palette[1]);
        birdMaterial.color.copy(c1).lerp(c2, mixFactor);
        birdMaterial.emissive.setHex(0x000000);
        birdMaterial.emissiveIntensity = 0;
        birdMaterial.metalness = 0.2;
        birdMaterial.roughness = 0.25;
      }
      rimLight1.color.setHex(palette[0]);
      rimLight2.color.setHex(palette[2]);

      if (!reduced) {
        // Wing subtle flutter
        wingGroup.rotation.y = Math.sin(elapsed * 9.5) * 0.14;
        wingGroup.rotation.z = Math.cos(elapsed * 9.5) * 0.04;

        // Bird hover & cursor follow
        const floatY = Math.sin(elapsed * 1.8) * 0.14;
        const scrollOffset = scrollRef.current * 2.4;

        if (variant === "contact" && launchedRef.current) {
          launchT = Math.min(1, launchT + 0.025);
          birdGroup.position.x = launchT * 9;
          birdGroup.position.y = floatY + launchT * 5.5;
          birdGroup.position.z = -launchT * 6;
          birdGroup.rotation.z = -0.35;
        } else {
          launchT = 0;
          birdGroup.position.x = currentPointer.x * 0.45;
          birdGroup.position.y = floatY + currentPointer.y * 0.35 - scrollOffset * 0.25;
          birdGroup.position.z = scrollOffset * 0.6;
          birdGroup.rotation.y = currentPointer.x * 0.38 - 0.15;
          birdGroup.rotation.x = -currentPointer.y * 0.22;
          birdGroup.rotation.z = Math.sin(elapsed * 1.2) * 0.04 - currentPointer.x * 0.08;
        }

        // Floaters
        floaters.forEach((f, idx) => {
          f.mesh.position.y = f.basePos.y + Math.sin(elapsed * f.speed + f.offset) * 0.22;
          if (idx === 2) {
            f.mesh.rotation.x = elapsed * 0.7;
            f.mesh.rotation.y = elapsed * 0.9;
          }
        });

        // Organic morphing 3D iridescent bubble
        if (heroBubble && bubbleBasePos) {
          const posAttr = heroBubble.geometry.attributes.position as THREE.BufferAttribute;
          const arr = posAttr.array as Float32Array;
          for (let i = 0; i < arr.length; i += 3) {
            const bx = bubbleBasePos[i];
            const by = bubbleBasePos[i + 1];
            const bz = bubbleBasePos[i + 2];
            const wave =
              Math.sin(bx * 1.4 + elapsed * 1.1) *
              Math.cos(by * 1.3 + elapsed * 0.9) *
              0.085;
            const scale = 1 + wave;
            arr[i] = bx * scale;
            arr[i + 1] = by * scale;
            arr[i + 2] = bz * scale;
          }
          posAttr.needsUpdate = true;
          heroBubble.geometry.computeVertexNormals();
          heroBubble.rotation.y = elapsed * 0.15 + currentPointer.x * 0.2;
          heroBubble.rotation.x = currentPointer.y * 0.15;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("deviceorientation", handleOrientation);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [variant]);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img
          src="/brand/hummingbird.svg"
          alt="Chromafolks Hummingbird Emblem"
          className="h-36 w-auto opacity-85 dark:invert"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
