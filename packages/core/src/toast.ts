export interface ToastOptions {
  title: string;
  description?: string;
  tone?: "info" | "success" | "warning" | "danger";
  /** Milliseconds until it disappears. 0 keeps it until dismissed, the default for `danger`. */
  duration?: number;
}

export interface ToastEntry extends ToastOptions {
  id: number;
  tone: NonNullable<ToastOptions["tone"]>;
}

const DEFAULT_DURATION = 5000;
const listeners = new Set<() => void>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();
let toasts: readonly ToastEntry[] = [];
let lastId = 0;

function update(next: readonly ToastEntry[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

/** Shows a message in the mounted toaster and returns its id. */
export function toast(options: ToastOptions): number {
  const tone = options.tone ?? "info";
  const id = ++lastId;
  update([...toasts, { ...options, tone, id }]);
  const duration = options.duration ?? (tone === "danger" ? 0 : DEFAULT_DURATION);
  if (duration > 0) timers.set(id, setTimeout(() => dismissToast(id), duration));
  return id;
}

export function dismissToast(id: number): void {
  clearTimeout(timers.get(id));
  timers.delete(id);
  update(toasts.filter((entry) => entry.id !== id));
}

/** Current messages. The array is replaced on every change, never mutated. */
export function getToasts(): readonly ToastEntry[] {
  return toasts;
}

export function subscribeToasts(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
