// Combines the docs and both example apps into site/, the folder GitHub Pages serves.
import { cpSync, rmSync } from "node:fs";

rmSync("site", { recursive: true, force: true });
cpSync("docs/.vitepress/dist", "site", { recursive: true });
cpSync("examples/react-admin/dist", "site/demo/react", { recursive: true });
cpSync("examples/vue-admin/dist", "site/demo/vue", { recursive: true });
