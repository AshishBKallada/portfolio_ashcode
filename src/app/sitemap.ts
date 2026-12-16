import type { MetadataRoute } from "next";
import { slugOf } from "@/content/details";
import { projects, siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/skills", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const work = projects.map((p) => ({
    url: `${siteUrl}/projects/${slugOf(p.title)}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [`${siteUrl}${p.image}`],
  }));
  return [...pages, ...work];
}
