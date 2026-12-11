"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";
import type { SiteInfoConfig } from "@/lib/cms-store";

export function Footer({ siteInfo }: { siteInfo?: SiteInfoConfig }) {
  const currentYear = new Date().getFullYear();
  const brand = siteInfo?.brandName ?? siteConfig.brandName;
  const tagline = siteInfo?.tagline ?? siteConfig.tagline;
  const domain = siteInfo?.domain ?? siteConfig.domain;
  const fullName = siteInfo?.fullName ?? siteConfig.fullName;
  const socials = siteInfo?.socialLinks ?? siteConfig.socialLinks;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-black py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center font-display text-2xl font-extrabold tracking-tight text-white"
            >
              <span>{brand.replace(/\.$/, "")}</span>
              <span className="text-[#007bff]">.</span>
            </Link>
            <p className="mt-3 text-base font-medium text-[#949ba5]">
              {tagline}
            </p>
            <p className="mt-2 font-mono text-xs text-white/40">{domain}</p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-medium tracking-[0.2em] text-white/50 uppercase">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#949ba5] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-medium tracking-[0.2em] text-white/50 uppercase">
              Connect
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-[#949ba5] transition-colors hover:text-white"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#007bff]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[#949ba5]">
            &copy; {currentYear} {fullName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#060709] px-4 py-2 font-mono text-xs text-[#949ba5] transition-colors hover:border-[#007bff]/50 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
