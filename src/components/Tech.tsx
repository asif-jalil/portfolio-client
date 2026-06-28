import Image from "next/image";
import { Cpu, ArrowUpRight } from "lucide-react";
import { skills } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";
import { cn } from "@/lib/cn";

export function Tech() {
  return (
    <section id="tech" className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]">
      <SectionTag icon={Cpu}>Tech Stack</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]"
      >
        The tools I reach for to build{" "}
        <span className="font-serif-italic text-fg-muted">fast, dependable</span>{" "}
        products.
      </Reveal>

      {/* bento grid: featured skills as large dark cards, rest as small tiles */}
      <div className="mt-12 grid grid-flow-dense auto-rows-[8.5rem] grid-cols-2 gap-3 sm:grid-cols-3 sm:auto-rows-[9.5rem] lg:grid-cols-4">
        {skills.map((s, i) =>
          s.featured ? (
            <Reveal
              key={s.id}
              delay={i * 40}
              className="group card-lift relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-ink p-5 text-on-ink shadow-soft sm:col-span-2 sm:row-span-2 sm:p-6"
            >
              {/* subtle glow */}
              <div
                aria-hidden
                className="absolute -right-10 -top-10 size-40 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: "var(--primary)" }}
              />
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 sm:size-14">
                  <Image src={s.icon} alt={s.name} width={32} height={32} className="size-6 sm:size-8" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-on-ink-muted">
                  {s.category}
                </span>
              </div>
              <div>
                <h3 className="font-display text-[15px] leading-tight sm:text-[clamp(1.5rem,2.4vw,2.1rem)]">
                  {s.name}
                </h3>
                <p className="mt-1 hidden text-[11px] text-on-ink-muted sm:mt-1.5 sm:block sm:text-sm">
                  {s.blurb}
                </p>
              </div>
              <ArrowUpRight className="absolute right-5 bottom-5 size-5 text-primary opacity-0 transition-all duration-500 group-hover:opacity-100" />
            </Reveal>
          ) : (
            <Reveal
              key={s.id}
              delay={i * 40}
              className={cn(
                "group card-lift flex flex-col justify-between gap-3 rounded-[1.5rem] border border-line bg-surface p-5 shadow-soft hover:border-line-2",
              )}
            >
              <span className="grid size-11 place-items-center rounded-xl bg-bg ring-1 ring-line transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Image src={s.icon} alt={s.name} width={24} height={24} />
              </span>
              <div>
                <div className="font-display text-[15px] leading-tight">{s.name}</div>
                <div className="mt-0.5 text-[11px] capitalize text-fg-subtle">
                  {s.category}
                </div>
              </div>
            </Reveal>
          ),
        )}
      </div>
    </section>
  );
}
