// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  barChart, dismissToast, getTheme, getToasts, initials, lineChart, nextIndex, niceTicks, setTheme, sortRows, syncDialog, toast, toggleSort,
} from "../src/index";

const input = { width: 600, height: 240, labels: ["Jan", "Feb", "Mar"], formatValue: String };

describe("niceTicks", () => {
  it("covers the range with round steps and includes zero", () => {
    expect(niceTicks(12, 87)).toEqual([0, 25, 50, 75, 100]);
    expect(niceTicks(-30, 45)).toEqual([-40, -20, 0, 20, 40, 60]);
  });
  it("handles fractions, zero-only and all-negative data", () => {
    expect(niceTicks(0, 0.3)).toEqual([0, 0.1, 0.2, 0.3]);
    expect(niceTicks(0, 0).length).toBeGreaterThan(1);
    expect(niceTicks(-10, -5).at(-1)).toBe(0);
  });
});

describe("chart layouts", () => {
  it("places line points inside the plot", () => {
    const { lines, plot, centers } = lineChart({ ...input, series: [{ name: "A", data: [0, 50, 100] }] });
    expect(lines[0].ys).toEqual([plot.bottom, (plot.top + plot.bottom) / 2, plot.top]);
    expect(centers.at(-1)).toBeLessThanOrEqual(plot.right);
  });
  it("survives empty data", () => {
    expect(lineChart({ ...input, labels: [], series: [{ name: "A", data: [] }] }).lines[0].area).toBe("");
    expect(barChart({ ...input, labels: [], series: [] }).bars).toEqual([]);
  });
  it("ignores values without a label", () => {
    expect(barChart({ ...input, series: [{ name: "A", data: [1, 2, 3, 400] }] }).bars).toHaveLength(3);
  });
  it("rejects a fourth series without its own color", () => {
    const series = ["A", "B", "C", "D"].map((name) => ({ name, data: [1, 2, 3] }));
    expect(() => lineChart({ ...input, series })).toThrow(/"D"/);
  });
});

describe("sorting", () => {
  it("sorts numbers inside strings and keeps empty values last", () => {
    const rows = [{ v: "item 10" }, { v: null }, { v: "Item 2" }];
    expect(sortRows(rows, (r) => r.v, "ascending").map((r) => r.v)).toEqual(["Item 2", "item 10", null]);
    expect(sortRows(rows, (r) => r.v, "descending").map((r) => r.v)).toEqual(["item 10", "Item 2", null]);
  });
  it("toggles the direction per column", () => {
    const first = toggleSort(null, "name");
    expect(first.direction).toBe("ascending");
    expect(toggleSort(first, "name").direction).toBe("descending");
    expect(toggleSort(first, "role").direction).toBe("ascending");
  });
});

describe("nextIndex", () => {
  it("wraps around and respects the axis", () => {
    expect(nextIndex("ArrowRight", 2, 3)).toBe(0);
    expect(nextIndex("ArrowLeft", 0, 3)).toBe(2);
    expect(nextIndex("ArrowUp", -1, 3, "vertical")).toBe(2);
    expect(nextIndex("ArrowDown", 0, 3)).toBeNull();
  });
});

describe("theme", () => {
  it("sets, stores and clears the preference", () => {
    setTheme("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("hm-theme")).toBe("dark");
    setTheme("system");
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(getTheme()).toBe("system");
  });
});

describe("toasts", () => {
  afterEach(() => vi.useRealTimers());
  it("removes messages after their duration but keeps errors", () => {
    vi.useFakeTimers();
    toast({ title: "Saved" });
    const error = toast({ title: "Failed", tone: "danger" });
    vi.advanceTimersByTime(6000);
    expect(getToasts().map((t) => t.title)).toEqual(["Failed"]);
    dismissToast(error);
    expect(getToasts()).toEqual([]);
  });
});

describe("syncDialog", () => {
  const open = (body: string) => {
    document.body.innerHTML = `<dialog><button id="close"></button><div class="hm-dialog__body">${body}</div>
      <div class="hm-dialog__footer"><button id="cancel"></button><button id="ok"></button></div></dialog>`;
    const dialog = document.querySelector("dialog")!;
    syncDialog(dialog, true);
    return dialog;
  };
  it("focuses the first control of the content, not the close button", () => {
    open('<input id="email"><select id="role"></select>');
    expect(document.activeElement?.id).toBe("email");
  });
  it("prefers autofocus and falls back to the first footer button", () => {
    open('<input id="email"><input id="name" autofocus>');
    expect(document.activeElement?.id).toBe("name");
    const dialog = open("Sure?");
    expect(document.activeElement?.id).toBe("cancel");
    syncDialog(dialog, false);
    expect(dialog.open).toBe(false);
  });
});

it("builds initials", () => {
  expect(initials("Ada King Lovelace")).toBe("AL");
  expect(initials("  Plato ")).toBe("P");
  expect(initials("")).toBe("");
});
