"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Project } from "@/data/projects";
import { useWork } from "./WorkContext";

/* Wraps the sticky-stacking deck and reports the active card to WorkContext as
   the user scrolls, so the left-hand UserAside can mirror it. The cards
   themselves are passed in as `children` (server-rendered for SEO); only this
   scroll-detection shell is client-side. */
export function WorkScrollSync({
  items,
  className,
  children,
}: {
  items: Project[];
  className?: string;
  children: ReactNode;
}) {
  const { setActive } = useWork();
  const slidesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slides = slidesRef.current;
    if (!slides) return;
    const els = Array.from(
      slides.querySelectorAll<HTMLElement>("[data-work-item]"),
    );

    // Single deterministic detection: the active card is the highest-indexed
    // one that has reached its sticky pin AND is still covering the pin line.
    // Once every card has scrolled past, active → null (default card returns).
    const PIN_BASE = 100; // matches sticky top: calc(100px + i*2rem)
    const STEP = 32; // 2rem
    const EXIT_LINE = 150; // a card is "gone" once its bottom rises above this

    let raf = 0;
    const update = () => {
      raf = 0;
      let activeIdx = -1;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const pinTop = PIN_BASE + i * STEP;
        if (r.top <= pinTop + 1 && r.bottom > EXIT_LINE) activeIdx = i;
      });
      setActive(activeIdx >= 0 ? items[activeIdx] : null);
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
      setActive(null);
    };
  }, [setActive, items]);

  return (
    <div ref={slidesRef} className={className}>
      {children}
    </div>
  );
}
