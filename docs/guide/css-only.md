# CSS only

The stylesheet works without React and Vue. For static parts, write the classes yourself:

<div class="demo demo--stack vp-raw">
  <section class="hm-card">
    <div class="hm-card__header">
      <div>
        <h2 class="hm-card__title">Backup</h2>
        <p class="hm-card__description">Last run this morning</p>
      </div>
      <span class="hm-badge hm-badge--success">Complete</span>
    </div>
    <div class="hm-card__body"><button type="button" class="hm-btn hm-btn--secondary">Run now</button></div>
  </section>
</div>

```html
<link rel="stylesheet" href="harbor-mint.css" />

<section class="hm-card">
  <div class="hm-card__header">
    <div>
      <h2 class="hm-card__title">Backup</h2>
      <p class="hm-card__description">Last run this morning</p>
    </div>
    <span class="hm-badge hm-badge--success">Complete</span>
  </div>
  <div class="hm-card__body">
    <button type="button" class="hm-btn hm-btn--secondary">Run now</button>
  </div>
</section>
```

## Class names

| Block | Variants |
| --- | --- |
| `hm-btn` | `--primary`, `--secondary`, `--ghost`, `--danger`, `--sm` |
| `hm-icon-btn` | `--danger` |
| `hm-badge` | `--success`, `--info`, `--warning`, `--danger` |
| `hm-alert` | `--success`, `--warning`, `--danger` |
| `hm-input` | For `input`, `select` and `textarea` |
| `hm-card`, `hm-stat`, `hm-empty`, `hm-skeleton` | |
| `hm-table` | A `div` around a native `table`; `hm-table__end` aligns a cell right |

Dialogs, menus, tabs and charts need behavior. Their framework-free parts are exported from `@harbor-mint/core`, for example `syncDialog`, `connectMenu` and `lineChart`, in case you want to build components for another framework.

## Tokens only

To use just the custom properties, import `@harbor-mint/core/tokens.css`.
