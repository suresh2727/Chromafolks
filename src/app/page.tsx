import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { SITE_META } from "@/data/site-content";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
};

export default function HomePage() {
  return <HomeClient />;
}
