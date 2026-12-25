<script setup lang="ts">
import { HmAppShell, HmAvatar, HmNavDivider, HmNavItem, HmToaster } from "@harbor-mint/vue";
import { LayoutDashboard, Settings, Users } from "@lucide/vue";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import logo from "../../shared/logo.svg";
import OverviewPage from "./OverviewPage.vue";
import SettingsPage from "./SettingsPage.vue";
import UsersPage from "./UsersPage.vue";

/** Minimal hash routing. Replace it with Vue Router and use `<HmNavItem :as="RouterLink" to="/users">`. */
const hash = ref(window.location.hash);
const update = () => (hash.value = window.location.hash);
onMounted(() => window.addEventListener("hashchange", update));
onBeforeUnmount(() => window.removeEventListener("hashchange", update));

const page = computed(() => (["#/users", "#/settings"].includes(hash.value) ? hash.value : "#/"));
</script>

<template>
  <HmAppShell brand-href="#/">
    <template #brand><img :src="logo" alt="" />Harbor Mint</template>
    <template #nav>
      <HmNavItem href="#/" :active="page === '#/'">
        <template #icon><LayoutDashboard aria-hidden="true" /></template>
        Overview
      </HmNavItem>
      <HmNavItem href="#/users" :active="page === '#/users'">
        <template #icon><Users aria-hidden="true" /></template>
        Users
      </HmNavItem>
      <HmNavDivider />
      <HmNavItem href="#/settings" :active="page === '#/settings'">
        <template #icon><Settings aria-hidden="true" /></template>
        Settings
      </HmNavItem>
    </template>
    <template #footer>
      <div class="account"><HmAvatar name="Mara Lindqvist" />Mara Lindqvist</div>
    </template>
    <OverviewPage v-if="page === '#/'" />
    <UsersPage v-else-if="page === '#/users'" />
    <SettingsPage v-else />
  </HmAppShell>
  <HmToaster />
</template>
