<script setup lang="ts">
import {
  HmAvatar, HmBadge, HmButton, HmDataTable, HmDialog, HmField, HmInput, HmMenu, HmPageHeader, HmPagination, HmSelect, toast,
  type Column, type MenuEntry,
} from "@harbor-mint/vue";
import { Ellipsis, Pause, Play, Plus, Trash2 } from "@lucide/vue";
import { computed, ref, watch } from "vue";
import {
  checkInvite, filterUsers, formatDate, initialUsers, invitedUser, roles, statusTone, type Role, type User,
} from "../../shared/data";

const PAGE_SIZE = 8;

const users = ref<User[]>(initialUsers);
const search = ref("");
const role = ref("");
const page = ref(1);
const matches = computed(() => filterUsers(users.value, search.value, role.value));
const pageCount = computed(() => Math.max(1, Math.ceil(matches.value.length / PAGE_SIZE)));
watch([search, role], () => (page.value = 1));
watch(pageCount, (count) => (page.value = Math.min(page.value, count)));

const columns: Column<User>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "role", header: "Role", sortable: true },
  { key: "status", header: "Status", sortable: true },
  { key: "lastSeen", header: "Last seen", sortable: true },
  { key: "actions", header: "Actions", headerHidden: true, align: "end" },
];

function actions(user: User): MenuEntry[] {
  const suspended = user.status === "Suspended";
  return [
    { label: suspended ? "Reactivate" : "Suspend", icon: suspended ? Play : Pause, onSelect: () => toggleSuspended(user) },
    { label: "Remove", icon: Trash2, danger: true, onSelect: () => askRemove(user) },
  ];
}

function toggleSuspended(user: User) {
  const status = user.status === "Suspended" ? "Active" : "Suspended";
  users.value = users.value.map((entry) => (entry.id === user.id ? { ...entry, status } : entry));
  toast({ title: `${user.name} is now ${status.toLowerCase()}`, tone: "success" });
}

const removing = ref<User>();
const removeOpen = ref(false);
function askRemove(user: User) {
  removing.value = user;
  removeOpen.value = true;
}
function remove() {
  users.value = users.value.filter((entry) => entry.id !== removing.value?.id);
  removeOpen.value = false;
  toast({ title: `${removing.value?.name} was removed`, tone: "success" });
}

const inviteOpen = ref(false);
const invite = ref({ email: "", role: "Viewer", error: "" });
function openInvite() {
  invite.value = { email: "", role: "Viewer", error: "" };
  inviteOpen.value = true;
}
function sendInvite() {
  const email = invite.value.email.trim();
  invite.value.error = checkInvite(email, users.value);
  if (invite.value.error) return;
  users.value = [...users.value, invitedUser(email, invite.value.role as Role, users.value)];
  inviteOpen.value = false;
  toast({ title: "Invitation sent", description: email, tone: "success" });
}
</script>

<template>
  <HmPageHeader title="Users" :subtitle="`${users.length} people have access to this workspace`">
    <template #actions><HmButton @click="openInvite"><Plus aria-hidden="true" />Invite user</HmButton></template>
  </HmPageHeader>
  <div class="filters">
    <HmInput v-model="search" type="search" placeholder="Search name or email" aria-label="Search users" />
    <HmSelect v-model="role" aria-label="Role">
      <option value="">All roles</option>
      <option v-for="entry in roles" :key="entry">{{ entry }}</option>
    </HmSelect>
  </div>
  <HmDataTable
    label="Users"
    :columns="columns"
    :rows="matches"
    :row-key="(user) => user.id"
    :default-sort="{ key: 'name', direction: 'ascending' }"
    :page="page"
    :page-size="PAGE_SIZE"
  >
    <template #cell-name="{ row }">
      <div class="person">
        <HmAvatar :name="row.name" />
        <div>
          <strong>{{ row.name }}</strong>
          <small>{{ row.email }}</small>
        </div>
      </div>
    </template>
    <template #cell-status="{ row }"><HmBadge :tone="statusTone[row.status]">{{ row.status }}</HmBadge></template>
    <template #cell-lastSeen="{ row }">{{ formatDate(row.lastSeen) }}</template>
    <template #cell-actions="{ row }">
      <HmMenu :label="`Actions for ${row.name}`" icon-only :items="actions(row)"><Ellipsis aria-hidden="true" /></HmMenu>
    </template>
    <template #empty>No user matches these filters.</template>
  </HmDataTable>
  <div class="pages"><HmPagination v-model:page="page" :page-count="pageCount" /></div>

  <HmDialog v-model:open="inviteOpen" title="Invite user">
    <form id="invite" class="form" novalidate @submit.prevent="sendInvite">
      <HmField label="Email" required :error="invite.error">
        <HmInput v-model="invite.email" type="email" autocomplete="off" />
      </HmField>
      <HmField label="Role" hint="Can be changed at any time.">
        <HmSelect v-model="invite.role"><option v-for="entry in roles" :key="entry">{{ entry }}</option></HmSelect>
      </HmField>
    </form>
    <template #footer><HmButton type="submit" form="invite">Send invitation</HmButton></template>
  </HmDialog>
  <HmDialog v-model:open="removeOpen" :title="`Remove ${removing?.name}?`">
    They lose access immediately. You can invite them again later.
    <template #footer>
      <HmButton variant="secondary" @click="removeOpen = false">Cancel</HmButton>
      <HmButton variant="danger" @click="remove">Remove user</HmButton>
    </template>
  </HmDialog>
</template>
