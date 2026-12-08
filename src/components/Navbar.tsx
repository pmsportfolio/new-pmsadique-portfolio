"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#05070a]/85 py-3.5 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group inline-flex items-center font-display text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007bff] sm:text-2xl"
        >
          <span>SADiQUE</span>
          <span className="text-[#007bff] transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#0b1017]/80 px-2 py-1.5 backdrop-blur-md md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff] ${
                    isActive
                      ? "text-white"
                      : "text-[#949ba5] hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.09] ring-1 ring-white/[0.12]"
                    />
                  ) : null}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Action + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden items-center gap-2 rounded-full bg-[#007bff] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,123,255,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1a88ff] hover:shadow-[0_0_32px_rgba(0,123,255,0.48)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff] sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0b1017] text-white transition-colors hover:border-[#007bff]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007bff] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1017]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#007bff]/15 text-white"
                          : "text-[#949ba5] hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#007bff]" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#007bff] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a88ff]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 text-center font-mono text-xs text-[#949ba5]">
                {siteConfig.domain}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
