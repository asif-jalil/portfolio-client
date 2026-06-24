import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer id="footer" className="border-t border-line pt-[76px] sm:pt-[108px]">
      {/* block quote */}
      <Reveal className="max-w-3xl">
        <p className="text-balance font-serif-italic text-[clamp(1.5rem,3.4vw,2.5rem)] leading-snug text-fg">
          <span className="text-fg-subtle">“</span>
          {profile.quote.text}
          <span className="text-fg-subtle">”</span>
        </p>
        <p className="mt-4 text-right font-mono text-[11px] uppercase tracking-[0.28em] text-fg-subtle">
          — {profile.quote.author}
        </p>
      </Reveal>

      <div className="my-10 h-px w-full bg-line" />

      {/* meta row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 font-display text-lg">
          <span className="grid size-8 place-items-center rounded-full bg-fg font-mono text-[11px] font-semibold text-bg">
            AJ
          </span>
          {profile.name}
        </a>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
          All rights reserved · © {profile.sinceYear}–26 {profile.name}
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle hover:text-fg"
        >
          Back to top
          <ArrowUp className="size-3.5" />
        </a>
      </div>

      {/* giant subtle wordmark */}
      <div className="-mb-4 select-none overflow-hidden pt-8 sm:-mb-6">
        <div className="text-center font-display text-[clamp(5rem,22vw,18rem)] leading-[0.8] text-[color-mix(in_srgb,var(--fg)_8%,transparent)]">
          {profile.firstName.toLowerCase()}
          <span className="text-[color-mix(in_srgb,var(--primary)_55%,transparent)]">
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
