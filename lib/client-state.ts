"use client";

// Browser state read through useSyncExternalStore, so the server render and the first
// client render agree (the server snapshot) and the real value arrives right after.
import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function readTheme(): Theme {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return "dark"; // dark by default (round 18)
}

// Dark by default (round 18): with no stored choice the page stays dark, so a system theme
// change mid-visit changes nothing; only the toggle does.
function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** The theme in use, or null during server render and hydration. */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribeTheme, readTheme, () => null);
}

export function setTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  // The browser's own chrome follows (the server renders the dark colour).
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0d0e10" : "#f9fafb");
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be unavailable (private mode); the choice still applies to this page.
  }
}

function subscribeDialog(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-dialog"] });
  return () => observer.disconnect();
}

/** True while a Demo video dialog is open (`html[data-dialog]`): the page's loops pause behind it. */
export function useDialogOpen(): boolean {
  return useSyncExternalStore(subscribeDialog, () => document.documentElement.hasAttribute("data-dialog"), () => false);
}
