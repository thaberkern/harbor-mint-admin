<script setup lang="ts">
import { lineChart, type ChartSeries } from "@harbor-mint/core";
import { computed, useTemplateRef } from "vue";
import { useWidth } from "../composables";
import ChartFigure from "./ChartFigure.vue";

const props = withDefaults(
  defineProps<{
    /** Describes the chart for screen readers. */
    label: string;
    /** One entry per data point, shown along the horizontal axis. */
    labels: string[];
    series: ChartSeries[];
    /** Fills the space below the first line. */
    area?: boolean;
    height?: number;
    formatValue?: (value: number) => string;
    /** Text of the switch that reveals the data as a table. */
    tableLabel?: string;
  }>(),
  { height: 260, formatValue: (value: number) => value.toLocaleString("en-US"), tableLabel: "Show data as table" },
);
const root = useTemplateRef<HTMLElement>("root");
const width = useWidth(root);
const layout = computed(() => lineChart({ ...props, width: width.value }));
</script>

<template>
  <div ref="root">
    <ChartFigure v-slot="{ active }" v-bind="{ label, labels, series, height, formatValue, tableLabel, width }" :frame="layout">
      <line
        v-if="active !== null"
        class="hm-chart__cursor"
        :x1="layout.centers[active]"
        :x2="layout.centers[active]"
        :y1="layout.plot.top"
        :y2="layout.plot.bottom"
      />
      <path
        v-if="area && layout.lines.length"
        class="hm-chart__area"
        :d="layout.lines[0].area"
        :style="{ fill: layout.lines[0].color }"
      />
      <path v-for="line in layout.lines" :key="line.name" class="hm-chart__line" :d="line.path" :style="{ stroke: line.color }" />
      <template v-if="active !== null">
        <template v-for="line in layout.lines" :key="line.name">
          <circle
            v-if="line.ys[active] !== undefined"
            class="hm-chart__dot"
            :cx="layout.centers[active]"
            :cy="line.ys[active]"
            r="5"
            :style="{ fill: line.color }"
          />
        </template>
      </template>
    </ChartFigure>
  </div>
</template>
