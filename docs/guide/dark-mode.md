# Dark mode

Without any setup, the theme follows the operating system.

## Let people choose

`ThemeToggle` offers light, dark and system. The choice is stored in the browser under `hm-theme`.

<div class="demo vp-raw"><HmThemeToggle /></div>

::: tip
This site controls its mode with the switch in the header, so the toggle above only shows how the component looks.
:::

::: code-group

```tsx [React]
import { ThemeToggle, useTheme } from "@harbor-mint/react";

const [theme, setTheme] = useTheme(); // "light" | "dark" | "system"
```

```ts [Vue]
import { HmThemeToggle, useTheme } from "@harbor-mint/vue";

const theme = useTheme(); // writable ref: "light" | "dark" | "system"
```

:::

## Avoid a flash on load

The stored choice has to apply before the page is drawn. Put this script into the `<head>`:

```html
<script>
  try { var t = localStorage.getItem("hm-theme"); if (t === "light" || t === "dark") document.documentElement.dataset.theme = t } catch (e) {}
</script>
```

With server rendering you can inline the exported string `themeScript` instead. In React, also set `suppressHydrationWarning` on `<html>`, because the script changes its attributes.

## Fix the mode for a part of the page

`data-theme` works on any element:

<div class="demo demo--stack vp-raw">
  <div data-theme="dark"><HmCard title="Always dark">Independent of the rest of the page.</HmCard></div>
  <div data-theme="light"><HmCard title="Always light">Independent of the rest of the page.</HmCard></div>
</div>

```html
<div data-theme="dark">…</div>
```
