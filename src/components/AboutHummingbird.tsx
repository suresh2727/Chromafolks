"use client";

import dynamic from "next/dynamic";

const HummingbirdCanvas = dynamic(
  () => import("@/components/three/HummingbirdCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 items-center justify-center">
        <img
          src="/brand/hummingbird.svg"
          alt="Chromafolks Hummingbird"
          className="h-32 w-auto opacity-30"
        />
      </div>
    ),
  }
);

export default function AboutHummingbird() {
  return (
    <div className="relative h-72 w-full sm:h-80">
      <HummingbirdCanvas variant="inline" className="h-full w-full" />
    </div>
  );
}
