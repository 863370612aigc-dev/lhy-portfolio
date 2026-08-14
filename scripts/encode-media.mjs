#!/usr/bin/env node
/**
 * 素材编码流水线：源文件 → public/media/<slug>/
 *
 *   视频  → hero.mp4 (H.264) + hero.webm (VP9) + poster.avif
 *   图片  → poster.avif / gallery-N.avif
 *
 * 设计取舍：
 *  - 双格式而非只发 webm —— Safari 对 VP9 的支持长期不稳，mp4 是保底。
 *    <source> 顺序上 webm 在前，支持的浏览器拿更小的那份。
 *  - 视频统一 1280 宽、无音轨（全站静音播放，音轨是纯浪费）。
 *  - 用 scale+crop 而不是拉伸：源片比例和外框不一致时，宁可裁也不能变形。
 *  - 超预算不静默通过，直接报警——否则 40MB 的总预算会在不知不觉中破掉。
 */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

import {
  abs,
  assertAllowed,
  ENTRIES,
  FRAME_ASPECT,
  OUT_ROOT,
  POSTER_BUDGET,
  TOTAL_BUDGET,
  VIDEO_BUDGET,
} from "./media.manifest.mjs";

const only = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const dryRun = process.argv.includes("--dry-run");

const kb = (n) => `${(n / 1024).toFixed(0)}KB`;
const mb = (n) => `${(n / 1024 / 1024).toFixed(2)}MB`;

function run(args, label) {
  if (dryRun) {
    console.log(`   [dry-run] ffmpeg ${args.join(" ")}`);
    return true;
  }
  const r = spawnSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", ...args], {
    encoding: "utf8",
  });
  if (r.status !== 0) {
    console.error(`   ✗ ${label} 失败:\n${r.stderr?.trim()}`);
    return false;
  }
  return true;
}

/**
 * 生成 scale+crop 滤镜：先按较大边缩放到覆盖目标框，再从中心裁出目标比例。
 * 这样源片比例与外框不符时不会变形，只会损失边缘。
 */
function coverFilter(targetW, aspect) {
  const targetH = Math.round(targetW / aspect / 2) * 2;
  return (
    `scale=${targetW}:${targetH}:force_original_aspect_ratio=increase,` +
    `crop=${targetW}:${targetH}`
  );
}

let totalWritten = 0;
const warnings = [];

