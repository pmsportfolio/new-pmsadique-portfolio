"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, X } from "lucide-react";
import {
  projectCategories,
  projectsList,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsList
      : projectsList.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4263FF]/10 via-[#7C3AED]/10 to-transparent blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          id="portfolio-heading"
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Visual concepts & digital craft."
            description="Filter by discipline below. These showcase cards use replaceable image placeholders ready to swap with your live client work."
          />

          {/* Category Filter Bar */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2 rounded-2xl border border-white/[0.08] bg-[#111318] p-1.5"
            >
              {projectCategories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4263FF] sm:text-sm ${
                      isSelected
                        ? "text-white"
                        : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="portfolio-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-0 rounded-xl bg-[#4263FF] shadow-[0_0_20px_rgba(66,99,255,0.4)]"
                      />
                    ) : null}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] transition-colors duration-300 hover:border-[#4263FF]/50"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4263FF]"
                  aria-label={`Inspect ${project.title} showcase details`}
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090D]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent opacity-80"
                    />
                    <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                      <span className="glass-panel rounded-full px-3 py-1 font-mono text-[11px] font-medium text-white">
                        {project.category}
                      </span>
                      {project.isPlaceholder ? (
                        <span className="rounded-full border border-white/15 bg-[#08090D]/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase">
                          Placeholder
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#9DB1FF]">
                          {project.title}
                        </h3>
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#08090D] text-[#A1A1AA] transition-all duration-300 group-hover:border-[#4263FF]/50 group-hover:bg-[#4263FF] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md bg-[#08090D] px-2.5 py-1 font-mono text-[11px] text-[#A1A1AA]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-white/40">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#111318] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#08090D]/90 text-white transition-colors hover:border-[#4263FF] hover:bg-[#4263FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-[#08090D]">
                <Image
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#4263FF]/15 px-3 py-1 font-mono text-xs font-medium text-[#9DB1FF]">
                    {activeProject.category}
                  </span>
                  {activeProject.isPlaceholder ? (
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                      Replaceable Showcase Placeholder
                    </span>
                  ) : null}
                </div>

                <h3
                  id="modal-project-title"
                  className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                  {activeProject.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 rounded-2xl border border-white/[0.08] bg-[#08090D] p-5 sm:grid-cols-2">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      <Layers className="h-3.5 w-3.5 text-[#4263FF]" aria-hidden="true" />
                      Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-white">
                      {activeProject.deliverables.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
                      Tools & Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeProject.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/10 bg-[#111318] px-3 py-1 font-mono text-xs text-white"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4263FF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5372FF]"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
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
