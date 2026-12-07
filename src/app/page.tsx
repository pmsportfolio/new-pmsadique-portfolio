import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SkillsSection } from "@/components/SkillsSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="relative flex min-h-screen flex-col bg-[#08090D] text-white">
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <SkillsSection />
          <PortfolioSection />
          <ProcessSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
