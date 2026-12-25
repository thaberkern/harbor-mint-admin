<script setup lang="ts">
import HmIcon from "./HmIcon.vue";

/** Message inside the page. Warnings and errors are announced by screen readers when they appear. */
withDefaults(defineProps<{ tone?: "info" | "success" | "warning" | "danger"; title?: string }>(), { tone: "info" });
</script>

<template>
  <div class="hm-alert" :class="`hm-alert--${tone}`" :role="tone === 'danger' || tone === 'warning' ? 'alert' : 'status'">
    <HmIcon :name="tone" class="hm-alert__icon" />
    <div class="hm-alert__body">
      <div v-if="title" class="hm-alert__title">{{ title }}</div>
      <slot />
    </div>
  </div>
</template>
