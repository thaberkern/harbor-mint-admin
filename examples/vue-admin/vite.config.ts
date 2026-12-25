import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// Relative base, so the build works in any folder, such as GitHub Pages
export default defineConfig({ base: "./", plugins: [vue()] });
