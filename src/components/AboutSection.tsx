"use client";

import { Compass, Lightbulb, Layers, MapPin } from "lucide-react";
import { aboutContent, siteConfig } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const pillarIcons = [Lightbulb, Compass, Layers];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-[#7C3AED]/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <div className="lg:col-span-6">
            <div id="about-heading">
              <SectionHeading
                eyebrow={aboutContent.eyebrow}
                title={aboutContent.heading}
              />
            </div>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg sm:leading-8">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={0.08 * (index + 1)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Editable Profile Details Card */}
            <Reveal delay={0.22}>
              <div className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#111318] p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                    Availability
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {siteConfig.contact.availability}
                  </p>
                </div>
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                    <MapPin className="h-3 w-3 text-[#4263FF]" aria-hidden="true" />
                    Base
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-white">
                    {siteConfig.contact.location}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Core Creative Pillars */}
          <div className="flex flex-col justify-center gap-4 lg:col-span-6">
            {aboutContent.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <Reveal key={pillar.title} delay={0.08 * index}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111318] p-6 transition-all duration-300 hover:border-[#4263FF]/45 hover:bg-[#141720] sm:p-7">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#4263FF]/0 blur-2xl transition-all duration-500 group-hover:bg-[#4263FF]/15"
                    />
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] text-[#4263FF] transition-colors duration-300 group-hover:border-[#4263FF]/40 group-hover:bg-[#4263FF]/10">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                            {pillar.title}
                          </h3>
                          <span className="font-mono text-xs text-white/30">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
