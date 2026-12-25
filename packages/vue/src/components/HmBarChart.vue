<script setup lang="ts">
import { barChart, type ChartSeries } from "@harbor-mint/core";
import { computed, useTemplateRef } from "vue";
import { useWidth } from "../composables";
import ChartFigure from "./ChartFigure.vue";

const props = withDefaults(
  defineProps<{
    /** Describes the chart for screen readers. */
    label: string;
    /** One entry per group, shown along the horizontal axis. */
    labels: string[];
    series: ChartSeries[];
    height?: number;
    formatValue?: (value: number) => string;
    /** Text of the switch that reveals the data as a table. */
    tableLabel?: string;
  }>(),
  { height: 260, formatValue: (value: number) => value.toLocaleString("en-US"), tableLabel: "Show data as table" },
);
const root = useTemplateRef<HTMLElement>("root");
const width = useWidth(root);
const layout = computed(() => barChart({ ...props, width: width.value }));
</script>

<template>
  <div ref="root">
    <ChartFigure
      v-slot="{ active }"
      v-bind="{ label, labels, series, height, formatValue, tableLabel, width }"
      :frame="layout"
      block
    >
      <rect
        v-if="active !== null"
        class="hm-chart__band"
        :x="layout.centers[active] - layout.band / 2"
        :y="layout.plot.top"
        :width="layout.band"
        :height="layout.plot.bottom - layout.plot.top"
      />
      <path v-for="bar in layout.bars" :key="bar.key" :d="bar.path" :style="{ fill: bar.color }" />
    </ChartFigure>
  </div>
</template>
