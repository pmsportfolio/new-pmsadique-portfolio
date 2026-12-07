"use client";

import { skillsAndTools } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const categoryAccent: Record<string, string> = {
  Design: "text-[#9DB1FF] border-[#4263FF]/30 bg-[#4263FF]/10",
  Motion: "text-purple-300 border-purple-500/30 bg-purple-500/10",
  Development: "text-sky-300 border-sky-400/30 bg-sky-400/10",
  Growth: "text-indigo-300 border-indigo-400/30 bg-indigo-400/10",
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] bg-[#0B0D13] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="skills-heading">
          <SectionHeading
            eyebrow="SKILLS & TOOLS"
            title="A curated stack for craft, speed & reach."
            description="Every tool in the workflow serves a purpose—from vector geometry and motion timelines to modern web architecture and performance marketing."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillsAndTools.map((tool, index) => (
            <Reveal key={tool.name} delay={0.04 * index}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111318] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4263FF]/45 hover:bg-[#151822]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#08090D] font-display text-sm font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:border-[#4263FF]/60 group-hover:bg-[#4263FF]/15 group-hover:text-[#9DB1FF]">
                      {tool.shortCode}
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase ${
                        categoryAccent[tool.category] ??
                        "border-white/10 bg-white/5 text-[#A1A1AA]"
                      }`}
                    >
                      {tool.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {tool.summary}
                  </p>
                </div>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-[#4263FF]/35 via-purple-500/20 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
