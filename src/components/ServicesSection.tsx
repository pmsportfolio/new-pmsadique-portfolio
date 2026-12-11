"use client";

import Link from "next/link";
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

interface ServicesSectionProps {
  headingAs?: "h1" | "h2";
  headingTitle?: string;
  headingDescription?: string;
  services?: ServiceItem[];
}

export function ServicesSection({
  headingAs = "h2",
  headingTitle = "Focused capabilities across design, web & growth.",
  headingDescription = "Six core disciplines tailored to build memorable brand presence and cohesive digital experiences.",
  services = servicesList,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative border-t border-white/[0.06] bg-[#000000] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 -z-10 h-96 w-96 rounded-full bg-[#007bff]/[0.03] blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div
          id="services-heading"
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <SectionHeading
            as={headingAs}
            eyebrow="SERVICES"
            title={headingTitle}
            description={headingDescription}
          />
          <Reveal delay={0.12}>
            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-[#060709] px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-[#007bff]/60 hover:bg-[#0b0d12]"
            >
              <span>Request a Service Quote</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#007bff] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <Reveal key={service.id} delay={0.05 * index}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060709] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/45 hover:shadow-[0_18px_40px_rgba(0,123,255,0.06)]">
                  {/* Animated top accent hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#007bff] via-[#38bdf8] to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#000000] text-[#007bff] transition-all duration-300 group-hover:border-[#007bff]/50 group-hover:bg-[#007bff] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-2xl font-extrabold text-white/[0.08] transition-colors group-hover:text-[#38bdf8]/40">
                        {service.index}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-xl font-bold text-white">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#949ba5] sm:text-[15px]">
                      {service.description}
                    </p>
                  </div>

                  <div className="relative mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#000000] px-3 py-1 font-mono text-[11px] text-[#949ba5]"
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
