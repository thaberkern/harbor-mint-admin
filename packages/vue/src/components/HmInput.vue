<script setup lang="ts">
import { useFieldAttrs } from "../field";

/** Always emits strings, also for `type="number"`. */
const model = defineModel<string | number | null>();
const field = useFieldAttrs();
const onInput = (event: Event) => (model.value = (event.target as HTMLInputElement).value);
</script>

<template>
  <input class="hm-input" v-bind="field" :value="model" @input="onInput" />
</template>
