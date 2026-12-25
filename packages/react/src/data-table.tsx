import { sortRows, toggleSort, type SortState, type SortValue } from "@harbor-mint/core";
import { useState, type ComponentProps, type Key, type ReactNode } from "react";
import { Button } from "./button";
import { cx, Icon } from "./util";

/** Frame around a native `<table>`, scrolls sideways when space runs out. */
export function Table({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={cx("hm-table", className)} {...props}>
      <table>{children}</table>
    </div>
  );
}

export interface Column<T> {
  key: string;
  header: string;
  /** Hides the header visually, for example above row actions. */
  headerHidden?: boolean;
  align?: "start" | "end";
  /** Value for sorting and the default cell text. Falls back to `row[key]`. */
  value?: (row: T) => SortValue;
  render?: (row: T) => ReactNode;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  rows: readonly T[];
  rowKey: (row: T) => Key;
  /** Accessible name of the table. */
  label: string;
  defaultSort?: SortState;
  /** Shows only this page of the sorted rows. Starts at 1. */
  page?: number;
  pageSize?: number;
  empty?: ReactNode;
}

function cellValue<T>(column: Column<T>, row: T): SortValue {
  return column.value ? column.value(row) : ((row as Record<string, unknown>)[column.key] as SortValue);
}

/** Table with sortable columns. Filtering stays with the caller. */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  label,
  defaultSort,
  page = 1,
  pageSize,
  empty = "No entries",
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(defaultSort ?? null);
  const sortColumn = columns.find((column) => column.key === sort?.key);
  const sorted = sort && sortColumn ? sortRows(rows, (row) => cellValue(sortColumn, row), sort.direction) : rows;
  const visible = pageSize ? sorted.slice((page - 1) * pageSize, page * pageSize) : sorted;

  return (
    <div className="hm-table">
      <table aria-label={label}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={column.align === "end" ? "hm-table__end" : undefined}
                aria-sort={column.sortable && sort?.key === column.key ? sort.direction : undefined}
              >
                {column.sortable ? (
                  <button type="button" className="hm-table__sort" onClick={() => setSort(toggleSort(sort, column.key))}>
                    {column.header}
                    <Icon name="chevronDown" />
                  </button>
                ) : column.headerHidden ? (
                  <span className="hm-sr-only">{column.header}</span>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key} className={column.align === "end" ? "hm-table__end" : undefined}>
                  {column.render ? column.render(row) : String(cellValue(column, row) ?? "")}
                </td>
              ))}
            </tr>
          ))}
          {visible.length === 0 && (
            <tr>
              <td className="hm-table__empty" colSpan={columns.length}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const PAGINATION_LABELS = {
  nav: "Pagination",
  previous: "Previous",
  next: "Next",
  status: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
};

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  labels?: typeof PAGINATION_LABELS;
}

export function Pagination({ page, pageCount, onChange, labels = PAGINATION_LABELS }: PaginationProps) {
  return (
    <nav className="hm-pagination" aria-label={labels.nav}>
      <span aria-live="polite">{labels.status(page, pageCount)}</span>
      <div className="hm-pagination__buttons">
        <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)}>
          {labels.previous}
        </Button>
        <Button variant="secondary" size="sm" disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
          {labels.next}
        </Button>
      </div>
    </nav>
  );
}
