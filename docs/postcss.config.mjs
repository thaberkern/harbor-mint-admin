import { postcssIsolateStyles } from "vitepress";

// Keeps the VitePress content styles out of the live examples, which carry the class vp-raw
export default { plugins: [postcssIsolateStyles({ includeFiles: [/base\.css/, /vp-doc\.css/] })] };
