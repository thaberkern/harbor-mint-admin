// Combines the docs and both example apps into site/, the folder GitHub Pages serves.
import { cpSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

rmSync("site", { recursive: true, force: true });
cpSync("docs/.vitepress/dist", "site", { recursive: true });
cpSync("examples/react-admin/dist", "site/demo/react", { recursive: true });
cpSync("examples/vue-admin/dist", "site/demo/vue", { recursive: true });

// Dead links between the docs and the demos: VitePress checks neither its menus nor files outside the docs
const base = process.env.DOCS_BASE ?? "/harbor-mint-admin/";
const pages = readdirSync("site", { recursive: true }).filter((file) => file.endsWith(".html"));
const dead = new Set();
for (const page of pages) {
  const html = readFileSync(join("site", page), "utf8");
  for (const [, url] of html.matchAll(/<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(url, `http://site${base}${page}`);
    if (target.host !== "site") continue;
    const path = target.pathname.startsWith(base) ? decodeURIComponent(target.pathname.slice(base.length)) : null;
    const candidates = path === null ? [] : [path, `${path}.html`, join(path, "index.html")];
    const found = candidates.some((file) => statSync(join("site", file), { throwIfNoEntry: false })?.isFile());
    if (!found) dead.add(`${page}: ${url}`);
  }
}
if (dead.size) {
  console.error(`Dead links in site/:\n${[...dead].join("\n")}`);
  process.exit(1);
}
console.log(`site/ is complete, links in ${pages.length} pages checked`);
