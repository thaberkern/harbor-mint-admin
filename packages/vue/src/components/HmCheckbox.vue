<script setup lang="ts">
defineOptions({ inheritAttrs: false });
defineProps<{ label: string; hint?: string }>();
const model = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="hm-check">
    <input v-model="model" type="checkbox" v-bind="$attrs" />
    <span class="hm-check__text">
      <span>{{ label }}</span>
      <span v-if="hint" class="hm-check__hint">{{ hint }}</span>
    </span>
  </label>
</template>
