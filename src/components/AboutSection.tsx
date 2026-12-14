"use client";

import Image from "next/image";
import { Building2 } from "lucide-react";
import {
  aboutContent,
  agencyExperience,
  coreExpertise,
  siteConfig,
  type AgencyExperience,
} from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import type { SiteInfoConfig } from "@/lib/cms-store";

const pillarSymbols = ["✦", "◈", "⬡"];

export function AboutSection({
  compact = false,
  siteInfo,
  agencies,
}: {
  compact?: boolean;
  siteInfo?: SiteInfoConfig;
  agencies?: AgencyExperience[];
}) {
  const activeAgencies = agencies ?? agencyExperience;
  const heading = siteInfo?.aboutHeading ?? aboutContent.heading;
  const paragraphs = siteInfo?.aboutParagraphs ?? aboutContent.paragraphs;
  const availability = siteInfo?.availability ?? siteConfig.contact.availability;
  const location = siteInfo?.location ?? siteConfig.contact.location;
  const heroImage = siteInfo?.heroImage ?? siteConfig.heroImage;
  const heroImageAlt =
    siteInfo?.heroImageAlt ??
    "Muhammed Sadique — Freelance digital marketer and SEO expert in Malappuram, Kerala";
  const fullName = siteInfo?.fullName ?? siteConfig.fullName;
  const roleTitle = siteInfo?.roleTitle ?? siteConfig.roleTitle;
  const domain = siteInfo?.domain ?? siteConfig.domain;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] bg-[#050505] px-4 py-20 text-white sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-0 -z-10 h-96 w-96 rounded-full bg-[#007bff]/[0.035] blur-[150px]"
      />

      <div className="mx-auto max-w-6xl">
        {/* Top Bento Row: Compact Profile Card (Left) + Editorial Bio (Right) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Compact Studio Profile Card (4 Columns) */}
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#090c12] p-5 shadow-[0_0_40px_rgba(0,123,255,0.06)]">
              <div>
                {/* Controlled Compact Photo Frame */}
                <div className="group relative h-[210px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#05070a]">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    fill
                    loading="eager"
                    unoptimized={heroImage.startsWith("data:")}
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c12] via-transparent to-transparent opacity-75"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#05070a]/85 px-2.5 py-1 text-[11px] font-medium text-blue-400 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#007bff]" />
                    Available for Projects
                  </span>
                </div>

                {/* Identity Info */}
                <div className="mt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold tracking-tight text-white">
                      {fullName}
                    </h3>
                    <span className="rounded-full border border-[#007bff]/25 bg-[#007bff]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#3b82f6]">
                      {domain}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#3b82f6]">
                    {roleTitle}
                  </p>
                </div>
              </div>

              {/* Compact Meta Footer */}
              <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-400">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-zinc-500">Studios</span>
                  <span className="text-right font-medium text-zinc-200">
                    {activeAgencies.map((a) => a.name).join(" · ")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-zinc-500">Base</span>
                  <span className="text-right font-medium text-zinc-200">
                    {location}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Bio Card (8 Columns) */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#090c12] p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-semibold tracking-widest text-zinc-300 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
                  Full Profile · About
                </span>

                <h2
                  id="about-heading"
                  className="mt-4 text-2xl leading-[1.18] font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]"
                >
                  {heading}
                </h2>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Bottom Status Strip */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-[#05070a] px-4 py-3">
                  <p className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
                    Availability
                  </p>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                    {availability}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#05070a] px-4 py-3">
                  <p className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                    {location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Bento Row: 3 Core Pillars */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {aboutContent.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={0.06 * index}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#090c12] p-6 transition-colors hover:border-[#007bff]/40">
                <div
                  aria-hidden="true"
                  className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#007bff]/25 bg-[#007bff]/10 text-[#3b82f6]"
                >
                  {pillarSymbols[index % pillarSymbols.length]}
                </div>
                <h3 className="text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Agency Experience: gab.ads & RETRO CREATIVE */}
        <div className="mt-24 border-t border-white/[0.06] pt-20">
          <SectionHeading
            eyebrow="AGENCY COLLABORATIONS"
            title="Experience across creative & performance teams."
            description="Hands-on agency work shaping campaigns, visual identities, and digital products."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {activeAgencies.map((agency, index) => (
              <Reveal key={`${agency.name}-${index}`} delay={0.08 * index}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#060709] p-7 transition-all duration-300 hover:border-[#38bdf8]/40 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#007bff]/35 bg-[#007bff]/[0.035] text-[#38bdf8]">
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs tracking-widest text-white/35">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-white">
                      {agency.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs font-medium tracking-wider text-[#38bdf8] uppercase">
                      {agency.focus}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#949ba5] sm:text-base">
                      {agency.summary}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                    {agency.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#000000] px-3 py-1 font-mono text-[11px] text-[#949ba5]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Core Expertise Grid (shown on dedicated /about page) */}
        {!compact ? (
          <div className="mt-24 border-t border-white/[0.06] pt-20">
            <SectionHeading
              eyebrow="CORE EXPERTISE"
              title="Five disciplines working in sync."
            />

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {coreExpertise.map((item, index) => (
                <Reveal key={item.title} delay={0.05 * index}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060709] p-6 transition-colors hover:border-[#007bff]/45">
                    <div>
                      <span className="font-mono text-xs text-[#38bdf8]">
                        0{index + 1}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#949ba5]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
