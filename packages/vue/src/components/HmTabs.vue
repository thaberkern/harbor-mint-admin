<script setup lang="ts">
import { useId } from "vue";
import { moveSelection } from "../composables";
import type { TabItem } from "../types";

/** Tabs after the WAI-ARIA pattern. Each panel is the slot named like the tab's value. */
defineProps<{ items: TabItem[]; label: string }>();
const model = defineModel<string>({ required: true });
const id = useId();
</script>

<template>
  <div class="hm-tabs">
    <div class="hm-tabs__list" role="tablist" :aria-label="label" @keydown="moveSelection($event, '[role=tab]')">
      <button
        v-for="item in items"
        :id="`${id}-tab-${item.value}`"
        :key="item.value"
        type="button"
        role="tab"
        class="hm-tabs__tab"
        :aria-selected="item.value === model"
        :aria-controls="item.value === model ? `${id}-panel` : undefined"
        :tabindex="item.value === model ? 0 : -1"
        @click="model = item.value"
      >
        {{ item.label }}
      </button>
    </div>
    <div :id="`${id}-panel`" :key="model" class="hm-tabs__panel" role="tabpanel" :aria-labelledby="`${id}-tab-${model}`" tabindex="0">
      <slot :name="model" />
    </div>
  </div>
</template>
