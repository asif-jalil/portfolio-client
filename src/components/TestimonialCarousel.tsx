"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

export function TestimonialCarousel() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const total = testimonials.length;
  const t = testimonials[index];

  const go = (d: number) => setState([(index + d + total) % total, d]);

  // Track whether the card is on screen, so autoplay only runs in view.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Autoplay: advance every 5s, but only while visible and not paused. The
  // `index` dependency restarts the timer on every change, so manual nav
  // cleanly resets the 5s countdown.
  useEffect(() => {
    if (total <= 1 || paused || !inView) return;
    if (document.documentElement.hasAttribute("data-still")) return;
    const id = setTimeout(() => setState(([i]) => [(i + 1) % total, 1]), 5000);
    return () => clearTimeout(id);
  }, [index, total, paused, inView]);

  const initials = t.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mt-12 rounded-[2rem] border border-line bg-surface p-8 sm:p-12"
    >
      <Quote className="size-9 text-primary" />
      <div className="relative mt-6 min-h-[8rem] overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.blockquote
            key={t.id}
            initial={{ opacity: 0, x: dir >= 0 ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir >= 0 ? -30 : 30 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance font-display text-[clamp(1.25rem,2.6vw,2rem)] leading-snug text-fg"
          >
            “{t.quote}”
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink font-mono text-xs text-on-ink">
            {initials}
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">{t.name}</div>
            <div className="text-pretty text-[12px] text-fg-subtle">
              {t.role}, {t.company}
              {t.relationship && (
                <span className="text-fg-subtle/80">{" · "}{t.relationship}</span>
              )}
            </div>
          </div>
        </div>

        {total > 1 && (
          <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-normal">
            <span className="font-mono text-sm text-fg-muted">
              <span className="text-fg">{String(index + 1).padStart(2, "0")}</span>{" "}
              / {String(total).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous"
                className="grid size-10 place-items-center rounded-full border border-line-2 transition-colors hover:bg-fg hover:text-bg"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next"
                className="grid size-10 place-items-center rounded-full border border-line-2 transition-colors hover:bg-fg hover:text-bg"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
