"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site-content";
import LiquidThemeToggle from "@/components/LiquidThemeToggle";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-40 pt-4 sm:pt-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          {/* Left: Company Logo + Name */}
          <Link
            href="/"
            className="pointer-events-auto inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white/55 px-3.5 py-2 backdrop-blur-xl ring-1 ring-black/6 transition-opacity hover:opacity-85 dark:bg-white/8 dark:ring-white/10"
            aria-label="Chromafolks & Co Home"
          >
            <img
              src="/brand/hummingbird.svg"
              alt="Chromafolks & Co"
              className="h-5 w-auto dark:invert"
            />
            <span className="hidden h-4 w-px bg-zinc-400/60 dark:bg-zinc-600 sm:inline-block" />
            <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-zinc-900 dark:text-white">
              CHROMAFOLKS &amp; CO
            </span>
          </Link>

          {/* Center: Single-Line Floating Glass Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="pointer-events-auto hidden items-center gap-1 rounded-full bg-white/60 px-2 py-1.5 shadow-sm ring-1 ring-black/8 backdrop-blur-xl dark:bg-white/10 dark:ring-white/12 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] transition-all duration-200 ${
                    active
                      ? "bg-[#18181c] text-white shadow-xs dark:bg-white dark:text-zinc-950"
                      : "text-zinc-700 hover:bg-black/5 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Start a project + Theme Toggle (+ Mobile Menu Button) */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-2.5">
            <Link
              href="/contact/"
              className="hidden items-center gap-1.5 rounded-full bg-[#18181c] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:inline-flex"
            >
              Start a project <span aria-hidden="true">&raquo;</span>
            </Link>
            <LiquidThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-white shadow-md dark:bg-white dark:text-zinc-950 lg:hidden"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-center bg-zinc-950/95 px-8 pt-20 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-5 py-3 text-base font-bold tracking-wider transition-colors ${
                    active
                      ? "bg-white text-zinc-950"
                      : "text-zinc-200 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact/"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-zinc-950"
            >
              Start a project <span aria-hidden="true">&raquo;</span>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
