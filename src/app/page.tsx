import { HeroSection } from "@/components/HeroSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { AboutPreviewSection } from "@/components/AboutPreviewSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PortfolioSection showViewAllLink />
      <AboutPreviewSection />
    </>
  );
}
