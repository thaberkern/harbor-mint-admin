import { nextIndex } from "./keyboard.js";

const GAP = 4;
const EDGE = 8;

export interface MenuItem {
  label: string;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}

/** Places an open popover menu below its trigger, or above when there is no room. */
export function placeMenu(trigger: HTMLElement, menu: HTMLElement, align: "start" | "end" = "end"): void {
  const anchor = trigger.getBoundingClientRect();
  const { width, height } = menu.getBoundingClientRect();
  const left = align === "end" ? anchor.right - width : anchor.left;
  const below = anchor.bottom + GAP;
  const fitsBelow = below + height <= window.innerHeight - EDGE;
  const top = fitsBelow ? below : Math.max(EDGE, anchor.top - GAP - height);
  menu.style.left = `${Math.max(EDGE, Math.min(left, window.innerWidth - width - EDGE))}px`;
  menu.style.top = `${top}px`;
  menu.dataset.placed = "";
}

function menuItems(menu: HTMLElement): HTMLElement[] {
  return Array.from(menu.querySelectorAll<HTMLElement>("[role=menuitem]:not(:disabled)"));
}

/**
 * Wires a popover menu to its trigger: placement, initial focus, aria-expanded and closing on scroll.
 * The trigger opens it through its `popovertarget` attribute. Returns the cleanup function.
 */
export function connectMenu(trigger: HTMLElement, menu: HTMLElement, align: "start" | "end" = "end"): () => void {
  const close = () => menu.hidePopover();
  const onScroll = (event: Event) => {
    if (!(event.target instanceof Node && menu.contains(event.target))) close();
  };
  const stopListening = () => {
    window.removeEventListener("scroll", onScroll, true);
    window.removeEventListener("resize", close);
  };
  const onToggle = (event: Event) => {
    const open = (event as ToggleEvent).newState === "open";
    trigger.setAttribute("aria-expanded", String(open));
    stopListening();
    if (!open) {
      delete menu.dataset.placed;
      return;
    }
    placeMenu(trigger, menu, align);
    menuItems(menu)[0]?.focus({ preventScroll: true });
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", close);
  };
  trigger.setAttribute("aria-expanded", "false");
  menu.addEventListener("toggle", onToggle);
  return () => {
    stopListening();
    menu.removeEventListener("toggle", onToggle);
  };
}

/** Arrow keys, Home and End move the focus; Tab closes the menu. */
export function handleMenuKeydown(event: KeyboardEvent, menu: HTMLElement): void {
  if (event.key === "Tab") {
    menu.hidePopover();
    return;
  }
  const items = menuItems(menu);
  const next = nextIndex(event.key, items.indexOf(document.activeElement as HTMLElement), items.length, "vertical");
  if (next === null) return;
  event.preventDefault();
  items[next].focus();
}
