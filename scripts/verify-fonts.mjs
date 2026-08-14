#!/usr/bin/env node
/**
 * 构建后字体校验。
 *
 * 为什么需要这一步：next/font 从 Google Fonts 拉字体失败时，只打印一条
 * 警告然后回落到系统字体，**构建照常成功**。而本站最核心的视觉是
 * "巨大衬线中文标题"——它一旦降级成系统宋体，画廊叙事方案就废了，
 * 且线上看不出任何报错。实测这个下载是会间歇性超时的。
 *
 * 判据：CJK 字体会被切成上百个 unicode-range 分片，产物 CSS 里每个族
 * 应有 100+ 条 @font-face。只数 woff2 总数不够精确——拉丁字体也贡献
 * 数量，可能掩盖某一个 CJK 族的缺失。这里逐族断言。
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CHUNKS = ".next/static/chunks";

/** 族名 → 最少 @font-face 条数。CJK 要求上百，拉丁族只需存在。 */
const REQUIRED = [
  { family: "Noto Serif SC", min: 100, why: "巨大衬线中文标题（本站核心视觉）" },
  { family: "Noto Sans SC", min: 100, why: "中文正文" },
  { family: "JetBrains Mono", min: 1, why: "等宽标签与数字" },
];

if (!existsSync(CHUNKS)) {
  console.error(`\n✗ 找不到 ${CHUNKS}，请先跑 npm run build\n`);
  process.exit(1);
}

// 把所有 CSS 产物拼起来一次扫描，避免依赖具体的 chunk 文件名
const css = readdirSync(CHUNKS)
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(join(CHUNKS, f), "utf8"))
  .join("\n");

let failed = false;

for (const { family, min, why } of REQUIRED) {
  // 只数真正的 @font-face 定义，排除 "<族名> Fallback" 那条兜底声明——
  // 它恰恰是下载失败时唯一会剩下的东西，数进去就白校验了。
  const pattern = new RegExp(
    `@font-face\\{font-family:${family}(?! Fallback);`,
    "g",
  );
  const count = (css.match(pattern) ?? []).length;

  if (count < min) {
    failed = true;
    console.error(
      `✗ ${family}: 只有 ${count} 条 @font-face（需 ≥${min}）— ${why}`,
    );
  } else {
    console.log(`✓ ${family}: ${count} 条 @font-face`);
  }
}

if (failed) {
  console.error(
    `\n字体未能完整下载，中文会退化成系统字体。\n` +
      `  处理：确认构建机能访问 fonts.googleapis.com，然后重新构建。\n` +
      `  （next/font 下载失败只发警告不中断构建，所以才需要这道校验。）\n`,
  );
  process.exit(1);
}

console.log("\n字体校验通过。\n");
