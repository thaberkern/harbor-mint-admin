import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@harbor-mint/core/harbor-mint.css";
import * as harborMint from "@harbor-mint/vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import "./docs.css";
import Swatches from "./Swatches.vue";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("Swatches", Swatches);
    for (const [name, component] of Object.entries(harborMint)) {
      if (name.startsWith("Hm")) app.component(name, component as object);
    }
  },
} satisfies Theme;
