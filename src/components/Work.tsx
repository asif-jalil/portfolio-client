"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Star, ArrowUpRight, Github } from "lucide-react";
import { projects, categoryLabels } from "@/data/projects";
import { SectionTag } from "./SectionTag";
import { useWork } from "./WorkContext";

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

export function Work() {
  const { setActive } = useWork();
  const slidesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slides = slidesRef.current;
    if (!slides) return;
    const items = Array.from(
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
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const pinTop = PIN_BASE + i * STEP;
        if (r.top <= pinTop + 1 && r.bottom > EXIT_LINE) activeIdx = i;
      });
      setActive(activeIdx >= 0 ? featured[activeIdx] : null);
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
  }, [setActive]);

  return (
    <section
      id="work"
      className="scroll-mt-6 border-t border-line py-[60px] sm:py-[72px]"
    >
      <SectionTag icon={Star}>Work Highlights</SectionTag>
      <p className="mt-4 hidden max-w-md text-sm text-fg-muted lg:block">
        Scroll through — each project&apos;s details appear in the card on the
        left.
      </p>

      {/* sticky-stacking deck: white-framed image cards */}
      <div ref={slidesRef} className="relative mt-8 lg:mt-10">
        {featured.map((p, i) => (
          <div
            key={p.id}
            data-work-item={p.id}
            style={{ top: `calc(100px + ${i * 2}rem)` }}
            className="mb-8 last:mb-0 lg:mb-10 lg:sticky"
          >
            <div className="rounded-[24px] bg-surface p-1 shadow-soft">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-ink">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 inline-flex rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary-ink lg:hidden">
                  {categoryLabels[p.category]}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(featured.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* mobile-only details (desktop shows them in the left card) */}
            <div className="mt-4 lg:hidden">
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm text-fg-muted">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line-2 px-2.5 py-1 text-[12px] text-fg-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg"
                  >
                    Live preview
                    <ArrowUpRight className="size-4" />
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Source code"
                    className="grid size-10 place-items-center rounded-full border border-line-2"
                  >
                    <Github className="size-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* more experiments */}
      {more.length > 0 && (
        <div className="mt-16">
          <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.24em] text-fg-subtle">
            More experiments
          </div>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line">
            {more.map((p) => (
              <a
                key={p.id}
                href={p.live ?? p.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 bg-surface px-6 py-5 transition-colors hover:bg-surface-2"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-lg">{p.name}</span>
                  <span className="hidden text-sm text-fg-subtle sm:inline">
                    {p.technologies.slice(0, 3).join(" · ")}
                  </span>
                </div>
                <ArrowUpRight className="size-4 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
