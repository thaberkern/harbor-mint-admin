# Getting started

Harbor Mint consists of three packages:

| Package | Content |
| --- | --- |
| `@harbor-mint/core` | CSS theme, Tailwind bridge and helpers without a framework |
| `@harbor-mint/react` | Components for React 19 |
| `@harbor-mint/vue` | Components for Vue 3.5 and later |

::: warning Not on npm yet
The packages have not been published. Until then, clone the repository and work inside its workspace, or install tarballs created with `npm pack`.
:::

## Install

::: code-group

```bash [React]
npm install @harbor-mint/core @harbor-mint/react
```

```bash [Vue]
npm install @harbor-mint/core @harbor-mint/vue
```

:::

## Load the styles

Import the stylesheet once, at the entry of your app:

```ts
import "@harbor-mint/core/harbor-mint.css";
```

If you use Tailwind CSS, import the [Tailwind bridge](./tailwind) instead.

The theme is designed for the Geist typeface and falls back to the system font. To use Geist, install it and import it as well:

```bash
npm install @fontsource-variable/geist
```

```ts
import "@fontsource-variable/geist";
```

## Build a first page

::: code-group

```tsx [React]
import { AppShell, Button, Card, NavItem, PageHeader, Toaster, toast } from "@harbor-mint/react";

export function App() {
  return (
    <>
      <AppShell brand="My product" nav={<NavItem href="/" active>Overview</NavItem>}>
        <PageHeader title="Overview" actions={<Button onClick={() => toast({ title: "Saved" })}>Save</Button>} />
        <Card title="Welcome">Your content goes here.</Card>
      </AppShell>
      <Toaster />
    </>
  );
}
```

```vue [Vue]
<script setup lang="ts">
import { HmAppShell, HmButton, HmCard, HmNavItem, HmPageHeader, HmToaster, toast } from "@harbor-mint/vue";
</script>

<template>
  <HmAppShell>
    <template #brand>My product</template>
    <template #nav><HmNavItem href="/" active>Overview</HmNavItem></template>
    <HmPageHeader title="Overview">
      <template #actions><HmButton @click="toast({ title: 'Saved' })">Save</HmButton></template>
    </HmPageHeader>
    <HmCard title="Welcome">Your content goes here.</HmCard>
  </HmAppShell>
  <HmToaster />
</template>
```

:::

The names are the same in both packages, with the prefix `Hm` in Vue.

## Start from an example

The repository contains a complete admin app for each framework with an overview, user management and settings. Copy [`examples/react-admin`](https://github.com/thaberkern/harbor-mint-admin/tree/main/examples/react-admin) or [`examples/vue-admin`](https://github.com/thaberkern/harbor-mint-admin/tree/main/examples/vue-admin) as a starting point.

## Browser support

The components need `light-dark()`, the Popover API and `:has()`: Chrome and Edge 123, Safari 17.5, Firefox 125, or later.
