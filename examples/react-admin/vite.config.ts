import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Relative base, so the build works in any folder, such as GitHub Pages
export default defineConfig({ base: "./", plugins: [react(), tailwindcss()] });
