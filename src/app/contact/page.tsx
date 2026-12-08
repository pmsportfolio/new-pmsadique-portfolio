import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.fullName} for digital marketing, SEO optimization, web development, and creative design inquiries.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
