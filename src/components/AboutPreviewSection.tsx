"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { aboutContent, siteConfig } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function AboutPreviewSection() {
  return (
    <section
      id="about-preview"
      aria-labelledby="about-preview-heading"
      className="relative border-t border-white/[0.06] bg-[#05070a] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-12 -z-10 h-72 w-72 rounded-full bg-[#007bff]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#0b1017] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Minimalist Portrait Frame */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto aspect-[4/5] max-w-[270px] overflow-hidden rounded-2xl border border-white/10 bg-[#05070a]">
                <Image
                  src={siteConfig.heroImage}
                  alt={siteConfig.heroImageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 270px, 24vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05070a] to-transparent"
                />
                <div className="glass-panel absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl px-3.5 py-2">
                  <span className="font-display text-xs font-bold text-white">
                    {siteConfig.brandName}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-[#38bdf8] uppercase">
                    Manjeri · Kerala
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial About Copy */}
            <div className="lg:col-span-8">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#05070a] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#949ba5] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
                {aboutContent.eyebrow}
              </span>

              <h2
                id="about-preview-heading"
                className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:leading-[1.15]"
              >
                {aboutContent.shortTitle}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#949ba5] sm:text-lg sm:leading-8">
                {aboutContent.shortSummary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#949ba5]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#007bff]"
                    aria-hidden="true"
                  />
                  {siteConfig.contact.location}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#007bff] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(0,123,255,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a88ff] hover:shadow-[0_0_36px_rgba(0,123,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff]"
                >
                  <span>Explore Full Profile</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#05070a] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#38bdf8]/45 hover:bg-[#111824]"
                >
                  <span>Let&apos;s Talk</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
