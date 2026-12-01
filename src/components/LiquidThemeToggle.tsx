"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useThemeMood } from "@/context/ThemeMoodContext";

export default function LiquidThemeToggle() {
  const { theme, toggleTheme } = useThemeMood();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className="group relative inline-flex h-9 w-[76px] shrink-0 cursor-pointer items-center justify-between overflow-hidden rounded-full border border-black/15 bg-gradient-to-b from-amber-50/80 to-white/60 px-2.5 shadow-[inset_0_1px_4px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-500 dark:border-white/20 dark:bg-gradient-to-b dark:from-slate-900/90 dark:to-zinc-900/80 dark:shadow-[inset_0_1px_6px_rgba(255,255,255,0.12)]"
    >
      {/* Subtle twinkling stars in dark mode */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-2 h-1 w-1 rounded-full bg-white transition-all duration-500 ${
          isDark ? "scale-100 opacity-80" : "scale-0 opacity-0"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-5 bottom-2 h-0.5 w-0.5 rounded-full bg-white/80 transition-all duration-500 delay-75 ${
          isDark ? "scale-100 opacity-75" : "scale-0 opacity-0"
        }`}
      />

      {/* Left track icon: Moon */}
      <Moon
        className={`relative z-10 h-3.5 w-3.5 transition-all duration-500 ${
          isDark
            ? "scale-100 rotate-0 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]"
            : "scale-75 -rotate-45 text-zinc-500/60"
        }`}
      />

      {/* Right track icon: Sun */}
      <Sun
        className={`relative z-10 h-3.5 w-3.5 transition-all duration-500 ${
          !isDark
            ? "scale-100 rotate-0 text-amber-500 drop-shadow-[0_0_6px_rgba(245,158,11,0.5)]"
            : "scale-75 rotate-90 text-zinc-400/50"
        }`}
      />

      {/* Refractive Liquid-Glass Morphing Sun-to-Moon Thumb */}
      <span
        aria-hidden="true"
        className={`liquid-glass-thumb pointer-events-none absolute top-1/2 left-1 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] dark:border-white/35 ${
          isDark ? "translate-x-0" : "translate-x-[38px]"
        }`}
      >
        {/* Morphing Sun <-> Moon core inside thumb */}
        <Sun
          className={`absolute h-3.5 w-3.5 text-amber-500 transition-all duration-500 ${
            isDark
              ? "scale-0 rotate-180 opacity-0"
              : "scale-100 rotate-0 opacity-100"
          }`}
        />
        <Moon
          className={`absolute h-3.5 w-3.5 text-white transition-all duration-500 ${
            isDark
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 -rotate-180 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}
