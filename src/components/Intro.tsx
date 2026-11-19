import Image from "next/image";
import { Globe } from "lucide-react";
import { profile } from "@/data/profile";
import { clients } from "@/data/clients";
import { isJobMode } from "@/lib/mode";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";
import { Clock } from "./Clock";
import { CircularBadge } from "./CircularBadge";
import { Scribble } from "./Scribble";

export function Intro() {
  const intro = isJobMode ? profile.introJob : profile.intro;
  return (
    <section id="home" className="scroll-mt-6 pt-6 pb-[76px] sm:pb-[108px] lg:pt-7">
      {/* top row: author + live clock */}
      <div className="flex items-start justify-between gap-4">
        <Reveal className="flex items-center gap-3">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={44}
            height={44}
            className="size-11 rounded-full object-cover ring-1 ring-line"
          />
          <div className="leading-tight">
            <div className="text-[15px] font-medium">{profile.name}</div>
            <div className="text-[13px] text-fg-subtle">{isJobMode ? profile.heroRole : profile.duty}</div>
          </div>
        </Reveal>
        <Clock className="shrink-0 pt-1" />
      </div>

      {/* statement */}
      <Reveal
        as="h2"
        delay={80}
        className="mt-8 text-balance font-display text-[clamp(1.9rem,4.3vw,3.6rem)] leading-[1.22]"
      >
        {intro.lead}{" "}
        <span className="hl">{intro.highlightA}</span>{" "}
        <span className="hl hl-dark">{intro.amp}</span>{" "}
        {intro.tail}
      </Reveal>

      {/* rotating badge + green gradient scribble (exact reference assets).
          The full-width scribble overlay is desktop-only; tablet/mobile show
          the badge cleanly centred under the heading. */}
      <div className="relative mt-8 lg:mt-16">
        {/* scribble fills the full content width (native 772:320 aspect) */}
        <Scribble className="pointer-events-none hidden w-full lg:block" />
        {/* badge: centred on tablet/mobile, riding the scribble (~55% x, 10% y) on desktop */}
        <Reveal className="flex justify-center lg:absolute lg:left-[55%] lg:top-[10%] lg:z-10 lg:block lg:-translate-x-1/2 lg:-translate-y-1/2">
          <CircularBadge />
        </Reveal>
      </div>

      {/* counters */}
      <div className="mt-10 flex flex-wrap items-end gap-x-16 gap-y-8">
        {profile.stats.slice(0, 2).map((s) => (
          <Reveal key={s.label}>
            <div className="font-display text-[clamp(2.75rem,5.5vw,4.25rem)] leading-none">
              <CountUp value={s.value} />
            </div>
            <div className="mt-2 text-sm text-fg-muted">{s.label}</div>
          </Reveal>
        ))}
      </div>

      {/* clients (founder mode only) */}
      {!isJobMode && (
        <>
          <Reveal className="mt-12 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-subtle">
            <Globe className="size-4" />
            Clients I&apos;ve built for ({profile.sinceYear}–26©)
          </Reveal>

          <div className="marquee-pause mt-5 overflow-x-clip py-1">
        <div className="mask-fade-x flex py-3">
          <div className="animate-marquee flex shrink-0 items-center gap-3 pr-3">
            {[...clients, ...clients, ...clients].map((c, i) => {
              const Tag = c.url ? "a" : "div";
              return (
                <Tag
                  key={i}
                  {...(c.url
                    ? { href: c.url, target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-[0_2px_6px_-3px_color-mix(in_srgb,var(--fg)_12%,transparent)] transition-colors hover:border-line-2"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink font-mono text-[11px] font-semibold text-on-ink">
                    {monogram(c.name)}
                  </span>
                  <span className="whitespace-nowrap">
                    <span className="block text-sm font-medium leading-tight">
                      {c.name}
                    </span>
                    <span className="block text-[11px] leading-tight text-fg-subtle">
                      {c.note}
                    </span>
                  </span>
                </Tag>
              );
            })}
          </div>
        </div>
      </div>
        </>
      )}
    </section>
  );
}

// Two-letter monogram from a company name (uppercase letters, else first two).
function monogram(name: string) {
  const caps = name.match(/[A-Z]/g);
  if (caps && caps.length >= 2) return caps.slice(0, 2).join("");
  return name.slice(0, 2).toUpperCase();
}
