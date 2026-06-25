import { Wrench } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionTag } from "./SectionTag";
import { ServiceAccordion } from "./ServiceAccordion";

export function Services() {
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

      {/* interactive accordion (client island) */}
      <ServiceAccordion />

      <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-fg-muted sm:text-base">
        {profile.servicesNote}
      </p>
    </section>
  );
}
