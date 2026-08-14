#!/usr/bin/env node
/**
 * 探明源素材规格，并提示哪些会被外框裁切。
 *
 * 存在的理由：素材的实际分辨率和时长在开工前是未知的。凭"看起来还行"
 * 就直接编码，最后会发现某段 4:3 的录屏被 16:10 的外框裁掉了关键内容，
 * 而这一步要跑完整条流水线才会暴露。
 */

import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";

import {
  abs,
  assertAllowed,
  ENTRIES,
  FRAME_ASPECT,
  PENDING,
  VIDEO_BUDGET,
} from "./media.manifest.mjs";

function ffprobe(file) {
  const r = spawnSync(
    "ffprobe",
    [
      "-v", "error",
      "-select_streams", "v:0",
      "-show_entries", "stream=width,height,codec_name",
      "-show_entries", "format=duration,size",
      "-of", "json",
      file,
    ],
    { encoding: "utf8" },
  );
  if (r.status !== 0) return null;
  try {
    const j = JSON.parse(r.stdout);
    const s = j.streams?.[0] ?? {};
    return {
      w: s.width,
      h: s.height,
      codec: s.codec_name,
      duration: Number(j.format?.duration ?? 0),
      size: Number(j.format?.size ?? 0),
    };
  } catch {
    return null;
  }
}

const kb = (n) => `${(n / 1024).toFixed(0)}KB`;
const mb = (n) => `${(n / 1024 / 1024).toFixed(1)}MB`;

console.log("\n源素材规格\n" + "─".repeat(72));

let missing = 0;

for (const entry of ENTRIES) {
  console.log(`\n▸ ${entry.slug}  (${entry.formFactor})`);
  const targetAspect = FRAME_ASPECT[entry.formFactor];

  const files = [
    entry.video && { kind: "video", src: entry.video.src, spec: entry.video },
    entry.poster && { kind: "poster", src: entry.poster.src },
    ...(entry.gallery ?? []).map((src) => ({ kind: "gallery", src })),
  ].filter(Boolean);

  for (const f of files) {
    assertAllowed(f.src);
    const p = abs(f.src);

    if (!existsSync(p)) {
      console.log(`   ✗ ${f.kind.padEnd(7)} 源文件不存在: ${f.src}`);
      missing += 1;
      continue;
    }

    const info = ffprobe(p);
    const bytes = statSync(p).size;

    if (!info?.w) {
      console.log(`   · ${f.kind.padEnd(7)} ${mb(bytes).padStart(7)}  ${f.src}`);
      continue;
    }

    const aspect = info.w / info.h;
    const bits = [`${info.w}×${info.h}`];
    if (f.kind === "video") bits.push(`${info.duration.toFixed(1)}s`);
    bits.push(mb(bytes));

    let flag = "";
    if (targetAspect) {
      const ratio = aspect / targetAspect;
      if (ratio < 0.92 || ratio > 1.08) {
        const cropPct = Math.abs(1 - Math.min(ratio, 1 / ratio)) * 100;
        flag = `  ⚠ 与外框比例不符，将裁切约 ${cropPct.toFixed(0)}%`;
      }
    }
    if (f.kind === "video" && bytes > VIDEO_BUDGET) {
      const keep = entry.video?.duration ?? info.duration;
      flag += `  → 需压缩（裁 ${keep}s，目标 ≤${kb(VIDEO_BUDGET)}）`;
    }

    console.log(`   · ${f.kind.padEnd(7)} ${bits.join("  ").padEnd(30)}${flag}`);
  }
}

console.log("\n\n待补录屏（按优先级）\n" + "─".repeat(72));
for (const p of [...PENDING].sort((a, b) => a.priority - b.priority)) {
  const tag = p.stillOnly ? "[截图即可]" : "[录屏]";
  console.log(`  ${String(p.priority).padStart(2)}. ${p.slug.padEnd(16)} ${tag.padEnd(11)} ${p.what}`);
}

console.log(
  `\n共 ${ENTRIES.length} 个作品有现成素材，${PENDING.length} 个待补。` +
    (missing ? `\n⚠ ${missing} 个源文件不存在，请修正 media.manifest.mjs。` : ""),
);
console.log();
