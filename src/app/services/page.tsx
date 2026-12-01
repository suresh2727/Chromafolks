import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  ALL_SERVICES_DETAILED,
  HOME_SERVICES_RING,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Everything your brand needs to take flight. Brand & identity, web & app development, product & package design, 3D design studio, social media, advertising, and print.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10">
      {/* Hero */}
      <section className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          Our Services
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          Everything your brand needs to take flight.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          From brand strategy to 3D worlds, from web to billboards, we design
          and build across every creative discipline.
        </p>
      </section>

      {/* Interactive Category Panels (scrolls to detailed sections) */}
      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_SERVICES_RING.map((cat) => (
          <a
            key={cat.id}
            href={`#${cat.id}`}
            className="group rounded-3xl border border-black/8 bg-white/85 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/75"
          >
            <span
              className="inline-block h-2.5 w-8 rounded-full transition-all group-hover:w-14"
              style={{ backgroundColor: cat.accentHex }}
            />
            <h2 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">
              {cat.title}
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300">{cat.cardSummary}</p>
          </a>
        ))}
      </section>

      {/* Detailed Service Sections (5.1 to 5.10) */}
      <div className="mt-20 space-y-10">
        {ALL_SERVICES_DETAILED.map((service, idx) => (
          <section
            key={service.id}
            id={service.id}
            className="scroll-mt-24 rounded-[2rem] border border-black/8 bg-white/90 p-8 shadow-sm sm:p-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span
                className="rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white"
                style={{ backgroundColor: service.accentHex }}
              >
                0{idx + 1} · {service.title}
              </span>
              <Link
                href={`/contact/?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-900 hover:underline"
              >
                Start a {service.shortTitle} Project{" "}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <h2 className="mt-5 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
              {service.heading}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-zinc-600">
              {service.intro}
            </p>

            {service.subDisciplines && (
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {service.subDisciplines.map((sub) => (
                  <div
                    key={sub.name}
                    className="rounded-2xl bg-zinc-50 p-5 border border-black/5"
                  >
                    <h3 className="font-bold text-zinc-900">{sub.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {sub.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                What&apos;s Included
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: service.accentHex }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {(service.whyItMatters ||
              service.deliverables ||
              service.specialFocus) && (
              <div className="mt-7 grid gap-4 rounded-2xl bg-zinc-950 p-6 text-sm text-zinc-200 sm:grid-cols-2">
                {service.whyItMatters && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Why It Matters
                    </p>
                    <p className="mt-1.5 leading-relaxed">
                      {service.whyItMatters}
                    </p>
                  </div>
                )}
                {service.deliverables && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Deliverables
                    </p>
                    <p className="mt-1.5 leading-relaxed">
                      {service.deliverables}
                    </p>
                  </div>
                )}
                {service.specialFocus && (
                  <div className="sm:col-span-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Special Focus
                    </p>
                    <p className="mt-1.5 leading-relaxed">
                      {service.specialFocus}
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="mt-16 rounded-[2rem] bg-[#16161a] p-10 text-center text-white sm:p-14">
        <h2 className="text-3xl font-black tracking-tight">
          Have something unique in mind?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-zinc-300">
          If it&apos;s creative, visual, or digital, chances are we can build
          it. Tell us what you need.
        </p>
        <Link
          href="/contact/"
          className="chroma-gradient-bg mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition-transform hover:scale-105"
        >
          Tell Us Your Idea <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
