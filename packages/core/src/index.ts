export * from "./chart.js";
export * from "./dialog.js";
export * from "./icons.js";
export * from "./keyboard.js";
export * from "./menu.js";
export * from "./sort.js";
export * from "./theme.js";
export * from "./toast.js";

export type Tone = "neutral" | "success" | "info" | "warning" | "danger";
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

/** Up to two initials of a name, for avatars without an image. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return picked.map((word) => Array.from(word)[0].toUpperCase()).join("");
}
