// Removes one build folder of the current workspace. Only `dist` is ever accepted.
import { rmSync } from "node:fs";

if (process.argv[2] !== "dist") throw new Error("usage: clean.mjs dist");
rmSync("dist", { recursive: true, force: true });
