<script setup lang="ts">
import type { Component } from "vue";

withDefaults(
  defineProps<{
    /** Link component of your router, for example `RouterLink`. */
    as?: string | Component;
    active?: boolean;
  }>(),
  { as: "a" },
);
</script>

<template>
  <component :is="as" class="hm-nav-item" :aria-current="active ? 'page' : undefined">
    <slot name="icon" />
    <slot />
  </component>
</template>
