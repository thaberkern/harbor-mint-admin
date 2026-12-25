<script setup lang="ts">
import { useFieldAttrs } from "../field";

/** Native select, the options go into the default slot. */
const model = defineModel<string>();
const field = useFieldAttrs();
</script>

<template>
  <select v-model="model" class="hm-input" v-bind="field"><slot /></select>
</template>
