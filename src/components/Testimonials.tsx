import { MessageSquareQuote } from "lucide-react";
import { testimonialStats } from "@/data/testimonials";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";
import { SectionTag } from "./SectionTag";
import { TestimonialCarousel } from "./TestimonialCarousel";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]"
    >
      <SectionTag icon={MessageSquareQuote}>Testimonials</SectionTag>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
        <Reveal
          as="h3"
          className="max-w-md text-balance font-display text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.08]"
        >
          Here&apos;s what people are{" "}
          <span className="font-serif-italic text-fg-muted">saying</span>
        </Reveal>
        <div className="flex gap-10">
          {testimonialStats.map((s) => (
            <Reveal key={s.label}>
              <div className="font-display text-4xl sm:text-5xl">
                <CountUp value={s.value} />
              </div>
              <div className="mt-1 max-w-[8rem] text-[12px] leading-tight text-fg-subtle">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* the rotating quote card (client island) */}
      <TestimonialCarousel />
    </section>
  );
}
