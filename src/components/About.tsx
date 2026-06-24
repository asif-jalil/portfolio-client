import { CircleUser, BadgeCheck, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { certificates } from "@/data/certificates";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

export function About() {
  return (
    <section id="about" className="scroll-mt-6 border-t border-line py-[60px] sm:py-[72px]">
      <SectionTag icon={CircleUser}>About</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08] text-fg"
      >
        Building reliable products with{" "}
        <span className="font-serif-italic text-fg-muted">clarity</span>,
        performance, and clean code.
      </Reveal>

      <Reveal
        as="p"
        delay={120}
        className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-fg-muted sm:text-base"
      >
        {profile.about}
      </Reveal>

      {/* certificates */}
      <div className="mt-12">
        <Reveal className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-fg-subtle">
            Licenses &amp; Certifications
          </span>
          <span className="h-px flex-1 bg-line" />
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {certificates.map((c, i) => (
            <Reveal
              key={c.id}
              delay={i * 70}
              as="a"
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 shadow-soft transition-colors hover:border-line-2 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-bg text-primary ring-1 ring-line">
                  <BadgeCheck className="size-5" />
                </span>
                <ArrowUpRight className="size-4 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </div>

              <div>
                <h4 className="font-display text-lg leading-tight sm:text-xl">
                  {c.name}
                </h4>
                <p className="mt-1 text-sm text-fg-muted">
                  {c.issuer} · {c.date}
                </p>
              </div>

              <div className="mt-auto flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line-2 px-2.5 py-1 text-[11px] text-fg-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
