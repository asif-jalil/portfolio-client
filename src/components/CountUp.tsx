"use client";

import { useEffect, useRef, useState } from "react";
import NumberFlow from "@number-flow/react";

// Rolls up to `value` (parsed from a string like "5+", "100%") when scrolled
// into view, preserving the trailing symbol. NumberFlow handles the digit
// animation and automatically respects prefers-reduced-motion.
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const [n, setN] = useState(0);
  const [animated, setAnimated] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || target === 0) return;

    // capture mode (`?still`): show the final value at once, no roll.
    if (document.documentElement.hasAttribute("data-still")) {
      setAnimated(false);
      setN(target);
      return;
    }

    // Roll only once the counter scrolls into view. The observer also fires
    // immediately for counters already on screen at load, so above-the-fold
    // stats still animate without needing a scroll.
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        obs.disconnect();
        setN(target);
      },
      { threshold: 0.6 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  // Non-numeric values render as-is.
  if (target === 0) return <span ref={ref}>{value}</span>;

  return (
    <span ref={ref}>
      <NumberFlow
        value={n}
        suffix={suffix}
        animated={animated}
        format={{ useGrouping: false }}
        willChange
      />
    </span>
  );
}
