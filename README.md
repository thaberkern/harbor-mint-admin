<p align="center">
  <img src="docs/public/logo.svg" width="72" alt="" />
</p>

<h1 align="center">Harbor Mint Admin</h1>

<p align="center">
  Admin theme with React and Vue components on shared CSS tokens.
</p>

<p align="center">
  <a href="https://buymeacoffee.com/fantasticbits"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-FFDD00?logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee" /></a>
</p>

![Overview page of the example app](docs/public/screenshot.jpg)

Harbor Mint is a set of building blocks for admin pages and internal tools: a navy sidebar, quiet surfaces and mint as the only accent. It grew out of the interface of StockHarbor, a self-hosted portfolio tracker.

- **One theme, two frameworks:** React and Vue components render the same CSS classes.
- **Light and dark mode:** Follows the system, can be switched, and works for parts of a page.
- **Tailwind optional:** Plain CSS, plus a bridge that adds the colors as Tailwind 4 utilities.
- **Few dependencies:** Only the framework itself at runtime. Charts are plain SVG.
- **Keyboard and screen reader support:** Built on native dialogs, popovers and form controls.

[Documentation](https://thaberkern.github.io/harbor-mint-admin/) · [React demo](https://thaberkern.github.io/harbor-mint-admin/demo/react/index.html) · [Vue demo](https://thaberkern.github.io/harbor-mint-admin/demo/vue/index.html)

## Packages

| Package | Content |
| --- | --- |
| [`@harbor-mint/core`](packages/core) | CSS theme, Tailwind bridge, framework-free helpers |
| [`@harbor-mint/react`](packages/react) | Components for React 19 |
| [`@harbor-mint/vue`](packages/vue) | Components for Vue 3.5 and later |

> **Status:** Early version (0.1.0). Names and props may still change.

## Usage

```bash
npm install @harbor-mint/core @harbor-mint/react   # or @harbor-mint/vue
```

```tsx
import "@harbor-mint/core/harbor-mint.css";
import { AppShell, Button, Card, NavItem, PageHeader } from "@harbor-mint/react";

export function App() {
  return (
    <AppShell brand="My product" nav={<NavItem href="/" active>Overview</NavItem>}>
      <PageHeader title="Overview" actions={<Button>Create</Button>} />
      <Card title="Welcome">Your content goes here.</Card>
    </AppShell>
  );
}
```

In Vue the names carry the prefix `Hm`, for example `HmAppShell`. The [getting started guide](docs/guide/getting-started.md) shows both.

## Components

| Area | Components |
| --- | --- |
| Layout | AppShell, NavItem, NavDivider, PageHeader, Card |
| Actions | Button, IconButton, Menu |
| Forms | Field, Input, Select, Textarea, Checkbox, Switch |
| Data | DataTable, Table, Pagination, StatCard, Badge, Progress, Avatar |
| Charts | LineChart, BarChart, Sparkline |
| Navigation | Tabs, SegmentedControl, ThemeToggle |
| Feedback | Dialog, Toaster, Alert, EmptyState, Skeleton |

## Development

Requires Node.js 22 or later.

```bash
npm install
npm run build:packages   # once, and after changes in packages/
npm run dev:react        # React example
npm run dev:vue          # Vue example
npm run dev:docs         # documentation
```

| Command | Purpose |
| --- | --- |
| `npm test` | Unit tests of all packages |
| `npm run typecheck` | TypeScript in packages and examples |
| `npm run build:site` | Docs and both demos in `site/`, as published |

The repository is an npm workspace:

```text
packages/core      CSS and shared logic
packages/react     React components
packages/vue       Vue components
examples/          one admin app per framework, with shared demo data
docs/              VitePress documentation
```

See [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request.

## Browser support

Chrome and Edge 123, Safari 17.5, Firefox 125, or later.

## License

[MIT](LICENSE) © Timo Haberkern

The examples and the documentation load the Geist typeface, which is licensed under the SIL Open Font License 1.1. The packages do not contain it.
