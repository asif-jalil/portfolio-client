"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { OpenSourceProject } from "@/data/openSource";

/* Wraps the server-rendered repo list and shows a preview card that trails the
   cursor (desktop only). The active repo is resolved by event delegation —
   each row carries a `data-repo-index`, so the rows themselves need no client
   handlers and stay server components. */
export function RepoHoverPreview({
  items,
  className,
  children,
}: {
  items: OpenSourceProject[];
  className?: string;
  children: ReactNode;
}) {
  const [active, setActive] = useState<OpenSourceProject | null>(null);

  // raw cursor position → spring for a smooth trailing follow
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 30, mass: 0.4 });
  const y = useSpring(my, { stiffness: 320, damping: 30, mass: 0.4 });

  return (
    <>
      <div
        className={className}
        onMouseMove={(e) => {
          mx.set(e.clientX);
          my.set(e.clientY);
          const row = (e.target as HTMLElement).closest<HTMLElement>(
            "[data-repo-index]",
          );
          const idx = row ? Number(row.dataset.repoIndex) : -1;
          setActive(idx >= 0 ? items[idx] : null);
        }}
        onMouseLeave={() => setActive(null)}
      >
        {children}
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
    </>
  );
}
