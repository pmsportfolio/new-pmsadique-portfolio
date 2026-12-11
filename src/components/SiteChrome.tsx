"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { SiteInfoConfig } from "@/lib/cms-store";

interface SiteChromeProps {
  siteInfo: SiteInfoConfig;
  children: ReactNode;
}

export function SiteChrome({ siteInfo, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[#000000] text-white">
      <Navbar brandName={siteInfo.brandName} domain={siteInfo.domain} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer siteInfo={siteInfo} />
    </div>
  );
}
