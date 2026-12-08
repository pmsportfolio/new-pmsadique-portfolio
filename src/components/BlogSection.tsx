"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock, X } from "lucide-react";
import { blogPosts, type BlogPost } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const blogCategories = [
  "All",
  "SEO",
  "Digital Marketing",
  "Web Development",
  "Design",
] as const;

type BlogFilter = (typeof blogCategories)[number];

export function BlogSection() {
  const [selectedCategory, setSelectedCategory] = useState<BlogFilter>("All");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePost(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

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
            eyebrow="BLOG & INSIGHTS"
            title="Notes on SEO, creative strategy & modern web."
            description="Practical playbooks and thoughts across search optimization, Meta Ads creative testing, and Next.js engineering."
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
                className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#060709] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#007bff]/50 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full border border-[#007bff]/35 bg-[#007bff]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#38bdf8]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#949ba5]">
                      <Clock className="h-3.5 w-3.5 text-[#007bff]" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#38bdf8] sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#949ba5] sm:text-base">
                    {post.summary}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#38bdf8]"
                  >
                    <BookOpen className="h-4 w-4 text-[#007bff]" aria-hidden="true" />
                    <span>Read Article</span>
                  </button>

                  {post.isDraftPlaceholder ? (
                    <span className="font-mono text-[11px] text-white/35">
                      Editable Article
                    </span>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#060709] p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#000000] text-white transition-colors hover:border-[#007bff] hover:bg-[#007bff]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center gap-3 pr-12">
                <span className="rounded-full bg-[#007bff]/15 px-3 py-1 font-mono text-xs font-medium text-[#38bdf8]">
                  {activePost.category}
                </span>
                <span className="font-mono text-xs text-[#949ba5]">
                  {activePost.readTime}
                </span>
              </div>

              <h2
                id="blog-modal-title"
                className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {activePost.title}
              </h2>

              <p className="mt-3 text-base leading-relaxed text-[#949ba5]">
                {activePost.summary}
              </p>

              <div className="mt-7 space-y-6 border-t border-white/[0.08] pt-6">
                {activePost.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-display text-lg font-bold text-white">
                      {sec.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#949ba5] sm:text-base">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <Link
                  href="/contact"
                  onClick={() => setActivePost(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a88ff]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#949ba5] transition-colors hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
