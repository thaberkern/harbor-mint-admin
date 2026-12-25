// Copies the stylesheets of packages/core and inlines the relative imports of harbor-mint.css.
import { cpSync, readFileSync, writeFileSync } from "node:fs";

cpSync("src/css", "dist/css", { recursive: true });
const bundled = readFileSync("src/css/harbor-mint.css", "utf8").replace(/@import "\.\/(.+?)";\n?/g, (_, file) =>
  readFileSync(`src/css/${file}`, "utf8"),
);
writeFileSync("dist/css/harbor-mint.css", bundled);
