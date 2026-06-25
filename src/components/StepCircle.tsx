import { cn } from "@/lib/cn";

// Clean numbered bead — flat fill, a hair-line ring that separates it from the
// connecting line, and a soft shadow. Pure presentational (no client deps), so
// it is shared by the desktop wave and the mobile timeline.
export function StepCircle({ n, className }: { n: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid place-items-center rounded-full bg-primary font-display text-white",
        className,
      )}
      style={{
        boxShadow:
          "0 0 0 4px var(--bg), 0 0 0 5px color-mix(in srgb, var(--primary) 26%, transparent), 0 5px 14px -5px color-mix(in srgb, var(--primary) 38%, transparent)",
      }}
    >
      {n}
    </span>
  );
}
