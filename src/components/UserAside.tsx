"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ArrowUpRight, Github } from "lucide-react";
import { profile } from "@/data/profile";
import { projects, categoryLabels, type Project } from "@/data/projects";
import { RotatingWords } from "./RotatingWords";
import { ActionButton } from "./ActionButton";
import { BrandIcon } from "./Icons";
import { useWork } from "./WorkContext";

const featured = projects.filter((p) => p.featured);

export function UserAside() {
  const { active } = useWork();
  const index = active ? featured.findIndex((p) => p.id === active.id) : -1;

  return (
    <aside className="mx-auto max-w-md px-1 pt-6 lg:mx-0 lg:max-w-none lg:fixed lg:inset-y-8 lg:left-4 lg:z-30 lg:w-[24rem] lg:px-0 lg:pt-0 xl:w-[30rem]">
      <div className="relative h-[78vh] min-h-[32rem] w-full lg:h-full">
        {/* base: framed intro card */}
        <IntroCard />

        {/* overlay: a single, stable ink card for the whole Work section.
            It fades in once on entry and out once on exit — so the intro card
            is never revealed between projects. Only its contents crossfade. */}
        <AnimatePresence>
          {active && (
            <motion.div
              key="work-card"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 hidden lg:block"
            >
              <ProjectCard
                project={active}
                index={index}
                total={featured.length}
              />
            </motion.div>
          )}
        </AnimatePresence>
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
        {/* hairline inner border */}
        <span className="pointer-events-none absolute inset-0 rounded-[18px] border border-black/[0.06]" />
        {/* dark bottom gradient for legibility */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* logo top-left */}
        <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full bg-white font-mono text-[11px] font-semibold text-black shadow-soft">
          AJ
        </span>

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

        {/* available-for-work shape + vertical text — left edge, centered */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2">
          <div className="relative h-[227px] w-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/vector-user.svg"
              alt=""
              aria-hidden
              className="h-full w-full"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="writing-vertical flex items-center gap-2 text-sm text-black/80">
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
            {profile.heroSub}
          </p>
          <div className="my-4 h-px w-full bg-white/20" />
          <div className="flex flex-wrap items-center gap-2.5">
            <ActionButton
              href={profile.consultUrl}
              target="_blank"
              label="Book a call"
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

/* Work-section preview — a stable ink card whose image + content crossfade
   between projects (never revealing the intro card underneath). */
function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[24px] bg-ink">
      {/* crossfading full-bleed images (stacked, only opacity animates) */}
      <AnimatePresence>
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="460px"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* gradient — keeps the image visible, darkens the bottom for text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15" />

      {/* content crossfade (absolute so old/new overlap with no empty gap) */}
      <AnimatePresence>
        <motion.div
          key={project.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-10 flex h-full flex-col p-6 text-white sm:p-7"
        >
          <div className="flex items-start justify-between">
            <span className="inline-flex rounded-full bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-primary-ink">
              {categoryLabels[project.category]}
            </span>
            <span className="font-mono text-[11px] text-white/75">
              <span className="text-white">
                {String(index + 1).padStart(2, "0")}
              </span>{" "}
              / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-auto">
            <h3 className="font-display text-[clamp(1.75rem,2.4vw,2.4rem)] leading-tight">
              {project.name}
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-white/80">
              {project.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                  Type
                </div>
                <div className="mt-1 text-sm">
                  {categoryLabels[project.category]}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                  Stack
                </div>
                <div className="mt-1 text-sm">
                  {project.technologies.slice(0, 2).join(", ")}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/25 px-2.5 py-1 text-[11px] text-white/80"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-ink"
                >
                  Live preview
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Source code"
                  className="grid size-10 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <Github className="size-4" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
