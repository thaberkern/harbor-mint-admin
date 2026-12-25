<script setup lang="ts">
import HmButton from "./HmButton.vue";

withDefaults(
  defineProps<{
    pageCount: number;
    labels?: { nav: string; previous: string; next: string; status: (page: number, pageCount: number) => string };
  }>(),
  {
    labels: () => ({
      nav: "Pagination",
      previous: "Previous",
      next: "Next",
      status: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
    }),
  },
);
const page = defineModel<number>("page", { required: true });
</script>

<template>
  <nav class="hm-pagination" :aria-label="labels.nav">
    <span aria-live="polite">{{ labels.status(page, pageCount) }}</span>
    <div class="hm-pagination__buttons">
      <HmButton variant="secondary" size="sm" :disabled="page <= 1" @click="page--">{{ labels.previous }}</HmButton>
      <HmButton variant="secondary" size="sm" :disabled="page >= pageCount" @click="page++">{{ labels.next }}</HmButton>
    </div>
  </nav>
</template>
