import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { siteConfig } from "@/data/portfolio";
import { getCmsState } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

const SERVICES_TITLE =
  "Digital Marketing, SEO & Web Services | Malappuram, Kerala";
const SERVICES_DESCRIPTION =
  "Digital marketing, technical SEO, Meta Ads, Next.js web development, and graphic/motion design services in Malappuram, Kerala by Muhammed Sadique.";

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.siteUrl}/services`,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/services`,
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Digital Marketing, SEO & Web Development Services in Malappuram, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default async function ServicesPage() {
  const cms = await getCmsState();

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Digital Marketing, SEO & Web Development Services in Malappuram, Kerala",
    url: `${cms.siteInfo.siteUrl}/services`,
    itemListElement: cms.services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        areaServed: "Malappuram, Kerala",
        provider: {
          "@type": "Person",
          name: cms.siteInfo.fullName,
          url: cms.siteInfo.siteUrl,
        },
      },
    })),
  };

  return (
    <div className="pt-14 sm:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ServicesSection
        services={cms.services}
        headingAs="h1"
        headingTitle="Digital Marketing, SEO & Web Development Services in Malappuram, Kerala"
        headingDescription="End-to-end SEO optimization, social media marketing, Meta Ads performance campaigns, custom Next.js and WordPress development, and graphic/motion design."
      />
      <SkillsSection skills={cms.skillsAndTools} />
      <ProcessSection />

      {/* Internal Navigation Strip */}
      <section className="border-t border-white/[0.06] bg-[#000000] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.08] bg-[#060709] px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Explore portfolio work or start a conversation
            </h2>
            <p className="mt-1.5 text-sm text-[#949ba5]">
              Learn more{" "}
              <Link
                href="/#about"
                className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
              >
                about {cms.siteInfo.fullName}
              </Link>
              , view{" "}
              <Link
                href="/#works"
                className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
              >
                selected creative works
              </Link>
              , or read the{" "}
              <Link
                href="/blog"
                className="text-white underline decoration-[#007bff]/60 underline-offset-4 hover:text-[#38bdf8]"
              >
                SEO insights blog
              </Link>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a88ff]"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
