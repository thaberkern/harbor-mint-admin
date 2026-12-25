# Layout

## AppShell

Page frame with a navy sidebar. Below 768px the sidebar becomes a top bar with a menu.

::: code-group

```tsx [React]
<AppShell
  brand={<><img src="/logo.svg" alt="" />My product</>}
  nav={
    <>
      <NavItem href="/" active icon={<Home aria-hidden />}>Overview</NavItem>
      <NavDivider />
      <NavItem href="/settings">Settings</NavItem>
    </>
  }
  footer={<Avatar name="Mara Lindqvist" />}
>
  …
</AppShell>
```

```vue [Vue]
<HmAppShell>
  <template #brand><img src="/logo.svg" alt="" />My product</template>
  <template #nav>
    <HmNavItem href="/" active>
      <template #icon><Home aria-hidden="true" /></template>
      Overview
    </HmNavItem>
    <HmNavDivider />
    <HmNavItem href="/settings">Settings</HmNavItem>
  </template>
  <template #footer><HmAvatar name="Mara Lindqvist" /></template>
  …
</HmAppShell>
```

:::

| Prop | Type | Default |
| --- | --- | --- |
| `brandHref` | `string` | `"/"` |
| `navLabel` | `string` | `"Main"` |
| `menuLabel` | `string` | `"Menu"` |

`brand`, `nav` and `footer` are props in React and slots in Vue.

## NavItem

Renders a link. Pass the link component of your router with `as`; all other attributes are handed to it.

::: code-group

```tsx [React]
<NavItem as={Link} to="/users" active={pathname === "/users"}>Users</NavItem>
```

```vue [Vue]
<HmNavItem :as="RouterLink" to="/users" :active="route.path === '/users'">Users</HmNavItem>
```

:::

## PageHeader

<div class="demo demo--stack vp-raw">
  <HmPageHeader title="Users" subtitle="12 people have access">
    <template #actions><HmButton>Invite user</HmButton></template>
  </HmPageHeader>
</div>

::: code-group

```tsx [React]
<PageHeader title="Users" subtitle="12 people have access" actions={<Button>Invite user</Button>} />
```

```vue [Vue]
<HmPageHeader title="Users" subtitle="12 people have access">
  <template #actions><HmButton>Invite user</HmButton></template>
</HmPageHeader>
```

:::

## Card

<div class="demo demo--stack vp-raw">
  <HmCard title="Workspace" description="Visible to all members">
    <template #actions><HmButton variant="secondary" size="sm">Edit</HmButton></template>
    Harbor Goods
  </HmCard>
</div>

::: code-group

```tsx [React]
<Card title="Workspace" description="Visible to all members" actions={<Button variant="secondary" size="sm">Edit</Button>}>
  Harbor Goods
</Card>
```

```vue [Vue]
<HmCard title="Workspace" description="Visible to all members">
  <template #actions><HmButton variant="secondary" size="sm">Edit</HmButton></template>
  Harbor Goods
</HmCard>
```

:::
