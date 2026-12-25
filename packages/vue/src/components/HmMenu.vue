<script setup lang="ts">
import { connectMenu, handleMenuKeydown } from "@harbor-mint/core";
import { onBeforeUnmount, onMounted, useId, useTemplateRef } from "vue";
import type { MenuEntry } from "../types";

/** Action menu in the browser's top layer, so tables and cards never clip it. */
const props = withDefaults(
  defineProps<{
    /** Accessible name of the trigger and the menu. */
    label: string;
    items: MenuEntry[];
    /** The trigger slot holds only an icon. */
    iconOnly?: boolean;
    align?: "start" | "end";
  }>(),
  { align: "end" },
);

const id = useId();
const button = useTemplateRef("button");
const menu = useTemplateRef("menu");
let disconnect: (() => void) | undefined;
onMounted(() => {
  if (button.value && menu.value) disconnect = connectMenu(button.value, menu.value, props.align);
});
onBeforeUnmount(() => disconnect?.());

function select(item: MenuEntry) {
  menu.value?.hidePopover();
  button.value?.focus();
  item.onSelect();
}
</script>

<template>
  <button
    ref="button"
    type="button"
    :class="iconOnly ? 'hm-icon-btn' : 'hm-btn hm-btn--secondary'"
    :aria-label="iconOnly ? label : undefined"
    :title="iconOnly ? label : undefined"
    aria-haspopup="menu"
    :popovertarget="id"
  >
    <slot>{{ label }}</slot>
  </button>
  <div
    :id="id"
    ref="menu"
    popover="auto"
    role="menu"
    :aria-label="label"
    class="hm-menu"
    @keydown="handleMenuKeydown($event, $event.currentTarget as HTMLElement)"
  >
    <button
      v-for="item in items"
      :key="item.label"
      type="button"
      role="menuitem"
      tabindex="-1"
      class="hm-menu__item"
      :class="{ 'hm-menu__item--danger': item.danger }"
      :disabled="item.disabled"
      @click="select(item)"
    >
      <component :is="item.icon" v-if="item.icon" aria-hidden="true" />
      {{ item.label }}
    </button>
  </div>
</template>
