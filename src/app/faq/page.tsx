import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQ_ITEMS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Chromafolks & Co services, timelines, ownership, revisions, 3D web design, and getting started.",
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-24 sm:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
          FAQ
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          Questions, answered.
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
          Everything you need to know about working with Chromafolks &amp; Co.
        </p>
      </section>

      <section className="mt-12">
        <FaqAccordion />
      </section>

      <section className="mt-14 rounded-[2rem] bg-[#16161a] p-8 text-center text-white sm:p-12">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
          Still have a question?
        </h2>
        <p className="mt-2 text-sm text-zinc-300 sm:text-base">
          Reach out directly and we&apos;ll get back within 24 hours.
        </p>
        <Link
          href="/contact/"
          className="chroma-gradient-bg mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-zinc-950 transition-transform hover:scale-105"
        >
          Contact Us <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
