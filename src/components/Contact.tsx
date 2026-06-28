import { Send, ArrowUpRight, CalendarClock } from "lucide-react";
import { profile } from "@/data/profile";
import { isJobMode } from "@/lib/mode";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";
import { BrandIcon } from "./Icons";
import { SectionTag } from "./SectionTag";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-6 border-t border-line py-[76px] sm:py-[108px]">
      <SectionTag icon={Send}>Contact</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-3xl text-balance font-display text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.08]"
      >
        {isJobMode ? (
          <>
            Let&apos;s{" "}
            <span className="font-serif-italic text-fg-muted">work together</span>.
          </>
        ) : (
          <>
            Let&apos;s build something that{" "}
            <span className="font-serif-italic text-fg-muted">works, sells &amp; scales</span>.
          </>
        )}
      </Reveal>

      {/* primary CTA — free consultation (Google Calendar). Founder mode only. */}
      {!isJobMode && (
        <Reveal
          delay={110}
          className="mt-8 flex flex-col gap-5 rounded-[1.75rem] bg-ink p-7 text-on-ink sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-primary ring-1 ring-on-ink-line">
              <CalendarClock className="size-5" />
            </span>
            <div>
              <h4 className="font-display text-xl">Book a free 30-min consultation</h4>
              <p className="mt-1 max-w-md text-sm text-on-ink-muted">
                Bring your idea or project. We&apos;ll map out the fastest path to
                ship it. No pitch, no pressure.
              </p>
            </div>
          </div>
          <a
            href={profile.consultUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-ink"
          >
            Book a call
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </Reveal>
      )}

      {/* general query form */}
      <Reveal delay={150} className="mt-12 max-w-3xl">
        <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.24em] text-fg-subtle">
          {isJobMode ? "Send me a message" : "Or send a general enquiry"}
        </div>
        <ContactForm />
      </Reveal>

      <Reveal delay={190} className="mt-8 flex flex-wrap items-center gap-2">
        {profile.socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.name}
            className="group inline-flex items-center gap-2 rounded-full border border-line-2 px-4 py-2 text-sm transition-colors hover:bg-fg hover:text-bg"
          >
            <BrandIcon name={s.icon} className="size-4" />
            {s.name}
          </a>
        ))}
      </Reveal>
    </section>
  );
}
