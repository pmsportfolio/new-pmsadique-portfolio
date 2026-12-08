import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProcessSection } from "@/components/ProcessSection";
import { getWhatsAppUrl } from "@/data/portfolio";

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <HeroSection />
      <AboutSection compact />
      <SkillsSection />
      <PortfolioSection />
      <ProcessSection />

      {/* Focused Home CTA Band linking to dedicated Service & Contact pages */}
      <section
        aria-label="Services and Contact Call to Action"
        className="border-t border-white/[0.06] bg-[#000000] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/[0.08] bg-[#060709] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="font-mono text-xs tracking-[0.22em] text-[#38bdf8] uppercase">
                NEXT STEP
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Need branding, SEO, Meta Ads, or a modern Next.js website?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#949ba5] sm:text-base">
                Explore full service details or start a direct conversation for
                your project.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#000000] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#38bdf8]/50"
              >
                <span>View Services</span>
                <ArrowUpRight className="h-4 w-4 text-[#007bff]" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,123,255,0.3)] transition-colors hover:bg-[#1a88ff]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Me</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
