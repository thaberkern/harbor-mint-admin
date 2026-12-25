<script setup lang="ts">
import {
  HmBadge, HmBarChart, HmCard, HmDataTable, HmLineChart, HmPageHeader, HmSegmentedControl, HmSparkline, HmStatCard, type Column,
} from "@harbor-mint/vue";
import { computed, ref } from "vue";
import { formatAxisMoney, formatMoney, overview, ranges, recentOrders, statusTone, type Order, type Range } from "../../shared/data";

const range = ref<string>("12m");
const data = computed(() => overview(range.value as Range));

const orderColumns: Column<Order>[] = [
  { key: "id", header: "Order" },
  { key: "customer", header: "Customer", sortable: true },
  { key: "status", header: "Status" },
  { key: "total", header: "Total", align: "end", sortable: true },
];
</script>

<template>
  <HmPageHeader title="Overview" subtitle="Sales across all channels in 2026">
    <template #actions><HmSegmentedControl v-model="range" label="Time range" :options="ranges" /></template>
  </HmPageHeader>
  <div class="stack">
    <div class="stats">
      <HmStatCard label="Revenue" :value="data.totals.revenue" :delta="data.totals.revenueChange" delta-tone="positive" hint="vs. 2025">
        <HmSparkline :data="data.revenue" />
      </HmStatCard>
      <HmStatCard label="Orders" :value="data.totals.orders" hint="Online and in store">
        <HmSparkline :data="data.orders" />
      </HmStatCard>
      <HmStatCard label="Average order" :value="data.totals.average" hint="Revenue per order" />
      <HmStatCard label="Refund rate" :value="data.totals.refundRate" hint="Share of all orders" />
    </div>
    <div class="charts">
      <HmCard title="Revenue" description="Per month, compared with the previous year">
        <HmLineChart
          area
          label="Revenue per month in 2026 and 2025"
          :labels="data.labels"
          :series="[{ name: '2026', data: data.revenue }, { name: '2025', data: data.previous }]"
          :format-value="formatAxisMoney"
        />
      </HmCard>
      <HmCard title="Orders by channel" description="Per month">
        <HmBarChart
          label="Orders per month by channel"
          :labels="data.labels"
          :series="[{ name: 'Online', data: data.online }, { name: 'In store', data: data.store }]"
        />
      </HmCard>
    </div>
    <section>
      <h2 class="section-title">Recent orders</h2>
      <HmDataTable label="Recent orders" :columns="orderColumns" :rows="recentOrders" :row-key="(order) => order.id">
        <template #cell-status="{ row }"><HmBadge :tone="statusTone[row.status]">{{ row.status }}</HmBadge></template>
        <template #cell-total="{ row }">{{ formatMoney(row.total) }}</template>
      </HmDataTable>
    </section>
  </div>
</template>
