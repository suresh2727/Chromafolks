"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Sparkles,
} from "lucide-react";
import HeroVideoStage from "@/components/HeroVideoStage";
import ServiceCard3D from "@/components/ServiceCard3D";
import {
  HOME_SERVICES_RING,
  OUR_PROMISE,
  PROCESS_STAGES,
  WHO_WE_CREATE_FOR,
  WHY_CHROMAFOLKS,
} from "@/data/site-content";

export default function HomeClient() {
  const [processProgress, setProcessProgress] = useState(0);
  const processRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (processRef.current) {
        const rect = processRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = (vh - rect.top) / (vh + rect.height * 0.6);
        setProcessProgress(Math.max(0, Math.min(1, p)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeStageIndex = Math.min(
    PROCESS_STAGES.length - 1,
    Math.floor(processProgress * PROCESS_STAGES.length)
  );

  return (
    <div className="relative">
      {/* SECTION 1: HERO (Strictly matching reference video) */}
      <HeroVideoStage />

      {/* SECTION 2: INTRO STATEMENT */}
      <section
        id="intro"
        className="mx-auto max-w-6xl px-6 py-20 sm:px-10"
      >
        <div className="rounded-[2rem] border border-black/8 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/75 sm:p-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            The Studio
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            We&apos;re a studio of makers, thinkers, and colorful troublemakers.
          </h2>
          <div className="mt-6 grid gap-6 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 md:grid-cols-2">
            <p>
              Great brands aren&apos;t built by templates. They&apos;re built by
              people who care about every curve, every pixel, and every detail. At
              Chromafolks &amp; Co, we bring together designers, 3D artists,
              developers, and strategists under one roof. Your idea doesn&apos;t
              get passed between five vendors. It gets shaped by one team that
              understands the whole picture.
            </p>
            <p>
              From the first logo sketch to the final launch, we design
              experiences that look stunning, work flawlessly, and feel
              unmistakably yours.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WE DO (6 Floating 3D Flip Cards) */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              What We Do
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              One studio. Every creative discipline.
            </h2>
          </div>
          <Link
            href="/services/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            View all 10 service categories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICES_RING.map((service, idx) => (
            <ServiceCard3D key={service.id} service={service} index={idx} />
          ))}
        </div>
      </section>

      {/* SECTION 4: WHY CHROMAFOLKS */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Why Chromafolks
        </p>
        <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Why brands choose to fly with us.
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHROMAFOLKS.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-3xl border border-black/8 bg-white/85 p-6 transition-transform duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-zinc-900/75"
            >
              <span className="chroma-gradient-text text-xs font-black tracking-widest">
                0{idx + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: HOW WE WORK PREVIEW (Scroll-driven Hummingbird Path) */}
      <section
        ref={processRef}
        className="mx-auto max-w-6xl px-6 py-20 sm:px-10"
      >
        <div className="rounded-[2rem] bg-[#16161a] p-8 text-white sm:p-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                How We Work
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                From spark to launch, in five clear steps.
              </h2>
            </div>
            <Link
              href="/process/"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-950 transition-transform hover:scale-105"
            >
              See Our Full Process <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Flight Track */}
          <div className="relative mt-12">
            <div className="hidden h-1 w-full rounded-full bg-white/15 md:block">
              <div
                className="chroma-gradient-bg h-full rounded-full transition-all duration-150"
                style={{ width: `${Math.max(8, processProgress * 100)}%` }}
              />
            </div>

            {/* Flying Mini Hummingbird Marker */}
            <div
              className="pointer-events-none absolute -top-6 hidden -translate-x-1/2 transition-all duration-150 md:block"
              style={{ left: `${Math.min(96, Math.max(4, processProgress * 100))}%` }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-2 shadow-lg">
                <img
                  src="/brand/hummingbird.svg"
                  alt=""
                  className="h-full w-auto"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {PROCESS_STAGES.map((stage, idx) => {
                const active = idx <= activeStageIndex;
                return (
                  <div
                    key={stage.step}
                    className={`rounded-2xl border p-4 transition-all ${
                      active
                        ? "border-white/30 bg-white/10"
                        : "border-white/10 bg-white/5 opacity-75"
                    }`}
                  >
                    <span className="text-xs font-bold text-zinc-400">
                      {stage.step}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {stage.name}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: STUDIO LAB TEASER */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div
          className="relative overflow-hidden rounded-[2rem] border border-black/10 p-8 dark:border-white/10 sm:p-14"
          style={{ background: "var(--orb-gradient)" }}
        >
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950">
              <FlaskConical className="h-3.5 w-3.5" /> Studio Lab
            </span>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Step inside the Lab.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
              Our Studio Lab is where we experiment, explore, and push ideas
              further. Play with interactive concepts, 3D explorations, and
              design ideas as we build and grow our body of work. Full client
              case studies are on the way.
            </p>
            <Link
              href="/lab/"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-transform hover:scale-105 dark:bg-white dark:text-zinc-950"
            >
              Enter the Lab <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 & 8: WHO WE CREATE FOR + OUR PROMISE */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-black/8 bg-white/85 p-8 dark:border-white/10 dark:bg-zinc-900/75 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Who We Create For
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              Built for brands at every stage.
            </h2>
            <ul className="mt-6 space-y-3.5">
              {WHO_WE_CREATE_FOR.map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-700 dark:text-zinc-300">
                  <Sparkles className="mt-1 h-4 w-4 shrink-0 text-zinc-900 dark:text-zinc-200" />
                  <span className="text-sm leading-relaxed sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-black/8 bg-white/85 p-8 dark:border-white/10 dark:bg-zinc-900/75 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Our Promise
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              Our promise to every client.
            </h2>
            <ul className="mt-6 space-y-3.5">
              {OUR_PROMISE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-700 dark:text-zinc-300">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm leading-relaxed sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <section className="mx-auto max-w-6xl px-6 pt-8 pb-24 sm:px-10">
        <div className="rounded-[2.25rem] bg-[#16161a] px-8 py-14 text-center text-white sm:px-14 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight sm:text-5xl">
            Ready to give your brand wings?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
            Tell us about your idea, your challenge, or your wildest creative
            vision. We&apos;ll get back within 24 hours with thoughts, questions,
            and a clear next step.
          </p>
          <Link
            href="/contact/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-zinc-200"
          >
            Let&apos;s Create Something Remarkable
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
