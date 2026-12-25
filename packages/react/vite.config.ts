import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    minify: false,
    lib: { entry: "src/index.ts", formats: ["es"], fileName: "index" },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@harbor-mint\//],
      // Lets the components be used from server components, for example in Next.js
      output: { banner: '"use client";' },
    },
  },
});
