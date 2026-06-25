"use client";

import { useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { GitBranch, Github, Star, Download, ArrowUpRight } from "lucide-react";
import {
  openSource,
  openSourceSummary,
  type OpenSourceProject,
} from "@/data/openSource";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

export function OpenSource() {
  const [active, setActive] = useState<OpenSourceProject | null>(null);

  // raw cursor position → spring for a smooth trailing follow
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 30, mass: 0.4 });
  const y = useSpring(my, { stiffness: 320, damping: 30, mass: 0.4 });

  return (
    <section
      id="opensource"
      className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]"
    >
      <SectionTag icon={GitBranch}>Open Source</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]"
      >
        Building <span className="font-serif-italic text-fg-muted">in the open</span>.
      </Reveal>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
        Beyond client work, I publish open-source tools and contribute to the
        packages developers build with every day.
      </p>
      <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-fg-subtle">
        {openSourceSummary}
      </p>

      {/* clean list of repos with a cursor-following preview */}
      <div
        className="relative mt-10 border-t border-line"
        onMouseMove={(e) => {
          mx.set(e.clientX);
          my.set(e.clientY);
        }}
        onMouseLeave={() => setActive(null)}
      >
        {openSource.map((p, i) => (
          <Reveal
            key={p.name}
            delay={i * 50}
            as="a"
            href={p.href}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setActive(p)}
            className="group flex items-center gap-4 border-b border-line py-5 sm:gap-6 sm:py-6"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-bg text-primary ring-1 ring-line sm:size-12">
              <Github className="size-5" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h4 className="font-display text-lg leading-tight transition-colors group-hover:text-primary sm:text-xl">
                  {p.name}
                </h4>
                {p.badge && (
                  <span className="rounded-full bg-primary/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-fg-muted">
                {p.description}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-fg-subtle">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-primary" />
                  {p.language}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="size-3.5" />
                  {p.stars}
                </span>
                {p.downloads && (
                  <span className="flex items-center gap-1">
                    <Download className="size-3.5" />
                    {p.downloads}
                  </span>
                )}
                <span className="text-fg-muted">{p.linkLabel}</span>
              </div>
            </div>

            <ArrowUpRight className="size-5 shrink-0 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
          </Reveal>
        ))}
      </div>

      {/* floating preview that trails the cursor (desktop only) */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden lg:block"
        style={{ x, y }}
      >
        <AnimatePresence>
          {active && (
            <motion.div
              key={active.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-[19rem] -translate-y-1/2 translate-x-7 overflow-hidden rounded-xl bg-surface shadow-soft ring-1 ring-line"
            >
              <div className="relative aspect-[16/10] w-full bg-surface-2">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="304px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                <span className="truncate font-display text-[13px]">
                  {active.name}
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                  {active.linkLabel}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* profile CTA */}
      <Reveal className="mt-7">
        <a
          href="https://github.com/asif-jalil"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
        >
          <Github className="size-4" />
          View more on GitHub
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </section>
  );
}
