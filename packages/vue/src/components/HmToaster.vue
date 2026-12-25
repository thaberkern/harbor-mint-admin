<script setup lang="ts">
import { dismissToast } from "@harbor-mint/core";
import { useToasts } from "../composables";
import HmIcon from "./HmIcon.vue";

/** Shows the messages created with `toast()`. Mount it once per app. */
withDefaults(defineProps<{ label?: string; dismissLabel?: string }>(), {
  label: "Notifications",
  dismissLabel: "Dismiss",
});
const toasts = useToasts();
</script>

<template>
  <div class="hm-toaster" role="region" :aria-label="label" aria-live="polite">
    <div v-for="entry in toasts" :key="entry.id" class="hm-toast" :class="`hm-toast--${entry.tone}`">
      <HmIcon :name="entry.tone" class="hm-alert__icon" />
      <div class="hm-toast__body">
        <div class="hm-toast__title">{{ entry.title }}</div>
        <div v-if="entry.description" class="hm-toast__description">{{ entry.description }}</div>
      </div>
      <button type="button" class="hm-icon-btn" :aria-label="dismissLabel" @click="dismissToast(entry.id)">
        <HmIcon name="close" />
      </button>
    </div>
  </div>
</template>
