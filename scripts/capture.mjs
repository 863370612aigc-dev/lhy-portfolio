#!/usr/bin/env node
/**
 * 用 headless Chromium 采集作品素材（截图 + 录像）。
 *
 * 能覆盖的是「跑在浏览器里的作品」：单文件原型、已构建的前端 dist。
 * 扩展、小程序、原生 App、需要外部服务的工作台仍然只能人工录屏——
 * 那部分清单在 RECORDING.md。
 *
 *   node scripts/capture.mjs            # 全部
 *   node scripts/capture.mjs rsa-platform
 */

import { spawn } from "node:child_process";
import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";

import { chromium } from "playwright";

const WORKSPACE = "E:/Users/lhy/Desktop/AIworkspace-LHY";
const OUT = "recordings/captured";

/**
 * 复用机器上已缓存的 Chromium，而不是让 playwright 再下一份。
 * 缓存版本（1208）与当前 playwright 期望的版本（1228）不一致，
 * 但对截图/录像这种基础能力而言差异无关紧要，省掉 ~150MB 下载。
 * 缓存不存在时回落到 playwright 自带的解析逻辑。
 */
const CACHED_CHROME =
  (process.env.LOCALAPPDATA ?? "") +
  "\\ms-playwright\\chromium-1208\\chrome-win64\\chrome.exe";
const launchOpts = existsSync(CACHED_CHROME)
  ? { executablePath: CACHED_CHROME }
  : {};

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

/** 起一个极简静态服务器——dist 产物用绝对路径引资源，file:// 打不开。 */
function serveDir(dir, port) {
  const server = createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url ?? "/").split("?")[0]);
    let file = join(dir, urlPath === "/" ? "index.html" : urlPath);
    if (!existsSync(file) || statSync(file).isDirectory()) {
      file = join(dir, "index.html"); // SPA 回退
    }
    res.writeHead(200, {
      "Content-Type": MIME[extname(file)] ?? "application/octet-stream",
    });
    createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(port, () => ok(server)));
}

const TARGETS = {
  /* ---------- RSA 平台：单文件原型，有登录门禁 ---------- */
  "rsa-platform": {
    url: () => "file:///" + join(WORKSPACE, "rsa-platform/prototype.html").replace(/\\/g, "/"),
    viewport: { width: 1600, height: 1000 },
    async prepare(page) {
      // 原型内置了「演示快速登录」的角色按钮，比填表单可靠得多——
      // 填表单那条路走不通（点了没反应，截出来还是登录页）。
      await page.waitForTimeout(1500);
      await page
        .locator('text=运营中心')
        .first()
        .click({ timeout: 8000 })
        .catch(() => {});
      await page.waitForTimeout(3500);
    },
    shots: [
      { name: "poster" },
      // 告警→工单闭环是这个平台的灵魂，单独截一屏
      { name: "gallery-1", nav: "告警" },
      { name: "gallery-2", nav: "工单" },
    ],
  },

  /* ---------- 投标守卫：把真实 pytest 输出排版成终端画面 ----------
     命令行作品没有界面可截。这里不是伪造——161 passed 是实跑
     `python -m pytest tests/ -q` 得到的（README 里写的 158 已经过时），
     只是把输出按站点终端外框的配色重新排版一遍。 */
  tenderbot: {
    url: () => "file:///" + resolve("recordings/terminal.html").replace(/\\/g, "/"),
    viewport: { width: 1280, height: 800 },
    async prepare(page) {
      await page.waitForTimeout(600);
    },
    shots: [{ name: "poster" }],
  },

  /* ---------- 灵枢 AETHER：已构建的 dist ---------- */
  aether: {
    serve: join(WORKSPACE, "Digital Workforce/dist"),
    port: 4321,
    viewport: { width: 1600, height: 1000 },
    async prepare(page) {
      // 等 SVG 角色挂载并跑起呼吸/眨眼动画
      await page.waitForTimeout(5000);
    },
    video: { duration: 12000 },
    shots: [{ name: "poster" }],
  },
};

const only = process.argv.slice(2);
const names = Object.keys(TARGETS).filter((n) => !only.length || only.includes(n));

mkdirSync(OUT, { recursive: true });

for (const name of names) {
  const t = TARGETS[name];
  console.log(`\n▸ ${name}`);

  let server = null;
  let url = t.url?.();

  if (t.serve) {
    if (!existsSync(t.serve)) {
      console.log(`   ✗ 目录不存在：${t.serve}`);
      continue;
    }
    server = await serveDir(t.serve, t.port);
    url = `http://localhost:${t.port}/`;
    console.log(`   · 已托管 ${t.serve} → ${url}`);
  }

  const browser = await chromium.launch(launchOpts);
  const dir = join(OUT, name);
  mkdirSync(dir, { recursive: true });

  const ctx = await browser.newContext({
    viewport: t.viewport,
    deviceScaleFactor: 2,
    ...(t.video ? { recordVideo: { dir, size: t.viewport } } : {}),
  });
  const page = await ctx.newPage();

  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));

  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await t.prepare?.(page);

    for (const shot of t.shots ?? []) {
      if (shot.nav) {
        // 侧栏导航：点到对应模块再截。点不到就跳过这一张，
        // 不要静默截出一张跟上一张一样的图。
        const link = page.locator(`text=${shot.nav}`).first();
        if (!(await link.count())) {
          console.log(`   ⚠ 找不到导航「${shot.nav}」，跳过 ${shot.name}`);
          continue;
        }
        await link.click({ timeout: 8000 }).catch(() => {});
        await page.waitForTimeout(2500);
      }

      const file = join(dir, `${shot.name}.png`);
      await page.screenshot({ path: file, fullPage: false });
      console.log(`   · ${shot.name}.png  ${(statSync(file).size / 1024).toFixed(0)}KB`);
    }

    if (t.video) {
      console.log(`   · 录制 ${t.video.duration / 1000}s …`);
      await page.waitForTimeout(t.video.duration);
    }
  } catch (e) {
    console.log(`   ✗ ${String(e).split("\n")[0]}`);
  }

  await ctx.close(); // 录像在 context 关闭时才落盘
  await browser.close();
  server?.close();

  if (errors.length) {
    console.log(`   ⚠ 页面报错 ${errors.length} 条：${errors[0]}`);
  }
}

console.log(`\n产物在 ${OUT}/\n`);
