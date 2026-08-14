import type { Project } from "../schema";

export const directorStudio: Project = {
  slug: "director-studio",
  formFactor: "web-app",
  status: "in-progress",
  year: 2026,
  featured: true,
  order: 35,

  title: { zh: "导演台 · AI 影片流水线", en: "Director Studio · AI Film Pipeline" },
  tagline: {
    zh: "从一段脚本，到一支带字幕的成片",
    en: "From a script to a finished, subtitled cut",
  },
  summary: {
    zh: "本地优先的视频制作台。把脚本拆成分镜，建立角色与场景圣经保证一致性，用 ComfyUI 出静帧、Seedance 逐镜生成视频、TTS 配音、FFmpeg 成片。每一步都可编辑、可重试，且在调用付费模型前先给出费用估算。",
    en: "A local-first video production console. It splits a script into shots, builds a character and scene bible for consistency, generates stills through ComfyUI, video per shot through Seedance, adds narration and subtitles, and assembles with FFmpeg. Every step is editable and retryable, and every paid model call is costed before it runs.",
  },
  domain: { zh: "AI 视频创作", en: "AI Video Production" },
  stack: [
    "React 19",
    "TypeScript",
    "Vite",
    "Express 5",
    "better-sqlite3",
    "Vitest",
    "ComfyUI API",
    "Seedance 2.0",
    "FFmpeg",
  ],

  metrics: [
    { value: "4–15s", label: { zh: "单镜自动时长约束", en: "Auto per-shot duration" } },
    { value: "3", label: { zh: "分镜视图（卡片 / 表格 / 画布）", en: "Storyboard views" } },
    { value: "调用前", label: { zh: "批量费用确认", en: "Cost confirmed upfront" } },
    { value: "本地", label: { zh: "API Key 只存本机 .env", en: "Keys stay in local .env" } },
  ],

  links: [
    {
      type: "none",
      note: { zh: "本地运行工具，未公开部署。", en: "A locally-run tool; not publicly deployed." },
    },
  ],

  frameLabel: "导演台",

  media: { hero: { poster: "/media/placeholder/director-studio.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "用 AI 做一支短片，真正的难点不是任何单一模型，而是把七八个工具串起来之后的一致性和成本。角色第三个镜头就换了张脸；试几次提示词，账单已经上去了。",
        en: "The hard part of making a short film with AI is never any single model — it's consistency and cost once seven or eight tools are chained together. The character's face changes by the third shot, and a few prompt retries have already run up the bill.",
      },
      approach: {
        zh: "先建「圣经」再生成：角色和场景的设定固化下来，后续每一镜都从它出发，而不是每次重新描述。成本方面，任何批量调用前先估算总价并要求确认，单秒估价由用户自己配置，不硬编码平台价格。",
        en: "Build the bible before generating: character and scene definitions are locked down first, and every shot derives from them rather than being re-described each time. On cost, any batch run is priced and confirmed before it starts, with the per-second rate configured by the user rather than hard-coded to a platform's pricing.",
      },
      result: {
        zh: "整条链路跑通：脚本 → 分镜 → 圣经 → 静帧 → 视频 → 配音字幕 → 成片。目前仍在迭代。",
        en: "The full chain runs end to end: script, storyboard, bible, stills, video, narration and subtitles, final cut. Still iterating.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "为什么坚持本地优先", en: "Why local-first" },
      body: [
        {
          zh: "所有素材、数据库、API Key 都留在本机。Key 存在 .env 里，不进浏览器、不进项目数据库。这不只是隐私考虑——创作过程中会产生大量废片和中间态，这些东西不该、也没必要上传到任何地方。",
          en: "Assets, database, and API keys all stay on the machine. Keys live in .env and never reach the browser or the project database. This isn't only about privacy — the process generates a great deal of discarded footage and intermediate state, and none of it should need to leave the machine.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "前端", en: "Front end" },
          items: ["React 19", "TypeScript", "Vite"],
        },
        {
          name: { zh: "后端", en: "Backend" },
          items: ["Express 5", "better-sqlite3", "multer", "tsx"],
        },
        {
          name: { zh: "生成与成片", en: "Generation & assembly" },
          items: ["ComfyUI API", "Seedance 2.0 异步任务", "TTS", "SRT 字幕", "FFmpeg"],
        },
      ],
    },
  ],
};
