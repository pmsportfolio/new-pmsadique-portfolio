import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { getWhatsAppUrl, siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.fullName} — Creative Designer, Web Developer & Digital Marketer in Manjeri, Malappuram with experience at gab.ads and RETRO CREATIVE.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div className="pt-14 sm:pt-16">
      <AboutSection />
      <SkillsSection />
      <ProcessSection />
      <section className="border-t border-white/[0.06] bg-[#000000] py-20 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl border border-white/[0.08] bg-[#060709] px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#38bdf8] uppercase">
              DIRECT COLLABORATION
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to grow your brand, search rankings, or website?
            </h2>
            <p className="mt-2 text-sm text-[#949ba5] sm:text-base">
              Reach out directly on WhatsApp or send your project brief through
              the contact form.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,123,255,0.35)] transition-colors hover:bg-[#1a88ff]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#000000] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#38bdf8]/50"
            >
              <span>Contact Form</span>
              <ArrowUpRight className="h-4 w-4 text-[#007bff]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
