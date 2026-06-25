import { Workflow } from "lucide-react";
import { processSteps } from "@/data/process";
import { Reveal } from "./Reveal";
import { SectionTag } from "./SectionTag";
import { StepCircle } from "./StepCircle";
import { ProcessWave } from "./ProcessWave";

export function Process() {
  return (
    <section id="process" className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]">
      <SectionTag icon={Workflow}>Process</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-2xl text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]"
      >
        A simple, proven way to{" "}
        <span className="font-serif-italic text-fg-muted">work together</span>.
      </Reveal>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
        From first call to long-term growth — here&apos;s how a project runs with
        me.
      </p>

      {/* ===== desktop: wave drawn on scroll, steps fade in (client island) ===== */}
      <ProcessWave />

      {/* ===== mobile / tablet: vertical timeline ===== */}
      <div className="relative mt-12 pl-12 lg:hidden">
        <span
          aria-hidden
          className="absolute left-[18px] top-3 bottom-3 w-[2px] rounded-full bg-[color-mix(in_srgb,var(--fg)_9%,transparent)]"
        />
        {processSteps.map((step) => (
          <Reveal key={step.id} className="relative pb-9 last:pb-0">
            <span className="absolute -left-12 top-0">
              <StepCircle n={step.index} className="size-9 text-sm" />
            </span>
            <h4 className="font-display text-lg leading-tight">{step.title}</h4>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-fg-muted">
              {step.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
