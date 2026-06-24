"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";

type Props = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

export function Magnetic({ children, strength = 0.35, className }: Props) {
  const wrap = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    gsap.to(el, { x: x * strength, y: y * strength, duration: 0.4, ease: "power3.out" });
  };

  const onLeave = () => {
    if (!wrap.current) return;
    gsap.to(wrap.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <span
      ref={wrap}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-magnetic
      className={`inline-block will-change-transform ${className ?? ""}`}
    >
      {children}
    </span>
  );
}
