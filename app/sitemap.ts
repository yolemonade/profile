export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/resume", "/contact"].map((p) => ({ url: `${site.url}${p}` }));
  const details = projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` }));
  return [...pages, ...details];
}
