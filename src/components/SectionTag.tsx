import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

export function SectionTag({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="inline-flex h-7 items-center gap-1.5 rounded-full bg-surface pl-2 pr-3 shadow-[0_8px_24px_color-mix(in_srgb,var(--fg)_8%,transparent)] ring-1 ring-line">
      <Icon className="size-4 text-primary" />
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
        {children}
      </span>
    </Reveal>
  );
}
