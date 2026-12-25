// @vitest-environment happy-dom
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";
import {
  HmBarChart, HmButton, HmDataTable, HmDialog, HmField, HmInput, HmLineChart, HmSegmentedControl, HmSwitch, HmTabs, HmThemeToggle, HmToaster, toast,
} from "../src";

enableAutoUnmount(afterEach);

describe("HmButton", () => {
  it("does not submit forms by default and blocks clicks while loading", async () => {
    const onClick = vi.fn();
    const button = mount(HmButton, { props: { loading: true, onClick }, slots: { default: "Save" } });
    expect(button.attributes("type")).toBe("button");
    expect(button.attributes("aria-busy")).toBe("true");
    await button.trigger("click");
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("HmField and HmInput", () => {
  it("links label and error to the input", () => {
    const field = mount(HmField, { props: { label: "Email", error: "Invalid address" }, slots: { default: () => h(HmInput) } });
    const input = field.get("input");
    expect(field.get("label").attributes("for")).toBe(input.attributes("id"));
    expect(input.attributes("aria-invalid")).toBe("true");
    expect(field.get(".hm-field__error").attributes("id")).toBe(input.attributes("aria-describedby"));
  });
  it("emits strings for numbers", async () => {
    const input = mount(HmInput, { props: { modelValue: 1 }, attrs: { type: "number" } });
    await input.setValue("42");
    expect(input.emitted("update:modelValue")).toEqual([["42"]]);
  });
});

it("toggles a switch", async () => {
  const toggle = mount(HmSwitch, { props: { label: "Weekly digest" } });
  await toggle.get("[role=switch]").setValue(true);
  expect(toggle.emitted("update:modelValue")).toEqual([[true]]);
});

describe("HmTabs and HmSegmentedControl", () => {
  it("moves with the arrow keys and wraps around", async () => {
    const tabs = mount(HmTabs, {
      attachTo: document.body,
      props: { label: "Sections", modelValue: "a", items: [{ value: "a", label: "A" }, { value: "b", label: "B" }] },
      slots: { a: "Panel A", b: "Panel B" },
    });
    expect(tabs.get("[role=tabpanel]").text()).toBe("Panel A");
    await tabs.findAll("[role=tab]")[0].trigger("keydown", { key: "ArrowLeft" });
    expect(tabs.emitted("update:modelValue")).toEqual([["b"]]);
    expect(document.activeElement?.textContent?.trim()).toBe("B");
  });
  it("reports the chosen segment", async () => {
    const control = mount(HmSegmentedControl, {
      props: { label: "Range", modelValue: "7d", options: [{ value: "7d", label: "7D" }, { value: "30d", label: "30D" }] },
    });
    await control.findAll("[role=radio]")[1].trigger("click");
    expect(control.emitted("update:modelValue")).toEqual([["30d"]]);
  });
});

describe("HmDataTable", () => {
  const rows = [{ id: 1, name: "Cora" }, { id: 2, name: "Abel" }, { id: 3, name: "Bea" }];
  const props = { label: "People", columns: [{ key: "name", header: "Name", sortable: true }], rows, rowKey: (r: object) => (r as { id: number }).id, pageSize: 2 };
  it("sorts before it cuts the page", async () => {
    const table = mount(HmDataTable, { props });
    const names = () => table.findAll("tbody td").map((cell) => cell.text());
    expect(names()).toEqual(["Cora", "Abel"]);
    await table.get(".hm-table__sort").trigger("click");
    expect(names()).toEqual(["Abel", "Bea"]);
    expect(table.get("th").attributes("aria-sort")).toBe("ascending");
  });
  it("shows the empty text", () => {
    expect(mount(HmDataTable, { props: { ...props, rows: [] }, slots: { empty: "Nobody here" } }).text()).toContain("Nobody here");
  });
});

it("opens the dialog as modal and asks to close", async () => {
  const dialog = mount(HmDialog, { attachTo: document.body, props: { open: true, title: "Delete user" } });
  expect((dialog.element as HTMLDialogElement).open).toBe(true);
  await dialog.get("[aria-label=Close]").trigger("click");
  expect(dialog.emitted("update:open")).toEqual([[false]]);
});

it("shows toasts and dismisses them", async () => {
  const toaster = mount(HmToaster);
  await nextTick();
  toast({ title: "Failed", tone: "danger" });
  await nextTick();
  expect(toaster.text()).toContain("Failed");
  await toaster.get("button").trigger("click");
  expect(toaster.findAll(".hm-toast")).toHaveLength(0);
});

describe("charts", () => {
  const props = { label: "Revenue", labels: ["Jan", "Feb"], series: [{ name: "2025", data: [1, 2] }, { name: "2026", data: [3, 4] }] };
  it("offers the data by keyboard and as a table", async () => {
    const chart = mount(HmLineChart, { props });
    await chart.get("svg").trigger("keydown", { key: "End" });
    expect(chart.get("[role=status]").text()).toContain("Feb");
    expect(chart.get("[role=status]").findAll("strong").map((v) => v.text())).toEqual(["2", "4"]);
    expect(chart.findAll("tbody tr")).toHaveLength(2);
  });
  it("draws one bar per value", () => {
    expect(mount(HmBarChart, { props }).findAll("svg path")).toHaveLength(4);
  });
});

it("renders on the server", async () => {
  const app = createSSRApp({ render: () => [h(HmThemeToggle), h(HmLineChart, { label: "x", labels: ["a"], series: [{ name: "s", data: [1] }] })] });
  expect(await renderToString(app)).toContain("<svg");
});
