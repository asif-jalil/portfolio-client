"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export function Clock({ className }: { className?: string }) {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now),
      );
      setDate(
        new Intl.DateTimeFormat("en-US", {
          timeZone: profile.timezone,
          weekday: "short",
          day: "2-digit",
          month: "short",
        }).format(now),
      );
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      suppressHydrationWarning
      className={`text-right font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle ${className ?? ""}`}
    >
      <div>{date || "·"}</div>
      <div className="text-fg-muted">{time || "00:00"} GMT+6</div>
    </div>
  );
}
