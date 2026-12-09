import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { blogPosts, siteConfig } from "@/data/portfolio";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Muhammed Sadique",
    };
  }

  const canonicalUrl = `${siteConfig.siteUrl}/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: post.seoTitle,
      description: post.seoDescription,
      publishedTime: post.datePublished,
      authors: [siteConfig.fullName],
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.siteUrl}/blog/${post.slug}`;
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.datePublished,
    dateModified: post.datePublished,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    image: `${siteConfig.siteUrl}/opengraph-image`,
    author: {
      "@type": "Person",
      name: siteConfig.fullName,
      url: siteConfig.siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.fullName,
      url: siteConfig.siteUrl,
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
          <ArrowLeft className="h-3.5 w-3.5 text-[#007bff]" aria-hidden="true" />
          <span>Back to all SEO &amp; Marketing articles</span>
        </Link>

        <header className="mt-8 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#007bff]/35 bg-[#007bff]/10 px-3 py-1 font-mono text-xs font-medium text-[#38bdf8]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#949ba5]">
              <Calendar className="h-3.5 w-3.5 text-[#007bff]" aria-hidden="true" />
              <time dateTime={post.datePublished}>{post.datePublished}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#949ba5]">
              <Clock className="h-3.5 w-3.5 text-[#007bff]" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#949ba5] sm:text-lg">
            {post.summary}
          </p>

          <p className="mt-4 font-mono text-xs text-[#949ba5]">
            Written by{" "}
            <Link
              href="/#about"
              className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
            >
              {siteConfig.fullName}
            </Link>{" "}
            · Manjeri, Malappuram, Kerala
          </p>
        </header>

        <div className="mt-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#949ba5] sm:leading-8">
                {section.body}
              </p>
            </section>
          ))}
        </div>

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
              <span>Contact Muhammed Sadique</span>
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
