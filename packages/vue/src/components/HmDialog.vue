<script setup lang="ts">
import { syncDialog } from "@harbor-mint/core";
import { onMounted, useId, useTemplateRef, watch } from "vue";
import HmIcon from "./HmIcon.vue";

/** Modal dialog on the native `<dialog>` element, which handles focus and the inert background. */
withDefaults(defineProps<{ title: string; closeLabel?: string }>(), { closeLabel: "Close" });
const open = defineModel<boolean>("open", { required: true });

const dialog = useTemplateRef("dialog");
const titleId = useId();
const sync = () => dialog.value && syncDialog(dialog.value, open.value);
onMounted(sync);
watch(open, sync, { flush: "post" });
const close = () => (open.value = false);
</script>

<template>
  <dialog
    ref="dialog"
    class="hm-dialog"
    :aria-labelledby="titleId"
    @cancel.self.prevent="close"
    @close.self="close"
    @pointerdown.self="close"
  >
    <template v-if="open">
      <div class="hm-dialog__header">
        <h2 :id="titleId" class="hm-dialog__title">{{ title }}</h2>
        <button type="button" class="hm-icon-btn" :aria-label="closeLabel" @click="close"><HmIcon name="close" /></button>
      </div>
      <div class="hm-dialog__body"><slot /></div>
      <div v-if="$slots.footer" class="hm-dialog__footer"><slot name="footer" /></div>
    </template>
  </dialog>
</template>
