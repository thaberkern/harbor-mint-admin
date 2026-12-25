# Tailwind CSS

Tailwind is optional. With Tailwind 4, import the bridge instead of `harbor-mint.css`:

```css
@import "tailwindcss";
@import "@harbor-mint/core/tailwind.css";
```

It does three things:

- **Colors become utilities:** `bg-surface`, `text-muted`, `border-border`, `text-pos`, `bg-accent-soft`, `shadow-card` and so on. They change with the mode, so you rarely need `dark:`.
- **`dark:` follows the theme:** It reacts to `data-theme` and to the operating system when no theme is set.
- **Utilities win over components:** Component styles are placed in the `components` layer, so a class on a component overrides its default.

```tsx
<Card className="p-8 bg-surface-2">
  <p className="text-sm text-muted">Last sync 5 minutes ago</p>
</Card>
```

The React example uses this setup, the Vue example shows the plain stylesheet. Both work with either framework.
