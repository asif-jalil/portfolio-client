import { CircleUser, BadgeCheck, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { certificates } from "@/data/certificates";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";

export function About() {
  return (
    <section id="about" className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]">
      <SectionTag icon={CircleUser}>About</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08] text-fg"
      >
        A developer who{" "}
        <span className="font-serif-italic text-fg-muted">sweats the details</span>.
      </Reveal>

      <Reveal
        as="p"
        delay={120}
        className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-fg-muted sm:text-base"
      >
        {profile.about}
      </Reveal>

      {/* quick facts */}
      <Reveal
        as="dl"
        delay={170}
        className="mt-9 grid max-w-lg grid-cols-2 gap-x-6 gap-y-6"
      >
        {profile.aboutFacts.map((f) => (
          <div key={f.label} className="border-l border-line-2 pl-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
              {f.label}
            </dt>
            <dd className="mt-1.5 text-[15px] text-fg">{f.value}</dd>
          </div>
        ))}
      </Reveal>

      {/* certificates */}
      <div className="mt-12">
        <Reveal className="mb-5 flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-fg-subtle">
            Licenses &amp; Certifications
          </span>
          <span className="h-px flex-1 bg-line" />
        </Reveal>

        {/* auto-scrolling marquee (matches the 1st-section clients carousel) */}
        <div className="marquee-pause overflow-x-clip py-1">
          <div className="mask-fade-x flex py-3">
            <div className="animate-marquee flex shrink-0 items-center gap-3 pr-3">
              {[...certificates, ...certificates, ...certificates].map((c, i) => (
                <a
                  key={i}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-surface py-3 pl-4 pr-3.5 shadow-[0_2px_6px_-3px_color-mix(in_srgb,var(--fg)_12%,transparent)] transition-colors hover:border-line-2"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-bg text-primary ring-1 ring-line">
                    <BadgeCheck className="size-[18px]" />
                  </span>
                  <span className="whitespace-nowrap">
                    <span className="block text-sm font-medium leading-tight">
                      {c.name}
                    </span>
                    <span className="block text-[11px] leading-tight text-fg-subtle">
                      {c.issuer} · {c.date}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-1 size-4 shrink-0 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
