<script setup lang="ts">
import { initials } from "@harbor-mint/core";

/** Decorative: show the name as text next to it. */
defineProps<{ name: string; src?: string }>();
</script>

<template>
  <span class="hm-avatar" aria-hidden="true">
    <img v-if="src" :src="src" alt="" />
    <template v-else>{{ initials(name) }}</template>
  </span>
</template>
