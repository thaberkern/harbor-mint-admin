<script setup lang="ts">
import {
  HmAlert, HmButton, HmCard, HmCheckbox, HmField, HmInput, HmPageHeader, HmProgress, HmSelect, HmSwitch, HmTabs, HmTextarea,
  HmThemeToggle, toast,
} from "@harbor-mint/vue";
import { reactive, ref } from "vue";

const tab = ref("general");
const tabs = [
  { value: "general", label: "General" },
  { value: "notifications", label: "Notifications" },
  { value: "plan", label: "Plan" },
];
const workspace = reactive({
  name: "Harbor Goods",
  description: "Equipment for people who like the sea.",
  timeZone: "Europe/Berlin",
  includeTax: true,
});
const email = reactive({ orders: false, summary: true, security: true });
const save = () => toast({ title: "Workspace saved", tone: "success" });
</script>

<template>
  <HmPageHeader title="Settings" />
  <HmTabs v-model="tab" label="Settings sections" :items="tabs">
    <template #general>
      <div class="stack narrow">
        <HmCard title="Workspace">
          <form class="form" @submit.prevent="save">
            <HmField label="Name" required><HmInput v-model="workspace.name" /></HmField>
            <HmField label="Description" hint="Shown on invoices."><HmTextarea v-model="workspace.description" /></HmField>
            <HmField label="Time zone">
              <HmSelect v-model="workspace.timeZone">
                <option>Europe/Berlin</option>
                <option>Europe/London</option>
                <option>America/New_York</option>
              </HmSelect>
            </HmField>
            <HmCheckbox v-model="workspace.includeTax" label="Show prices including tax" />
            <div><HmButton type="submit">Save changes</HmButton></div>
          </form>
        </HmCard>
        <HmCard title="Appearance" description="Applies to this browser">
          <template #actions><HmThemeToggle /></template>
        </HmCard>
      </div>
    </template>
    <template #notifications>
      <HmCard title="Email" description="Changes apply immediately" class="narrow">
        <div class="form">
          <HmSwitch v-model="email.orders" label="New orders" hint="One message per order" />
          <HmSwitch v-model="email.summary" label="Weekly summary" hint="Every Monday morning" />
          <HmSwitch v-model="email.security" label="Security alerts" hint="Always on for administrators" disabled />
        </div>
      </HmCard>
    </template>
    <template #plan>
      <div class="stack narrow">
        <HmAlert tone="warning" title="Storage is almost full">
          Uploads stop at 10 GB. Remove old files or change the plan.
        </HmAlert>
        <HmCard title="Usage" description="8.7 GB of 10 GB used">
          <HmProgress label="Storage used in GB" :value="8.7" :max="10" />
        </HmCard>
      </div>
    </template>
  </HmTabs>
</template>
