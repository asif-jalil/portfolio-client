"use client";

import { useEffect, useRef, useState } from "react";

// Counts up to `value` (parsed from a string like "5+", "100%") when scrolled
// into view, preserving the trailing symbol.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === 0) return;

    // capture mode: show the final value immediately
    if (document.documentElement.hasAttribute("data-still")) {
      setN(target);
      return;
    }

    const run = () => {
      const dur = 1100;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // Start immediately if already on screen, otherwise wait for scroll-in.
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh * 0.9 && r.bottom > 0) {
      run();
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        run();
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {target === 0 ? value : `${n}${suffix}`}
    </span>
  );
}
