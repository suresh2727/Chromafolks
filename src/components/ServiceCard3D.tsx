"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  Globe,
  Layers,
  Megaphone,
  Package,
  Sparkles,
} from "lucide-react";
import type { ServiceCategory } from "@/data/site-content";
import { useThemeMood } from "@/context/ThemeMoodContext";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Globe,
  Package,
  Box,
  Megaphone,
  Layers,
};

export default function ServiceCard3D({
  service,
  index,
}: {
  service: ServiceCategory;
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { reduceMotion } = useThemeMood();
  const Icon = ICON_MAP[service.iconName] || Sparkles;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setFlipped(false);
  };

  return (
    <div
      className="perspective-1200 group h-64 w-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !reduceMotion && setFlipped(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="preserve-3d relative h-full w-full transition-transform duration-500 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${
            flipped ? 180 + tilt.ry : tilt.ry
          }deg)`,
        }}
      >
        {/* Front Face */}
        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-black/10 bg-white/85 p-6 shadow-[0_12px_36px_rgba(0,0,0,0.05)] backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/85">
          <div className="flex items-center justify-between">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm"
              style={{ backgroundColor: service.accentHex }}
            >
              <Icon className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold tracking-widest text-zinc-400">
              0{index + 1}
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
              {service.title}
            </h3>
            <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-zinc-400">
              Hover to flip · Click to explore
            </p>
          </div>
        </div>

        {/* Back Face (Reveals short description & link) */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl bg-[#16161a] p-6 text-white shadow-[0_20px_44px_rgba(0,0,0,0.18)]">
          <div>
            <span
              className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white"
              style={{ backgroundColor: service.accentHex }}
            >
              {service.shortTitle}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-zinc-200">
              {service.cardSummary}
            </p>
          </div>

          <Link
            href={`/services/#${service.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline"
          >
            Explore {service.shortTitle}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
