"use client";

import { useEffect, useState } from "react";
import { defaultTheme, type ThemeId } from "@/data/themes";

const KEY = "theme";
const EVENT = "themechange";

export const darkThemes: ThemeId[] = ["midnight", "charcoal"];

export function getTheme(): ThemeId {
  if (typeof document === "undefined") return defaultTheme;
  return (
    (document.documentElement.getAttribute("data-theme") as ThemeId) ||
    defaultTheme
  );
}

export function setTheme(id: ThemeId) {
  document.documentElement.setAttribute("data-theme", id);
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(defaultTheme);

  useEffect(() => {
    setThemeState(getTheme());
    const handler = (e: Event) =>
      setThemeState((e as CustomEvent<ThemeId>).detail);
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);

  return { theme, setTheme, isDark: darkThemes.includes(theme) };
}
