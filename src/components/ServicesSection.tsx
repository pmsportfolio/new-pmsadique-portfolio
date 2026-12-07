"use client";

import {
  Code2,
  Film,
  Megaphone,
  Palette,
  SearchCheck,
  Share2,
  ArrowUpRight,
} from "lucide-react";
import { servicesList, type ServiceItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const iconMap: Record<ServiceItem["iconName"], typeof Palette> = {
  Palette,
  Film,
  Megaphone,
  Code2,
  SearchCheck,
  Share2,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 -z-10 h-96 w-96 rounded-full bg-[#4263FF]/10 blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          id="services-heading"
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <SectionHeading
            eyebrow="SERVICES"
            title="Focused capabilities across design, web & growth."
            description="Six core disciplines tailored to build memorable brand presence and cohesive digital experiences."
          />
          <Reveal delay={0.12}>
            <a
              href="#contact"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#111318] px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-[#4263FF]/60 hover:bg-[#161922]"
            >
              <span>Discuss a scope</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#4263FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {servicesList.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <Reveal key={service.id} delay={0.05 * index}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#4263FF]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                  {/* Subtle gradient aura on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#4263FF]/[0.07] via-transparent to-[#7C3AED]/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#4263FF] transition-all duration-300 group-hover:border-[#4263FF]/50 group-hover:bg-[#4263FF] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs tracking-widest text-white/30 transition-colors group-hover:text-[#9DB1FF]">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="relative mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#08090D]/80 px-3 py-1 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
