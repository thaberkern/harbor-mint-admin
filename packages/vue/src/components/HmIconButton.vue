<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Accessible name, also shown as tooltip. */
    label: string;
    tone?: "neutral" | "danger";
  }>(),
  { tone: "neutral" },
);
</script>

<template>
  <button
    type="button"
    class="hm-icon-btn"
    :class="{ 'hm-icon-btn--danger': tone === 'danger' }"
    :aria-label="label"
    :title="label"
  >
    <slot />
  </button>
</template>
