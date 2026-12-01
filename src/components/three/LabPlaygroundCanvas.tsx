"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

const HUMMINGBIRD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 468.66 347.44">
  <path d="M224.47,186.92l26.82-23.72-22.02-22.87s-48.85-38.4-127.34,5.65l-101.93,1.98v7.92s82.45,5.64,129.88,40.08c0,0-39.39,171.25,177.46,136.94,0,0-33.67-56.12-14.61-104.61,19.06-48.49,83.36-107.44,83.36-107.44l54.07-67.91s11.01-24.56,4.24-52.94l-157.55,179.58s-48.14,67.76-9.74,128.19c0,0-132.56,16.24-103.76-128.61,0,0-16.09-14.82-34.73-12.71,0,0,70.16-24.28,95.86,20.47Z"/>
  <path d="M343.74,347.44l-21.39-29.87s-28.21-47.32-4.93-94.65c23.28-47.34,54.09-74.96,54.09-74.96l82.35-93.86s16.38,6.83,14.68,33.48l-86.99,100.33s-47.42,51.65-36.83,101.93c0,0,6.61,35.36,18.34,53.51,0,0,3.85,3.15-19.31,4.09Z"/>
</svg>`;

export type LabModelType = "hummingbird" | "gem" | "sculpture";
export type LabMaterialType = "iridescent" | "clay" | "chrome" | "gold";
export type LabEnvType = "studio" | "neon" | "sunset";

interface LabPlaygroundCanvasProps {
  model: LabModelType;
  material: LabMaterialType;
  color: string;
  environment: LabEnvType;
}

export default function LabPlaygroundCanvas({
  model,
  material,
  color,
  environment,
}: LabPlaygroundCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const lightsRef = useRef<{
    ambient: THREE.AmbientLight;
    key: THREE.DirectionalLight;
    fill1: THREE.PointLight;
    fill2: THREE.PointLight;
  } | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const activeGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = true;
    controls.minDistance = 3.2;
    controls.maxDistance = 10;

    const ambient = new THREE.AmbientLight(0xffffff, 1.3);
    const key = new THREE.DirectionalLight(0xffffff, 2.3);
    key.position.set(4, 6, 5);
    const fill1 = new THREE.PointLight(0x60a5fa, 18, 25);
    fill1.position.set(-4, 2, 3);
    const fill2 = new THREE.PointLight(0xf472b6, 18, 25);
    fill2.position.set(4, -3, 3);
    scene.add(ambient, key, fill1, fill2);
    lightsRef.current = { ambient, key, fill1, fill2 };

    const physMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      metalness: 0.25,
      roughness: 0.15,
      clearcoat: 1,
      iridescence: 1,
      iridescenceIOR: 1.45,
    });
    materialRef.current = physMat;

    const group = new THREE.Group();
    scene.add(group);
    activeGroupRef.current = group;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (activeGroupRef.current) {
        activeGroupRef.current.rotation.y += 0.004;
        activeGroupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
      }
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  // Swap Model
  useEffect(() => {
    const group = activeGroupRef.current;
    const mat = materialRef.current;
    if (!group || !mat) return;

    while (group.children.length > 0) {
      const child = group.children[0] as THREE.Mesh;
      if (child.geometry) child.geometry.dispose();
      group.remove(child);
    }

    if (model === "hummingbird") {
      const loader = new SVGLoader();
      const svgData = loader.parse(HUMMINGBIRD_SVG);
      svgData.paths.forEach((path, idx) => {
        const shapes = SVGLoader.createShapes(path);
        shapes.forEach((shape) => {
          const geo = new THREE.ExtrudeGeometry(shape, {
            depth: idx === 0 ? 26 : 18,
            bevelEnabled: true,
            bevelThickness: 4,
            bevelSize: 3,
            bevelSegments: 4,
            curveSegments: 16,
          });
          geo.translate(-234.33, -173.72, idx === 0 ? -13 : -9);
          geo.scale(0.01, -0.01, 0.01);
          group.add(new THREE.Mesh(geo, mat));
        });
      });
    } else if (model === "gem") {
      const geo = new THREE.IcosahedronGeometry(1.55, 1);
      group.add(new THREE.Mesh(geo, mat));
    } else {
      const geo = new THREE.TorusKnotGeometry(1.1, 0.36, 140, 24);
      group.add(new THREE.Mesh(geo, mat));
    }
  }, [model]);

  // Swap Material & Color
  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.color.set(color);

    if (material === "iridescent") {
      mat.metalness = 0.25;
      mat.roughness = 0.14;
      mat.clearcoat = 1.0;
      mat.iridescence = 1.0;
      mat.transmission = 0;
    } else if (material === "clay") {
      mat.metalness = 0.02;
      mat.roughness = 0.85;
      mat.clearcoat = 0;
      mat.iridescence = 0;
      mat.transmission = 0;
    } else if (material === "chrome") {
      mat.metalness = 0.95;
      mat.roughness = 0.08;
      mat.clearcoat = 1.0;
      mat.iridescence = 0.6;
      mat.transmission = 0;
    } else if (material === "gold") {
      mat.color.set("#f5c451");
      mat.metalness = 0.88;
      mat.roughness = 0.22;
      mat.clearcoat = 0.6;
      mat.iridescence = 0.2;
      mat.transmission = 0;
    }
    mat.needsUpdate = true;
  }, [material, color]);

  // Swap Environment Lighting
  useEffect(() => {
    const lights = lightsRef.current;
    if (!lights) return;
    if (environment === "studio") {
      lights.ambient.color.set(0xffffff);
      lights.ambient.intensity = 1.35;
      lights.fill1.color.set(0x60a5fa);
      lights.fill2.color.set(0xf472b6);
    } else if (environment === "neon") {
      lights.ambient.color.set(0xc084fc);
      lights.ambient.intensity = 0.9;
      lights.fill1.color.set(0x22d3ee);
      lights.fill2.color.set(0xf43f5e);
    } else {
      lights.ambient.color.set(0xfef3c7);
      lights.ambient.intensity = 1.1;
      lights.fill1.color.set(0xf97316);
      lights.fill2.color.set(0xa855f7);
    }
  }, [environment]);

  return (
    <div
      ref={containerRef}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[430px]"
      aria-label="Interactive 3D Playground Canvas"
    />
  );
}
