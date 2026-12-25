<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(defineProps<{ value: number; max?: number; label: string }>(), { max: 100 });
const share = computed(() => Math.min(100, Math.max(0, (props.value / props.max) * 100)));
</script>

<template>
  <div class="hm-progress" role="progressbar" :aria-label="label" aria-valuemin="0" :aria-valuemax="max" :aria-valuenow="value">
    <div class="hm-progress__bar" :style="{ width: `${share}%` }" />
  </div>
</template>
