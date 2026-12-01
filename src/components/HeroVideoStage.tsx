"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useThemeMood } from "@/context/ThemeMoodContext";

function HeroTypography({
  isLens = false,
}: {
  isLens?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center select-none">
      <span
        className={`mb-2 text-[9px] font-semibold uppercase tracking-[0.28em] sm:text-[10px] ${
          isLens
            ? "chroma-gradient-text"
            : "text-zinc-500 dark:text-zinc-300"
        }`}
      >
        EMBRACE OUR DESIGN ENHANCING
      </span>

      <h1
        className={`text-[clamp(2.5rem,7.8vw,5.9rem)] font-black uppercase leading-[0.88] tracking-[-0.04em] ${
          isLens
            ? "chroma-gradient-text"
            : "text-[#18181c] dark:text-white"
        }`}
      >
        BOLD IDEAS
      </h1>

      <p
        className={`mt-1 text-[clamp(2.25rem,7vw,5.4rem)] font-black uppercase leading-[0.9] tracking-[-0.04em] ${
          isLens
            ? "chroma-gradient-text"
            : "text-[#18181c] dark:text-white"
        }`}
      >
        BEAUTIFULLY BUILT
      </p>

      <div
        className={`mt-3 flex items-center justify-center text-[clamp(1.75rem,4.6vw,3.4rem)] font-extrabold tracking-[-0.03em] ${
          isLens
            ? "chroma-gradient-text"
            : "text-[#18181c] dark:text-white"
        }`}
      >
        <span>With&nbsp;</span>
        <span className="relative inline-flex items-center">
          <span className="relative inline-block">
            C
            {/* Subtle iridescent 3D-like faceted star accent inside the C (matching video) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="pointer-events-none absolute left-[46%] top-[52%] h-[0.44em] w-[0.44em] -translate-x-1/2 -translate-y-1/2 animate-[spin_14s_linear_infinite]"
            >
              <defs>
                <linearGradient id="c-prism" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#74a9f0" />
                  <stop offset="45%" stopColor="#e98bd0" />
                  <stop offset="100%" stopColor="#f76b9e" />
                </linearGradient>
              </defs>
              <path
                d="M16 1 L19.5 10.5 L29 8 L22 16 L29 24 L19.5 21.5 L16 31 L12.5 21.5 L3 24 L10 16 L3 8 L12.5 10.5 Z"
                fill="url(#c-prism)"
                opacity="0.92"
              />
            </svg>
          </span>
          <span>hromaFolks</span>
        </span>
      </div>
    </div>
  );
}

export default function HeroVideoStage() {
  const { reduceMotion } = useThemeMood();
  const stageRef = useRef<HTMLDivElement>(null);
  const lensLayerRef = useRef<HTMLDivElement>(null);
  const lensTextRef = useRef<HTMLDivElement>(null);
  const lensRimRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const [lensActive, setLensActive] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    const stage = stageRef.current;
    if (!stage) return;

    const target = { x: 0, y: 0, active: false };
    const current = { x: 0, y: 0 };
    const orbTarget = { x: 0, y: 0 };
    const orbCurrent = { x: 0, y: 0 };
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      target.x = x;
      target.y = y;

      if (!target.active) {
        current.x = x;
        current.y = y;
        target.active = true;
        setLensActive(true);
      }

      // Subtle background orb parallax
      const nx = (x / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = (y / Math.max(rect.height, 1) - 0.5) * 2;
      orbTarget.x = nx * 16;
      orbTarget.y = ny * 12;
    };

    const onPointerLeave = () => {
      target.active = false;
      orbTarget.x = 0;
      orbTarget.y = 0;
      setLensActive(false);
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);

    const tick = () => {
      rafId = requestAnimationFrame(tick);

      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      orbCurrent.x += (orbTarget.x - orbCurrent.x) * 0.06;
      orbCurrent.y += (orbTarget.y - orbCurrent.y) * 0.06;

      if (orbRef.current) {
        orbRef.current.style.transform = `translate3d(calc(-50% + ${orbCurrent.x}px), calc(-50% + ${orbCurrent.y}px), 0)`;
      }

      if (lensLayerRef.current && lensTextRef.current && lensRimRef.current) {
        const radius = 74;
        lensLayerRef.current.style.clipPath = `circle(${radius}px at ${current.x}px ${current.y}px)`;
        lensTextRef.current.style.transformOrigin = `${current.x}px ${current.y}px`;
        lensTextRef.current.style.transform = "scale(1.16)";
        lensRimRef.current.style.transform = `translate3d(${current.x - radius}px, ${current.y - radius}px, 0)`;
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduceMotion]);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-16 sm:px-10 sm:pt-32">
      {/* LAYER 0: Soft Organic Iridescent Orb + Subtle Translucent Droplets (Behind Text) */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[86vw] w-[108vw] max-h-[780px] max-w-[1040px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700"
      >
        <div
          className="h-full w-full rounded-[48%_52%_54%_46%/50%_46%_54%_50%] blur-[1px]"
          style={{
            background: "var(--orb-gradient)",
            boxShadow:
              "inset 0 0 90px rgba(255,255,255,0.72), 0 36px 110px rgba(116,169,240,0.22)",
          }}
        />

        {/* Soft Translucent Droplet (Upper-Right, matching video) */}
        <div
          className="absolute right-[19%] top-[24%] h-24 w-24 rounded-[54%_46%_48%_52%/48%_54%_46%_52%] sm:h-32 sm:w-32"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.92) 0%, rgba(233,139,208,0.26) 45%, rgba(116,169,240,0.22) 78%, rgba(255,255,255,0.5) 100%)",
            boxShadow:
              "inset -6px -10px 22px rgba(116,169,240,0.22), inset 6px 6px 16px rgba(255,255,255,0.85), 0 12px 30px rgba(24,24,28,0.06)",
            backdropFilter: "blur(3px)",
          }}
        />

        {/* Tiny Translucent Droplets (Upper-Left, matching video 00:08–00:10) */}
        <div
          className="absolute left-[14%] top-[25%] h-4 w-4 rounded-full sm:h-5 sm:w-5"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), rgba(247,107,158,0.32) 70%, rgba(255,255,255,0.45))",
            boxShadow: "0 4px 12px rgba(116,169,240,0.2)",
          }}
        />
        <div
          className="absolute left-[11.5%] top-[29%] h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.95), rgba(116,169,240,0.38))",
          }}
        />
      </div>

      {/* LAYER 1 & 2: Hero Typography + Cursor Liquid Glass Refraction Lens */}
      <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
        <div ref={stageRef} className="relative px-6 py-6 sm:px-12 sm:py-8">
          {/* Base Crisp Typography */}
          <HeroTypography isLens={false} />

          {/* Cursor-Following Magnified Iridescent Refraction Layer (only visible on hover) */}
          <div
            ref={lensLayerRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 px-6 py-6 transition-opacity duration-200 sm:px-12 sm:py-8 ${
              lensActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              clipPath: "circle(0px at 50% 50%)",
              filter: "drop-shadow(0 0 14px rgba(116,169,240,0.35))",
            }}
          >
            <div ref={lensTextRef}>
              <HeroTypography isLens />
            </div>
          </div>

          {/* Glossy Liquid Glass Bubble Rim around Cursor */}
          <div
            ref={lensRimRef}
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 h-[148px] w-[148px] rounded-full transition-opacity duration-200 ${
              lensActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              border: "1px solid rgba(255, 255, 255, 0.72)",
              background:
                "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.34) 0%, rgba(116,169,240,0.08) 48%, rgba(247,107,158,0.12) 82%, rgba(255,255,255,0.22) 100%)",
              boxShadow:
                "inset 4px 6px 14px rgba(255,255,255,0.65), inset -6px -8px 16px rgba(116,169,240,0.22), 0 8px 24px rgba(24,24,28,0.08)",
              backdropFilter: "blur(0.5px) saturate(1.25)",
            }}
          />
        </div>

        {/* Primary CTA Pill (Matching Video) */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10">
          <Link
            href="/contact/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#18181c] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_14px_30px_rgba(0,0,0,0.24)] transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Get Started
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/services/"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/75 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-zinc-900 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
          >
            Explore Our Services
          </Link>
        </div>

        <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-600 dark:text-zinc-300">
          Where Color Takes Flight · Design • Branding • 3D • Web &amp; App • Marketing
        </p>

        <a
          href="#intro"
          className="mt-7 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          Scroll to explore <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
