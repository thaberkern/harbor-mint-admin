<script setup lang="ts">
import { sparklinePath } from "@harbor-mint/core";

/** Small trend line without axes, for use next to a number that names the value. */
withDefaults(defineProps<{ data: number[]; color?: string }>(), { color: "var(--hm-series-1)" });
</script>

<template>
  <svg class="hm-sparkline" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
    <path class="hm-chart__line" :d="sparklinePath(data)" vector-effect="non-scaling-stroke" :style="{ stroke: color }" />
  </svg>
</template>
