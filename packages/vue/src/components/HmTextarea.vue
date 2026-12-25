<script setup lang="ts">
import { useFieldAttrs } from "../field";

const model = defineModel<string>();
const field = useFieldAttrs();
</script>

<template>
  <textarea v-model="model" class="hm-input" v-bind="field" />
</template>
