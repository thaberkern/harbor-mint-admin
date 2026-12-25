<script setup lang="ts">
defineProps<{ tokens: string[] }>();
</script>

<template>
  <div class="swatches">
    <div v-for="token in tokens" :key="token">
      <span :style="{ background: `var(--hm-${token})` }" />
      <code>--hm-{{ token }}</code>
    </div>
  </div>
</template>

<style scoped>
.swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
  gap: 0.75rem;
  margin: 1rem 0;
}
.swatches > div {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
span {
  width: 2.25rem;
  height: 2.25rem;
  flex: none;
  border: 1px solid var(--hm-border-strong);
  border-radius: 8px;
}
</style>
