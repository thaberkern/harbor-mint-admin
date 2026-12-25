<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>();
</script>

<template>
  <div class="hm-page-header">
    <div>
      <h1 class="hm-page-header__title">{{ title }}</h1>
      <p v-if="subtitle" class="hm-page-header__subtitle">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="hm-page-header__actions"><slot name="actions" /></div>
  </div>
</template>
