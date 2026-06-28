import Image from "next/image";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { RotatingWords } from "./RotatingWords";
import { ActionButton } from "./ActionButton";
import { BrandIcon } from "./Icons";
import { WorkOverlay } from "./WorkOverlay";
import { isJobMode } from "@/lib/mode";

export function UserAside() {
  return (
    <aside className="mx-auto max-w-md px-1 pt-6 lg:mx-0 lg:max-w-none lg:fixed lg:inset-y-8 lg:left-4 lg:z-30 lg:w-[26rem] lg:px-0 lg:pt-0 xl:w-[30rem] 2xl:w-[36rem]">
      <div className="relative h-[78vh] min-h-[40rem] w-full lg:h-full">
        {/* base: framed intro card (server-rendered — holds the page <h1>) */}
        <IntroCard />

        {/* overlay: the Work-section project card (client island, desktop only) */}
        <WorkOverlay />
      </div>
    </aside>
  );
}

function IntroCard() {
  return (
    /* outer white frame — border-radius 24px, ~6px padding, soft shadow */
    <div className="h-full w-full rounded-[24px] bg-surface p-1.5 shadow-soft">
      {/* inner image area — 18px radius, gradient bg, hairline border */}
      <div
        className="relative h-full w-full overflow-hidden rounded-[18px]"
        style={{ background: "linear-gradient(180deg, #bdc5db 0%, #e1eaef 100%)" }}
      >
        <Image
          src={profile.avatarLarge}
          alt={profile.name}
          fill
          priority
          data-parallax="0.05"
          sizes="(max-width: 1024px) 92vw, 460px"
          className="scale-105 object-cover object-[center_18%] will-change-transform"
        />
        {/* soft overall tint — takes the edge off an otherwise very sharp photo */}
        <span className="pointer-events-none absolute inset-0 bg-black/15" />
        {/* hairline inner border */}
        <span className="pointer-events-none absolute inset-0 rounded-[18px] border border-black/[0.06]" />
        {/* dark bottom gradient for legibility */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

        {/* logo top-left — swaps to the white mark on dark themes */}
        <Image
          src="/logo.svg"
          alt={`${profile.name} logo`}
          width={36}
          height={36}
          className="logo-light absolute left-4 top-4 size-9 rounded-[10px] shadow-soft"
        />
        <Image
          src="/logo-white.svg"
          alt={`${profile.name} logo`}
          width={36}
          height={36}
          className="logo-dark absolute left-4 top-4 size-9 rounded-[10px] shadow-soft"
        />

        {/* socials top-right */}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          {profile.socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.name}
              className="grid size-8 place-items-center rounded-full bg-white text-black shadow-soft transition-transform hover:scale-110"
            >
              <BrandIcon name={s.icon} className="size-[13px]" />
            </a>
          ))}
        </div>

        {/* available-for-work shape + vertical text — left edge. On mobile it
            sits high so it never overlaps the bottom text; centered on desktop. */}
        <div className="absolute left-0 top-28 lg:top-1/2 lg:-translate-y-1/2">
          <div className="relative h-[227px] w-8">
            <div aria-hidden className="avail-tab h-full w-full" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="avail-tab-text writing-vertical flex items-center gap-2 text-sm text-black/80">
                {profile.availabilityText}
                <span className="size-2 animate-pulse-dot rounded-full bg-primary" />
              </span>
            </span>
          </div>
        </div>

        {/* user-info — bottom */}
        <div className="absolute inset-x-5 bottom-5 text-white">
          <h1 className="font-display text-[clamp(1.9rem,2.2vw,2.3rem)] leading-[1.05] tracking-tight">
            Hey, I&apos;m <RotatingWords words={[...profile.greetingWords]} />
          </h1>
          <p className="mt-2.5 max-w-[20rem] text-pretty text-[13px] leading-relaxed text-white/75">
            {isJobMode ? profile.heroSubJob : profile.heroSub}
          </p>
          <div className="my-4 h-px w-full bg-white/20" />
          <div className="flex flex-wrap items-center gap-2.5">
            <ActionButton
              href="#contact"
              label={isJobMode ? "Get in touch" : "Book a call"}
            />
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black"
            >
              <Download className="size-4" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
