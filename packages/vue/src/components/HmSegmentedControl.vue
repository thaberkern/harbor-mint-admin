<script setup lang="ts">
import { moveSelection } from "../composables";
import type { SegmentedOption } from "../types";

/** Choice between a few short options, such as a time range. */
defineProps<{ options: SegmentedOption[]; label: string }>();
const model = defineModel<string>({ required: true });
</script>

<template>
  <div class="hm-segmented" role="radiogroup" :aria-label="label" @keydown="moveSelection($event, '[role=radio]')">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      class="hm-segmented__option"
      :aria-checked="option.value === model"
      :aria-label="option.icon ? option.label : undefined"
      :title="option.icon ? option.label : undefined"
      :tabindex="option.value === model ? 0 : -1"
      @click="model = option.value"
    >
      <component :is="option.icon" v-if="option.icon" aria-hidden="true" />
      <template v-else>{{ option.label }}</template>
    </button>
  </div>
</template>
