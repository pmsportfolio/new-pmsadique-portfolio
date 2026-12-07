"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Ambient studio lighting & architectural grid */}
      <div
        aria-hidden="true"
        className="bg-studio-grid pointer-events-none absolute inset-0 -z-20 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#4263FF]/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[440px] w-[440px] rounded-full bg-[#7C3AED]/14 blur-[140px]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Editorial Typography Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111318]/90 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4263FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4263FF]" />
            </span>
            <span className="font-mono text-xs font-medium tracking-[0.26em] text-[#A1A1AA] uppercase">
              {siteConfig.heroIntro}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.35rem] lg:leading-[1.03]"
          >
            MUHAMMED{" "}
            <span className="bg-gradient-to-r from-white via-white to-[#A1A1AA] bg-clip-text text-transparent">
              SADIQUE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-semibold tracking-wide text-[#4263FF] sm:text-lg"
          >
            <span>Creative Designer</span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span>Digital Marketer</span>
            <span className="text-white/25" aria-hidden="true">
              |
            </span>
            <span>Web Developer</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg sm:leading-8"
          >
            {siteConfig.heroDescription}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#4263FF] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(66,99,255,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5372FF] hover:shadow-[0_0_38px_rgba(66,99,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4263FF] sm:text-base"
            >
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#111318]/80 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4263FF]/60 hover:bg-[#161922] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4263FF] sm:text-base"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#A1A1AA] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Subtle Discipline Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-xs text-[#A1A1AA]"
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#4263FF]" aria-hidden="true" />
              {siteConfig.domain}
            </span>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <span>Visual Design · Modern Web · Strategic Marketing</span>
          </motion.div>
        </div>

        {/* Studio Portrait Frame Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          {/* Ambient Frame Glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-[#4263FF]/25 via-[#7C3AED]/15 to-transparent opacity-80 blur-2xl"
          />

          <div className="group relative overflow-hidden rounded-[1.75rem] border border-white/[0.1] bg-[#111318] p-3 shadow-2xl">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-[#08090D]">
              <Image
                src={siteConfig.heroImage}
                alt={siteConfig.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Subtle bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#08090D] via-[#08090D]/60 to-transparent"
              />

              {/* Glassmorphic Studio Tag */}
              <div className="glass-panel absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl px-4 py-3">
                <div>
                  <p className="font-display text-sm font-bold text-white">
                    {siteConfig.brandName}
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    Portrait Placeholder · Replaceable
                  </p>
                </div>
                <span className="rounded-full border border-[#4263FF]/40 bg-[#4263FF]/15 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#9DB1FF] uppercase">
                  Studio Ready
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
