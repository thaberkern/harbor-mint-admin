<script setup>
import { ref } from "vue";
const name = ref("Harbor Goods");
const email = ref("mara@example");
const zone = ref("Europe/Berlin");
const note = ref("");
const tax = ref(true);
const digest = ref(true);
</script>

# Forms

<div class="demo demo--stack vp-raw">
  <HmField label="Name" required><HmInput v-model="name" /></HmField>
  <HmField label="Email" error="Enter a valid email address."><HmInput v-model="email" type="email" /></HmField>
  <HmField label="Time zone" hint="Used for all reports.">
    <HmSelect v-model="zone"><option>Europe/Berlin</option><option>Europe/London</option></HmSelect>
  </HmField>
  <HmField label="Note"><HmTextarea v-model="note" placeholder="Optional" /></HmField>
  <HmCheckbox v-model="tax" label="Show prices including tax" />
  <HmSwitch v-model="digest" label="Weekly summary" hint="Every Monday morning" />
</div>

::: code-group

```tsx [React]
<Field label="Email" required error={error}>
  <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
</Field>
<Field label="Time zone" hint="Used for all reports.">
  <Select defaultValue="Europe/Berlin">
    <option>Europe/Berlin</option>
    <option>Europe/London</option>
  </Select>
</Field>
<Checkbox label="Show prices including tax" defaultChecked />
<Switch label="Weekly summary" checked={digest} onChange={(event) => setDigest(event.target.checked)} />
```

```vue [Vue]
<HmField label="Email" required :error="error">
  <HmInput v-model="email" type="email" />
</HmField>
<HmField label="Time zone" hint="Used for all reports.">
  <HmSelect v-model="zone">
    <option>Europe/Berlin</option>
    <option>Europe/London</option>
  </HmSelect>
</HmField>
<HmCheckbox v-model="tax" label="Show prices including tax" />
<HmSwitch v-model="digest" label="Weekly summary" />
```

:::

## Field

Wraps exactly one `Input`, `Select` or `Textarea` and connects it with its label and message.

| Prop | Type | Description |
| --- | --- | --- |
| `label` | `string` | Required |
| `hint` | `string` | Help below the control |
| `error` | `string` | Replaces the hint and marks the control as invalid |
| `required` | `boolean` | Adds a marker and the native `required` attribute |

Validation is up to you or a form library. Set `error` with the result.

## Input, Select, Textarea

Native elements with the theme applied. All native attributes work. In Vue, `HmInput` always emits strings, also for `type="number"`, so an empty field stays distinguishable from zero.

Without a `Field`, set `aria-label`.

## Checkbox and Switch

Both take `label` and `hint`. Use `Switch` for settings that apply immediately and `Checkbox` when a save button follows.
