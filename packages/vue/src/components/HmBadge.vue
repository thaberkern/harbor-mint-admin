<script setup lang="ts">
import type { Tone } from "@harbor-mint/core";

withDefaults(defineProps<{ tone?: Tone }>(), { tone: "neutral" });
</script>

<template>
  <span class="hm-badge" :class="`hm-badge--${tone}`"><slot /></span>
</template>
