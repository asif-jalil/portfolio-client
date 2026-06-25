"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  House,
  CircleUser,
  GraduationCap,
  Star,
  Wrench,
  Workflow,
  GitBranch,
  Cpu,
  MessageSquareQuote,
  Send,
  ArrowUp,
  Settings2,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { sections } from "@/data/sections";
import { themes, type ThemeId } from "@/data/themes";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/cn";

const icons: Record<string, React.ElementType> = {
  home: House,
  about: CircleUser,
  experience: GraduationCap,
  work: Star,
  services: Wrench,
  process: Workflow,
  opensource: GitBranch,
  tech: Cpu,
  testimonials: MessageSquareQuote,
  contact: Send,
};

export function Sidebar() {
  const [active, setActive] = useState("home");
  const [drawer, setDrawer] = useState(false);
  const { theme, setTheme, isDark } = useTheme();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(s.id),
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  const toggleMode = () => setTheme(isDark ? "default" : "midnight");

  return (
    <>
      {/* ===== desktop icon rail (white pill of icons, right edge) ===== */}
      <aside className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex xl:right-5">
        <RailButton label="Settings" onClick={() => setDrawer(true)}>
          <Settings2 className="size-[17px]" />
        </RailButton>
        <RailButton label={isDark ? "Light" : "Dark"} onClick={toggleMode}>
          {isDark ? <Sun className="size-[17px]" /> : <Moon className="size-[17px]" />}
        </RailButton>

        <nav className="flex flex-col items-center gap-0.5 rounded-full bg-surface p-1 shadow-soft">
          {sections.map((s) => {
            const Icon = icons[s.id] ?? House;
            const isActive = active === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={s.label}
                className={cn(
                  "grid size-9 place-items-center rounded-full transition-colors",
                  isActive
                    ? "bg-primary text-primary-ink"
                    : "text-fg-muted hover:bg-surface-2 hover:text-fg",
                )}
              >
                <Icon className="size-[17px]" />
              </a>
            );
          })}
        </nav>

        <RailButton
          label="Top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp className="size-[17px]" />
        </RailButton>
      </aside>

      {/* ===== mobile bottom bar ===== */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 lg:hidden">
        <div className="mb-3 flex w-fit max-w-full items-center justify-center gap-1 overflow-x-auto rounded-full border border-line-2 bg-surface/90 px-2 py-2 shadow-soft backdrop-blur-xl">
          {sections.map((s) => {
            const Icon = icons[s.id] ?? House;
            const isActive = active === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={s.label}
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full transition-colors",
                  isActive ? "bg-primary text-primary-ink" : "text-fg-muted",
                )}
              >
                <Icon className="size-[17px]" />
              </a>
            );
          })}
          <button
            type="button"
            aria-label="Settings"
            onClick={() => setDrawer(true)}
            className="grid size-9 shrink-0 place-items-center rounded-full text-fg-muted"
          >
            <Settings2 className="size-[17px]" />
          </button>
        </div>
      </div>

      {/* ===== theme drawer ===== */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36 }}
              className="fixed inset-y-0 right-0 z-[61] flex w-[88%] max-w-sm flex-col bg-bg shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-6 py-5">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.28em] text-fg-subtle">
                  Configuration
                </h2>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setDrawer(false)}
                  className="grid size-9 place-items-center rounded-full ring-1 ring-line-2 transition-colors hover:bg-surface-2"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {/* mode toggle */}
                <div className="mb-8">
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-fg-subtle">
                    Mode
                  </div>
                  <div className="grid grid-cols-2 gap-2 rounded-full border border-line-2 p-1">
                    <button
                      type="button"
                      onClick={() => !isDark || setTheme("default")}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-full py-2.5 text-sm transition-colors",
                        !isDark ? "bg-fg text-bg" : "text-fg-muted",
                      )}
                    >
                      <Sun className="size-4" /> Light
                    </button>
                    <button
                      type="button"
                      onClick={() => isDark || setTheme("midnight")}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-full py-2.5 text-sm transition-colors",
                        isDark ? "bg-fg text-bg" : "text-fg-muted",
                      )}
                    >
                      <Moon className="size-4" /> Dark
                    </button>
                  </div>
                </div>

                {/* color themes */}
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-fg-subtle">
                  Color
                </div>
                <div className="grid gap-2">
                  {themes.map((t) => (
                    <ThemeRow
                      key={t.id}
                      id={t.id}
                      name={t.name}
                      bg={t.bg}
                      primary={t.primary}
                      active={theme === t.id}
                      onSelect={setTheme}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function RailButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-full bg-surface text-fg-muted shadow-soft transition-colors hover:text-fg"
    >
      {children}
    </button>
  );
}

function ThemeRow({
  id,
  name,
  bg,
  primary,
  active,
  onSelect,
}: {
  id: ThemeId;
  name: string;
  bg: string;
  primary: string;
  active: boolean;
  onSelect: (id: ThemeId) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={cn(
        "flex items-center gap-3 rounded-2xl border p-3 text-left transition-colors",
        active
          ? "border-primary bg-surface"
          : "border-line hover:border-line-2",
      )}
    >
      <span
        className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-line-2"
        style={{ background: bg }}
      >
        <span className="size-3.5 rounded-full" style={{ background: primary }} />
      </span>
      <span className="flex-1 text-sm font-medium">{name}</span>
      {active && <span className="size-2 rounded-full bg-primary" />}
    </button>
  );
}
