import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutHummingbird from "@/components/AboutHummingbird";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the folks behind the color. Chromafolks & Co is a creative studio built on curiosity, craft, and collaboration.",
};

const VALUES = [
  {
    title: "Craft first.",
    desc: "Details are not optional.",
  },
  {
    title: "Curiosity always.",
    desc: "We ask better questions to find better answers.",
  },
  {
    title: "Color with meaning.",
    desc: "Boldness has a reason behind it.",
  },
  {
    title: "Collaboration over ego.",
    desc: "The best idea wins, wherever it comes from.",
  },
  {
    title: "Clarity in everything.",
    desc: "In design, in communication, in delivery.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10">
      {/* Hero */}
      <section className="max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          About Us
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          Meet the folks behind the color.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          We&apos;re a creative studio built on curiosity, craft, and
          collaboration.
        </p>
      </section>

      {/* Our Story */}
      <section className="mt-14 rounded-[2rem] border border-black/8 bg-white/85 p-8 dark:border-white/10 dark:bg-zinc-900/75 sm:p-12">
        <h2 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
          Our Story
        </h2>
        <div className="mt-5 grid gap-6 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 md:grid-cols-2">
          <p>
            Chromafolks &amp; Co began with a simple belief: creativity works
            best when it&apos;s not boxed into departments. Too often, a
            brand&apos;s logo comes from one place, its website from another,
            its packaging from a third, and the result feels disconnected.
          </p>
          <p>
            We set out to change that. We built a studio where brand designers,
            3D artists, developers, and marketers work side by side. The same
            people who shape your identity also build your website, model your
            product in 3D, and design your campaign. The result is work that
            feels cohesive from the first impression to the last.
          </p>
        </div>
      </section>

      {/* Meaning Behind Our Name */}
      <section className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-black/8 bg-white/85 p-7">
          <span className="chroma-gradient-text text-sm font-black uppercase tracking-widest">
            Chroma
          </span>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Color — the spark that makes design feel alive.
          </p>
        </div>
        <div className="rounded-3xl border border-black/8 bg-white/85 p-7">
          <span className="text-sm font-black uppercase tracking-widest text-zinc-900">
            Folks
          </span>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            The people: real, approachable, collaborative humans.
          </p>
        </div>
        <div className="rounded-3xl border border-black/8 bg-white/85 p-7">
          <span className="text-sm font-black uppercase tracking-widest text-zinc-900">
            &amp; Co
          </span>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Our promise to work with you as partners, not just vendors.
          </p>
        </div>
      </section>

      {/* The Hummingbird + 3D Interactive */}
      <section
        className="mt-12 grid items-center gap-8 rounded-[2rem] border border-black/8 p-8 sm:p-12 lg:grid-cols-2"
        style={{ background: "var(--orb-gradient)" }}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-600">
            Our Emblem
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-zinc-950">
            The Hummingbird
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-800">
            Our logo is a hummingbird for a reason. It is small but mighty, fast
            but precise, and it moves between flowers, carrying life from one to
            the next. We do the same with ideas. We carry insights from branding
            into 3D, from print into digital, from strategy into execution. Our
            work cross-pollinates.
          </p>
        </div>
        <AboutHummingbird />
      </section>

      {/* Our Values */}
      <section className="mt-16">
        <h2 className="text-3xl font-black tracking-tight text-zinc-900">
          Our Values
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-black/8 bg-white/85 p-5"
            >
              <h3 className="font-bold text-zinc-900">{v.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision, What We Believe */}
      <section className="mt-14 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl bg-[#16161a] p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Mission
          </p>
          <p className="mt-3 text-base leading-relaxed text-zinc-200">
            To help brands express who they are through design that is
            beautiful, intelligent, and unforgettable.
          </p>
        </div>
        <div className="rounded-3xl bg-[#16161a] p-7 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Vision
          </p>
          <p className="mt-3 text-base leading-relaxed text-zinc-200">
            To be the creative partner brands trust to turn bold ideas into
            real, lasting experiences, in two dimensions and three.
          </p>
        </div>
        <div className="rounded-3xl border border-black/8 bg-white/90 p-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            What We Believe
          </p>
          <p className="mt-3 text-base leading-relaxed text-zinc-700">
            Design isn&apos;t decoration. It&apos;s communication, emotion, and
            strategy made visible. When a brand looks right, feels right, and
            works right, people notice, and they remember.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-16 rounded-[2rem] bg-[#16161a] p-10 text-center text-white sm:p-14">
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
          Let&apos;s build something together.
        </h2>
        <Link
          href="/contact/"
          className="chroma-gradient-bg mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition-transform hover:scale-105"
        >
          Start a Conversation <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
