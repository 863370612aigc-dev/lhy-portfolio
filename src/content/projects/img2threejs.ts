import type { Project } from "../schema";

export const img2threejs: Project = {
  slug: "img2threejs",
  formFactor: "web-app",
  status: "in-progress",
  year: 2026,
  featured: false,
  order: 45,

  title: { zh: "img2threejs Studio", en: "img2threejs Studio" },
  tagline: {
    zh: "一张参考照片，变成可以在浏览器里转的 3D 模型",
    en: "One reference photo, turned into 3D you can rotate in the browser",
  },
  summary: {
    zh: "本地优先的双语工作台，编排 Codex / Claude Code 走完上游 img2threejs 的质量门流水线：从参考照片提取分区与材质，生成 Three.js 几何工厂代码，再用 esbuild 编译成可交互预览。智能体日志通过 SSE 实时回传。",
    en: "A local-first bilingual workbench that orchestrates Codex or Claude Code through the upstream img2threejs quality-gate pipeline: extract zones and materials from a reference photo, generate Three.js geometry factory code, then compile it with esbuild into an interactive preview. Agent logs stream back live over SSE.",
  },
  domain: { zh: "3D 生成 · 智能体编排", en: "3D Generation · Agent Orchestration" },
  stack: [
    "React 19",
    "TypeScript",
    "Three.js 0.185",
    "esbuild",
    "Express 5",
    "Server-Sent Events",
    "Codex / Claude Code",
  ],

  metrics: [
    { value: "263", label: { zh: "上游核心测试", en: "Upstream core tests" } },
    { value: "SSE", label: { zh: "智能体日志实时流", en: "Live agent log stream" } },
    { value: "PBR", label: { zh: "材质贴图生成", en: "Texture generation" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "本地工作台，依赖上游 img2threejs 作为 git 子模块。",
        en: "A local workbench; depends on upstream img2threejs as a git submodule.",
      },
    },
  ],

  attribution: {
    zh: "核心生成流水线来自开源项目 img2threejs，以 git 子模块方式引入。本项目原创部分为其上的本地编排工作台：智能体调度、SSE 日志回传、双语界面与浏览器预览编译。",
    en: "The core generation pipeline comes from the open-source img2threejs project, included as a git submodule. Original to this project is the local orchestration workbench on top of it: agent scheduling, SSE log streaming, the bilingual interface, and the browser preview compilation.",
  },

  frameLabel: "img2threejs Studio",

  media: {
    // hero 仍是占位：contact-sheet 是 1260×1677 竖图，当主视觉会被
    // 16:10 外框裁掉一半。它只适合放画廊，主视觉需补录 Studio 界面。
    hero: { poster: "/media/placeholder/img2threejs.svg" },
    gallery: [
      {
        src: "/media/img2threejs/gallery-1.avif",
        caption: {
          zh: "分区分析对照表：从参考照片提取出的材质与区域",
          en: "Zone analysis contact sheet: materials and regions extracted from the reference photo",
        },
      },
    ],
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "照片转 3D 的流水线跑起来要经过多轮智能体分析和质量门，过程长、中途会要求补充证据。命令行里跑，你只能盯着日志滚，不知道现在到哪一步、卡在什么地方。",
        en: "A photo-to-3D pipeline runs through several rounds of agent analysis and quality gates. It takes a while and sometimes stops to ask for more evidence. Run it from a terminal and all you can do is watch logs scroll, with no sense of which stage you're in or where it stalled.",
      },
      approach: {
        zh: "在流水线外面套一层工作台：把每个阶段的状态显式画出来，智能体日志用 SSE 实时推到界面上，生成出来的 TypeScript 工厂代码用 esbuild 当场编译成可交互的 Three.js 预览。",
        en: "Wrap the pipeline in a workbench: make each stage's state explicit, push agent logs to the interface live over SSE, and compile the generated TypeScript factory into an interactive Three.js preview on the spot with esbuild.",
      },
      result: {
        zh: "流程中出现 request-input 时会明确提示需要补哪个角度的参考。上游文档里那句提醒被认真对待了：不要把缺少证据的隐藏面当成精确结果。",
        en: "When the pipeline emits a request-input, the workbench states exactly which angle is missing. The upstream warning is taken seriously here: never treat an unobserved hidden face as an accurate result.",
      },
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "工作台", en: "Workbench" },
          items: ["React 19", "TypeScript", "Express 5", "SSE"],
        },
        {
          name: { zh: "三维", en: "3D" },
          items: ["Three.js 0.185", "esbuild 即时编译", "PBR 贴图"],
        },
        {
          name: { zh: "编排", en: "Orchestration" },
          items: ["Codex", "Claude Code", "git 子模块同步", "质量门"],
        },
      ],
    },
  ],
};
