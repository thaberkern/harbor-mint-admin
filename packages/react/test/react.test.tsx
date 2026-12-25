// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { useState } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BarChart, Button, DataTable, Dialog, Field, Input, LineChart, SegmentedControl, Switch, Tabs, ThemeToggle } from "../src";

afterEach(cleanup);

describe("Button", () => {
  it("does not submit forms by default and blocks clicks while loading", () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Save</Button>);
    const button = screen.getByRole<HTMLButtonElement>("button", { name: "Save" });
    expect(button.type).toBe("button");
    expect(button.getAttribute("aria-busy")).toBe("true");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("Field", () => {
  it("links label and error to the input", () => {
    render(<Field label="Email" error="Invalid address"><Input /></Field>);
    const input = screen.getByLabelText("Email");
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(document.getElementById(input.getAttribute("aria-describedby")!)?.textContent).toBe("Invalid address");
  });
});

it("renders a switch with its label", () => {
  render(<Switch label="Weekly digest" defaultChecked />);
  expect(screen.getByRole<HTMLInputElement>("switch", { name: "Weekly digest" }).checked).toBe(true);
});

describe("Tabs and SegmentedControl", () => {
  function Example() {
    const [tab, setTab] = useState("a");
    return (
      <Tabs
        label="Sections"
        value={tab}
        onChange={setTab}
        items={[{ value: "a", label: "A", content: "Panel A" }, { value: "b", label: "B", content: "Panel B" }]}
      />
    );
  }
  it("moves with the arrow keys and wraps around", () => {
    render(<Example />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), { key: "ArrowLeft" });
    expect(screen.getByRole("tabpanel").textContent).toBe("Panel B");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "B" }));
  });
  it("reports the chosen segment", () => {
    const onChange = vi.fn();
    render(<SegmentedControl label="Range" value="7d" onChange={onChange} options={[{ value: "7d", label: "7D" }, { value: "30d", label: "30D" }]} />);
    fireEvent.click(screen.getByRole("radio", { name: "30D" }));
    expect(onChange).toHaveBeenCalledWith("30d");
  });
});

describe("DataTable", () => {
  const rows = [{ id: 1, name: "Cora", n: 2 }, { id: 2, name: "Abel", n: 10 }, { id: 3, name: "Bea", n: 1 }];
  const columns = [{ key: "name", header: "Name", sortable: true }, { key: "n", header: "Count" }];
  const names = () => screen.getAllByRole("row").slice(1).map((row) => within(row).getAllByRole("cell")[0].textContent);

  it("sorts before it cuts the page", () => {
    render(<DataTable label="People" columns={columns} rows={rows} rowKey={(r) => r.id} pageSize={2} />);
    expect(names()).toEqual(["Cora", "Abel"]);
    fireEvent.click(screen.getByRole("button", { name: "Name" }));
    expect(names()).toEqual(["Abel", "Bea"]);
    expect(screen.getByRole("columnheader", { name: "Name" }).getAttribute("aria-sort")).toBe("ascending");
  });
  it("shows the empty text", () => {
    render(<DataTable label="People" columns={columns} rows={[]} rowKey={() => 0} empty="Nobody here" />);
    expect(screen.getByText("Nobody here")).toBeTruthy();
  });
});

describe("Dialog", () => {
  it("opens as modal and asks to close", () => {
    const onClose = vi.fn();
    render(<Dialog open onClose={onClose} title="Delete user">Sure?</Dialog>);
    expect(screen.getByRole<HTMLDialogElement>("dialog").open).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("charts", () => {
  const props = { label: "Revenue", labels: ["Jan", "Feb"], series: [{ name: "2025", data: [1, 2] }, { name: "2026", data: [3, 4] }] };
  it("offers the data by keyboard and as a table", () => {
    render(<LineChart {...props} />);
    fireEvent.keyDown(screen.getByRole("img", { name: "Revenue" }), { key: "End" });
    expect(screen.getByRole("status").textContent).toBe("Feb220254" + "2026");
    expect(screen.getByRole("table", { hidden: true }).textContent).toContain("Jan13");
  });
  it("draws one bar per value", () => {
    const { container } = render(<BarChart {...props} />);
    expect(container.querySelectorAll("svg path")).toHaveLength(4);
  });
});

it("renders on the server", () => {
  expect(renderToString(<><ThemeToggle /><LineChart label="x" labels={["a"]} series={[{ name: "s", data: [1] }]} /></>)).toContain("svg");
});
