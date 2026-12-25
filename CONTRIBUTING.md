# Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first.

## Ground rules

- **Both frameworks change together.** A new component or prop needs a React and a Vue version with the same name and behavior.
- **Styles belong in `packages/core/src/css`.** Components only set `hm-` classes. Use tokens, never fixed colors.
- **Shared logic belongs in `packages/core/src`,** free of framework code and with tests.
- **Check both modes and a narrow window** when you change how something looks.
- **Text needs a contrast of at least 4.5:1.**
- **Update the docs** in `docs/components` along with the code.

## Before you open a pull request

```bash
npm run build:packages
npm run typecheck
npm test
npm run build:site
```
