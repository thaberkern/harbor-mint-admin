<script setup lang="ts">
defineProps<{ title?: string; description?: string }>();
</script>

<template>
  <section class="hm-card">
    <div v-if="title || description || $slots.actions" class="hm-card__header">
      <div>
        <h2 v-if="title" class="hm-card__title">{{ title }}</h2>
        <p v-if="description" class="hm-card__description">{{ description }}</p>
      </div>
      <slot name="actions" />
    </div>
    <div v-if="$slots.default" class="hm-card__body"><slot /></div>
  </section>
</template>
