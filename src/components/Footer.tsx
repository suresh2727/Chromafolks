"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE_META } from "@/data/site-content";
import { useThemeMood } from "@/context/ThemeMoodContext";

export default function Footer() {
  const { reduceMotion, setReduceMotion } = useThemeMood();

  return (
    <footer className="border-t border-black/10 bg-[#141418] text-zinc-200 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
                <img
                  src="/brand/hummingbird.svg"
                  alt="Chromafolks Hummingbird"
                  className="h-full w-auto"
                />
              </div>
              <div>
                <p className="text-base font-bold tracking-tight text-white">
                  {SITE_META.name}
                </p>
                <p className="text-xs text-zinc-400">{SITE_META.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              {SITE_META.description}
            </p>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/about/" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/process/" className="hover:text-white transition-colors">
                    Process
                  </Link>
                </li>
                <li>
                  <Link href="/contact/" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/services/#brand-identity"
                    className="hover:text-white transition-colors"
                  >
                    Brand
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/#web-app"
                    className="hover:text-white transition-colors"
                  >
                    Web & App
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/#product-design"
                    className="hover:text-white transition-colors"
                  >
                    Product & Package
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/#3d-studio"
                    className="hover:text-white transition-colors"
                  >
                    3D Studio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/#social-media"
                    className="hover:text-white transition-colors"
                  >
                    Social & Marketing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/#print-outdoor"
                    className="hover:text-white transition-colors"
                  >
                    Print
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_META.email}
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://behance.net"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Behance
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/privacy/" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms/" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/faq/" className="hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>© 2026 Chromafolks & Co. All rights reserved.</p>
          <button
            type="button"
            onClick={() => setReduceMotion(!reduceMotion)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-zinc-300 transition-colors hover:bg-white/10"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {reduceMotion ? "Motion: Reduced (Enable)" : "Reduce Motion"}
          </button>
        </div>
      </div>
    </footer>
  );
}
