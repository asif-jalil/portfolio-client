"use client";

import { useEffect, useRef, useState } from "react";

// The reference's green gradient scribble, drawn in as it enters the viewport.
export function Scribble({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (document.documentElement.hasAttribute("data-still")) {
      setDrawn(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.top < vh * 0.95) {
      setDrawn(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const LEN = 1443;

  return (
    <svg
      ref={ref}
      viewBox="0 0 772 320"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient
          id="scribbleGrad"
          x1="12"
          y1="107"
          x2="752"
          y2="66"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--bg)" />
          <stop offset="0.466" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--bg)" />
        </linearGradient>
      </defs>
      <path
        d="M12 104.315C34.6667 116.269 92.8 137.913 144 128.853C208 117.528 317 33.5324 356 27.8698C395 22.2072 502 20 530 79.1463C557.711 137.682 582 217 477 281.743C423.902 314.483 308 281.433 365 188C422 94.5672 544 65.6205 597 81.6645C650 97.7085 732 88.2708 752 64.6767"
        stroke="url(#scribbleGrad)"
        strokeWidth="50"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: LEN,
          strokeDashoffset: drawn ? 0 : LEN,
          transition: "stroke-dashoffset 2.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      />
    </svg>
  );
}
