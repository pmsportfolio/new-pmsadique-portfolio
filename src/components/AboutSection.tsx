"use client";

import Image from "next/image";
import Link from "next/link";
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
  const fullName =
    aboutSection?.name ?? siteInfo?.fullName ?? siteConfig.fullName;

  const photoUrl =
    aboutSection?.photoUrl ?? siteInfo?.heroImage ?? siteConfig.heroImage;
  const photoAlt =
    aboutSection?.photoAlt ?? siteInfo?.heroImageAlt ?? fullName;
  const photoZoom =
    typeof aboutSection?.photoZoom === "number"
      ? Math.min(2.5, Math.max(1, aboutSection.photoZoom))
      : 1.05;
  const photoCropX =
    typeof aboutSection?.photoCropX === "number"
      ? Math.min(100, Math.max(0, aboutSection.photoCropX))
      : 50;
  const photoCropY =
    typeof aboutSection?.photoCropY === "number"
      ? Math.min(100, Math.max(0, aboutSection.photoCropY))
      : 20;
  const showStatusBadge = aboutSection?.showStatusBadge ?? true;
  const floatingBadgeValue = aboutSection?.floatingBadgeValue ?? "2+";
  const statusBadgeText =
    aboutSection?.statusBadgeText ?? "Years Experience";
  const floatingBadgeSubtitle =
    aboutSection?.floatingBadgeSubtitle ?? "Design · Web · Growth";

  const roleSubtitle =
    aboutSection?.roleSubtitle ?? siteInfo?.roleTitle ?? siteConfig.roleTitle;
  const eyebrow = aboutSection?.eyebrow ?? "About Me";
  const headline = aboutSection?.headline ?? `I’m ${fullName}`;

  const metaRows = (aboutSection?.metaRows ?? []).filter(
    (row) => row.label.trim() || row.value.trim(),
  );

  const paragraphs = (
    aboutSection?.paragraphs ?? [
      `Based in Manjeri, Malappuram, Kerala, I craft visual systems, responsive websites, motion assets, and performance-driven digital growth through ${activeAgencies.map((a) => a.name).join(", ")}, and ${siteInfo?.domain ?? siteConfig.domain}.`,
    ]
  ).filter((p) => p.trim());

  const statusBoxes = (
    aboutSection?.statusBoxes ?? [
      { id: "stat-projects", value: "50+", label: "Projects & Assets" },
      {
        id: "stat-studios",
        value: String(activeAgencies.length || 2),
        label: "Creative Studios",
      },
      { id: "stat-focus", value: "100%", label: "Client Focus" },
    ]
  ).filter((box) => box.label.trim() || box.value.trim());

  const ctaText = aboutSection?.ctaText ?? "Let’s Work Together";
  const ctaHref = aboutSection?.ctaHref ?? "/contact";
  const locationNote =
    aboutSection?.locationNote ?? "Manjeri, Kerala · Available Worldwide";

  const pillars = (
    aboutSection?.pillars ??
    aboutContent.pillars.map((pillar, index) => ({
      id: `pillar-${index + 1}`,
      icon: defaultPillarSymbols[index % defaultPillarSymbols.length],
      title: pillar.title,
      description: pillar.description,
    }))
  ).filter((pillar) => pillar.title.trim() || pillar.description.trim());

  const hasFloatingBadge =
    showStatusBadge &&
    Boolean(
      floatingBadgeValue.trim() ||
        statusBadgeText.trim() ||
        floatingBadgeSubtitle.trim(),
    );

  const isInternalRoute =
    ctaHref.trim().startsWith("/") && !ctaHref.trim().startsWith("//");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] px-4 py-20 text-white sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-0 -z-10 h-96 w-96 rounded-full bg-[#007bff]/[0.04] blur-[150px]"
      />

      <div className="mx-auto max-w-6xl">
        {/* Split Feature Layout: Left Portrait + Floating Stat Badge | Right Editorial Intro & CTA */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Styled Portrait + Hover-Triggered Layered Sheets + Floating Highlight Badge */}
          {photoUrl.trim() ? (
            <Reveal className="flex justify-center lg:col-span-5">
              <div className="group relative flex w-full max-w-[360px] justify-center">
                {/* Sheet A: Electric Blue Sheet (Hidden at rest, slides out on hover) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mx-auto aspect-[4/4.3] w-full max-w-[360px] translate-x-0 translate-y-0 rotate-0 rounded-[32px] border border-[#3b82f6]/40 bg-[#007bff]/30 opacity-0 transition-all duration-500 ease-out group-hover:translate-x-4 group-hover:-translate-y-2 group-hover:rotate-3 group-hover:opacity-100"
                />

                {/* Sheet B: Light White Sheet (Hidden at rest, slides out on hover) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mx-auto aspect-[4/4.3] w-full max-w-[360px] translate-x-0 translate-y-0 rotate-0 rounded-[32px] border border-white/25 bg-zinc-100/90 opacity-0 transition-all duration-500 ease-out group-hover:-translate-x-3.5 group-hover:-translate-y-3 group-hover:-rotate-3 group-hover:opacity-95"
                />

                {/* Sheet C: Light Black / Slate Sheet (Hidden at rest, slides out on hover) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mx-auto aspect-[4/4.3] w-full max-w-[360px] translate-x-0 translate-y-0 rotate-0 rounded-[32px] border border-white/15 bg-[#161a24] opacity-0 transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:translate-y-3 group-hover:-rotate-2 group-hover:opacity-100"
                />

                {/* Main Photo Frame (Controlled by Admin Zoom & Crop X/Y) */}
                <div className="relative z-10 aspect-[4/4.3] w-full max-w-[360px] overflow-hidden rounded-[32px] border border-white/15 bg-[#090c12] shadow-2xl">
                  <div className="relative h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    <Image
                      src={photoUrl}
                      alt={photoAlt || fullName || "Profile portrait"}
                      fill
                      loading="eager"
                      unoptimized={photoUrl.startsWith("data:")}
                      sizes="(max-width: 1024px) 100vw, 360px"
                      className="object-cover transition-transform duration-300"
                      style={{
                        objectPosition: `${photoCropX}% ${photoCropY}%`,
                        transform: `scale(${photoZoom})`,
                      }}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent"
                  />
                </div>

                {/* Floating Stat / Highlight Badge */}
                {hasFloatingBadge ? (
                  <div className="absolute -bottom-5 left-2 z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0b101b]/95 px-4 py-3 shadow-xl backdrop-blur-md transition-transform duration-500 ease-out group-hover:-translate-y-1 sm:left-4">
                    {floatingBadgeValue.trim() ? (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#007bff] text-sm font-bold text-white">
                        {floatingBadgeValue}
                      </div>
                    ) : null}
                    <div>
                      {statusBadgeText.trim() ? (
                        <p className="text-sm leading-none font-bold text-white">
                          {statusBadgeText}
                        </p>
                      ) : null}
                      {floatingBadgeSubtitle.trim() ? (
                        <p className="mt-1 text-[11px] text-zinc-400">
                          {floatingBadgeSubtitle}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          {/* Right: Editorial Intro, Bio, Highlights & CTA */}
          <Reveal
            delay={0.08}
            className={`${photoUrl.trim() ? "lg:col-span-7" : "lg:col-span-12"} mt-6 space-y-5 lg:mt-0`}
          >
            {eyebrow.trim() ? (
              <p className="text-xs font-semibold tracking-[0.2em] text-[#3b82f6] uppercase">
                {eyebrow}
              </p>
            ) : null}

            {headline.trim() || roleSubtitle.trim() ? (
              <div>
                {headline.trim() ? (
                  <h2
                    id="about-heading"
                    className="text-3xl leading-[1.15] font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]"
                  >
                    {headline}
                  </h2>
                ) : null}
                {roleSubtitle.trim() ? (
                  <p className="mt-1 text-lg font-medium text-zinc-300 sm:text-xl">
                    {roleSubtitle}
                  </p>
                ) : null}
              </div>
            ) : null}

            {paragraphs.length > 0 ? (
              <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            ) : null}

            {/* Optional Extra Key-Value Meta Chips */}
            {metaRows.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {metaRows.map((row) => (
                  <span
                    key={row.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#090c12] px-3 py-1 text-xs text-zinc-300"
                  >
                    {row.label ? (
                      <span className="text-zinc-500">{row.label}:</span>
                    ) : null}
                    {row.value ? (
                      <span className="font-medium text-white">{row.value}</span>
                    ) : null}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Compact Stats / Highlights Row */}
            {statusBoxes.length > 0 ? (
              <div className="grid max-w-xl grid-cols-2 gap-4 pt-2 sm:grid-cols-3">
                {statusBoxes.map((box, idx) => (
                  <div
                    key={box.id}
                    className={`border-l-2 pl-3 ${
                      idx === 0 ? "border-[#007bff]" : "border-white/20"
                    }`}
                  >
                    {box.value ? (
                      <p className="text-xl font-bold text-white sm:text-2xl">
                        {box.value}
                      </p>
                    ) : null}
                    {box.label ? (
                      <p className="text-xs text-zinc-400">{box.label}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : null}

            {/* Primary CTA & Location */}
            {(ctaText.trim() && ctaHref.trim()) || locationNote.trim() ? (
              <div className="flex flex-wrap items-center gap-4 pt-3">
                {ctaText.trim() && ctaHref.trim() ? (
                  isInternalRoute ? (
                    <Link
                      href={ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0069d9]"
                    >
                      <span>{ctaText}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <a
                      href={ctaHref}
                      target={
                        ctaHref.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        ctaHref.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0069d9]"
                    >
                      <span>{ctaText}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  )
                ) : null}
                {locationNote.trim() ? (
                  <span className="text-xs text-zinc-400">{locationNote}</span>
                ) : null}
              </div>
            ) : null}
          </Reveal>
        </div>

        {/* Bottom Pillar Cards (Dynamic from /admin) */}
        {pillars.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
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
        <div className="mt-20 border-t border-white/[0.06] pt-16">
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

        {/* Core Expertise Grid (shown when compact is false) */}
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
