export type ThemePreference = "light" | "dark" | "system";

const STORAGE_KEY = "hm-theme";
const listeners = new Set<() => void>();
let current: ThemePreference | null = null;

function read(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system"; // Storage can be blocked, for example in private windows
  }
}

export function getTheme(): ThemePreference {
  if (typeof window === "undefined") return "system";
  current ??= read();
  return current;
}

/** Applies the preference to `<html data-theme>` and remembers it for the next visit. */
export function setTheme(theme: ThemePreference): void {
  current = theme;
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    if (theme === "system") window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Without storage the choice lasts until the page is reloaded
  }
  listeners.forEach((listener) => listener());
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Inline this script in `<head>` so the stored theme applies before the first paint. */
export const themeScript = `try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
