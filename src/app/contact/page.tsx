import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Chromafolks & Co. Share your idea and we'll get back within 24 hours with thoughts, questions, and a clear next step.",
};

export default function ContactPage() {
  return <ContactClient />;
}
