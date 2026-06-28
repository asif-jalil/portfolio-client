// Site mode: "founder" (client-facing pitch, the default) or "job" (job-seeking).
// Controlled by NEXT_PUBLIC_MODE. Anything other than "job" falls back to
// "founder". Note: NEXT_PUBLIC_* is inlined at build time, so restart the dev
// server (or rebuild) after changing it.
export type Mode = "founder" | "job";

export const mode: Mode =
  process.env.NEXT_PUBLIC_MODE === "job" ? "job" : "founder";

export const isJobMode = mode === "job";
export const isFounderMode = mode === "founder";
