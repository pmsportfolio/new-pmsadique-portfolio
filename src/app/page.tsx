import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProcessSection } from "@/components/ProcessSection";
import { getWhatsAppUrl, siteConfig } from "@/data/portfolio";

const HOME_TITLE = "Best Freelance Digital Marketer & SEO Expert Malappuram";
const HOME_DESCRIPTION =
  "Portfolio of Muhammed Sadique, best freelance digital marketer and SEO expert in Malappuram, Kerala, offering SEO, Meta Ads, web design, and branding.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Muhammed Sadique — Digital Marketer, SEO Expert & Web Developer in Malappuram, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl();

  const homeJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.fullName,
      alternateName: siteConfig.brandName,
      url: siteConfig.siteUrl,
      jobTitle: "Freelance Digital Marketer, SEO Expert & Web Developer",
      description: HOME_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Manjeri, Malappuram",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      worksFor: [
        { "@type": "Organization", name: "gab.ads" },
        { "@type": "Organization", name: "RETRO CREATIVE" },
      ],
      sameAs: siteConfig.socialLinks.map((link) => link.href),
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "Muhammed Sadique — Digital Marketing, SEO & Web Development",
      url: siteConfig.siteUrl,
      image: `${siteConfig.siteUrl}/opengraph-image`,
      description: HOME_DESCRIPTION,
      email: siteConfig.contact.email,
      areaServed: [
        { "@type": "City", name: "Manjeri" },
        { "@type": "AdministrativeArea", name: "Malappuram" },
        { "@type": "State", name: "Kerala" },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Manjeri, Malappuram",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      provider: {
        "@type": "Person",
        name: siteConfig.fullName,
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HeroSection />
      <AboutSection compact />
      <SkillsSection />
      <PortfolioSection />
      <ProcessSection />

      {/* Focused Home CTA Band with clean internal links across all 4 routes */}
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
                Explore full{" "}
                <Link
                  href="/services"
                  className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
                >
                  digital marketing and SEO services
                </Link>
                , read insights on the{" "}
                <Link
                  href="/blog"
                  className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
                >
                  SEO &amp; marketing blog
                </Link>
                , or{" "}
                <Link
                  href="/contact"
                  className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
                >
                  contact Muhammed Sadique
                </Link>{" "}
                directly.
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
