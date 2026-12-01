import type { MetadataRoute } from "next";
import { SITE_META } from "@/data/site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about/",
    "/services/",
    "/process/",
    "/lab/",
    "/pricing/",
    "/faq/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];

  return routes.map((route) => ({
    url: `${SITE_META.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
