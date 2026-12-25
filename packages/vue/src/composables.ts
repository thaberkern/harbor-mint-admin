import {
  getTheme, getToasts, nextIndex, setTheme, subscribeTheme, subscribeToasts, type ThemePreference, type ToastEntry,
} from "@harbor-mint/core";
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, type Ref, type WritableComputedRef } from "vue";

/** Mirrors a core store. Read after mounting, so server and client render the same markup. */
function useStore<T>(initial: T, read: () => T, subscribe: (listener: () => void) => () => void) {
  const state = shallowRef(initial);
  let stop: (() => void) | undefined;
  onMounted(() => {
    state.value = read();
    stop = subscribe(() => (state.value = read()));
  });
  onBeforeUnmount(() => stop?.());
  return state;
}

/** Writable theme preference: "light", "dark" or "system". */
export function useTheme(): WritableComputedRef<ThemePreference> {
  const theme = useStore<ThemePreference>("system", getTheme, subscribeTheme);
  return computed({ get: () => theme.value, set: setTheme });
}

export function useToasts() {
  return useStore<readonly ToastEntry[]>([], getToasts, subscribeToasts);
}

/** Width of an element, with a fallback for server rendering. */
export function useWidth(element: Ref<HTMLElement | null>): Ref<number> {
  const width = ref(640);
  let observer: ResizeObserver | undefined;
  onMounted(() => {
    if (!element.value) return;
    observer = new ResizeObserver(([entry]) => (width.value = Math.max(1, Math.round(entry.contentRect.width))));
    observer.observe(element.value);
  });
  onBeforeUnmount(() => observer?.disconnect());
  return width;
}

/** Arrow keys select the next option and move the focus with it. */
export function moveSelection(event: KeyboardEvent, selector: string): void {
  const options = Array.from((event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>(selector));
  const next = nextIndex(event.key, options.indexOf(event.target as HTMLButtonElement), options.length);
  if (next === null) return;
  event.preventDefault();
  options[next].focus();
  options[next].click();
}
