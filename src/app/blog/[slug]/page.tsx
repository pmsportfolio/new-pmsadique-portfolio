import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { getCmsState } from "@/lib/cms-store";
import { RichBlogContent, RichInlineText } from "@/components/RichBlogContent";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getCmsState();
  const post = cms.blogPosts.find(
    (item) => item.slug === slug && item.status === "published"
  );

  if (!post) {
    return {
      title: "Article Not Found | Muhammed Sadique",
    };
  }

  const canonicalUrl = `${cms.siteInfo.siteUrl}/blog/${post.slug}`;
  const ogImage = post.coverImage || "/opengraph-image";

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.summary,
    keywords: post.focusKeyword ? [post.focusKeyword] : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.summary,
      publishedTime: post.datePublished,
      authors: [cms.siteInfo.fullName],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.coverImageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.summary,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const cms = await getCmsState();
  const post = cms.blogPosts.find(
    (item) => item.slug === slug && item.status === "published"
  );

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${cms.siteInfo.siteUrl}/blog/${post.slug}`;
  const imageUrl = post.coverImage
    ? post.coverImage.startsWith("http")
      ? post.coverImage
      : `${cms.siteInfo.siteUrl}${post.coverImage}`
    : `${cms.siteInfo.siteUrl}/opengraph-image`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.summary,
    keywords: post.focusKeyword || post.category,
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    image: imageUrl,
    author: {
      "@type": "Person",
      name: cms.siteInfo.fullName,
      url: cms.siteInfo.siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: cms.siteInfo.fullName,
      url: cms.siteInfo.siteUrl,
    },
  };

  return (
    <article className="bg-[#000000] pt-32 pb-24 sm:pt-36 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#949ba5] transition-colors hover:text-white"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 text-[#007bff]"
            aria-hidden="true"
          />
          <span>Back to all SEO &amp; Marketing articles</span>
        </Link>

        <header className="mt-8 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#007bff]/35 bg-[#007bff]/10 px-3 py-1 font-mono text-xs font-medium text-[#38bdf8]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#949ba5]">
              <Calendar
                className="h-3.5 w-3.5 text-[#007bff]"
                aria-hidden="true"
              />
              <time dateTime={post.datePublished}>{post.datePublished}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#949ba5]">
              <Clock
                className="h-3.5 w-3.5 text-[#007bff]"
                aria-hidden="true"
              />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#949ba5] sm:text-lg">
            <RichInlineText text={post.summary} keyPrefix="post-summary" />
          </p>

          <p className="mt-4 font-mono text-xs text-[#949ba5]">
            Written by{" "}
            <Link
              href="/#about"
              className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
            >
              {cms.siteInfo.fullName}
            </Link>{" "}
            · Manjeri, Malappuram, Kerala
          </p>
        </header>

        {post.coverImage ? (
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060709]">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt || post.title}
              fill
              priority
              unoptimized={post.coverImage.startsWith("data:")}
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        ) : null}

        <RichBlogContent
          markdown={post.contentMarkdown}
          fallbackSections={post.sections}
        />

        <footer className="mt-14 rounded-3xl border border-white/[0.08] bg-[#060709] p-7 sm:p-8">
          <h3 className="font-display text-xl font-bold text-white">
            Need help implementing this for your business?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#949ba5]">
            Explore{" "}
            <Link
              href="/services"
              className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
            >
              digital marketing, SEO &amp; web services
            </Link>{" "}
            or inspect{" "}
            <Link
              href="/#works"
              className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
            >
              selected creative works
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a88ff]"
            >
              <span>Contact {cms.siteInfo.fullName}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blog"
              className="rounded-full border border-white/15 bg-[#000000] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#38bdf8]/50"
            >
              More Articles
            </Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
