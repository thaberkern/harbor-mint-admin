<script setup>
import { ref } from "vue";
const page = ref(1);
const columns = [
  { key: "name", header: "Name", sortable: true },
  { key: "status", header: "Status", sortable: true },
  { key: "total", header: "Total", align: "end", sortable: true },
];
const rows = [
  { id: 1, name: "Lighthouse Books", status: "Paid", total: 248 },
  { id: 2, name: "Pier 9 Coffee", status: "Pending", total: 1120 },
  { id: 3, name: "Northwind Sails", status: "Paid", total: 86 },
  { id: 4, name: "Tidal Studio", status: "Pending", total: 312 },
  { id: 5, name: "Anchor & Oak", status: "Paid", total: 540 },
];
</script>

# Tables

## DataTable

Sorts by column and shows one page of the result. Filtering stays in your code: pass the rows that match.

<div class="demo demo--stack vp-raw">
  <HmDataTable label="Orders" :columns="columns" :rows="rows" :row-key="(row) => row.id" :page="page" :page-size="3">
    <template #cell-status="{ row }"><HmBadge :tone="row.status === 'Paid' ? 'success' : 'warning'">{{ row.status }}</HmBadge></template>
    <template #cell-total="{ row }">${{ row.total.toLocaleString("en-US") }}</template>
  </HmDataTable>
  <HmPagination v-model:page="page" :page-count="2" />
</div>

::: code-group

```tsx [React]
const columns: Column<Order>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "status", header: "Status", render: (order) => <Badge>{order.status}</Badge> },
  { key: "total", header: "Total", align: "end", sortable: true, render: (order) => formatMoney(order.total) },
];

<DataTable label="Orders" columns={columns} rows={orders} rowKey={(order) => order.id} page={page} pageSize={10} />
<Pagination page={page} pageCount={pageCount} onChange={setPage} />
```

```vue [Vue]
<script setup lang="ts">
const columns: Column<Order>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "status", header: "Status" },
  { key: "total", header: "Total", align: "end", sortable: true },
];
</script>

<template>
  <HmDataTable label="Orders" :columns="columns" :rows="orders" :row-key="(order) => order.id" :page="page" :page-size="10">
    <template #cell-status="{ row }"><HmBadge>{{ row.status }}</HmBadge></template>
    <template #cell-total="{ row }">{{ formatMoney(row.total) }}</template>
  </HmDataTable>
  <HmPagination v-model:page="page" :page-count="pageCount" />
</template>
```

:::

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `string` | Accessible name, required |
| `columns` | `Column<T>[]` | See below |
| `rows` | `T[]` | Rows to show |
| `rowKey` | `(row: T) => string \| number` | Stable identity of a row |
| `defaultSort` | `{ key, direction }` | Direction is `"ascending"` or `"descending"` |
| `page`, `pageSize` | `number` | Without `pageSize` all rows are shown |

The text for an empty table is the `empty` prop in React and the `empty` slot in Vue.

### Columns

| Field | Description |
| --- | --- |
| `key` | Name of the property, also the slot name `cell-<key>` in Vue |
| `header` | Column title |
| `sortable` | Turns the title into a sort button |
| `value` | Returns the value to sort by, when it is not `row[key]` |
| `render` | Cell content, React only |
| `align` | `"end"` for numbers |
| `headerHidden` | Hides the title visually, for example above row actions |

Text is sorted with natural numbers, so "Item 2" comes before "Item 10". Empty values stay at the end.

::: info
Sorting happens in the browser. For data that is paged on the server, use `Table` with your own rows.
:::

## Table

The same frame around rows you write yourself.

::: code-group

```tsx [React]
<Table>
  <thead><tr><th>Key</th><th>Created</th></tr></thead>
  <tbody><tr><td>Production</td><td>Dec 1, 2026</td></tr></tbody>
</Table>
```

```vue [Vue]
<HmTable>
  <thead><tr><th>Key</th><th>Created</th></tr></thead>
  <tbody><tr><td>Production</td><td>Dec 1, 2026</td></tr></tbody>
</HmTable>
```

:::
