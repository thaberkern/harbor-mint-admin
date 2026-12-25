<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string;
    value: string;
    /** Formatted change including its sign, for example "+4.2%". */
    delta?: string;
    /** Whether the change is good or bad. Independent of its sign. */
    deltaTone?: "positive" | "negative" | "neutral";
    hint?: string;
  }>(),
  { deltaTone: "neutral" },
);
</script>

<template>
  <div class="hm-card hm-stat">
    <div class="hm-stat__label">{{ label }}</div>
    <div class="hm-stat__value">{{ value }}</div>
    <div v-if="delta || hint" class="hm-stat__meta">
      <span
        v-if="delta"
        class="hm-stat__delta"
        :class="{ 'hm-stat__delta--pos': deltaTone === 'positive', 'hm-stat__delta--neg': deltaTone === 'negative' }"
        >{{ delta }}</span
      >
      <span v-if="hint">{{ hint }}</span>
    </div>
    <slot />
  </div>
</template>
