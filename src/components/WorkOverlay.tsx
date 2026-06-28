"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { useWork } from "./WorkContext";

const featured = projects.filter((p) => p.featured);

/* Work-section overlay — a single, stable ink card for the whole Work section.
   It fades in once on entry and out once on exit (so the intro card is never
   revealed between projects); only its contents crossfade. Desktop only. */
export function WorkOverlay() {
  const { active } = useWork();
  const index = active ? featured.findIndex((p) => p.id === active.id) : -1;

  return (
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
          <ProjectCard project={active} index={index} total={featured.length} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* A stable ink card whose image + content crossfade between projects
   (never revealing the intro card underneath). */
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

      {/* gradient — keeps the top of the image visible, strongly darkens the
          lower ~70% where all the card content sits */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.96),rgba(0,0,0,0.82)_45%,rgba(0,0,0,0.5)_70%,rgba(0,0,0,0.12))]" />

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
              {project.tag}
            </span>
            <span className="font-mono text-[11px] text-white/75">
              <span className="text-white">
                {String(index + 1).padStart(2, "0")}
              </span>{" "}
              / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-auto">
            <div className="flex items-center gap-2 text-[11px] text-white/65">
              <span className="font-medium text-white">{project.company}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
            <h3 className="mt-1.5 font-display text-[clamp(1.75rem,2.4vw,2.4rem)] leading-tight">
              {project.name}
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-white/80">
              {project.description}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                  Role
                </div>
                <div className="mt-1 text-sm">{project.role}</div>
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

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {project.links.map((l, idx) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    idx === 0
                      ? "group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-ink"
                      : "inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2.5 text-sm text-white transition-colors hover:bg-white hover:text-black"
                  }
                >
                  {l.label}
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
