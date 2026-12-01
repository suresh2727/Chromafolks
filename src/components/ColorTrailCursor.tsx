"use client";

import React, { useEffect, useRef } from "react";
import { useThemeMood } from "@/context/ThemeMoodContext";

export default function ColorTrailCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useThemeMood();

  useEffect(() => {
    if (reduceMotion) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let frameId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.opacity = "1";
    };

    const onLeave = () => {
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    const loop = () => {
      frameId = requestAnimationFrame(loop);
      curX += (mouseX - curX) * 0.16;
      curY += (mouseY - curY) * 0.16;
      dot.style.transform = `translate3d(${curX - 18}px, ${curY - 18}px, 0)`;
    };
    loop();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="chroma-gradient-bg pointer-events-none fixed top-0 left-0 z-50 hidden h-9 w-9 rounded-full opacity-0 blur-md transition-opacity duration-300 lg:block"
      style={{ mixBlendMode: "multiply" }}
    />
  );
}
