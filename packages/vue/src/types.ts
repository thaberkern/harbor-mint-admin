import type { MenuItem, SortValue } from "@harbor-mint/core";
import type { Component } from "vue";

export interface Column<T> {
  key: string;
  header: string;
  /** Hides the header visually, for example above row actions. */
  headerHidden?: boolean;
  align?: "start" | "end";
  /** Value for sorting and the default cell text. Falls back to `row[key]`. */
  value?: (row: T) => SortValue;
  sortable?: boolean;
}

export interface TabItem {
  value: string;
  label: string;
}

export interface SegmentedOption {
  value: string;
  label: string;
  /** Shown instead of the label, which stays as accessible name. */
  icon?: Component;
}

export type MenuEntry = MenuItem & { icon?: Component };
