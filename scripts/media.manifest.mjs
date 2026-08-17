/**
 * 素材清单：源文件 → 站内产物。
 *
 * 只列已实地核实存在的源文件。需要补录屏的作品在 PENDING 里，
 * 录完后把条目从 PENDING 移到 ENTRIES 即可。
 */

import { join } from "node:path";

/** 工作区根目录（本仓库的上一级）。 */
export const WORKSPACE = "E:/Users/lhy/Desktop/AIworkspace-LHY";

export const OUT_ROOT = "public/media";

/** 单段循环视频的预算（字节）。超了会被 encode 脚本报警。 */
export const VIDEO_BUDGET = 1_200_000;
export const POSTER_BUDGET = 60_000;
export const TOTAL_BUDGET = 40_000_000;

/**
 * 硬性禁令：这些路径片段命中即拒绝处理。
 *
 * 用户授权公开的是他自己的作品，不覆盖以下第三方材料：
 *  - Typeless 是竞品，SonaKey 目录里那些是别人产品的截图
 *  - 灵枢的办公室底图继承自上游 workbzw/ai-office-react
 *  - 霍尼韦尔那张流程图是客户内部文档，且目录名含真实人名
 *
 * 这条检查放在脚本里而不是靠记忆，是因为素材整理是最容易手滑的环节。
 */
export const DENY = [
  "Typeless",
  ".omo/reference",
  "黄总",
  "Digital Workforce/public/assets/office",
];

/** 目标外框比例，用于 probe 时提示源素材是否会被裁切。 */
export const FRAME_ASPECT = {
  extension: 16 / 10,
  website: 16 / 10,
  "web-app": 16 / 10,
  "desktop-tool": 16 / 10,
  cli: 16 / 10,
  explainer: 16 / 10,
  "mini-program": 9 / 19.5,
  "mobile-app": 9 / 20,
};

/**
 * 已有素材，可直接进流水线。
 *
 * video.start / video.duration 用于裁出最能说明问题的那一段——
 * 源片大多有开头的空转和结尾的收尾，直接整段用会浪费预算。
 */
export const ENTRIES = [
  {
    slug: "mira",
    formFactor: "extension",
    video: {
      src: "Mira/素材参考/提示词反推插件.mp4",
      start: 2,
      duration: 12,
      // 源片 960×720 是 4:3，外框是 16:10，会裁掉上下约 17%。
      // 已确认主要内容在画面中部，可接受。
      note: "4:3 源片，裁切至 16:10",
    },
    // 不用 素材参考/高质量提示词反推插件.jpg —— 它是 540×721 竖图，
    // 套 16:10 外框会裁掉 53%。直接从视频里抽一帧，只裁 17%。
    posterFromVideo: 4,
  },
  {
    slug: "runningair",
    formFactor: "website",
    video: {
      src: "runningair-web/public/assets/video/showreel/filter-purification.mp4",
      start: 0,
      duration: 10,
    },
    poster: { src: "runningair-web/public/assets/hero/hero-main.png" },
  },
  {
    slug: "mojuan-pdf",
    formFactor: "extension",
    poster: { src: "codex-DBpdf/store-assets/screenshots/screenshot-1-preview.png" },
    gallery: [
      "codex-DBpdf/store-assets/screenshots/screenshot-1-preview.png",
      "codex-DBpdf/store-assets/screenshots/screenshot-2-templates.png",
      "codex-DBpdf/store-assets/screenshots/screenshot-3-enterprise.png",
    ],
  },
  {
    slug: "sonakey",
    formFactor: "mobile-app",
    poster: { src: "SonaKey/artifacts/v014-voice.png" },
    gallery: [
      "SonaKey/artifacts/v014-voice.png",
      "SonaKey/artifacts/v011-mode-picker.png",
      "SonaKey/artifacts/v013-settings.png",
      "SonaKey/artifacts/v014-t9-typed.png",
    ],
  },
  /* ---- 以下由 scripts/capture.mjs 用 headless Chromium 采集 ---- */
  {
    slug: "aether",
    formFactor: "web-app",
    video: {
      src: "captured/aether/page.webm",
      start: 1,
      duration: 11,
    },
    poster: { src: "captured/aether/poster.png" },
  },
  {
    slug: "tenderbot",
    formFactor: "cli",
    poster: { src: "captured/tenderbot/poster.png" },
  },
  {
    slug: "rsa-platform",
    formFactor: "web-app",
    poster: { src: "captured/rsa-platform/poster.png" },
    gallery: [
      "captured/rsa-platform/gallery-1.png",
      "captured/rsa-platform/gallery-2.png",
    ],
  },
  {
    slug: "img2threejs",
    formFactor: "web-app",
    // contact-sheet 是 1260×1677 竖图，当 hero 会裁掉 53%，
    // 所以只进画廊（画廊按原始比例显示）。hero 仍需补录 Studio 界面。
    gallery: [
      "img2threejs/workspace/jobs/5199cbd4-b38d-4253-9a9c-d3cd90083950/evidence/detail-zones/contact-sheet.png",
    ],
  },
];

/**
 * 待补录屏。录完后放到 recordings/<slug>.mp4，再把条目挪进 ENTRIES。
 * 排序依据是「视觉冲击 ÷ 录制成本」。
 */
export const PENDING = [
  { slug: "lumina", priority: 2, what: "小程序四个 tab + Cosmos 3D 星河" },
  { slug: "director-studio", priority: 4, what: "三种分镜视图 / 圣经编辑器 / 费用确认弹窗（前端 43410）" },
  { slug: "doubao-word", priority: 5, what: "分屏：豆包回答 → Ctrl+C → Word 粘贴保留排版" },
  { slug: "doubao-copy", priority: 5, what: "同上，突出「不用点按钮」" },
  { slug: "img2threejs", priority: 7, what: "Studio 界面 + Three.js 视口里可交互的成品模型" },
  { slug: "ba-quote", priority: 8, what: "Streamlit：上传 xlsx → 配 K 值 → 生成 → 下载" },
  { slug: "local-brain", priority: 9, what: "自建演示数据后截图（原资料 17GB 内部文档一律不碰）" },
];

/**
 * 无需任何素材的作品：形态本身就是自绘图，外框渲染的是图不是画面。
 * 单列出来，免得又被算进"待补"里虚报工作量。
 */
export const NO_ASSETS_NEEDED = ["morning-brief", "comfyui-aifs", "frameverse"];

/**
 * 源路径解析：`captured/` 开头的走本仓库（headless 采集产物），
 * 其余走工作区（各项目自带的素材）。
 */
export const abs = (p) =>
  p.startsWith("captured/") ? join("recordings", p) : join(WORKSPACE, p);

/** 命中禁令即抛错。任何读取源素材的地方都必须先过这一关。 */
export function assertAllowed(path) {
  const hit = DENY.find((d) => path.replace(/\\/g, "/").includes(d));
  if (hit) {
    throw new Error(
      `[素材禁令] 拒绝处理 "${path}"\n  命中规则: ${hit}\n  这属于第三方材料，不在授权公开范围内。`,
    );
  }
}
