import type { Metadata } from "next";
import { BlogSection } from "@/components/BlogSection";
import { blogPosts, siteConfig } from "@/data/portfolio";

const BLOG_TITLE =
  "Digital Marketing & SEO Insights Blog | Muhammed Sadique";
const BLOG_DESCRIPTION =
  "Explore practical guides on technical SEO, local search in Kerala, Meta Ads creative strategy, Next.js development, and branding by Muhammed Sadique.";

export const metadata: Metadata = {
  title: BLOG_TITLE,
  description: BLOG_DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.siteUrl}/blog`,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/blog`,
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Digital Marketing & SEO Insights Blog | Muhammed Sadique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function BlogPage() {
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    url: `${siteConfig.siteUrl}/blog`,
    author: {
      "@type": "Person",
      name: siteConfig.fullName,
      url: siteConfig.siteUrl,
    },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      datePublished: post.datePublished,
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        name: siteConfig.fullName,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <BlogSection />
    </>
  );
}
