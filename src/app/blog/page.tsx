import type { Metadata } from "next";
import { BlogSection } from "@/components/BlogSection";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles and insights on SEO, Meta Ads, graphic design, and Next.js web development by ${siteConfig.fullName}.`,
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return <BlogSection />;
}
