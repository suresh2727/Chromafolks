import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PRICING_MODELS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Engagement & Pricing",
  description:
    "Flexible ways to work with Chromafolks & Co: project-based engagements, monthly creative partnerships, and custom launch packages.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10">
      <section className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Engagement &amp; Pricing
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          Flexible ways to work together.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          Every project is unique, so we shape our engagements around your needs
          and budget.
        </p>
      </section>

      <section className="mt-14 grid gap-6 lg:grid-cols-3">
        {PRICING_MODELS.map((model, idx) => (
          <div
            key={model.title}
            className={`flex flex-col justify-between rounded-[2rem] p-8 ${
              idx === 1
                ? "bg-[#16161a] text-white shadow-xl"
                : "border border-black/8 bg-white/90 text-zinc-900 shadow-sm"
            }`}
          >
            <div>
              <span
                className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  idx === 1
                    ? "chroma-gradient-bg text-zinc-950"
                    : "bg-zinc-100 text-zinc-700"
                }`}
              >
                {model.badge}
              </span>
              <h2 className="mt-5 text-2xl font-black tracking-tight">
                {model.title}
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  idx === 1 ? "text-zinc-300" : "text-zinc-600"
                }`}
              >
                {model.description}
              </p>

              <ul className="mt-6 space-y-3">
                {model.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        idx === 1 ? "text-emerald-400" : "text-emerald-600"
                      }`}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/contact/"
              className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-transform hover:scale-[1.02] ${
                idx === 1
                  ? "bg-white text-zinc-950"
                  : "bg-zinc-950 text-white"
              }`}
            >
              Request a Quote <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </section>

      <section className="mt-14 rounded-[2rem] border border-black/8 bg-white/85 p-8 sm:p-12">
        <h2 className="text-2xl font-black tracking-tight text-zinc-900">
          How Pricing Works
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600">
          We provide transparent quotes after understanding your scope. No
          hidden fees and no surprise add-ons.
        </p>
        <Link
          href="/contact/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-transform hover:scale-105"
        >
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
