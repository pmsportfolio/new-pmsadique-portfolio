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
    default: "Best Freelance Digital Marketer & SEO Expert Malappuram",
    template: "%s",
  },
  description:
    "Portfolio of Muhammed Sadique, best freelance digital marketer and SEO expert in Malappuram, Kerala, offering SEO, Meta Ads, web design, and branding.",
  keywords: [
    "Muhammed Sadique",
    "pmsadique.in",
    "best freelance digital marketer in Malappuram",
    "SEO expert in Malappuram Kerala",
    "freelance web developer Manjeri",
    "Meta Ads strategist Kerala",
    "Creative Designer Malappuram",
  ],
  authors: [{ name: siteConfig.fullName, url: siteConfig.siteUrl }],
  creator: siteConfig.fullName,
  publisher: siteConfig.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: "Best Freelance Digital Marketer & SEO Expert Malappuram",
    description:
      "Portfolio of Muhammed Sadique, best freelance digital marketer and SEO expert in Malappuram, Kerala, offering SEO, Meta Ads, web design, and branding.",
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
    title: "Best Freelance Digital Marketer & SEO Expert Malappuram",
    description:
      "Portfolio of Muhammed Sadique, best freelance digital marketer and SEO expert in Malappuram, Kerala, offering SEO, Meta Ads, web design, and branding.",
    images: ["/opengraph-image"],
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
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.fullName} — ${siteConfig.brandName}`,
    url: siteConfig.siteUrl,
    description:
      "Official portfolio of Muhammed Sadique, freelance digital marketer, SEO expert, creative designer, and web developer in Malappuram, Kerala.",
    inLanguage: "en-US",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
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
