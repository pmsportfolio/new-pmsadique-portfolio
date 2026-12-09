"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, MapPin } from "lucide-react";
import { aboutContent, siteConfig } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function AboutPreviewSection() {
  return (
    <section
      id="about-preview"
      aria-labelledby="about-preview-heading"
      className="relative border-t border-white/[0.06] bg-[#000000] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-12 -z-10 h-72 w-72 rounded-full bg-[#007bff]/[0.03] blur-[140px]"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#060709] p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Portrait Frame Ready for User Photo Upload */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto aspect-[4/5] max-w-[280px] overflow-hidden rounded-2xl border border-[#38bdf8]/25 bg-[#000000] shadow-[0_0_24px_rgba(0,123,255,0.06)]">
                <Image
                  src={siteConfig.heroImage}
                  alt={siteConfig.heroImageAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 280px, 24vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05070a] to-transparent"
                />
                <div className="glass-panel absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <Camera
                      className="h-3.5 w-3.5 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] tracking-wider text-white uppercase">
                      Photo Slot Ready
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-[#949ba5]">
                    4:5
                  </span>
                </div>
              </div>
            </div>

            {/* Short Personal Introduction */}
            <div className="lg:col-span-8">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#000000] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#949ba5] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
                {aboutContent.eyebrow} · INTRODUCTION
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
                <span className="text-white/20" aria-hidden="true">
                  /
                </span>
                <span>{siteConfig.contact.availability}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/#about"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#007bff] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_26px_rgba(0,123,255,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a88ff] hover:shadow-[0_0_36px_rgba(0,123,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff]"
                >
                  <span>Explore Full Profile</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#000000] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#38bdf8]/45 hover:bg-[#0b0d12]"
                >
                  <span>View Services</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
