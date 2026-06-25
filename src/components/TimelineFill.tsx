"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* The scroll-driven fill of the timeline's vertical line. Wraps the
   server-rendered timeline items (`children`) and measures its own height to
   advance the progress bar as the section scrolls through the viewport. */
export function TimelineFill({
  lineX,
  children,
}: {
  lineX: string;
  children: ReactNode;
}) {
  const tlRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = tlRef.current;
    const fill = fillRef.current;
    if (!tl || !fill) return;

    if (document.documentElement.hasAttribute("data-still")) {
      fill.style.height = "55%";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const fillPoint = vh * 0.5;
      const p = Math.max(0, Math.min(1, (fillPoint - r.top) / (r.height || 1)));
      fill.style.height = `${p * 100}%`;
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
    <div ref={tlRef} className="relative mt-12">
      {/* track + scroll-fill */}
      <div
        className={`absolute ${lineX} top-1.5 bottom-2 w-[2px] -translate-x-1/2 rounded-full`}
        style={{ background: "color-mix(in srgb, var(--fg) 9%, transparent)" }}
      >
        <div
          ref={fillRef}
          className="absolute inset-x-0 top-0 rounded-full bg-primary"
          style={{ height: 0 }}
        />
      </div>

      {children}
    </div>
  );
}
