<script setup>
import { ref } from "vue";
const tab = ref("general");
const range = ref("30d");
</script>

# Tabs and segments

## Tabs

<div class="demo demo--stack vp-raw">
  <HmTabs v-model="tab" label="Settings" :items="[{ value: 'general', label: 'General' }, { value: 'billing', label: 'Billing' }]">
    <template #general>Name, language and time zone.</template>
    <template #billing>Plan and invoices.</template>
  </HmTabs>
</div>

::: code-group

```tsx [React]
<Tabs
  label="Settings"
  value={tab}
  onChange={setTab}
  items={[
    { value: "general", label: "General", content: <General /> },
    { value: "billing", label: "Billing", content: <Billing /> },
  ]}
/>
```

```vue [Vue]
<HmTabs v-model="tab" label="Settings" :items="[{ value: 'general', label: 'General' }, { value: 'billing', label: 'Billing' }]">
  <template #general><General /></template>
  <template #billing><Billing /></template>
</HmTabs>
```

:::

Only the active panel is rendered, so unsaved input in a panel is lost on switching. Keep form state outside the panel when that matters.

## SegmentedControl

For a choice between a few short options, such as a time range.

<div class="demo vp-raw">
  <HmSegmentedControl v-model="range" label="Time range" :options="[{ value: '7d', label: '7D' }, { value: '30d', label: '30D' }, { value: '1y', label: '1Y' }]" />
</div>

::: code-group

```tsx [React]
<SegmentedControl
  label="Time range"
  value={range}
  onChange={setRange}
  options={[{ value: "7d", label: "7D" }, { value: "30d", label: "30D" }]}
/>
```

```vue [Vue]
<HmSegmentedControl
  v-model="range"
  label="Time range"
  :options="[{ value: '7d', label: '7D' }, { value: '30d', label: '30D' }]"
/>
```

:::

An option with an `icon` shows only the icon and keeps the label as its accessible name.
