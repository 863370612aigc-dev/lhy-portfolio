#!/usr/bin/env node
/**
 * 生成占位主视觉。
 *
 * Phase 8 会用真实录屏和截图替换掉这些文件。在那之前，占位图让整站
 * 可以完整渲染和评审版式——空白的作品卡评审不了任何东西。
 *
 * 刻意做成一眼能认出是占位的样子（居中标题 + 斜纹底 + PLACEHOLDER 字样），
 * 避免它悄悄留到线上还没人发现。
 */

import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "src/content/projects");
const outDir = join(root, "public/media/placeholder");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svg({ title, formFactor, slug }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800" viewBox="0 0 1280 800">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a1a20"/>
      <stop offset="45%" stop-color="#101014"/>
      <stop offset="100%" stop-color="#191921"/>
    </linearGradient>
    <pattern id="s" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="16" stroke="#ffffff" stroke-opacity="0.022" stroke-width="7"/>
    </pattern>
  </defs>
  <rect width="1280" height="800" fill="url(#g)"/>
  <rect width="1280" height="800" fill="url(#s)"/>
  <text x="640" y="382" text-anchor="middle" font-family="Georgia, 'Songti SC', serif"
        font-size="54" fill="#f4f1ea" fill-opacity="0.82">${esc(title)}</text>
  <text x="640" y="432" text-anchor="middle" font-family="ui-monospace, monospace"
        font-size="17" letter-spacing="4" fill="#e0a458" fill-opacity="0.66">${esc(formFactor.toUpperCase())}</text>
  <text x="640" y="742" text-anchor="middle" font-family="ui-monospace, monospace"
        font-size="12" letter-spacing="6" fill="#6d6a64">PLACEHOLDER · ${esc(slug)}</text>
</svg>
`;
}

const pick = (src, re) => src.match(re)?.[1];

const files = (await readdir(srcDir)).filter(
  (f) => f.endsWith(".ts") && f !== "index.ts",
);

await mkdir(outDir, { recursive: true });

let written = 0;
for (const file of files) {
  const src = await readFile(join(srcDir, file), "utf8");
  const slug = pick(src, /slug:\s*"([^"]+)"/);
  const formFactor = pick(src, /formFactor:\s*"([^"]+)"/);
  const title = pick(src, /title:\s*\{\s*zh:\s*"([^"]+)"/);

  if (!slug || !formFactor || !title) {
    console.error(`  跳过 ${file}：无法解析出 slug / formFactor / title`);
    continue;
  }

  await writeFile(join(outDir, `${slug}.svg`), svg({ title, formFactor, slug }), "utf8");
  written += 1;
}

console.log(`生成 ${written} 张占位主视觉 → public/media/placeholder/`);
console.log("Phase 8 用真实素材替换后，把 media.hero.poster 指向 /media/<slug>/poster.avif");
