import type { MetadataRoute } from "next";
import { getCmsState } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cms = await getCmsState();
  const baseUrl = cms.siteInfo.siteUrl.replace(/\/$/, "");
  const lastModified = new Date(cms.updatedAt || Date.now());

  const mainRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const publishedBlogs: MetadataRoute.Sitemap = cms.blogPosts
    .filter((post) => post.status === "published")
    .map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.datePublished || Date.now()),
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  return [...mainRoutes, ...publishedBlogs];
}
