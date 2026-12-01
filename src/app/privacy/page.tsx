import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Chromafolks & Co.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-24 sm:px-10">
      <h1 className="text-4xl font-black tracking-tight text-zinc-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Last updated: 2026</p>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
        <p>
          Chromafolks &amp; Co respects your privacy. Any information you submit
          through our project inquiry form or newsletter subscription (such as
          your name, email address, company name, and project details) is used
          solely to respond to your inquiry or share studio updates you opted
          into.
        </p>
        <p>
          We do not sell, rent, or trade your personal information to third
          parties. Theme mood and motion preferences are stored locally in your
          browser&apos;s localStorage.
        </p>
        <p>
          If you have any questions or wish to remove your data, please contact
          us at chromafolks@gmail.com.
        </p>
      </div>
    </div>
  );
}
