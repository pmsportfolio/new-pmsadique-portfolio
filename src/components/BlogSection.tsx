"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { blogPosts as defaultBlogPosts } from "@/data/portfolio";
import type { CmsBlogPost } from "@/lib/cms-store";
import { RichInlineText } from "@/components/RichBlogContent";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const blogCategories = [
  "All",
  "SEO",
  "Digital Marketing",
  "Web Development",
  "Design",
] as const;

type BlogFilter = (typeof blogCategories)[number];

export function BlogSection({ posts }: { posts?: CmsBlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<BlogFilter>("All");

  const activePosts: CmsBlogPost[] = (
    posts ??
    defaultBlogPosts.map((p) => ({
      ...p,
      status: "published" as const,
      focusKeyword: p.category,
      coverImage: "",
      coverImageAlt: p.title,
      contentMarkdown: "",
    }))
  ).filter((post) => post.status === "published");

  const filteredPosts =
    selectedCategory === "All"
      ? activePosts
      : activePosts.filter((post) => post.category === selectedCategory);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="relative bg-[#000000] pt-32 pb-24 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          id="blog-heading"
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <SectionHeading
            as="h1"
            eyebrow="BLOG & INSIGHTS"
            title="Digital Marketing & SEO Insights Blog"
            description="Practical playbooks and notes on technical SEO, local search in Kerala, Meta Ads creative testing, and Next.js engineering by Muhammed Sadique."
          />

          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter blog articles by topic"
              className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#060709] p-1.5"
            >
              {blogCategories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff] sm:text-sm ${
                      isSelected
                        ? "text-white"
                        : "text-[#949ba5] hover:text-white"
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="blog-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 z-0 rounded-xl bg-[#007bff]"
                      />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.article
                layout
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35, delay: 0.04 * index }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#060709] transition-all duration-300 hover:-translate-y-1 hover:border-[#007bff]/50"
              >
                <div>
                  {post.coverImage ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06] bg-[#000000]">
                      <Image
                        src={post.coverImage}
                        alt={post.coverImageAlt || post.title}
                        fill
                        unoptimized={post.coverImage.startsWith("data:")}
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}

                  <div className="p-7 pb-0 sm:p-8 sm:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full border border-[#007bff]/35 bg-[#007bff]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#38bdf8]">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-4 font-mono text-xs text-[#949ba5]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar
                            className="h-3.5 w-3.5 text-[#007bff]"
                            aria-hidden="true"
                          />
                          <time dateTime={post.datePublished}>
                            {post.datePublished}
                          </time>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock
                            className="h-3.5 w-3.5 text-[#007bff]"
                            aria-hidden="true"
                          />
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    <h2 className="mt-5 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#38bdf8] sm:text-2xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="focus:outline-none"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#949ba5] sm:text-base">
                      <RichInlineText text={post.summary} keyPrefix={post.id} />
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/[0.06] px-7 py-5 sm:px-8">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#38bdf8]"
                  >
                    <BookOpen
                      className="h-4 w-4 text-[#007bff]"
                      aria-hidden="true"
                    />
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Internal links strip */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#060709] px-6 py-5 text-sm text-[#949ba5]">
          <p>
            Looking for hands-on help? View{" "}
            <Link
              href="/services"
              className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
            >
              SEO &amp; digital marketing services
            </Link>{" "}
            or{" "}
            <Link
              href="/#works"
              className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
            >
              selected portfolio projects
            </Link>
            .
          </p>
          <Link
            href="/contact"
            className="font-semibold text-[#38bdf8] hover:underline"
          >
            Contact Muhammed Sadique →
          </Link>
        </div>
      </div>
    </section>
  );
}
