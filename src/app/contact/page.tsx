import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { siteConfig } from "@/data/portfolio";
import { getCmsState } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

const CONTACT_TITLE =
  "Contact Muhammed Sadique | SEO Expert Malappuram, Kerala";
const CONTACT_DESCRIPTION =
  "Contact Muhammed Sadique, freelance SEO expert and web developer in Manjeri, Malappuram. Reach out via contact form or WhatsApp for your project.";

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.siteUrl}/contact`,
  },
  openGraph: {
    type: "website",
    url: `${siteConfig.siteUrl}/contact`,
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Contact Muhammed Sadique — Freelance SEO Expert in Malappuram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default async function ContactPage() {
  const cms = await getCmsState();

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    url: `${cms.siteInfo.siteUrl}/contact`,
    mainEntity: {
      "@type": "Person",
      name: cms.siteInfo.fullName,
      email: cms.siteInfo.email,
      jobTitle: "Freelance Digital Marketer, SEO Expert & Web Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Manjeri, Malappuram",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: cms.siteInfo.email,
        availableLanguage: ["English", "Malayalam"],
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactSection siteInfo={cms.siteInfo} services={cms.services} />
    </>
  );
}
