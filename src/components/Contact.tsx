import { Send } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";
import { BrandIcon } from "./Icons";
import { SectionTag } from "./SectionTag";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-6 border-t border-line py-[60px] sm:py-[72px]">
      <SectionTag icon={Send}>Contact</SectionTag>

      <Reveal
        as="h3"
        delay={60}
        className="mt-6 max-w-3xl text-balance font-display text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.08]"
      >
        If you have a general or project enquiry, drop me an email or fill the
        form — <span className="font-serif-italic text-fg-muted">available now</span>.
      </Reveal>

      <Reveal delay={120} className="mt-10 max-w-3xl">
        <ContactForm />
      </Reveal>

      <Reveal delay={160} className="mt-8 flex flex-wrap items-center gap-2">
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
