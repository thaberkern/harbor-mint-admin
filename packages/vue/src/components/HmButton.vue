<script setup lang="ts">
import type { ButtonVariant } from "@harbor-mint/core";

/** Renders `type="button"` unless told otherwise, so it never submits a form by accident. */
withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: "md" | "sm";
    type?: "button" | "submit" | "reset";
    /** Disables the button and shows a spinner while keeping its width. */
    loading?: boolean;
    disabled?: boolean;
  }>(),
  { variant: "primary", size: "md", type: "button" },
);
</script>

<template>
  <button
    :type="type"
    class="hm-btn"
    :class="[`hm-btn--${variant}`, { 'hm-btn--sm': size === 'sm' }]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <slot />
    <span v-if="loading" class="hm-spinner" aria-hidden="true" />
  </button>
</template>
