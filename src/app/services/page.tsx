import type { Metadata } from "next";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Services",
  description: `Graphic Design, Video Editing & Motion, Digital Marketing, Website Development, SEO Optimization, and Social Media Management by ${siteConfig.fullName}.`,
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="pt-14 sm:pt-16">
      <ServicesSection />
      <SkillsSection />
      <ProcessSection />
    </div>
  );
}
