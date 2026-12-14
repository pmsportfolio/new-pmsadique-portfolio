"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Expand, Layers, X } from "lucide-react";
import {
  boardFilters,
  portfolioBoards,
  type BoardFilter,
  type BoardWorkItem,
  type PortfolioBoard,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface PortfolioSectionProps {
  showViewAllLink?: boolean;
  boards?: PortfolioBoard[];
}

export function PortfolioSection({
  showViewAllLink = false,
  boards = portfolioBoards,
}: PortfolioSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<BoardFilter>(
    "Social Media Creatives"
  );
  const [activeLightbox, setActiveLightbox] = useState<{
    item: BoardWorkItem;
    boardTitle: string;
  } | null>(null);

  const visibleBoards: PortfolioBoard[] = boards.filter(
    (board) => board.id === selectedFilter
  );

  useEffect(() => {
    if (!activeLightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveLightbox(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeLightbox]);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative border-t border-white/[0.06] bg-[#000000] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Centered Section Header & Filter Tabs */}
        <Reveal className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#060709] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.24em] text-[#949ba5] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
            SELECTED WORKS
          </span>

          <h2
            id="works-heading"
            className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Curated digital &amp; creative showcase.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#949ba5] sm:text-base">
            Replaceable studio presentation frames across social media
            creatives, branding, web engineering, and growth campaigns.
          </p>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio showcase boards"
            className="mt-9 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#060709] p-1.5"
          >
            {boardFilters.map((filter) => {
              const isSelected = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(filter)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff] sm:text-sm ${
                    isSelected
                      ? "text-white"
                      : "text-[#949ba5] hover:text-white"
                  }`}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="works-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 z-0 rounded-xl bg-[#007bff] shadow-[0_0_20px_rgba(0,123,255,0.4)]"
                    />
                  ) : null}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Framed Presentation Boards */}
        <div className="mt-16 space-y-16 sm:space-y-24">
          <AnimatePresence mode="popLayout">
            {visibleBoards.map((board) => (
              <motion.div
                layout
                key={board.id}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                {/* Bold Uppercase Two-Tone Board Title */}
                <h3 className="text-center font-display text-2xl font-extrabold tracking-wide uppercase sm:text-3xl lg:text-[2.25rem]">
                  <span className="text-white">{board.titleWhite} </span>
                  <span className="text-[#007bff]">{board.titleAccent}</span>
                </h3>

                {/* Framed Showcase Container (1px solid rgba(56, 189, 248, 0.25) + soft ambient glow) */}
                <div
                  style={{
                    border: "1px solid rgba(56, 189, 248, 0.25)",
                  }}
                  className="relative mt-7 w-full overflow-hidden rounded-[2rem] bg-[#050608]/95 p-5 shadow-[0_0_50px_rgba(0,123,255,0.03)] sm:p-8 lg:p-10"
                >
                  {/* Soft ambient radial backlight inside frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-28 left-1/2 h-64 w-3/4 -translate-x-1/2 rounded-full bg-[#007bff]/[0.035] blur-[120px]"
                  />

                  <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
                    {board.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          setActiveLightbox({
                            item,
                            boardTitle: `${board.titleWhite} ${board.titleAccent}`,
                          })
                        }
                        aria-label={`Open ${item.title} preview`}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060709] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38bdf8]/45 hover:shadow-[0_20px_42px_rgba(0,123,255,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff]"
                      >
                        {/* Clean Equal-Aspect Artwork Frame */}
                        <div
                          className={`relative ${board.aspectClass} w-full overflow-hidden bg-[#000000]`}
                        >
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            unoptimized={item.image.startsWith("data:")}
                            sizes="(max-width: 768px) 100vw, 30vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />

                          {/* Subtle bottom gradient + hover expand affordance */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05070a]/95 via-[#05070a]/45 to-transparent"
                          />

                          <span
                            aria-hidden="true"
                            className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#000000]/80 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100"
                          >
                            <Expand className="h-4 w-4 text-[#38bdf8]" />
                          </span>

                          {/* Minimal Bottom Title Overlay */}
                          <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2">
                            <div>
                              <p className="font-display text-sm font-bold text-white sm:text-base">
                                {item.title}
                              </p>
                              <p className="font-mono text-[11px] text-[#949ba5]">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {showViewAllLink ? (
          <Reveal className="mt-14 flex justify-center">
            <Link
              href="/#works"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060709] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#38bdf8]/50 hover:bg-[#0b0d12]"
            >
              <span>Explore All Selected Works</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#007bff] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        ) : null}
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {activeLightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#060709] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close artwork preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#000000]/90 text-white transition-colors hover:border-[#007bff] hover:bg-[#007bff]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#000000]">
                <Image
                  src={activeLightbox.item.image}
                  alt={activeLightbox.item.imageAlt}
                  fill
                  unoptimized={activeLightbox.item.image.startsWith("data:")}
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain p-4"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#007bff]/15 px-3 py-1 font-mono text-xs font-medium text-[#38bdf8]">
                    {activeLightbox.boardTitle}
                  </span>
                  {activeLightbox.item.isPlaceholder ? (
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-[#949ba5]">
                      Replaceable Frame
                    </span>
                  ) : null}
                </div>

                <h3
                  id="lightbox-project-title"
                  className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeLightbox.item.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#949ba5]">
                  {activeLightbox.item.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-white/[0.08] bg-[#000000] p-5 sm:grid-cols-2">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#949ba5] uppercase">
                      <Layers
                        className="h-3.5 w-3.5 text-[#007bff]"
                        aria-hidden="true"
                      />
                      Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-white">
                      {activeLightbox.item.deliverables.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#949ba5] uppercase">
                      Tools &amp; Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeLightbox.item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/10 bg-[#060709] px-3 py-1 font-mono text-xs text-white"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/contact"
                    onClick={() => setActiveLightbox(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a88ff]"
                  >
                    <span>Request Similar Work</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveLightbox(null)}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#949ba5] transition-colors hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
