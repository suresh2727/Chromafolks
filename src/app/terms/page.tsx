import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Chromafolks & Co.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-24 sm:px-10">
      <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Last updated: 2026</p>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
        <p>
          Welcome to Chromafolks &amp; Co. By accessing this website, you agree
          to use it for lawful purposes and in a way that does not infringe on
          the rights of others.
        </p>
        <p>
          All original branding, 3D explorations, copy, and studio concepts
          displayed on this site are the intellectual property of Chromafolks
          &amp; Co unless otherwise noted. Client project ownership, revision
          rounds, and deliverables are governed by each project&apos;s signed
          proposal and agreement.
        </p>
        <p>
          For inquiries regarding these terms, contact chromafolks@gmail.com.
        </p>
      </div>
    </div>
  );
}
