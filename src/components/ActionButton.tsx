import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

// Pill button: a single circular arrow cap + text pill (mirrors the reference's
// "Let's talk" button). On hover the arrow slides out and a fresh one slides in.
export function ActionButton({
  href,
  label,
  target,
  className,
}: {
  href: string;
  label: string;
  target?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className={cn(
        "group inline-flex items-center gap-1.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96]",
        className,
      )}
    >
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-primary text-primary-ink">
        <ArrowUpRight className="absolute size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5" />
        <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
      <span className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium tracking-tight text-primary-ink">
        {label}
      </span>
    </a>
  );
}
