import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <img
        src="/brand/hummingbird.svg"
        alt="Chromafolks Hummingbird"
        className="h-24 w-auto opacity-80"
      />
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-4xl font-black tracking-tight text-zinc-900 sm:text-5xl">
        This page flew away.
      </h1>
      <p className="mt-3 max-w-md text-zinc-600">
        The page you&apos;re looking for doesn&apos;t exist or has moved to a
        new nest.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-transform hover:scale-105"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Home
      </Link>
    </div>
  );
}
