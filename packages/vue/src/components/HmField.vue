<script setup lang="ts">
import { computed, provide, useId } from "vue";
import { fieldKey } from "../field";

const props = defineProps<{
  label: string;
  hint?: string;
  /** Replaces the hint and marks the control as invalid. */
  error?: string;
  required?: boolean;
}>();
defineSlots<{
  /** Exactly one `HmInput`, `HmSelect` or `HmTextarea`. */
  default(): unknown;
}>();

const id = useId();
const messageId = `${id}-message`;
const message = computed(() => props.error || props.hint);
provide(
  fieldKey,
  computed(() => ({
    id,
    describedBy: message.value ? messageId : undefined,
    invalid: Boolean(props.error),
    required: props.required,
  })),
);
</script>

<template>
  <div class="hm-field">
    <label class="hm-field__label" :for="id">
      {{ label }}<span v-if="required" class="hm-field__required" aria-hidden="true"> *</span>
    </label>
    <slot />
    <span v-if="message" :id="messageId" :class="error ? 'hm-field__error' : 'hm-field__hint'">{{ message }}</span>
  </div>
</template>
