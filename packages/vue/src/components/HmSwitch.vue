<script setup lang="ts">
/** For settings that apply immediately. Inside a form with a save button use `HmCheckbox`. */
defineOptions({ inheritAttrs: false });
defineProps<{ label: string; hint?: string }>();
const model = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="hm-check">
    <input v-model="model" type="checkbox" role="switch" v-bind="$attrs" />
    <span class="hm-check__text">
      <span>{{ label }}</span>
      <span v-if="hint" class="hm-check__hint">{{ hint }}</span>
    </span>
  </label>
</template>
