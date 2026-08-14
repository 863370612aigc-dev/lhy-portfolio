#!/usr/bin/env node
/**
 * 新增作品脚手架。
 *
 *   npm run new -- <slug> <formFactor> "<中文标题>"
 *   npm run new -- quantum-explainer explainer "量子纠缠科普"
 *
 * 干三件事：生成作品文件、自动接进 index.ts、生成占位主视觉。
 * 之后只需要填内容——不用再记「要改哪几个地方」。
 */

import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const FORM_FACTORS = [
  "extension",
  "website",
  "web-app",
  "mini-program",
  "mobile-app",
  "desktop-tool",
  "cli",
  "workflow",
  "service",
  "explainer",
];

const [slug, formFactor, title] = process.argv.slice(2);

if (!slug || !formFactor || !title) {
  console.error("用法: npm run new -- <slug> <formFactor> \"<中文标题>\"\n");
  console.error("可用形态:\n  " + FORM_FACTORS.join("\n  "));
  process.exit(1);
}
if (!/^[a-z0-9-]+$/.test(slug)) {
  console.error(`slug 只能用小写字母、数字和连字符，收到：${slug}`);
  process.exit(1);
}
if (!FORM_FACTORS.includes(formFactor)) {
  console.error(`未知形态 "${formFactor}"。可用：${FORM_FACTORS.join(", ")}`);
  process.exit(1);
}

const camel = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const target = join(root, "src/content/projects", `${slug}.ts`);

if (existsSync(target)) {
  console.error(`已存在：${target}`);
  process.exit(1);
}

/** 各形态特有的 media 字段，直接给出可填的骨架而不是留空让人猜。 */
function mediaBlock() {
  if (formFactor === "explainer") {
    return `  media: {
    hero: { poster: "/media/placeholder/${slug}.svg" },
    // 把自包含 HTML 放到 public/live/${slug}/index.html
    live: {
      src: "/live/${slug}/index.html",
      poster: "/media/placeholder/${slug}.svg",
      title: "${title}",
    },
  },`;
  }
  if (formFactor === "workflow") {
    return `  media: {
    hero: { poster: "/media/placeholder/${slug}.svg" },
    graph: {
      nodes: [
        { id: "in", label: "输入", x: 0.15, y: 0.5 },
        { id: "out", label: "输出", x: 0.85, y: 0.5, accent: true },
      ],
      edges: [{ from: "in", to: "out" }],
    },
  },`;
  }
  if (formFactor === "service") {
    return `  media: {
    hero: { poster: "/media/placeholder/${slug}.svg" },
    stages: [
      { label: "阶段一", detail: "这一步做什么。", note: "成本 / 耗时" },
      { label: "阶段二", detail: "这一步做什么。", accent: true },
    ],
  },`;
  }
  return `  media: {
    hero: { poster: "/media/placeholder/${slug}.svg" },
  },`;
}

const template = `import type { Project } from "../schema";

export const ${camel}: Project = {
  slug: "${slug}",
  formFactor: "${formFactor}",
  status: "shipped",
  year: ${new Date().getFullYear()},
  featured: false,
  order: 100,

  title: { zh: "${title}", en: "TODO" },
  tagline: { zh: "TODO 一句话", en: "TODO" },
  summary: { zh: "TODO 两三句", en: "TODO" },
  domain: { zh: "TODO 领域", en: "TODO" },
  stack: ["TODO"],

  // 只填能从 README / 仓库核实到的真实数字
  metrics: [{ value: "TODO", label: { zh: "TODO", en: "TODO" } }],

  links: [{ type: "none", note: { zh: "TODO", en: "TODO" } }],

  frameLabel: "${title}",

${mediaBlock()}

  sections: [
    {
      kind: "challenge",
      problem: { zh: "TODO 原本的问题是什么", en: "TODO" },
      approach: { zh: "TODO 怎么解的", en: "TODO" },
      result: { zh: "TODO 结果如何", en: "TODO" },
    },
  ],
};
`;

await writeFile(target, template, "utf8");

// 自动接进 index.ts —— 这是最容易忘的一步
const indexPath = join(root, "src/content/projects/index.ts");
let index = await readFile(indexPath, "utf8");

// 导入插在最后一条相对导入之后，保持分组整洁
const lastImport = [...index.matchAll(/^import \{ \w+ \} from "\.\/[\w-]+";$/gm)].pop();
if (!lastImport) {
  console.error("无法在 index.ts 中定位导入区块，请手动接入。");
  process.exit(1);
}
const insertAt = lastImport.index + lastImport[0].length;
index =
  index.slice(0, insertAt) +
  `\nimport { ${camel} } from "./${slug}";` +
  index.slice(insertAt);

// 数组元素插在收尾的 `].sort(` 之前。注意数组已有尾逗号，
// 所以只补自己的那一行，不要再加前置逗号（否则会写出 `x,,`）。
const arrayEnd = index.indexOf("\n].sort((a, b)");
if (arrayEnd === -1) {
  console.error("无法在 index.ts 中定位作品数组，请手动接入。");
  process.exit(1);
}
index = index.slice(0, arrayEnd) + `\n  ${camel},` + index.slice(arrayEnd);

await writeFile(indexPath, index, "utf8");

spawnSync("node", [join(root, "scripts/make-placeholders.mjs")], {
  stdio: "inherit",
});

console.log(`
已创建 src/content/projects/${slug}.ts
已接入 src/content/projects/index.ts

接下来：
  1. 把 TODO 填掉（数字只填能核实的）
  2. ${
    formFactor === "explainer"
      ? `把 HTML 放到 public/live/${slug}/index.html —— 它会在站里真的跑起来`
      : "Phase 8 补主视觉素材"
  }
  3. npm run build  （字段漏填会直接构建失败）
`);
