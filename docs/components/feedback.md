<script setup>
import { ref } from "vue";
import { toast } from "@harbor-mint/vue";
const open = ref(false);
</script>

# Dialogs and messages

## Dialog

<div class="demo vp-raw">
  <HmButton variant="secondary" @click="open = true">Open dialog</HmButton>
  <HmDialog v-model:open="open" title="Remove Noah Vermeer?">
    They lose access immediately. You can invite them again later.
    <template #footer>
      <HmButton variant="secondary" @click="open = false">Cancel</HmButton>
      <HmButton variant="danger" @click="open = false">Remove user</HmButton>
    </template>
  </HmDialog>
</div>

::: code-group

```tsx [React]
<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Remove Noah Vermeer?"
  footer={
    <>
      <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="danger" onClick={remove}>Remove user</Button>
    </>
  }
>
  They lose access immediately.
</Dialog>
```

```vue [Vue]
<HmDialog v-model:open="open" title="Remove Noah Vermeer?">
  They lose access immediately.
  <template #footer>
    <HmButton variant="secondary" @click="open = false">Cancel</HmButton>
    <HmButton variant="danger" @click="remove">Remove user</HmButton>
  </template>
</HmDialog>
```

:::

Escape, the close button and a click outside close the dialog. The content is removed when it closes, so forms start empty the next time. A submit button in the footer reaches a form in the content through the native `form` attribute:

```html
<form id="invite">…</form>
<button type="submit" form="invite">Send</button>
```

## Toast

Short confirmation at the edge of the screen. Mount `Toaster` once, then call `toast()` from anywhere.

<div class="demo vp-raw">
  <HmButton variant="secondary" @click="toast({ title: 'Workspace saved', tone: 'success' })">Success</HmButton>
  <HmButton variant="secondary" @click="toast({ title: 'Upload failed', description: 'The file is larger than 10 MB.', tone: 'danger' })">Error</HmButton>
  <HmToaster />
</div>

```ts
toast({ title: "Workspace saved", tone: "success" });
toast({ title: "Upload failed", description: "The file is larger than 10 MB.", tone: "danger" });
```

| Option | Type | Default |
| --- | --- | --- |
| `title` | `string` | required |
| `description` | `string` | |
| `tone` | `"info" \| "success" \| "warning" \| "danger"` | `"info"` |
| `duration` | Milliseconds, `0` keeps it open | `5000`, for `danger` `0` |

## Alert

Message that stays on the page.

<div class="demo demo--stack vp-raw">
  <HmAlert title="Scheduled maintenance">The service is read-only on Sunday from 2 to 3 AM.</HmAlert>
  <HmAlert tone="success">All changes are published.</HmAlert>
  <HmAlert tone="warning" title="Storage is almost full">Uploads stop at 10 GB.</HmAlert>
  <HmAlert tone="danger" title="Payment failed">Update your card to keep access.</HmAlert>
</div>

::: code-group

```tsx [React]
<Alert tone="warning" title="Storage is almost full">Uploads stop at 10 GB.</Alert>
```

```vue [Vue]
<HmAlert tone="warning" title="Storage is almost full">Uploads stop at 10 GB.</HmAlert>
```

:::

## EmptyState

<div class="demo demo--stack vp-raw">
  <HmEmptyState title="No projects yet">
    Projects group orders and people.
    <template #actions><HmButton size="sm">Create project</HmButton></template>
  </HmEmptyState>
</div>

::: code-group

```tsx [React]
<EmptyState title="No projects yet" actions={<Button size="sm">Create project</Button>}>
  Projects group orders and people.
</EmptyState>
```

```vue [Vue]
<HmEmptyState title="No projects yet">
  Projects group orders and people.
  <template #actions><HmButton size="sm">Create project</HmButton></template>
</HmEmptyState>
```

:::

## Skeleton

Placeholder while content loads. Set the size with `style` or a class.

<div class="demo demo--stack vp-raw"><HmSkeleton style="height: 4rem" /></div>
