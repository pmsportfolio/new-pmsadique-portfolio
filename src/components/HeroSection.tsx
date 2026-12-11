"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import type { SiteInfoConfig } from "@/lib/cms-store";

type BoyPose = "walk" | "turn" | "front";

export function HeroSection({ siteInfo }: { siteInfo?: SiteInfoConfig }) {
  const badgeTop = siteInfo?.heroBadgeTop ?? siteConfig.heroBadgeTop;
  const domain = siteInfo?.domain ?? siteConfig.domain;
  const displayTitle = siteInfo?.heroDisplayTitle ?? siteConfig.heroDisplayTitle;
  const seoPrefix =
    siteInfo?.heroSeoPrefix ??
    "Welcome to my creative space. Recognized as the";
  const seoHighlight =
    siteInfo?.heroSeoHighlight ??
    "best freelance digital marketer and SEO expert in Malappuram, Kerala";
  const seoSuffix =
    siteInfo?.heroSeoSuffix ??
    ", showcasing innovative strategies, web development, and high-end digital solutions.";
  const prefersReducedMotion = useReducedMotion();
  const [playKey, setPlayKey] = useState(0);
  const [pose, setPose] = useState<BoyPose>("walk");
  const [hiCount, setHiCount] = useState(0);
  const [showHi, setShowHi] = useState(false);
  const activePose: BoyPose = prefersReducedMotion ? "front" : pose;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const turnTimer = window.setTimeout(() => setPose("turn"), 2350);
    const frontTimer = window.setTimeout(() => {
      setPose("front");
      setHiCount((prev) => prev + 1);
      setShowHi(true);
    }, 2680);

    return () => {
      window.clearTimeout(turnTimer);
      window.clearTimeout(frontTimer);
    };
  }, [playKey, prefersReducedMotion]);

  useEffect(() => {
    if (!showHi) return;
    const hideTimer = window.setTimeout(() => setShowHi(false), 3000);
    return () => window.clearTimeout(hideTimer);
  }, [hiCount, showHi]);

  const handleReplay = () => {
    if (prefersReducedMotion) return;
    setShowHi(false);
    setPose("walk");
    setPlayKey((prev) => prev + 1);
  };

  const handleSayHi = () => {
    setHiCount((prev) => prev + 1);
    setShowHi(true);
  };

  return (
    <section
      id="home"
      aria-label="Portfolio Hero"
      className="bg-hero-black relative isolate flex min-h-[90vh] flex-col justify-between overflow-hidden px-5 pt-28 pb-16 sm:px-8 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-10">
        {/* Top Minimal Identity Line: PORTFOLIO on left, domain on right */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#007bff]" />
              <span className="font-mono text-xs font-semibold tracking-[0.26em] text-white uppercase">
                {badgeTop}
              </span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#949ba5] uppercase">
              {domain}
            </span>
          </div>

          {/* Walk Again placed right below PMSADIQUE.IN, underneath the divider line */}
          <div className="flex min-h-[34px] justify-end pt-3">
            {!prefersReducedMotion ? (
              <button
                type="button"
                onClick={handleReplay}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/12 bg-[#060709] px-3 py-1 font-mono text-[10px] text-[#949ba5] transition-all duration-300 hover:border-[#007bff]/50 hover:text-white ${
                  activePose === "front"
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                }`}
              >
                <RotateCcw
                  className="h-3 w-3 text-[#007bff]"
                  aria-hidden="true"
                />
                <span>Walk Again</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Centerpiece Stage: Masked Oswald White "Muhammed Sadique" + Articulated Walking 3D Boy */}
        <div className="my-auto flex flex-col items-center justify-center py-8">
          <div
            key={playKey}
            className="relative flex items-end justify-center pr-14 sm:pr-24 md:pr-28"
          >
            {/* Word Box (controls exact mask width) */}
            <div className="relative inline-block">
              {/* Layout spacer so container width and descender height are stable from frame 0 */}
              <span
                aria-hidden="true"
                className="font-condensed block whitespace-nowrap pb-2 text-[clamp(2rem,7vw,5.75rem)] leading-[1.12] font-bold tracking-[-0.02em] text-transparent select-none"
              >
                {displayTitle}
              </span>

              {/* Masked Display Title (div, NOT h1) in Oswald Bold White */}
              <motion.div
                aria-label={displayTitle}
                initial={
                  prefersReducedMotion
                    ? { clipPath: "inset(-10% 0% -15% 0%)" }
                    : { clipPath: "inset(-10% 100% -15% 0%)" }
                }
                animate={{ clipPath: "inset(-10% 0% -15% 0%)" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 2.35,
                  ease: [0.38, 0, 0.58, 1],
                }}
                className="font-condensed absolute inset-0 whitespace-nowrap pb-2 text-[clamp(2rem,7vw,5.75rem)] leading-[1.12] font-bold tracking-[-0.02em] text-white select-none"
              >
                {displayTitle}
              </motion.div>

              {/* Walking & Interactive 3D Character */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { left: "calc(100% + 14px)" }
                    : { left: "-6%" }
                }
                animate={{ left: "calc(100% + 14px)" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 2.35,
                  ease: [0.38, 0, 0.58, 1],
                }}
                className="absolute bottom-0.5 z-20 sm:bottom-1"
              >
                {/* Floating "Hi!" Speech Bubble when touched/clicked */}
                <AnimatePresence>
                  {showHi ? (
                    <motion.div
                      key={`hi-bubble-${hiCount}`}
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 10, scale: 0.78 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.9 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 22,
                      }}
                      className="pointer-events-none absolute -top-11 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-[#007bff]/60 bg-[#060709] px-3.5 py-1.5 font-display text-sm font-bold text-white shadow-[0_0_24px_rgba(0,123,255,0.45)] sm:-top-12 sm:text-base"
                    >
                      <span>Hi! 👋</span>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-[#007bff]/60 bg-[#060709]"
                      />
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={handleSayHi}
                  aria-label="Touch or click the 3D character to say Hi"
                  className="group relative block cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007bff]"
                >
                  {/* Animated Stride / Greeting Motion Wrapper */}
                  <motion.div
                    key={`hi-reaction-${hiCount}`}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : showHi
                          ? {
                              y: [0, -14, 0, -6, 0],
                              rotate: [0, -8, 8, -4, 0],
                              scale: [1, 1.07, 1],
                            }
                          : activePose === "walk"
                            ? {
                                y: [0, -7, 0, -7, 0, -7, 0, -7, 0],
                                rotate: [2.5, 4, 2.5, 4, 2.5, 4, 2.5, 4, 0],
                              }
                            : {
                                y: [0, -4, 0],
                                rotate: 0,
                              }
                    }
                    transition={
                      showHi
                        ? {
                            duration: 0.65,
                            ease: "easeOut",
                          }
                        : activePose === "walk"
                          ? {
                              duration: 2.35,
                              ease: "easeInOut",
                            }
                          : {
                              duration: 3.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                    }
                    whileHover={{ scale: 1.05 }}
                    className="relative h-[clamp(100px,17vw,200px)] w-[clamp(44px,7.8vw,90px)]"
                  >
                    {/* Articulated Walking Rig (Leg Back + Leg Front + Torso) */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-150 ${
                        activePose === "walk" && !showHi
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                    >
                      <motion.div
                        animate={
                          activePose === "walk"
                            ? {
                                rotate: [-24, 24, -24, 24, -24, 24, -18, 0],
                              }
                            : { rotate: 0 }
                        }
                        transition={{
                          duration: 2.35,
                          ease: "easeInOut",
                        }}
                        style={{ transformOrigin: "54% 62%" }}
                        className="absolute inset-0 z-10 brightness-75"
                      >
                        <Image
                          src="/images/boy/boy-walk-leg.png"
                          alt=""
                          aria-hidden="true"
                          fill
                          priority
                          sizes="(max-width: 768px) 64px, 100px"
                          className="object-contain object-bottom"
                        />
                      </motion.div>

                      <motion.div
                        animate={
                          activePose === "walk"
                            ? {
                                rotate: [24, -24, 24, -24, 24, -24, 18, 0],
                              }
                            : { rotate: 0 }
                        }
                        transition={{
                          duration: 2.35,
                          ease: "easeInOut",
                        }}
                        style={{ transformOrigin: "54% 62%" }}
                        className="absolute inset-0 z-20"
                      >
                        <Image
                          src="/images/boy/boy-walk-leg.png"
                          alt=""
                          aria-hidden="true"
                          fill
                          priority
                          sizes="(max-width: 768px) 64px, 100px"
                          className="object-contain object-bottom"
                        />
                      </motion.div>

                      <div className="absolute inset-0 z-30">
                        <Image
                          src="/images/boy/boy-walk-torso.png"
                          alt="3D character walking across Muhammed Sadique"
                          fill
                          priority
                          sizes="(max-width: 768px) 64px, 100px"
                          className="object-contain object-bottom"
                        />
                      </div>
                    </div>

                    {/* Brief 3/4 turn pose */}
                    <Image
                      src="/images/boy/boy-three-quarter.png"
                      alt=""
                      aria-hidden="true"
                      fill
                      priority
                      sizes="(max-width: 768px) 64px, 100px"
                      className={`-scale-x-100 object-contain object-bottom transition-opacity duration-150 ${
                        activePose === "turn" && !showHi
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                    />

                    {/* Final front-facing standing pose (hands in pockets) */}
                    <Image
                      src="/images/boy/boy-front.png"
                      alt="3D character standing beside Muhammed Sadique"
                      fill
                      priority
                      sizes="(max-width: 768px) 64px, 100px"
                      className={`object-contain object-bottom transition-opacity duration-150 ${
                        activePose === "front" && !showHi
                          ? "opacity-100"
                          : "opacity-0"
                      }`}
                    />

                    {/* Waving Hi! pose (hand comes out of pocket & waves!) */}
                    {showHi ? (
                      <div className="pointer-events-none absolute inset-0 z-30">
                        <motion.div
                          key={`wave-arm-${hiCount}`}
                          initial={{ rotate: 74, opacity: 0.6 }}
                          animate={{
                            rotate: [74, -14, 14, -14, 12, -10, 0],
                            opacity: 1,
                          }}
                          transition={{
                            duration: 1.35,
                            ease: "easeInOut",
                          }}
                          style={{ transformOrigin: "31% 38%" }}
                          className="absolute inset-0 z-10"
                        >
                          <Image
                            src="/images/boy/boy-wave-arm.png"
                            alt=""
                            aria-hidden="true"
                            fill
                            priority
                            sizes="(max-width: 768px) 64px, 100px"
                            className="object-contain object-bottom"
                          />
                        </motion.div>

                        <div className="absolute inset-0 z-20">
                          <Image
                            src="/images/boy/boy-front-wave-body.png"
                            alt="3D character waving Hi"
                            fill
                            priority
                            sizes="(max-width: 768px) 64px, 100px"
                            className="object-contain object-bottom"
                          />
                        </div>
                      </div>
                    ) : null}
                  </motion.div>

                  {/* Subtle ground contact shadow */}
                  <div
                    aria-hidden="true"
                    className="mx-auto -mt-1 h-2 w-10 rounded-full bg-black/85 shadow-[0_0_16px_rgba(0,123,255,0.22)] sm:w-14"
                  />
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Centered Bottom Editorial Block (no horizontal border line above it): SEO <h1> + Connect CTA */}
        <div className="flex flex-col items-center gap-6 pt-2 text-center">
          <h1 className="mx-auto max-w-3xl text-base leading-relaxed font-normal text-[#949ba5] sm:text-lg sm:leading-8 md:text-[1.1875rem]">
            {seoPrefix}{" "}
            <span className="font-medium text-[#38bdf8]">{seoHighlight}</span>
            {seoSuffix}
          </h1>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#007bff] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,123,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a88ff]"
          >
            <span>Connect</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
