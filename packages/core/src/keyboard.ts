/**
 * Index the focus moves to inside a widget with arrow-key navigation.
 * Returns null for keys that do not navigate.
 */
export function nextIndex(
  key: string,
  current: number,
  count: number,
  axis: "horizontal" | "vertical" | "both" = "horizontal",
): number | null {
  if (count === 0) return null;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  const forward = (axis !== "vertical" && key === "ArrowRight") || (axis !== "horizontal" && key === "ArrowDown");
  const back = (axis !== "vertical" && key === "ArrowLeft") || (axis !== "horizontal" && key === "ArrowUp");
  if (forward) return (current + 1) % count;
  if (back) return current <= 0 ? count - 1 : current - 1;
  return null;
}
