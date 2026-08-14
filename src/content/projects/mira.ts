import type { Project } from "../schema";

export const mira: Project = {
  slug: "mira",
  formFactor: "extension",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 10,

  title: { zh: "Mira · 提示词反推", en: "Mira · Prompt Reverse-Engineer" },
  tagline: {
    zh: "悬停任意网页图片，反推出生成它的提示词",
    en: "Hover any image on the web, get the prompt that would make it",
  },
  summary: {
    zh: "一个 Chrome 扩展：把鼠标停在网页上任何一张图片上，它就用你自己的视觉模型 API 反推出这张图的提示词，流式输出，支持框选局部、四种输出格式、以及直接拿反推结果再生成新图。",
    en: "A Chrome extension that reverse-engineers the prompt behind any image you hover on the web, streaming the result from your own vision-model API. Region cropping, four output formats, and a regenerate loop.",
  },
  domain: { zh: "AI 创作工具", en: "AI Creative Tooling" },
  stack: [
    "Chrome Extension",
    "Manifest V3",
    "Vision LLM",
    "SSE 流式输出",
    "OpenAI 兼容 / Claude / Gemini",
    "i18n",
  ],

  metrics: [
    {
      value: "95%",
      label: { zh: "悬停检查开销下降", en: "Fewer hover checks" },
    },
    { value: "26", label: { zh: "已发布版本", en: "Shipped releases" } },
    { value: "4", label: { zh: "输出格式", en: "Output formats" } },
    { value: "11", label: { zh: "支持画幅", en: "Aspect ratios" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "未开源。26 个版本的安装包在本地归档，可应邀演示。",
        en: "Not open-sourced. 26 versioned builds archived locally; demo on request.",
      },
    },
  ],

  frameLabel: "",

  media: {
    // webm 编出来比 mp4 还大，已由流水线自动剔除，只发 mp4
    hero: {
      mp4: "/media/mira/hero.mp4",
      poster: "/media/mira/poster.avif",
    },
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "看到一张好图，想知道它是怎么生成的——但复现提示词全靠猜。已有工具要么把图传到别人服务器，要么只能整图分析，拿不到你真正想要的那个局部。",
        en: "You see a great image and want the prompt behind it — but reproducing it is guesswork. Existing tools either upload your image to someone else's server, or only analyse the whole frame, never the part you actually care about.",
      },
      approach: {
        zh: "做成浏览器扩展而不是网站：图片不离开你的浏览器，模型 API 用你自己的 key。悬停即触发，支持框选局部区域单独反推，输出可切中文 / 英文 / JSON / Midjourney 四种格式。",
        en: "Built as a browser extension rather than a site: images never leave your browser, and the model API runs on your own key. Hover to trigger, drag to crop a region, and switch the output between Chinese, English, JSON, and Midjourney formats.",
      },
      result: {
        zh: "迭代到 v2.1.8，累计 26 个发布版本。最花时间的不是模型调用，而是让悬停检测在图片密集的页面上不拖慢浏览。",
        en: "Now at v2.1.8 across 26 releases. The hard part was never the model call — it was keeping hover detection from bogging down image-dense pages.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "把性能问题当正经问题解", en: "Treating performance as a real problem" },
      body: [
        {
          zh: "第一版的悬停检测很朴素：鼠标移动就遍历一遍可见图片。在正常网页上没问题，在一个铺了上千张缩略图的图库页上，浏览器直接卡住。",
          en: "The first hover implementation was naive: walk every visible image on each mouse move. Fine on a normal page; on a gallery with a thousand thumbnails, the browser simply seized up.",
        },
        {
          zh: "改成基于坐标的空间索引 + 缓存命中判定后，实测 20 轮扫描、1200 张图的场景下，检查次数减少 95%，并且不再触发任何布局重排。累积扫描上限也从 60 张提到了 200 张。",
          en: "Switching to a coordinate-indexed lookup with cached hit-testing cut the number of checks by 95% across a measured run of 20 scans over 1,200 images — and stopped triggering layout reflow entirely. The cumulative scan ceiling went from 60 images to 200.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "扩展", en: "Extension" },
          items: ["Manifest V3", "Content Script", "Service Worker", "chrome.storage"],
        },
        {
          name: { zh: "模型接入", en: "Model access" },
          items: ["OpenAI 兼容", "Claude", "Gemini", "SSE 流式解析"],
        },
        {
          name: { zh: "界面", en: "Interface" },
          items: ["原生 JS（零构建）", "3 套皮肤", "中英双语"],
        },
      ],
    },
  ],
};
