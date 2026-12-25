<script setup lang="ts">
import { nearestIndex, nextIndex, seriesColor, tooltipStyle, type ChartFrame, type ChartSeries } from "@harbor-mint/core";
import { computed, ref } from "vue";

/** Legend, axes, tooltip, keyboard access and data table shared by all charts. */
const props = defineProps<{
  label: string;
  labels: string[];
  series: ChartSeries[];
  height: number;
  width: number;
  formatValue: (value: number) => string;
  tableLabel: string;
  frame: ChartFrame;
  /** Legend keys as squares for bars, as strokes for lines. */
  block?: boolean;
}>();
defineSlots<{ default(props: { active: number | null }): unknown }>();

const selected = ref<number | null>(null);
const active = computed(() => (selected.value !== null && selected.value < props.labels.length ? selected.value : null));
const format = (value: number | undefined) => (value === undefined ? "–" : props.formatValue(value));

function onPointer(event: PointerEvent) {
  if (props.labels.length === 0) return;
  const x = event.clientX - (event.currentTarget as Element).getBoundingClientRect().left;
  selected.value = nearestIndex(props.frame.centers, x);
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    selected.value = null;
    return;
  }
  const next = nextIndex(event.key, active.value ?? -1, props.labels.length);
  if (next === null) return;
  event.preventDefault();
  selected.value = next;
}
</script>

<template>
  <div class="hm-chart">
    <div v-if="series.length > 1" class="hm-chart__legend">
      <span v-for="(entry, i) in series" :key="entry.name">
        <i class="hm-chart__key" :class="{ 'hm-chart__key--block': block }" :style="{ '--hm-key': seriesColor(entry, i) }" />
        {{ entry.name }}
      </span>
    </div>
    <div class="hm-chart__frame">
      <svg
        class="hm-chart__plot"
        :viewBox="`0 0 ${width} ${height}`"
        :height="height"
        role="img"
        :aria-label="label"
        tabindex="0"
        @pointermove="onPointer"
        @pointerleave="selected = null"
        @blur="selected = null"
        @keydown="onKeydown"
      >
        <g v-for="tick in frame.yTicks" :key="tick.y">
          <line class="hm-chart__grid" :x1="frame.plot.left" :x2="frame.plot.right" :y1="tick.y" :y2="tick.y" />
          <text class="hm-chart__tick" :x="frame.plot.left - 8" :y="tick.y" dy="0.32em" text-anchor="end">{{ tick.label }}</text>
        </g>
        <text v-for="tick in frame.xTicks" :key="tick.x" class="hm-chart__tick" :x="tick.x" :y="height - 6" text-anchor="middle">
          {{ tick.label }}
        </text>
        <slot :active="active" />
      </svg>
      <div v-if="active !== null" class="hm-chart__tooltip" :style="tooltipStyle(frame.centers[active], width)" role="status">
        <div class="hm-chart__tooltip-label">{{ labels[active] }}</div>
        <div v-for="(entry, i) in series" :key="entry.name" class="hm-chart__tooltip-row">
          <i class="hm-chart__key" :style="{ '--hm-key': seriesColor(entry, i) }" />
          <strong>{{ format(entry.data[active]) }}</strong>
          <span>{{ entry.name }}</span>
        </div>
      </div>
    </div>
    <details class="hm-chart__table">
      <summary>{{ tableLabel }}</summary>
      <div class="hm-table">
        <table :aria-label="label">
          <thead>
            <tr>
              <td />
              <th v-for="entry in series" :key="entry.name" scope="col" class="hm-table__end">{{ entry.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(name, i) in labels" :key="i">
              <th scope="row">{{ name }}</th>
              <td v-for="entry in series" :key="entry.name" class="hm-table__end">{{ format(entry.data[i]) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</template>
