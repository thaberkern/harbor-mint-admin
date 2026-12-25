import { defineConfig } from "vitepress";

const repository = "https://github.com/thaberkern/harbor-mint-admin";
/** Folder of the site. For a custom domain set DOCS_BASE=/ */
const base = process.env.DOCS_BASE ?? "/harbor-mint-admin/";

export default defineConfig({
  base,
  lang: "en-US",
  title: "Harbor Mint",
  description: "Admin theme with React and Vue components on shared CSS tokens.",
  cleanUrls: true,
  // The example apps are copied into the site after the docs are built
  ignoreDeadLinks: [/\/demo\//],
  head: [["link", { rel: "icon", type: "image/svg+xml", href: `${base}logo.svg` }]],
  vue: { template: { compilerOptions: { whitespace: "condense" } } },
  // Bundle the component package for server rendering as well
  vite: { ssr: { noExternal: [/^@harbor-mint\//] } },
  themeConfig: {
    logo: "/logo.svg",
    search: { provider: "local" },
    socialLinks: [{ icon: "github", link: repository }],
    editLink: { pattern: `${repository}/edit/main/docs/:path` },
    footer: { message: "Released under the MIT License.", copyright: "Copyright © 2026 Timo Haberkern" },
    nav: [
      { text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/" },
      { text: "Components", link: "/components/layout", activeMatch: "/components/" },
      {
        text: "Demos",
        items: [
          { text: "React", link: `${base}demo/react/index.html`, target: "_blank" },
          { text: "Vue", link: `${base}demo/vue/index.html`, target: "_blank" },
        ],
      },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "Theming", link: "/guide/theming" },
          { text: "Dark mode", link: "/guide/dark-mode" },
          { text: "Tailwind CSS", link: "/guide/tailwind" },
          { text: "CSS only", link: "/guide/css-only" },
          { text: "Accessibility", link: "/guide/accessibility" },
        ],
      },
      {
        text: "Components",
        items: [
          { text: "Layout", link: "/components/layout" },
          { text: "Buttons and menus", link: "/components/actions" },
          { text: "Forms", link: "/components/forms" },
          { text: "Tables", link: "/components/tables" },
          { text: "Tabs and segments", link: "/components/navigation" },
          { text: "Dialogs and messages", link: "/components/feedback" },
          { text: "Status and figures", link: "/components/data-display" },
          { text: "Charts", link: "/components/charts" },
        ],
      },
    ],
  },
});
