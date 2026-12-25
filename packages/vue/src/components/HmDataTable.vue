<script setup lang="ts" generic="T extends object">
import { sortRows, toggleSort, type SortState, type SortValue } from "@harbor-mint/core";
import { computed, ref } from "vue";
import type { Column } from "../types";
import HmIcon from "./HmIcon.vue";

/** Table with sortable columns. Cells can be replaced through `cell-<key>` slots. Filtering stays with the caller. */
const props = withDefaults(
  defineProps<{
    columns: Column<T>[];
    rows: readonly T[];
    rowKey: (row: T) => string | number;
    /** Accessible name of the table. */
    label: string;
    defaultSort?: SortState;
    /** Shows only this page of the sorted rows. Starts at 1. */
    page?: number;
    pageSize?: number;
  }>(),
  { page: 1 },
);
defineSlots<{ [name: `cell-${string}`]: (props: { row: T }) => unknown; empty?: () => unknown }>();

const sort = ref<SortState | null>(props.defaultSort ?? null);

function cellValue(column: Column<T>, row: T): SortValue {
  return column.value ? column.value(row) : ((row as Record<string, unknown>)[column.key] as SortValue);
}

const sorted = computed(() => {
  const state = sort.value;
  const column = props.columns.find((entry) => entry.key === state?.key);
  return state && column ? sortRows(props.rows, (row) => cellValue(column, row), state.direction) : props.rows;
});
const visible = computed(() =>
  props.pageSize ? sorted.value.slice((props.page - 1) * props.pageSize, props.page * props.pageSize) : sorted.value,
);
</script>

<template>
  <div class="hm-table">
    <table :aria-label="label">
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :class="{ 'hm-table__end': column.align === 'end' }"
            :aria-sort="column.sortable && sort?.key === column.key ? sort.direction : undefined"
          >
            <button v-if="column.sortable" type="button" class="hm-table__sort" @click="sort = toggleSort(sort, column.key)">
              {{ column.header }}<HmIcon name="chevronDown" />
            </button>
            <span v-else :class="{ 'hm-sr-only': column.headerHidden }">{{ column.header }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in visible" :key="rowKey(row)">
          <td v-for="column in columns" :key="column.key" :class="{ 'hm-table__end': column.align === 'end' }">
            <slot :name="`cell-${column.key}`" :row="row">{{ cellValue(column, row) }}</slot>
          </td>
        </tr>
        <tr v-if="visible.length === 0">
          <td class="hm-table__empty" :colspan="columns.length"><slot name="empty">No entries</slot></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
