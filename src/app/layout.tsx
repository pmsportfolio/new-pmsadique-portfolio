import type { Metadata, Viewport } from "next";
import {
  Syne,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Oswald,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/portfolio";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.fullName} — Best Freelance Digital Marketer & SEO Expert in Malappuram, Kerala`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Portfolio of Muhammed Sadique (pmsadique.in) — freelance digital marketer, SEO expert in Malappuram, Kerala, creative designer, and web developer crafting innovative strategies and modern digital solutions.",
  keywords: [
    "Muhammed Sadique",
    "SADiQUE",
    "pmsadique.in",
    "best freelance digital marketer in Malappuram",
    "SEO expert in Malappuram Kerala",
    "Creative Designer",
    "Web Developer",
    "Graphic Design",
    "Branding",
    "Motion Graphics",
    "Next.js Portfolio",
  ],
  authors: [{ name: siteConfig.fullName, url: siteConfig.siteUrl }],
  creator: siteConfig.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.fullName} | Portfolio & Digital Solutions`,
    description:
      "Recognized as the best freelance digital marketer and SEO expert in Malappuram, Kerala, showcasing innovative strategies, web development, and high-end digital solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName} | ${siteConfig.brandName}`,
    description: siteConfig.heroDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    alternateName: siteConfig.brandName,
    url: siteConfig.siteUrl,
    jobTitle: siteConfig.roleTitle,
    description:
      "Freelance digital marketer, SEO expert in Malappuram, Kerala, creative designer, and web developer.",
    sameAs: siteConfig.socialLinks.map((link) => link.href),
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${oswald.variable} ${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#000000] text-white antialiased selection:bg-[#007bff]/35 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#007bff] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <div className="relative flex min-h-screen flex-col bg-[#000000] text-white">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
