<script setup>
import { toast } from "@harbor-mint/vue";
const items = [
  { label: "Duplicate", onSelect: () => {} },
  { label: "Archive", onSelect: () => {}, disabled: true },
  { label: "Delete", onSelect: () => {}, danger: true },
];
</script>

# Buttons and menus

## Button

<div class="demo vp-raw">
  <HmButton>Primary</HmButton>
  <HmButton variant="secondary">Secondary</HmButton>
  <HmButton variant="ghost">Ghost</HmButton>
  <HmButton variant="danger">Danger</HmButton>
  <HmButton size="sm">Small</HmButton>
  <HmButton loading>Loading</HmButton>
  <HmButton disabled>Disabled</HmButton>
</div>

::: code-group

```tsx [React]
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button loading>Loading</Button>
<Button type="submit">Save</Button>
```

```vue [Vue]
<HmButton>Primary</HmButton>
<HmButton variant="secondary">Secondary</HmButton>
<HmButton loading>Loading</HmButton>
<HmButton type="submit">Save</HmButton>
```

:::

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"primary"` |
| `size` | `"md" \| "sm"` | `"md"` |
| `loading` | `boolean` | `false` |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` |

A button never submits a form unless you set `type="submit"`. For a link that looks like a button, put the classes `hm-btn hm-btn--primary` on an `a` element.

## IconButton

<div class="demo vp-raw">
  <HmIconButton label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></HmIconButton>
  <HmIconButton label="Remove" tone="danger"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg></HmIconButton>
</div>

`label` is required. It is the accessible name and the tooltip. Icons come from you, the examples use [Lucide](https://lucide.dev).

::: code-group

```tsx [React]
<IconButton label="Remove" tone="danger" icon={<Trash2 aria-hidden />} />
```

```vue [Vue]
<HmIconButton label="Remove" tone="danger"><Trash2 aria-hidden="true" /></HmIconButton>
```

:::

## Menu

<div class="demo vp-raw"><HmMenu label="Actions" :items="items" align="start" /></div>

::: code-group

```tsx [React]
<Menu
  label="Actions"
  trigger="Actions"
  items={[
    { label: "Duplicate", onSelect: duplicate },
    { label: "Delete", danger: true, onSelect: askDelete },
  ]}
/>
```

```vue [Vue]
<HmMenu
  label="Actions"
  :items="[
    { label: 'Duplicate', onSelect: duplicate },
    { label: 'Delete', danger: true, onSelect: askDelete },
  ]"
/>
```

:::

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | required |
| `items` | `{ label, onSelect, icon?, danger?, disabled? }[]` | required |
| `iconOnly` | `boolean` | `false` |
| `align` | `"start" \| "end"` | `"end"` |

The trigger content is the `trigger` prop in React and the default slot in Vue. Labels must be unique within a menu. The menu opens in the top layer of the browser, so scrolling tables do not cut it off.
