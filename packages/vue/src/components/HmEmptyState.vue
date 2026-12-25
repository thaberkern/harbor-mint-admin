<script setup lang="ts">
defineProps<{ title?: string }>();
</script>

<template>
  <div class="hm-empty">
    <div v-if="title" class="hm-empty__title">{{ title }}</div>
    <div v-if="$slots.default"><slot /></div>
    <div v-if="$slots.actions" class="hm-empty__actions"><slot name="actions" /></div>
  </div>
</template>
