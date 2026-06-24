"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Wrench, Plus } from "lucide-react";
import { services } from "@/data/services";
import { profile } from "@/data/profile";
import { SectionTag } from "./SectionTag";
import { cn } from "@/lib/cn";

// Two preview images per service, drawn from real project screenshots.
const previews: Record<number, string[]> = {
  1: ["/images/work/21.png", "/images/work/23.png"],
  2: ["/images/work/24.png", "/images/work/21.png"],
  3: ["/images/work/22.png", "/images/work/23.png"],
  4: ["/images/work/23.png", "/images/work/24.png"],
};

export function Services() {
  const [open, setOpen] = useState(1);

  return (
    <section id="services" className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]">
      <SectionTag icon={Wrench}>Services</SectionTag>

      <h3 className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]">
        How I can help{" "}
        <span className="font-serif-italic text-fg-muted">your business</span>{" "}
        ship and grow.
      </h3>
      <p className="mt-5 max-w-2xl text-balance font-display text-[clamp(1.1rem,1.6vw,1.4rem)] leading-snug text-fg">
        {profile.servicesLead}
      </p>

      {/* the problem, framed: empathy line + the patterns I see every day */}
      <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
        {profile.painLead}
      </p>
      <ul className="mt-5 grid max-w-2xl gap-x-8 gap-y-3 sm:grid-cols-2">
        {profile.painPoints.map((p) => (
          <li
            key={p}
            className="flex items-start gap-3 text-[14px] text-fg-muted sm:text-[15px]"
          >
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            {p}
          </li>
        ))}
      </ul>

      <div className="mt-12 border-t border-line">
        {services.map((s) => {
          const isOpen = open === s.id;
          return (
            <div key={s.id} className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : s.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-sm text-fg-subtle">
                    ({s.index})
                  </span>
                  <div>
                    <h4
                      className={cn(
                        "font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-tight transition-colors",
                        isOpen ? "text-fg" : "text-fg-muted",
                      )}
                    >
                      {s.title}
                    </h4>
                    <p
                      className={cn(
                        "mt-1 text-[13px] transition-colors sm:text-sm",
                        isOpen ? "text-primary" : "text-fg-subtle",
                      )}
                    >
                      {s.outcome}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300",
                    isOpen
                      ? "rotate-45 border-primary bg-primary text-primary-ink"
                      : "border-line-2 text-fg",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-8 lg:grid-cols-2">
                      <div className="grid grid-cols-2 gap-3">
                        {(previews[s.id] ?? []).map((src, idx) => (
                          <div
                            key={idx}
                            className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-2 ring-1 ring-line"
                          >
                            <Image
                              src={src}
                              alt={`${s.title} preview`}
                              fill
                              sizes="(max-width: 1024px) 40vw, 300px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col justify-center">
                        <div className="flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-line-2 px-3.5 py-1.5 text-[13px] font-medium text-fg-muted"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-fg-muted">
                          {s.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
        {profile.servicesNote}
      </p>
    </section>
  );
}
