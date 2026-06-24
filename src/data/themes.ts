// Theme presets for the configuration switcher.
// The actual color values live in globals.css under [data-theme="<id>"].
// `bg` / `primary` here are only used to render the swatch previews.

export type ThemeId =
  | "default"
  | "silver"
  | "lavender"
  | "ocean"
  | "forest"
  | "midnight"
  | "charcoal";

export type Theme = {
  id: ThemeId;
  name: string;
  bg: string;
  primary: string;
  dark?: boolean;
};

export const themes: Theme[] = [
  { id: "default", name: "Default", bg: "#ebebeb", primary: "#00de51" },
  { id: "silver", name: "Silver Dawn", bg: "#e7e9ec", primary: "#5b7cff" },
  { id: "lavender", name: "Lavender Stone", bg: "#eceaf2", primary: "#8b5cf6" },
  { id: "ocean", name: "Ocean Breeze", bg: "#e6edf1", primary: "#12a5e8" },
  { id: "forest", name: "Forest Shadow", bg: "#e7ece7", primary: "#1fae67" },
  { id: "midnight", name: "Midnight Fade", bg: "#0d0f14", primary: "#00de51", dark: true },
  { id: "charcoal", name: "Charcoal Mist", bg: "#161616", primary: "#ff5c35", dark: true },
];

export const defaultTheme: ThemeId = "default";
