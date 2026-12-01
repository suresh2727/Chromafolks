"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Check, Palette, Rotate3d, Sparkles } from "lucide-react";
import { MOOD_PALETTES, STUDIO_CONCEPTS } from "@/data/site-content";
import { useThemeMood } from "@/context/ThemeMoodContext";
import type {
  LabEnvType,
  LabMaterialType,
  LabModelType,
} from "@/components/three/LabPlaygroundCanvas";

const LabPlaygroundCanvas = dynamic(
  () => import("@/components/three/LabPlaygroundCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] items-center justify-center text-sm text-zinc-400">
        Loading 3D Playground...
      </div>
    ),
  }
);

const SWATCHES = [
  "#60a5fa",
  "#c084fc",
  "#f472b6",
  "#fbbf24",
  "#34d399",
  "#18181b",
];

export default function LabClient() {
  const { mood, setMood } = useThemeMood();
  const [model, setModel] = useState<LabModelType>("hummingbird");
  const [material, setMaterial] = useState<LabMaterialType>("iridescent");
  const [color, setColor] = useState("#60a5fa");
  const [environment, setEnvironment] = useState<LabEnvType>("studio");

  const activeMoodObj =
    MOOD_PALETTES.find((m) => m.id === mood) || MOOD_PALETTES[0];

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10">
      {/* Hero */}
      <section className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Studio Lab
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          The Chromafolks Lab.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          Where we experiment, explore, and play. Our full client work is
          arriving soon. Until then, step inside and see how we think.
        </p>
      </section>

      {/* SECTION A: Concept Explorations */}
      <section className="mt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
            Concept Explorations
          </h2>
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Self-Initiated Studio Concepts
          </span>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          {STUDIO_CONCEPTS.map((concept) => (
            <article
              key={concept.id}
              className="flex flex-col justify-between rounded-[2rem] border border-black/8 bg-white/90 p-7 shadow-sm transition-transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-zinc-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {concept.tag}
                  </span>
                  <span className="text-xs font-semibold text-zinc-500">
                    {concept.category}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-black text-zinc-900">
                  {concept.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {concept.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2">
                {concept.palette.map((hex) => (
                  <span
                    key={hex}
                    className="h-6 w-6 rounded-full border border-black/10"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION B: 3D Playground */}
      <section className="mt-20 rounded-[2rem] bg-[#16161a] p-6 text-white sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              <Rotate3d className="h-4 w-4" /> Interactive Viewer
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
              3D Playground
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Drag to orbit, scroll to zoom, and test materials, colors, and
              lighting in real time.
            </p>
          </div>
        </div>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] lg:col-span-7">
            <LabPlaygroundCanvas
              model={model}
              material={material}
              color={color}
              environment={environment}
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            {/* Model */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                1. Model
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    { id: "hummingbird", label: "Hummingbird" },
                    { id: "gem", label: "Prism Gem" },
                    { id: "sculpture", label: "Torus Knot" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setModel(item.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      model === item.id
                        ? "bg-white text-zinc-950"
                        : "bg-white/10 text-zinc-300 hover:bg-white/20"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Material */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                2. Material
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    { id: "iridescent", label: "Iridescent" },
                    { id: "clay", label: "Matte Clay" },
                    { id: "chrome", label: "Chrome" },
                    { id: "gold", label: "Satin Gold" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMaterial(item.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      material === item.id
                        ? "bg-white text-zinc-950"
                        : "bg-white/10 text-zinc-300 hover:bg-white/20"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                3. Base Color
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setColor(hex)}
                    aria-label={`Select color ${hex}`}
                    className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                      color === hex ? "border-white scale-110" : "border-white/20"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            {/* Environment */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                4. Lighting Environment
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(
                  [
                    { id: "studio", label: "Studio Daylight" },
                    { id: "neon", label: "Neon Prism" },
                    { id: "sunset", label: "Sunset Warmth" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEnvironment(item.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      environment === item.id
                        ? "bg-white text-zinc-950"
                        : "bg-white/10 text-zinc-300 hover:bg-white/20"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Color Lab (Site-Wide Mood Switcher) */}
      <section className="mt-20 rounded-[2rem] border border-black/10 bg-white/90 p-8 shadow-sm sm:p-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              <Palette className="h-4 w-4" /> Interactive Palette Tool
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
              Color Lab
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600 sm:text-base">
              Pick a mood below and watch the entire site&apos;s palette and 3D
              hummingbird transform, along with a suggested brand palette.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {MOOD_PALETTES.map((m) => {
            const active = mood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id)}
                className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white shadow-md"
                    : "border-black/10 bg-zinc-50 text-zinc-900 hover:bg-zinc-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{m.name}</span>
                  {active && <Check className="h-4 w-4" />}
                </div>
                <div className="mt-4 flex gap-1.5">
                  {m.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-4 w-4 rounded-full border border-black/10"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-7 rounded-2xl bg-zinc-100 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Suggested Brand Palette — {activeMoodObj.name}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-800">
                {activeMoodObj.vibe} · Best for: {activeMoodObj.recommendedFor}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeMoodObj.swatches.map((hex) => (
                <div
                  key={hex}
                  className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-mono font-semibold text-zinc-800 shadow-xs"
                >
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: hex }}
                  />
                  {hex}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D: Case Studies Coming Soon */}
      <section className="mt-16 rounded-[2rem] bg-[#16161a] p-10 text-center text-white sm:p-14">
        <Sparkles className="mx-auto h-7 w-7 text-zinc-300" />
        <h2 className="mt-4 text-3xl font-black tracking-tight">
          Case Studies Coming Soon
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-zinc-300">
          We&apos;re currently crafting our first client stories. Want your
          brand to be one of them?
        </p>
        <Link
          href="/contact/"
          className="chroma-gradient-bg mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition-transform hover:scale-105"
        >
          Be Our Next Story <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
