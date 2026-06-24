"use client";

import { useEffect, useRef } from "react";
import { Workflow } from "lucide-react";
import { processSteps } from "@/data/process";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";
import { cn } from "@/lib/cn";

// Simple, clean numbered bead — flat fill, a concentric ring outline that
// separates it from the connecting line, and a soft shadow.
function StepCircle({ n, className }: { n: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-full bg-primary font-display text-white",
        className,
      )}
      style={{
        boxShadow:
          "0 0 0 4px var(--bg), 0 0 0 5px color-mix(in srgb, var(--primary) 28%, transparent), 0 6px 16px -5px color-mix(in srgb, var(--primary) 40%, transparent)",
      }}
    >
      {n}
    </span>
  );
}

// Desktop wave geometry (viewBox 1000 x H). Gentle, low-amplitude S-curve.
// Labels sit on the OUTSIDE of each node (up→above, down→below).
const NODE_X = [125, 375, 625, 875];
const H = 420;
const UP_Y = 168;
const DOWN_Y = 252;
const wavePath = `M ${NODE_X[0]},${UP_Y} C 250,${UP_Y} 250,${DOWN_Y} ${NODE_X[1]},${DOWN_Y} C 500,${DOWN_Y} 500,${UP_Y} ${NODE_X[2]},${UP_Y} C 750,${UP_Y} 750,${DOWN_Y} ${NODE_X[3]},${DOWN_Y}`;
// progress at which each step fades in (as the line draws left → right)
const THRESHOLDS = [0.02, 0.32, 0.6, 0.86];

export function Process() {
  const waveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = waveRef.current;
    if (!root) return;
    const path = root.querySelector<SVGPathElement>("path");
    const steps = Array.from(
      root.querySelectorAll<HTMLElement>("[data-threshold]"),
    );
    if (!path) return;

    const apply = (p: number) => {
      path.style.strokeDashoffset = `${1 - p}`;
      for (const el of steps) {
        const t = Number(el.dataset.threshold) || 0;
        el.style.opacity = p >= t ? "1" : "0";
      }
    };

    if (document.documentElement.hasAttribute("data-still")) {
      apply(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // draw as the wave area travels from 88% → 42% of the viewport
      const start = vh * 0.88;
      const end = vh * 0.42;
      const p = Math.max(0, Math.min(1, (start - r.top) / (start - end)));
      apply(p);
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
    <section id="process" className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]">
      <SectionTag icon={Workflow}>Process</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]"
      >
        A simple, proven way to{" "}
        <span className="font-serif-italic text-fg-muted">work together</span>.
      </Reveal>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
        From first call to long-term growth — here&apos;s how a project runs with
        me.
      </p>

      {/* ===== desktop: wave drawn on scroll, steps fade in ===== */}
      <div ref={waveRef} className="relative mt-16 hidden h-[420px] lg:block">
        <svg
          viewBox={`0 0 1000 ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <path
            d={wavePath}
            pathLength={1}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>

        {processSteps.map((step, i) => {
          const up = i % 2 === 0;
          const left = `${(NODE_X[i] / 1000) * 100}%`;
          const cy = up ? UP_Y : DOWN_Y;
          const t = THRESHOLDS[i];
          return (
            <div key={step.id}>
              {/* node circle */}
              <div
                data-threshold={t}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-700 ease-out"
                style={{ left, top: cy }}
              >
                <StepCircle n={step.index} className="size-12 text-lg" />
              </div>

              {/* label outside the node */}
              <div
                data-threshold={t}
                className="absolute w-[12rem] -translate-x-1/2 text-center opacity-0 transition-opacity duration-700 ease-out"
                style={up ? { left, bottom: H - (cy - 30) } : { left, top: cy + 30 }}
              >
                <h4 className="font-display text-lg leading-tight">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== mobile / tablet: vertical timeline ===== */}
      <div className="relative mt-12 pl-12 lg:hidden">
        <span
          aria-hidden
          className="absolute left-[18px] top-3 bottom-3 w-[2px] rounded-full bg-[color-mix(in_srgb,var(--primary)_45%,transparent)]"
        />
        {processSteps.map((step) => (
          <Reveal key={step.id} className="relative pb-9 last:pb-0">
            <span className="absolute -left-12 top-0">
              <StepCircle n={step.index} className="size-9 text-sm" />
            </span>
            <h4 className="font-display text-lg leading-tight">{step.title}</h4>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-fg-muted">
              {step.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
