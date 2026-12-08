"use client";

import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

const PORTFOLIO_LETTERS = Array.from(siteConfig.heroDisplayTitle);
// 1-based positions 2, 5, 7, 9 -> 0-based indices 1, 4, 6, 8 ('o', 'f', 'l', 'o')
const ACCENT_INDICES = new Set([1, 4, 6, 8]);

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Portfolio Hero"
      className="bg-hero-radial relative isolate flex min-h-[94vh] flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-20 text-center sm:px-8"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="bg-studio-grid pointer-events-none absolute inset-0 -z-20 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_76%)]"
      />

      {/* Ambient electric-blue core glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[440px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#007bff]/14 blur-[160px]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Top Badge: WELCOME */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0b1017]/85 px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#007bff] shadow-[0_0_10px_#007bff]" />
          <span className="font-mono text-[11px] font-medium tracking-[0.28em] text-[#949ba5] uppercase">
            {siteConfig.heroBadgeTop}
          </span>
        </div>

        {/* Animated Large Display Title: Portfolio (div tag, NOT h1, letters 2,5,7,9 glowing #007bff) */}
        <div
          aria-label="Portfolio"
          className="mt-7 whitespace-nowrap font-display text-[clamp(3.15rem,12vw,9rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-white select-none"
          style={{ perspective: "900px" }}
        >
          {PORTFOLIO_LETTERS.map((char, index) => {
            const isAccent = ACCENT_INDICES.has(index);
            return (
              <span
                key={`${char}-${index}`}
                aria-hidden="true"
                style={{ animationDelay: `${index * 65}ms` }}
                className={`animate-reveal-up ${
                  isAccent ? "letter-glow-blue" : "text-white"
                }`}
              >
                {char}
              </span>
            );
          })}
        </div>

        {/* Main SEO <h1> Tag (clean sub-headline size, #949ba5 base + #38bdf8 highlight) */}
        <h1 className="mt-7 max-w-3xl text-base leading-relaxed font-normal text-[#949ba5] sm:text-lg sm:leading-8 md:text-[1.1875rem]">
          Welcome to my creative space. Recognized as the{" "}
          <span className="font-medium text-[#38bdf8]">
            best freelance digital marketer and SEO expert in Malappuram, Kerala
          </span>
          , showcasing innovative strategies, web development, and high-end
          digital solutions.
        </h1>

        {/* Bottom Pill Badge: MUHAMMED SADIQUE */}
        <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-[#007bff]/35 bg-[#0b1017]/90 px-6 py-2.5 shadow-[0_0_28px_rgba(0,123,255,0.16)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#007bff]" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold tracking-[0.24em] text-white uppercase sm:text-[13px]">
            {siteConfig.heroBottomBadge}
          </span>
        </div>

        {/* Smooth scroll-down indicator */}
        <a
          href="#works"
          aria-label="Scroll to editorial portfolio showcase"
          className="group mt-14 inline-flex flex-col items-center gap-2 text-[#949ba5] transition-colors hover:text-white focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007bff]"
        >
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase">
            Scroll to Works
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#0b1017]/80 transition-all duration-300 group-hover:translate-y-0.5 group-hover:border-[#38bdf8]/50">
            <ArrowDown
              className="h-4 w-4 text-[#007bff] transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </a>
      </div>
    </section>
  );
}
