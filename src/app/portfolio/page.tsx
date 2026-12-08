import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PortfolioSection } from "@/components/PortfolioSection";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Explore selected graphic design, branding, motion graphics, web development, and SEO & digital marketing work by ${siteConfig.fullName}.`,
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <div className="pt-14 sm:pt-16">
      <PortfolioSection />
      <section className="border-t border-white/[0.06] bg-[#05070a] py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#38bdf8] uppercase">
              CUSTOM PROJECTS
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Want to build something tailored for your brand?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a88ff]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
