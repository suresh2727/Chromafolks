"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PROCESS_STAGES } from "@/data/site-content";

const PRINCIPLES = [
  "Weekly updates and clear communication",
  "Defined revision rounds",
  "Organized, well-labeled deliverables",
  "Your files, your ownership",
];

export default function ProcessClient() {
  const pathRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!pathRef.current) return;
      const rect = pathRef.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.65 - rect.top) / Math.max(rect.height, 1);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10">
      {/* Hero */}
      <section className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Our Process
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          How great ideas take flight.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          A clear, collaborative process so you always know where we are and
          what&apos;s next.
        </p>
      </section>

      {/* Scroll-Driven Hummingbird Flight Path */}
      <section ref={pathRef} className="relative mt-16 pl-8 sm:pl-14">
        {/* Vertical Track */}
        <div className="absolute top-0 bottom-0 left-3 w-1 rounded-full bg-zinc-200 sm:left-6">
          <div
            className="chroma-gradient-bg w-full rounded-full transition-all duration-150"
            style={{ height: `${Math.max(6, progress * 100)}%` }}
          />
        </div>

        {/* Flying Hummingbird Node */}
        <div
          className="pointer-events-none sticky top-36 z-20 -ml-10 mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white p-2 shadow-lg sm:-ml-13"
          aria-hidden="true"
        >
          <img
            src="/brand/hummingbird.svg"
            alt=""
            className="h-full w-auto"
          />
        </div>

        <div className="space-y-8">
          {PROCESS_STAGES.map((stage, idx) => {
            const threshold = idx / PROCESS_STAGES.length;
            const unlocked = progress >= threshold - 0.08;
            return (
              <div
                key={stage.step}
                className={`rounded-[2rem] border p-7 transition-all duration-500 sm:p-10 ${
                  unlocked
                    ? "border-black/10 bg-white shadow-sm opacity-100 translate-y-0"
                    : "border-black/5 bg-white/60 opacity-75 translate-y-1"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="chroma-gradient-text text-xs font-black uppercase tracking-[0.2em]">
                    Stage {stage.step}
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
                  {stage.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-600">
                  {stage.summary}
                </p>
                <p className="mt-5 inline-block rounded-full bg-zinc-100 px-4 py-1.5 text-xs font-semibold text-zinc-800">
                  {stage.deliverable}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Working Principles */}
      <section className="mt-20 rounded-[2rem] bg-[#16161a] p-8 text-white sm:p-12">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
          Our Working Principles
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div
              key={p}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
              <span className="text-sm font-medium text-zinc-100 sm:text-base">
                {p}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/contact/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-zinc-200"
          >
            Start Your Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
