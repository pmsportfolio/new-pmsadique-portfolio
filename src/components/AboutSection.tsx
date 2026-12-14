"use client";

import Image from "next/image";
import {
  Building2,
  Compass,
  Globe,
  Lightbulb,
  Layers,
  MapPin,
} from "lucide-react";
import {
  aboutContent,
  agencyExperience,
  coreExpertise,
  siteConfig,
  type AgencyExperience,
} from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import type { SiteInfoConfig } from "@/lib/cms-store";

const pillarIcons = [Lightbulb, Compass, Layers];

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
      className="relative border-t border-white/[0.06] bg-[#000000] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-0 -z-10 h-96 w-96 rounded-full bg-[#007bff]/[0.035] blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Option A: Left Portrait & Profile Card + Right Editorial Bio */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Larger Portrait Photo + Profile Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#05070a] p-4 shadow-[0_24px_64px_rgba(0,123,255,0.08)] sm:p-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#007bff]/[0.12] blur-[90px]"
                />

                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050505]">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    fill
                    loading="eager"
                    unoptimized={heroImage.startsWith("data:")}
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05070a]/75 via-[#05070a]/20 to-transparent"
                  />
                </div>

                <div className="mt-5 px-1 pb-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                      {fullName}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/30 bg-[#007bff]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#38bdf8]">
                      <Globe className="h-3 w-3" aria-hidden="true" />
                      {domain}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-[#3b82f6]">
                    {roleTitle}
                  </p>

                  <div className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-[#949ba5]">
                    <p className="flex items-center gap-2">
                      <Building2
                        className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]"
                        aria-hidden="true"
                      />
                      <span>
                        {activeAgencies.map((a) => a.name).join(" & ")}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#007bff]"
                        aria-hidden="true"
                      />
                      <span>{location}</span>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Editorial Bio & Availability/Location Bar */}
          <div className="lg:col-span-7">
            <div id="about-heading">
              <SectionHeading
                eyebrow="FULL PROFILE · ABOUT"
                title={heading}
              />
            </div>

            <div className="mt-7 space-y-5 text-base leading-relaxed text-[#949ba5] sm:text-lg sm:leading-8">
              {paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.22}>
              <div className="mt-9 grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#05070a] p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#949ba5] uppercase">
                    Availability
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {availability}
                  </p>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-[#949ba5] uppercase">
                    <MapPin
                      className="h-3 w-3 text-[#007bff]"
                      aria-hidden="true"
                    />
                    Location
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {location}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Three Highlight Pillar Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {aboutContent.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index % pillarIcons.length];
            return (
              <Reveal key={pillar.title} delay={0.07 * index}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#05070a] p-6 transition-all duration-300 hover:border-[#007bff]/45">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#050505] text-[#007bff] transition-colors group-hover:bg-[#007bff] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#949ba5]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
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
