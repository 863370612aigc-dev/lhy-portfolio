// eslint-config-next 16 原生导出 flat config，不需要 FlatCompat 兼容层。
// 用 FlatCompat 包一层会因为 react 插件的循环引用直接抛
// "Converting circular structure to JSON"。
import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  {
    ignores: [".next/**", "node_modules/**", "out/**", "public/**"],
  },
  ...coreWebVitals,
  ...typescript,
];

export default config;
