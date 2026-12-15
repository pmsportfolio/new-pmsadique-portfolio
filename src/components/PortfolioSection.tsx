"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, X } from "lucide-react";
import {
  portfolioBoards,
  type BoardWorkItem,
  type PortfolioBoard,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface PortfolioSectionProps {
  showViewAllLink?: boolean;
  boards?: PortfolioBoard[];
}

export interface ShowcaseWorkItem {
  id: string;
  category: string;
  companyName: string;
  title: string;
  subtitle: string;
  summary: string;
  mainImage: string;
  imageAlt: string;
  galleryImages: string[];
  fullDetails?: string;
  liveUrl?: string;
  deliverables: string[];
  tools: string[];
  order: number;
}

const normalizeCategory = (val: string) => val.trim().toLowerCase();

function flattenBoardsToShowcase(boards: PortfolioBoard[]): {
  categories: string[];
  works: ShowcaseWorkItem[];
} {
  const categories = boards.map((b) => b.id);
  const works: ShowcaseWorkItem[] = [];
  let seq = 0;

  for (const board of boards) {
    for (const item of board.items) {
      works.push({
        id: item.id,
        category: board.id,
        companyName: item.companyName?.trim() || item.subtitle || board.id,
        title: item.title,
        subtitle: item.subtitle,
        summary: item.description,
        mainImage: item.image,
        imageAlt: item.imageAlt || `${item.title} preview`,
        galleryImages: Array.isArray(item.galleryImages)
          ? item.galleryImages.filter(Boolean)
          : [],
        fullDetails: item.fullDetails,
        liveUrl: item.liveUrl,
        deliverables: item.deliverables ?? [],
        tools: item.tools ?? [],
        order: seq++,
      });
    }
  }

  return { categories, works };
}

export function PortfolioSection({
  showViewAllLink = false,
  boards = portfolioBoards,
}: PortfolioSectionProps) {
  const { categories, works } = useMemo(
    () => flattenBoardsToShowcase(boards),
    [boards],
  );

  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [isTuckingOut, setIsTuckingOut] = useState(false);
  const [transitionBanner, setTransitionBanner] = useState<string | null>(null);
  const [selectedWorkModal, setSelectedWorkModal] =
    useState<ShowcaseWorkItem | null>(null);

  const bannerTimerRef = useRef<number | null>(null);
  const tuckTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Auto-calculated works per category directly from Firestore items
  const worksByCategory = useMemo(() => {
    return categories.map((cat) => ({
      category: cat,
      items: works
        .filter((w) => normalizeCategory(w.category) === normalizeCategory(cat))
        .sort((a, b) => a.order - b.order),
    }));
  }, [categories, works]);

  const safeCatIndex =
    activeCatIndex >= 0 && activeCatIndex < worksByCategory.length
      ? activeCatIndex
      : 0;
  const currentGroup = worksByCategory[safeCatIndex] || {
    category: categories[0] || "",
    items: [],
  };
  const currentItems = currentGroup.items;
  const totalInCategory = currentItems.length;
  const safeItemIndex =
    totalInCategory > 0
      ? Math.min(Math.max(0, activeItemIndex), totalInCategory - 1)
      : 0;
  const activeWork: ShowcaseWorkItem | null =
    currentItems[safeItemIndex] || null;

  // Fill ratio (0 to 1) — visual fill ONLY, zero % text shown
  const fillRatio =
    totalInCategory > 0 ? (safeItemIndex + 1) / totalInCategory : 0;

  const triggerCategoryTransition = useCallback(
    (nextCatIdx: number, nextItemIdx: number) => {
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
      const nextCatName = worksByCategory[nextCatIdx]?.category || "";
      setActiveCatIndex(nextCatIdx);
      setActiveItemIndex(nextItemIdx);
      setTransitionBanner(nextCatName);
      bannerTimerRef.current = window.setTimeout(() => {
        setTransitionBanner(null);
        bannerTimerRef.current = null;
      }, 1200);
    },
    [worksByCategory],
  );

  useEffect(() => {
    return () => {
      if (bannerTimerRef.current !== null) {
        window.clearTimeout(bannerTimerRef.current);
      }
      if (tuckTimerRef.current !== null) {
        window.clearTimeout(tuckTimerRef.current);
      }
    };
  }, []);

  // Manual Next (never auto-advances)
  const handleNext = useCallback(() => {
    if (worksByCategory.length === 0) return;
    if (totalInCategory > 0 && safeItemIndex + 1 < totalInCategory) {
      setActiveItemIndex(safeItemIndex + 1);
    } else {
      const nextCatIdx = (safeCatIndex + 1) % worksByCategory.length;
      triggerCategoryTransition(nextCatIdx, 0);
    }
  }, [
    safeCatIndex,
    safeItemIndex,
    totalInCategory,
    triggerCategoryTransition,
    worksByCategory.length,
  ]);

  const triggerAnimatedNext = useCallback(() => {
    if (isTuckingOut || worksByCategory.length === 0) return;
    if (totalInCategory <= 1) {
      handleNext();
      return;
    }
    setIsTuckingOut(true);
    tuckTimerRef.current = window.setTimeout(() => {
      handleNext();
      setIsTuckingOut(false);
      tuckTimerRef.current = null;
    }, 380);
  }, [handleNext, isTuckingOut, totalInCategory, worksByCategory.length]);

  // Manual Prev
  const handlePrev = useCallback(() => {
    if (tuckTimerRef.current !== null) {
      window.clearTimeout(tuckTimerRef.current);
      tuckTimerRef.current = null;
      setIsTuckingOut(false);
    }
    if (worksByCategory.length === 0) return;
    if (safeItemIndex > 0) {
      setActiveItemIndex(safeItemIndex - 1);
    } else {
      const prevCatIdx =
        (safeCatIndex - 1 + worksByCategory.length) % worksByCategory.length;
      const prevLen = worksByCategory[prevCatIdx]?.items.length || 1;
      triggerCategoryTransition(prevCatIdx, Math.max(0, prevLen - 1));
    }
  }, [
    safeCatIndex,
    safeItemIndex,
    triggerCategoryTransition,
    worksByCategory,
  ]);

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedWorkModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedWorkModal(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedWorkModal]);

  // Circular SVG ring math (visual fill only, zero percentage text)
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - fillRatio);

  const hasExtendedDetails = Boolean(
    activeWork &&
      (activeWork.galleryImages.length > 0 ||
        activeWork.fullDetails?.trim() ||
        activeWork.liveUrl?.trim() ||
        activeWork.deliverables.length > 0 ||
        activeWork.tools.length > 0),
  );

  const paddedStep = String(safeItemIndex + 1).padStart(2, "0");
  const paddedTotal = String(totalInCategory).padStart(2, "0");

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="relative border-t border-white/[0.06] bg-[#050505] px-4 py-20 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Header */}
        <Reveal className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090c12] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.24em] text-[#949ba5] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
            SELECTED WORKS
          </span>

          <h2
            id="works-heading"
            className="mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Curated digital &amp; creative showcase.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#949ba5] sm:text-base">
            Step through selected client work across web engineering, branding,
            social media creatives, and search growth campaigns.
          </p>
        </Reveal>

        {/* Category Toggle Tabs with Dynamic Auto Count */}
        <div
          role="tablist"
          aria-label="Filter portfolio works by category"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          {worksByCategory.map((group, idx) => {
            const isActive = idx === safeCatIndex;
            return (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  if (bannerTimerRef.current !== null) {
                    window.clearTimeout(bannerTimerRef.current);
                    bannerTimerRef.current = null;
                  }
                  if (tuckTimerRef.current !== null) {
                    window.clearTimeout(tuckTimerRef.current);
                    tuckTimerRef.current = null;
                  }
                  setIsTuckingOut(false);
                  setTransitionBanner(null);
                  setActiveCatIndex(idx);
                  setActiveItemIndex(0);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  isActive
                    ? "border-[#007bff] bg-[#007bff] text-white shadow-[0_0_24px_rgba(0,123,255,0.35)]"
                    : "border-white/10 bg-[#090c12] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <span>{group.category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? "bg-black/25 text-white"
                      : "bg-white/5 text-zinc-300"
                  }`}
                >
                  {group.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Heading + 0-to-Total Line Indicator (No % Text) */}
        <div className="mx-auto mt-8 max-w-xl">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-base font-bold tracking-wider text-white uppercase sm:text-lg">
              {currentGroup.category}
            </h3>
            <span className="font-mono text-xs text-zinc-400">
              {totalInCategory > 0
                ? `${safeItemIndex + 1} / ${totalInCategory}`
                : "0 / 0"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold text-zinc-400">
              0
            </span>
            <div
              aria-hidden="true"
              className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full bg-[#007bff] transition-all duration-300 ease-out"
                style={{ width: `${fillRatio * 100}%` }}
              />
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#3b82f6]">
              {totalInCategory}
            </span>
          </div>
        </div>

        {/* Main Presentation Frame */}
        <div
          tabIndex={0}
          aria-label="Portfolio showcase deck"
          onKeyDown={(e) => {
            if (selectedWorkModal) return;
            if (e.key === "ArrowRight") {
              e.preventDefault();
              triggerAnimatedNext();
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              handlePrev();
            }
          }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#090c12] p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007bff]/50 sm:p-10"
        >
          {/* Brief Category Transition Flash Banner */}
          {transitionBanner ? (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#050505]/92 backdrop-blur-md transition-opacity duration-300">
              <span className="mb-2 text-[11px] tracking-[0.25em] text-[#3b82f6] uppercase">
                Entering Category
              </span>
              <h4 className="px-4 text-center text-2xl font-bold tracking-wider text-white uppercase sm:text-4xl">
                {transitionBanner}
              </h4>
            </div>
          ) : null}

          {activeWork ? (
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left: Company & Work Details + Circular Fill Ring + View More */}
              <div className="space-y-5 lg:col-span-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[11px] font-semibold tracking-widest text-[#3b82f6] uppercase">
                        {activeWork.companyName}
                      </p>
                      <span className="rounded-full border border-white/10 bg-[#05070a] px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
                        {activeWork.category}
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                      {activeWork.title}
                    </h4>
                  </div>

                  {/* Circular Fill Ring (Visual Fill Only, Zero % Text) */}
                  <div
                    aria-label={`Item ${safeItemIndex + 1} of ${totalInCategory}`}
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center"
                  >
                    <svg className="h-12 w-12 -rotate-90" viewBox="0 0 40 40">
                      <circle
                        cx="20"
                        cy="20"
                        r={radius}
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="3"
                        fill="transparent"
                      />
                      <circle
                        cx="20"
                        cy="20"
                        r={radius}
                        stroke="#007bff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-300 ease-out"
                      />
                    </svg>
                    <span className="absolute font-mono text-[10px] font-bold text-zinc-200">
                      {paddedStep}/{paddedTotal}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-zinc-400">
                  {activeWork.summary}
                </p>

                {/* Action Row: Prev / Next + View More */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="rounded-xl border border-white/15 bg-[#05070a] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-white/10"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={triggerAnimatedNext}
                    disabled={isTuckingOut}
                    className="rounded-xl bg-[#007bff] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0069d9] disabled:opacity-80"
                  >
                    Next →
                  </button>
                  {hasExtendedDetails ? (
                    <button
                      type="button"
                      onClick={() => setSelectedWorkModal(activeWork)}
                      className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:border-[#3b82f6]/50 hover:bg-white/10 hover:text-white"
                    >
                      {activeWork.galleryImages.length > 0
                        ? `More from ${activeWork.companyName}`
                        : "View More Details"}
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Right: Stacked Cards Deck (Left-Side Tuck-Under to Bottom) */}
              <div
                role="button"
                tabIndex={0}
                aria-label={`Next work from ${activeWork.title}`}
                onClick={triggerAnimatedNext}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    triggerAnimatedNext();
                  }
                }}
                onTouchStart={(e) => {
                  touchStartXRef.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  const startX = touchStartXRef.current;
                  const endX = e.changedTouches[0]?.clientX ?? null;
                  touchStartXRef.current = null;
                  if (startX === null || endX === null) return;
                  const delta = startX - endX;
                  if (delta > 45) {
                    triggerAnimatedNext();
                  } else if (delta < -45) {
                    handlePrev();
                  }
                }}
                className="relative flex min-h-[310px] cursor-pointer items-center justify-center select-none focus:outline-none sm:min-h-[360px] lg:col-span-7"
              >
                {/* Bottom / Backmost Card (Where the tucked card lands) */}
                {totalInCategory > 2 ? (
                  <div
                    aria-hidden="true"
                    className={`absolute aspect-[4/3] w-full max-w-[380px] rounded-2xl border border-white/10 bg-[#0b0f17] transition-all duration-500 ease-out ${
                      isTuckingOut
                        ? "z-10 translate-x-2.5 -translate-y-1.5 rotate-1 scale-[0.98] opacity-85"
                        : "z-0 translate-x-6 -translate-y-4 rotate-3 scale-[0.95] opacity-55"
                    }`}
                  />
                ) : null}

                {/* Second Card Rising Forward */}
                {totalInCategory > 1 ? (
                  <div
                    aria-hidden="true"
                    className={`absolute aspect-[4/3] w-full max-w-[380px] rounded-2xl border border-white/15 bg-[#101622] transition-all duration-500 ease-out ${
                      isTuckingOut
                        ? "z-20 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100"
                        : "z-10 translate-x-3 -translate-y-2 rotate-1.5 scale-[0.975] opacity-80"
                    }`}
                  />
                ) : null}

                {/* Active Front Card — Sweeps Left & Tucks Down to Bottom of Stack */}
                <div
                  key={`${safeCatIndex}-${activeWork.id}`}
                  className={`relative aspect-[4/3] w-full max-w-[380px] overflow-hidden rounded-2xl border border-white/20 bg-[#05070a] shadow-2xl transition-all duration-500 ease-in-out hover:border-[#3b82f6]/50 ${
                    isTuckingOut
                      ? "z-30 -translate-x-28 translate-y-10 -rotate-12 scale-90 opacity-0"
                      : "z-20 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100"
                  }`}
                >
                  <Image
                    src={activeWork.mainImage}
                    alt={activeWork.imageAlt}
                    fill
                    unoptimized={activeWork.mainImage.startsWith("data:")}
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent p-4">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-[#3b82f6] uppercase">
                          {activeWork.companyName}
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {activeWork.title}
                        </p>
                      </div>
                      {activeWork.galleryImages.length > 0 ? (
                        <span className="rounded-full border border-white/15 bg-[#05070a]/85 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200">
                          +{activeWork.galleryImages.length} more
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-sm text-zinc-400">
              No works added in this category yet.
            </div>
          )}
        </div>

        {showViewAllLink ? (
          <Reveal className="mt-14 flex justify-center">
            <Link
              href="/#works"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060709] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#38bdf8]/50 hover:bg-[#0b0d12]"
            >
              <span>Explore All Selected Works</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#007bff] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        ) : null}
      </div>

      {/* View More Company Details & Gallery Modal */}
      {selectedWorkModal ? (
        <div
          onClick={() => setSelectedWorkModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="work-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-3xl space-y-6 overflow-y-auto rounded-2xl border border-white/15 bg-[#090c12] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#3b82f6] uppercase">
                  {selectedWorkModal.companyName} · {selectedWorkModal.category}
                </p>
                <h3
                  id="work-modal-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {selectedWorkModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWorkModal(null)}
                aria-label="Close project details"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">
              {selectedWorkModal.fullDetails?.trim() ||
                selectedWorkModal.summary}
            </p>

            {/* Gallery Images (Cover + Extra Company Shots) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                selectedWorkModal.mainImage,
                ...selectedWorkModal.galleryImages,
              ].map((img, index) => (
                <div
                  key={`${selectedWorkModal.id}-gal-${index}`}
                  className="relative h-56 overflow-hidden rounded-xl border border-white/10 bg-[#05070a]"
                >
                  <Image
                    src={img}
                    alt={`${selectedWorkModal.companyName} work ${index + 1}`}
                    fill
                    unoptimized={img.startsWith("data:")}
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Deliverables & Tools Breakdown */}
            {selectedWorkModal.deliverables.length > 0 ||
            selectedWorkModal.tools.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-white/[0.08] bg-[#05070a] p-5 sm:grid-cols-2">
                {selectedWorkModal.deliverables.length > 0 ? (
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#949ba5] uppercase">
                      <Layers
                        className="h-3.5 w-3.5 text-[#007bff]"
                        aria-hidden="true"
                      />
                      Deliverables
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-white">
                      {selectedWorkModal.deliverables.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {selectedWorkModal.tools.length > 0 ? (
                  <div>
                    <p className="font-mono text-[11px] tracking-wider text-[#949ba5] uppercase">
                      Tools &amp; Stack
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedWorkModal.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-white/10 bg-[#090c12] px-3 py-1 font-mono text-xs text-white"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                {selectedWorkModal.liveUrl?.trim() ? (
                  <a
                    href={selectedWorkModal.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#007bff] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0069d9]"
                  >
                    Visit Live Project ↗
                  </a>
                ) : null}
                <Link
                  href="/contact"
                  onClick={() => setSelectedWorkModal(null)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <span>Request Similar Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWorkModal(null)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export type { BoardWorkItem };
