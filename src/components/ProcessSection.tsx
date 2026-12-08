"use client";

import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative border-t border-white/[0.06] bg-[#000000] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-0 -z-10 h-72 w-96 rounded-full bg-[#007bff]/[0.035] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="process-heading">
          <SectionHeading
            eyebrow="MY PROCESS"
            title="A clear workflow from discovery to launch."
            description="Structured collaboration keeps creative direction sharp, timelines predictable, and outcomes aligned with real goals."
            align="center"
          />
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-10 left-10 hidden h-px bg-gradient-to-r from-transparent via-[#007bff]/45 to-transparent lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((item, index) => (
              <Reveal key={item.step} delay={0.07 * index}>
                <div className="group relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#060709] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#007bff]/50">
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#007bff]/35 bg-[#000000] font-mono text-xs font-semibold text-[#38bdf8] transition-colors duration-300 group-hover:bg-[#007bff] group-hover:text-white">
                      {item.step}
                    </span>

                    {index < processSteps.length - 1 ? (
                      <ArrowRight
                        className="hidden h-4 w-4 text-white/25 transition-colors group-hover:text-[#007bff] lg:block"
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="font-mono text-[10px] tracking-widest text-[#007bff] uppercase">
                        Launch
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium tracking-wide text-[#38bdf8]">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#949ba5]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