for (const entry of ENTRIES) {
  if (only.length && !only.includes(entry.slug)) continue;

  const outDir = join(OUT_ROOT, entry.slug);
  mkdirSync(outDir, { recursive: true });

  console.log(`\n▸ ${entry.slug}`);

  const aspect = FRAME_ASPECT[entry.formFactor] ?? 16 / 10;
  // 竖屏外框（手机类）用 720 宽足够，横屏用 1280
  const targetW = aspect < 1 ? 720 : 1280;
  const vf = coverFilter(targetW, aspect);

  /* ---------------- 视频 ---------------- */
  if (entry.video) {
    assertAllowed(entry.video.src);
    const src = abs(entry.video.src);

    if (!existsSync(src)) {
      warnings.push(`${entry.slug}: 视频源不存在 ${entry.video.src}`);
    } else {
      const { start = 0, duration = 12 } = entry.video;
      const trim = ["-ss", String(start), "-t", String(duration)];

      const mp4 = join(outDir, "hero.mp4");
      const webm = join(outDir, "hero.webm");

      // CRF 实测值：x264 32 / VP9 44 能把 10-12 秒 1280 宽的循环片压到
      // 1MB 以内且肉眼无损。注意 VP9 的 CRF 刻度和 x264 不是一回事——
      // 初版给 36 反而编出了比 mp4 更大的文件。可在条目里单独覆盖。
      const crfMp4 = entry.video.crfMp4 ?? 32;
      const crfWebm = entry.video.crfWebm ?? 44;

      const okMp4 = run(
        [...trim, "-i", src, "-vf", vf, "-an",
         "-c:v", "libx264", "-profile:v", "high", "-crf", String(crfMp4),
         "-preset", "slow", "-movflags", "+faststart", "-pix_fmt", "yuv420p", mp4],
        "mp4",
      );
      const okWebm = run(
        [...trim, "-i", src, "-vf", vf, "-an",
         "-c:v", "libvpx-vp9", "-crf", String(crfWebm), "-b:v", "0",
         "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", webm],
        "webm",
      );

      // LazyVideo 把 <source webm> 放在 mp4 前面，所以 webm 必须更小，
      // 否则支持 webm 的浏览器反而拿到更大的那份——直接删掉它，
      // 让所有人都走 mp4。
      if (existsSync(mp4) && existsSync(webm)) {
        const sMp4 = statSync(mp4).size;
        const sWebm = statSync(webm).size;
        if (sWebm >= sMp4) {
          rmSync(webm);
          warnings.push(
            `${entry.slug}: webm(${kb(sWebm)}) 不比 mp4(${kb(sMp4)}) 小，已删除；` +
              `如需保留请调高 crfWebm`,
          );
        }
      }

      // poster 从视频抽帧（比另找一张竖图当封面靠谱得多）
      const posterAt = entry.posterFromVideo ?? start + 1;
      const poster = join(outDir, "poster.avif");
      run(
        ["-ss", String(posterAt), "-i", src, "-vframes", "1", "-vf", vf,
         "-c:v", "libaom-av1", "-crf", "32", "-still-picture", "1", poster],
        "poster",
      );

      for (const [label, f, budget] of [
        ["hero.mp4", mp4, VIDEO_BUDGET],
        ["hero.webm", webm, VIDEO_BUDGET],
        ["poster.avif", poster, POSTER_BUDGET],
      ]) {
        if (!existsSync(f)) continue;
        const size = statSync(f).size;
        totalWritten += size;
        const over = size > budget;
        if (over) warnings.push(`${entry.slug}/${label} ${kb(size)} 超预算 ${kb(budget)}`);
        console.log(`   ${over ? "⚠" : "·"} ${label.padEnd(12)} ${kb(size).padStart(7)}`);
      }
      if (!okMp4 || !okWebm) warnings.push(`${entry.slug}: 编码失败`);
    }
  }

  /* ---------------- 静态 poster ---------------- */
  if (entry.poster && !entry.video) {
    assertAllowed(entry.poster.src);
    const src = abs(entry.poster.src);
    if (!existsSync(src)) {
      warnings.push(`${entry.slug}: poster 源不存在 ${entry.poster.src}`);
    } else {
      const poster = join(outDir, "poster.avif");
      run(["-i", src, "-vf", vf, "-c:v", "libaom-av1", "-crf", "32", "-still-picture", "1", poster], "poster");
      if (existsSync(poster)) {
        const size = statSync(poster).size;
        totalWritten += size;
        const over = size > POSTER_BUDGET;
        if (over) warnings.push(`${entry.slug}/poster.avif ${kb(size)} 超预算 ${kb(POSTER_BUDGET)}`);
        console.log(`   ${over ? "⚠" : "·"} poster.avif  ${kb(size).padStart(7)}`);
      }
    }
  }

  /* ---------------- 画廊（保持原始比例，不裁） ---------------- */
  (entry.gallery ?? []).forEach((relSrc, i) => {
    assertAllowed(relSrc);
    const src = abs(relSrc);
    if (!existsSync(src)) {
      warnings.push(`${entry.slug}: 画廊源不存在 ${relSrc}`);
      return;
    }
    const out = join(outDir, `gallery-${i + 1}.avif`);
    // 画廊图按原比例缩放到 1200 宽以内即可，不裁切——
    // 竖长的分析图裁了就废了
    run(
      ["-i", src, "-vf", "scale='min(1200,iw)':-2",
       "-c:v", "libaom-av1", "-crf", "34", "-still-picture", "1", out],
      `gallery-${i + 1}`,
    );
    if (existsSync(out)) {
      const size = statSync(out).size;
      totalWritten += size;
      console.log(`   · gallery-${i + 1}.avif ${kb(size).padStart(7)}`);
    }
  });
}

/* ---------------- 汇总 ---------------- */

function dirSize(dir) {
  if (!existsSync(dir)) return 0;
  let total = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    total += e.isDirectory() ? dirSize(p) : statSync(p).size;
  }
  return total;
}

const publicMedia = dirSize(OUT_ROOT);
console.log("\n" + "─".repeat(64));
console.log(`本次写入 ${mb(totalWritten)}`);
console.log(
  `public/media 总计 ${mb(publicMedia)} / 预算 ${mb(TOTAL_BUDGET)}` +
    (publicMedia > TOTAL_BUDGET ? "  ⚠ 超预算" : ""),
);

if (warnings.length) {
  console.log(`\n⚠ ${warnings.length} 条提醒：`);
  for (const w of warnings) console.log(`   · ${w}`);
  console.log("\n视频超预算时：调高 CRF（x264 30→32，VP9 36→38）或缩短 duration。");
}
console.log();
