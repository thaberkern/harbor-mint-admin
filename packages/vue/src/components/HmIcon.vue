<script setup lang="ts">
import { iconPaths, type IconName } from "@harbor-mint/core";

defineProps<{ name: IconName }>();
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="d in iconPaths[name]" :key="d" :d="d" />
  </svg>
</template>
