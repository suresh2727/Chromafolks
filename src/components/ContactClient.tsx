"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE_META } from "@/data/site-content";

const HummingbirdCanvas = dynamic(
  () => import("@/components/three/HummingbirdCanvas"),
  { ssr: false }
);

const SERVICE_CHIPS = [
  "Brand & Identity",
  "Web Design & Dev",
  "App Development",
  "Product Design",
  "Package Design",
  "3D Design Studio",
  "Social Media",
  "Advertising & Marketing",
  "Print & Outdoor",
  "Custom 2D / 3D",
];

export default function ContactClient() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [gmailUrl, setGmailUrl] = useState<string>("");

  const toggleService = (chip: string) => {
    setSelectedServices((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const fullName = String(formData.get("fullName") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "Not provided");
    const company = String(formData.get("company") || "Not provided");
    const details = String(formData.get("details") || "");
    const services = selectedServices.length
      ? selectedServices.join(", ")
      : "General Inquiry";

    const subject = `New Project Inquiry from ${fullName}${
      company !== "Not provided" ? ` (${company})` : ""
    }`;
    const body = [
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Company / Brand: ${company}`,
      `Services: ${services}`,
      fileName ? `Attachment Note: ${fileName}` : "",
      "",
      "Project Details:",
      details,
    ]
      .filter(Boolean)
      .join("\n");

    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      SITE_META.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setGmailUrl(composeUrl);
    setSubmitted(true);

    // Open Gmail compose in a new tab (or fallback to mailto)
    const opened = window.open(composeUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 pt-36 pb-24 sm:px-10">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Contact / Start a Project
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            Let&apos;s make something remarkable.
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            Share your idea. We&apos;ll bring the color.
          </p>
        </div>
        <div className="h-56 w-full lg:col-span-5">
          <HummingbirdCanvas
            variant="contact"
            launched={submitted}
            className="h-full w-full"
          />
        </div>
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Glowing Contact Form */}
        <div className="relative rounded-[2rem] border border-black/10 bg-white/90 p-7 shadow-[0_20px_60px_rgba(116,169,240,0.18)] backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/85 sm:p-10 lg:col-span-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#18181c] text-white shadow-lg dark:bg-white dark:text-zinc-950">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-6 text-2xl font-black text-zinc-900 dark:text-white sm:text-3xl">
                Thank you! Your message is on its way.
              </h2>
              <p className="mt-3 max-w-md text-zinc-600 dark:text-zinc-300">
                Expect a reply within 24 hours at{" "}
                <span className="font-semibold">{SITE_META.email}</span>.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {gmailUrl && (
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#18181c] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                  >
                    Open in Gmail
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedServices([]);
                    setFileName("");
                  }}
                  className="rounded-full border border-black/15 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-800 hover:bg-zinc-100 dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                  >
                    Full name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-xl border border-black/10 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-xl border border-black/10 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="mt-2 w-full rounded-xl border border-black/10 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                  >
                    Company / brand name
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your Brand"
                    className="mt-2 w-full rounded-xl border border-black/10 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Multi-select Service Chips */}
              <div>
                <p className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Service(s) interested in
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SERVICE_CHIPS.map((chip) => {
                    const active = selectedServices.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleService(chip)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "bg-zinc-950 text-white shadow-xs"
                            : "border border-black/10 bg-zinc-50 text-zinc-700 hover:bg-zinc-100"
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                >
                  Tell us about your project *
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  placeholder="Share your goals, vision, links, or anything else helpful..."
                  className="mt-2 w-full rounded-xl border border-black/10 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="briefFile"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                >
                  File upload (optional)
                </label>
                <input
                  id="briefFile"
                  type="file"
                  onChange={(e) =>
                    setFileName(e.target.files?.[0]?.name || "")
                  }
                  className="mt-2 block w-full text-xs text-zinc-500 file:mr-4 file:rounded-full file:border-0 file:bg-zinc-900 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-zinc-800"
                />
                {fileName && (
                  <p className="mt-1.5 text-xs text-zinc-500">
                    Attached: {fileName}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#18181c] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-99 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto"
              >
                Send It Off <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        {/* Direct Contact Details */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-[2rem] bg-[#16161a] p-7 text-white">
            <h2 className="text-lg font-bold">Direct Contact</h2>
            <ul className="mt-5 space-y-4 text-sm text-zinc-300">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                <div>
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="hover:text-white"
                  >
                    {SITE_META.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                <div>
                  <p className="text-xs text-zinc-500">Phone / WhatsApp</p>
                  <span>{SITE_META.phone}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                <div>
                  <p className="text-xs text-zinc-500">Location</p>
                  <span>{SITE_META.location}</span>
                </div>
              </li>
            </ul>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Socials
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {["Instagram", "Behance", "LinkedIn"].map((s) => (
                  <a
                    key={s}
                    href={`https://${s.toLowerCase()}.com`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/15 px-3 py-1.5 text-zinc-300 hover:bg-white/10 hover:text-white"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
