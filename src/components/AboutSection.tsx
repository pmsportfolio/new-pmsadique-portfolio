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
import type { AboutSectionConfig, SiteInfoConfig } from "@/lib/cms-store";

const defaultPillarSymbols = ["✦", "◈", "⬡"];

export function AboutSection({
  compact = false,
  siteInfo,
  aboutSection,
  agencies,
}: {
  compact?: boolean;
  siteInfo?: SiteInfoConfig;
  aboutSection?: AboutSectionConfig;
  agencies?: AgencyExperience[];
}) {
  const activeAgencies = agencies ?? agencyExperience;

  const photoUrl =
    aboutSection?.photoUrl ?? siteInfo?.heroImage ?? siteConfig.heroImage;
  const photoAlt =
    aboutSection?.photoAlt ??
    siteInfo?.heroImageAlt ??
    "Muhammed Sadique — Creative Designer, Web Developer & Digital Marketer";
  const showStatusBadge = aboutSection?.showStatusBadge ?? true;
  const statusBadgeText =
    aboutSection?.statusBadgeText ?? "Available for Projects";
  const displayName =
    aboutSection?.name ?? siteInfo?.fullName ?? siteConfig.fullName;
  const domainTag =
    aboutSection?.domainTag ?? siteInfo?.domain ?? siteConfig.domain;
  const roleSubtitle =
    aboutSection?.roleSubtitle ?? siteInfo?.roleTitle ?? siteConfig.roleTitle;
  const eyebrow = aboutSection?.eyebrow ?? "FULL PROFILE · ABOUT";
  const headline =
    aboutSection?.headline ?? siteInfo?.aboutHeading ?? aboutContent.heading;

  const metaRows = (
    aboutSection?.metaRows ?? [
      {
        id: "meta-studios",
        label: "Studios",
        value: activeAgencies.map((a) => a.name).join(" · "),
      },
      {
        id: "meta-base",
        label: "Base",
        value: siteInfo?.location ?? siteConfig.contact.location,
      },
    ]
  ).filter((row) => row.label.trim() || row.value.trim());

  const paragraphs = (
    aboutSection?.paragraphs ?? siteInfo?.aboutParagraphs ?? aboutContent.paragraphs
  ).filter((p) => p.trim());

  const statusBoxes = (
    aboutSection?.statusBoxes ?? [
      {
        id: "stat-availability",
        label: "Availability",
        value: siteInfo?.availability ?? siteConfig.contact.availability,
      },
      {
        id: "stat-location",
        label: "Location",
        value: siteInfo?.location ?? siteConfig.contact.location,
      },
    ]
  ).filter((box) => box.label.trim() || box.value.trim());

  const pillars = (
    aboutSection?.pillars ??
    aboutContent.pillars.map((pillar, index) => ({
      id: `pillar-${index + 1}`,
      icon: defaultPillarSymbols[index % defaultPillarSymbols.length],
      title: pillar.title,
      description: pillar.description,
    }))
  ).filter((pillar) => pillar.title.trim() || pillar.description.trim());

  const hasPhotoBadge = showStatusBadge && Boolean(statusBadgeText.trim());
  const hasLeftCardContent =
    Boolean(photoUrl.trim()) ||
    Boolean(displayName.trim()) ||
    Boolean(domainTag.trim()) ||
    Boolean(roleSubtitle.trim()) ||
    metaRows.length > 0;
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
          {hasLeftCardContent ? (
            <Reveal className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#090c12] p-5 shadow-[0_0_40px_rgba(0,123,255,0.06)]">
                <div>
                  {/* Controlled Compact Photo Frame */}
                  {photoUrl.trim() ? (
                    <div className="group relative h-[210px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#05070a]">
                      <Image
                        src={photoUrl}
                        alt={photoAlt || displayName || "Profile portrait"}
                        fill
                        loading="eager"
                        unoptimized={photoUrl.startsWith("data:")}
                        sizes="(max-width: 1024px) 100vw, 360px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090c12] via-transparent to-transparent opacity-75"
                      />
                      {hasPhotoBadge ? (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#05070a]/85 px-2.5 py-1 text-[11px] font-medium text-blue-400 backdrop-blur-md">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#007bff]" />
                          {statusBadgeText}
                        </span>
                      ) : null}
                    </div>
                  ) : null}

                  {/* Identity Info */}
                  {displayName.trim() || domainTag.trim() || roleSubtitle.trim() ? (
                    <div className={photoUrl.trim() ? "mt-4" : ""}>
                      {displayName.trim() || domainTag.trim() ? (
                        <div className="flex items-center justify-between gap-2">
                          {displayName.trim() ? (
                            <h3 className="text-lg font-bold tracking-tight text-white">
                              {displayName}
                            </h3>
                          ) : null}
                          {domainTag.trim() ? (
                            <span className="rounded-full border border-[#007bff]/25 bg-[#007bff]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#3b82f6]">
                              {domainTag}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                      {roleSubtitle.trim() ? (
                        <p className="mt-1 text-xs font-medium text-[#3b82f6]">
                          {roleSubtitle}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {/* Compact Meta Footer */}
                {metaRows.length > 0 ? (
                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-zinc-400">
                    {metaRows.map((row) => (
                      <div
                        key={row.id}
                        className="flex items-center justify-between gap-3"
                      >
                        {row.label ? (
                          <span className="text-zinc-500">{row.label}</span>
                        ) : null}
                        {row.value ? (
                          <span className="text-right font-medium text-zinc-200">
                            {row.value}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          {/* Right: Editorial Bio Card (8 Columns, expands to 12 if left card hidden) */}
          <Reveal
            delay={0.08}
            className={hasLeftCardContent ? "lg:col-span-8" : "lg:col-span-12"}
          >
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#090c12] p-6 sm:p-8">
              <div>
                {eyebrow.trim() ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-semibold tracking-widest text-zinc-300 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
                    {eyebrow}
                  </span>
                ) : null}

                {headline.trim() ? (
                  <h2
                    id="about-heading"
                    className={`${eyebrow.trim() ? "mt-4" : ""} text-2xl leading-[1.18] font-bold tracking-tight text-white sm:text-3xl lg:text-[34px]`}
                  >
                    {headline}
                  </h2>
                ) : null}

                {paragraphs.length > 0 ? (
                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    {paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ) : null}
              </div>

              {/* Bottom Status Strip */}
              {statusBoxes.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                  {statusBoxes.map((box) => (
                    <div
                      key={box.id}
                      className="rounded-xl border border-white/[0.07] bg-[#05070a] px-4 py-3"
                    >
                      {box.label ? (
                        <p className="text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
                          {box.label}
                        </p>
                      ) : null}
                      {box.value ? (
                        <p className="mt-1 text-xs font-medium text-white sm:text-sm">
                          {box.value}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>

        {/* Bottom Bento Row: Dynamic Core Pillars */}
        {pillars.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.id || index} delay={0.06 * index}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#090c12] p-6 transition-colors hover:border-[#007bff]/40">
                  {pillar.icon.trim() ? (
                    <div
                      aria-hidden="true"
                      className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-[#007bff]/25 bg-[#007bff]/10 text-[#3b82f6]"
                    >
                      {pillar.icon}
                    </div>
                  ) : null}
                  {pillar.title.trim() ? (
                    <h3 className="text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                  ) : null}
                  {pillar.description.trim() ? (
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {pillar.description}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        ) : null}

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
