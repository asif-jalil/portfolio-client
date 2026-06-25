import Image from "next/image";
import { Star, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionTag } from "./SectionTag";
import { WorkScrollSync } from "./WorkScrollSync";

const featured = projects.filter((p) => p.featured);

export function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]"
    >
      <SectionTag icon={Star}>Case Studies</SectionTag>
      <h3 className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]">
        Problems solved,{" "}
        <span className="font-serif-italic text-fg-muted">products shipped</span>.
      </h3>
      <p className="mt-4 hidden max-w-md text-sm text-fg-muted lg:block">
        A closer look at client work — the product, my role, and what I built.
        Scroll through; each one&apos;s details appear in the card on the left.
      </p>

      {/* sticky-stacking deck: white-framed image cards. The cards are
          server-rendered; WorkScrollSync only adds scroll-tracking. */}
      <WorkScrollSync items={featured} className="relative mt-8 lg:mt-10">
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
                  {p.tag}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(featured.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* mobile-only details (desktop shows them in the left card) */}
            <div className="mt-4 lg:hidden">
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-fg-subtle">
                <span className="font-medium text-fg">{p.company}</span>
                <span>·</span>
                <span>{p.role}</span>
                <span>·</span>
                <span>{p.year}</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl">{p.name}</h3>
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
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {p.links.map((l, idx) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      idx === 0
                        ? "inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg"
                        : "inline-flex items-center gap-2 rounded-full border border-line-2 px-4 py-2.5 text-sm font-medium text-fg"
                    }
                  >
                    {l.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </WorkScrollSync>
    </section>
  );
}
