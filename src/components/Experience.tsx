"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

type TimelineItem = {
  key: string;
  start: string;
  end: string;
  role: string;
  org: string;
  href?: string;
  desc?: string;
  kind: "Work" | "Education";
};

const items: TimelineItem[] = [
  ...experience.map((e) => ({
    key: `e${e.id}`,
    start: e.start,
    end: e.end,
    role: e.position,
    org: e.location ? `${e.company} · ${e.location}` : e.company,
    href: e.website,
    desc: e.responsibilities?.join(" · "),
    kind: "Work" as const,
  })),
  ...education.map((e) => ({
    key: `edu${e.id}`,
    start: e.start,
    end: e.end,
    role: `${e.degree} · ${e.subject}`,
    org: e.institute,
    href: e.website,
    kind: "Education" as const,
  })),
];

// Horizontal position of the vertical line, shared by line + dots.
// Mobile: hugs the left edge. Desktop: after the date column.
const LINE_X = "left-[7px] sm:left-[8.5rem]";

export function Experience() {
  const tlRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-still")) {
      setProgress(55);
      return;
    }
    const tl = tlRef.current;
    if (!tl) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const fillPoint = vh * 0.5;
      const p = Math.max(0, Math.min(1, (fillPoint - r.top) / (r.height || 1)));
      setProgress(p * 100);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="experience"
      className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]"
    >
      <SectionTag icon={GraduationCap}>Education &amp; Experience</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]"
      >
        A few years of building{" "}
        <span className="font-serif-italic text-fg-muted">across the stack</span>.
      </Reveal>

      <div ref={tlRef} className="relative mt-12">
        {/* track + scroll-fill */}
        <div
          className={`absolute ${LINE_X} top-1.5 bottom-2 w-[2px] -translate-x-1/2 rounded-full`}
          style={{ background: "color-mix(in srgb, var(--fg) 9%, transparent)" }}
        >
          <div
            className="absolute inset-x-0 top-0 rounded-full bg-primary"
            style={{ height: `${progress}%` }}
          />
        </div>

        {items.map((it) => (
          <div key={it.key} className="relative pb-14 last:pb-0 sm:pb-[5.5rem]">
            {/* dot — centered on the line, aligned to the role baseline */}
            <span
              className={`absolute ${LINE_X} top-[5px] z-10 size-3.5 -translate-x-1/2 rounded-full bg-primary shadow-soft ring-4 ring-bg`}
            />

            <div className="grid gap-x-0 gap-y-1.5 pl-7 sm:grid-cols-[8.5rem_1fr] sm:gap-x-8 sm:pl-0">
              {/* date column (left on desktop, inline label on mobile) */}
              <div className="font-mono text-[11px] uppercase leading-snug tracking-[0.08em] text-fg-subtle sm:pr-7 sm:text-right">
                <span className="text-fg-muted">{it.start}</span>
                <span className="sm:hidden"> — </span>
                <span className="hidden sm:inline"> </span>
                <br className="hidden sm:block" />
                {it.end}
              </div>

              {/* content */}
              <div className="min-w-0">
                <h4 className="font-display text-xl leading-tight sm:text-2xl">
                  {it.role}
                </h4>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  {it.href ? (
                    <a
                      href={it.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-fg-muted transition-colors hover:text-primary"
                    >
                      {it.org}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <span className="text-sm text-fg-muted">{it.org}</span>
                  )}
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                    · {it.kind}
                  </span>
                </div>
                {it.desc && (
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-muted">
                    {it.desc}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
