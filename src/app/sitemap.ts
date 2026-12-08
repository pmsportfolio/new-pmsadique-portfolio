import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/blog", "/contact", "/about", "/portfolio"];
  const lastModified = new Date();

  return routes.map((route, index) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.85,
  }));
}
