<script setup lang="ts">
import type { IconName, ThemePreference } from "@harbor-mint/core";
import { computed, h } from "vue";
import { useTheme } from "../composables";
import HmIcon from "./HmIcon.vue";
import HmSegmentedControl from "./HmSegmentedControl.vue";

const props = withDefaults(defineProps<{ labels?: { group: string; light: string; dark: string; system: string } }>(), {
  labels: () => ({ group: "Theme", light: "Light", dark: "Dark", system: "System" }),
});
const theme = useTheme();
const icon = (name: IconName) => () => h(HmIcon, { name });
const icons = { light: icon("sun"), dark: icon("moon"), system: icon("monitor") };
const options = computed(() =>
  (["light", "dark", "system"] as const).map((value) => ({ value, label: props.labels[value], icon: icons[value] })),
);
</script>

<template>
  <HmSegmentedControl
    :label="labels.group"
    :options="options"
    :model-value="theme"
    @update:model-value="theme = $event as ThemePreference"
  />
</template>
