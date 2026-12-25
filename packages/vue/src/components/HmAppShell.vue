<script setup lang="ts">
import { onBeforeUnmount, ref, useId, useTemplateRef, watch } from "vue";
import HmIcon from "./HmIcon.vue";

/** Page frame with a navy sidebar that turns into a top bar with a menu below 768px. */
withDefaults(defineProps<{ brandHref?: string; navLabel?: string; menuLabel?: string }>(), {
  brandHref: "/",
  navLabel: "Main",
  menuLabel: "Menu",
});
defineSlots<{
  /** Logo and product name. */
  brand(): unknown;
  /** `HmNavItem` and `HmNavDivider` elements. */
  nav(): unknown;
  /** Pinned to the bottom of the sidebar, for example the signed-in user. */
  footer?(): unknown;
  default(): unknown;
}>();

const open = ref(false);
const panelId = useId();
const side = useTemplateRef("side");
const burger = useTemplateRef("burger");

function onKey(event: KeyboardEvent) {
  if (event.key !== "Escape") return;
  open.value = false;
  burger.value?.focus();
}
function onPointer(event: PointerEvent) {
  if (!side.value?.contains(event.target as Node)) open.value = false;
}
function stopListening() {
  document.removeEventListener("keydown", onKey);
  document.removeEventListener("pointerdown", onPointer);
}
watch(open, (isOpen) => {
  if (!isOpen) return stopListening();
  document.addEventListener("keydown", onKey);
  document.addEventListener("pointerdown", onPointer);
});
onBeforeUnmount(stopListening);

function onNavClick(event: MouseEvent) {
  if ((event.target as Element).closest("a")) open.value = false;
}
</script>

<template>
  <div class="hm-shell">
    <header ref="side" class="hm-shell__side">
      <a class="hm-shell__brand" :href="brandHref"><slot name="brand" /></a>
      <button
        ref="burger"
        type="button"
        class="hm-shell__burger"
        :aria-label="menuLabel"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="open = !open"
      >
        <HmIcon :name="open ? 'close' : 'menu'" />
      </button>
      <div :id="panelId" class="hm-shell__panel" :data-open="open">
        <nav class="hm-shell__nav" :aria-label="navLabel" @click="onNavClick"><slot name="nav" /></nav>
        <div v-if="$slots.footer" class="hm-shell__footer"><slot name="footer" /></div>
      </div>
    </header>
    <main class="hm-shell__main"><slot /></main>
  </div>
</template>
