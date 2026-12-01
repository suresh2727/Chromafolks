"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useThemeMood } from "@/context/ThemeMoodContext";

export default function HeroBubbleCanvas({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reduceMotion, theme } = useThemeMood();
  const reduceMotionRef = useRef(reduceMotion);
  const themeRef = useRef(theme);

  useEffect(() => {
    reduceMotionRef.current = reduceMotion;
  }, [reduceMotion]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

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
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    // Multi-color studio lights using exact brand hex palette
    const ambient = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff3a8, 1.8);
    keyLight.position.set(2, 4, 6);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x74a9f0, 28, 30);
    blueLight.position.set(-5.5, -1.5, 3);
    scene.add(blueLight);

    const pinkLight = new THREE.PointLight(0xf76b9e, 26, 30);
    pinkLight.position.set(-3.5, 2.5, 3.5);
    scene.add(pinkLight);

    const orchidLight = new THREE.PointLight(0xe98bd0, 22, 30);
    orchidLight.position.set(4.5, 1.5, 3);
    scene.add(orchidLight);

    const peachLight = new THREE.PointLight(0xffc4a8, 20, 30);
    peachLight.position.set(1.5, -3.5, 4);
    scene.add(peachLight);

    // Main Iridescent Morphing 3D Bubble (No Bird)
    const bubbleGeo = new THREE.IcosahedronGeometry(2.55, 6);
    const bubbleBasePos = Float32Array.from(bubbleGeo.attributes.position.array);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xfdeffa,
      metalness: 0.04,
      roughness: 0.12,
      transmission: 0.55,
      thickness: 2.2,
      ior: 1.38,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 1.0,
      iridescenceIOR: 1.48,
      iridescenceThicknessRange: [200, 780],
      transparent: true,
      opacity: 0.88,
    });
    const bubble = new THREE.Mesh(bubbleGeo, bubbleMat);
    bubble.scale.set(1.36, 1.02, 0.72);
    bubble.position.set(0, 0, -1.2);
    scene.add(bubble);

    // Floating Glossy Droplets & Faceted Crystal (matching mockup)
    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      transparent: true,
      opacity: 0.96,
      roughness: 0.05,
      ior: 1.36,
      thickness: 1.4,
      clearcoat: 1.0,
      iridescence: 1.0,
      iridescenceIOR: 1.35,
    });

    const bigDroplet = new THREE.Mesh(
      new THREE.SphereGeometry(0.56, 36, 36),
      dropletMat
    );
    bigDroplet.scale.set(1.08, 0.95, 0.78);
    bigDroplet.position.set(2.85, 0.95, 1.15);
    scene.add(bigDroplet);

    const smallDroplet = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 24, 24),
      dropletMat
    );
    smallDroplet.position.set(3.45, -1.75, 1.2);
    scene.add(smallDroplet);

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xc9b8ea,
      metalness: 0.22,
      roughness: 0.08,
      clearcoat: 1.0,
      iridescence: 1.0,
    });
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      crystalMat
    );
    crystal.position.set(-0.65, -1.05, 1.65);
    scene.add(crystal);

    // Mouse / Pointer tracking for smooth bubble movement
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      target.x = Math.max(-1.2, Math.min(1.2, nx));
      target.y = Math.max(-1.2, Math.min(1.2, ny));
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        target.x = Math.max(-1, Math.min(1, e.gamma / 35));
        target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 35));
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const reduced = reduceMotionRef.current;

      // Smooth mouse follow
      current.x += (target.x - current.x) * 0.055;
      current.y += (target.y - current.y) * 0.055;

      // Adapt opacity subtly for dark vs light mode
      bubbleMat.opacity = themeRef.current === "dark" ? 0.58 : 0.88;

      if (!reduced) {
        // Bubble follows mouse with fluid organic wobble
        bubble.position.x = current.x * 0.65;
        bubble.position.y = current.y * 0.45 + Math.sin(t * 0.9) * 0.08;
        bubble.rotation.y = current.x * 0.35 + t * 0.08;
        bubble.rotation.x = -current.y * 0.25;

        // Organic surface ripple influenced by mouse
        const posAttr = bubble.geometry.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = bubbleBasePos[i];
          const by = bubbleBasePos[i + 1];
          const bz = bubbleBasePos[i + 2];
          const wave =
            Math.sin(bx * 1.15 + t * 1.05 + current.x * 1.4) *
            Math.cos(by * 1.05 + t * 0.85 + current.y * 1.4) *
            0.075;
          const s = 1 + wave;
          arr[i] = bx * s;
          arr[i + 1] = by * s;
          arr[i + 2] = bz * s;
        }
        posAttr.needsUpdate = true;
        bubble.geometry.computeVertexNormals();

        // Depth-layered parallax for droplets & crystal
        bigDroplet.position.x = 2.85 + current.x * 0.95;
        bigDroplet.position.y = 0.95 + current.y * 0.7 + Math.sin(t * 1.1) * 0.14;

        smallDroplet.position.x = 3.45 + current.x * 0.7;
        smallDroplet.position.y = -1.75 + current.y * 0.5 + Math.cos(t * 1.3) * 0.12;

        crystal.position.x = -0.65 + current.x * 1.15;
        crystal.position.y = -1.05 + current.y * 0.85 + Math.sin(t * 1.5 + 1.2) * 0.12;
        crystal.rotation.x = t * 0.65 + current.y * 0.5;
        crystal.rotation.y = t * 0.85 + current.x * 0.5;

        // Shift point lights slightly with mouse for living iridescence
        blueLight.position.x = -5.5 + current.x * 2.0;
        pinkLight.position.y = 2.5 + current.y * 2.0;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
