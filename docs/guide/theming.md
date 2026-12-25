# Theming

All colors, radii and fonts are CSS custom properties that start with `--hm-`. Override them after the stylesheet:

```css
:root,
[data-theme] {
  --hm-accent: #7cc4ff;
  --hm-accent-fg: #06223b;
  --hm-accent-strong: light-dark(#4aa8f0, #7cc4ff);
  --hm-accent-soft: light-dark(#e0f1ff, rgb(124 196 255 / 0.14));
  --hm-accent-text: light-dark(#0b5c99, #9ad2ff);
}
```

`light-dark()` takes the light value first and the dark value second. Include `[data-theme]` in the selector, so the values also apply where you [fix the mode](./dark-mode).

## Surfaces and text

<Swatches :tokens="['background', 'surface', 'surface-2', 'foreground', 'muted', 'border', 'border-strong', 'track']" />

## Accent

<Swatches :tokens="['accent', 'accent-fg', 'accent-strong', 'accent-soft', 'accent-text']" />

Mint is too light for text on white. Use `--hm-accent` for fills with `--hm-accent-fg` on top, and `--hm-accent-text` for text.

## Status

<Swatches :tokens="['pos', 'pos-soft', 'neg', 'neg-soft', 'warn', 'warn-soft', 'info', 'info-soft']" />

Each color has a soft version for backgrounds behind text of the same color.

## Sidebar

<Swatches :tokens="['side', 'side-text', 'side-muted', 'side-active-text']" />

## Charts

<Swatches :tokens="['series-1', 'series-2', 'series-3', 'chart-grid', 'chart-axis']" />

The three series colors are always used in this order. They were checked for color vision deficiencies in both modes. If you replace them, check the new set as well.

## Shape and type

| Token | Default | Used for |
| --- | --- | --- |
| `--hm-radius-sm` | `6px` | Small parts inside controls |
| `--hm-radius` | `8px` | Buttons, inputs, navigation |
| `--hm-radius-lg` | `16px` | Cards, tables, dialogs |
| `--hm-control-height` | `2.25rem` | Buttons and inputs |
| `--hm-sidebar-width` | `15rem` | App shell |
| `--hm-font-sans` | Geist | All text |
| `--hm-font-mono` | Geist Mono | Code in your own content |
