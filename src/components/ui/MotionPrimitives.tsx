"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "text-left";
  const HeadingTag = as;

  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#060709]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#949ba5] uppercase">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#007bff]"
          aria-hidden="true"
        />
        {eyebrow}
      </span>
      <HeadingTag className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </HeadingTag>
      {description ? (
        <p className="text-base leading-relaxed text-[#949ba5] sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
