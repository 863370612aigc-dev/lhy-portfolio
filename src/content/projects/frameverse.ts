import type { Project } from "../schema";

export const frameverse: Project = {
  slug: "frameverse",
  formFactor: "service",
  status: "in-progress",
  year: 2026,
  featured: false,
  order: 60,

  title: { zh: "FrameVerse AI · 视频生成平台", en: "FrameVerse AI · Video Generation Platform" },
  tagline: {
    zh: "先花几毛钱把画面定下来，再花几块钱生成视频",
    en: "Spend cents to lock the frame, then spend dollars on the video",
  },
  summary: {
    zh: "付费 AI 视频生成平台的服务端。核心是一个两步漏斗：用户先用 1 积分（约 0.75 元）在 10 秒内拿到 4 张概念图，选中满意的那张再进入图生视频。这不只是体验设计，更是成本控制——反复试提示词的浪费被拦在便宜的那一步。",
    en: "The backend of a paid AI video-generation platform. Its core is a two-step funnel: one credit (about ¥0.75) yields four concept images in roughly ten seconds, and only the chosen image proceeds to image-to-video. That's not merely UX — it's cost control, because prompt iteration gets absorbed at the cheap step.",
  },
  domain: { zh: "AI 视频 · 商业化后端", en: "AI Video · Commerce Backend" },
  stack: [
    "NestJS 11",
    "Prisma 6",
    "PostgreSQL 17",
    "BullMQ",
    "Redis 7",
    "TypeScript",
    "MiniMax H3",
    "微信支付 V3",
  ],

  metrics: [
    { value: "≈¥0.75", label: { zh: "出 4 张概念图成本", en: "Cost per 4 concept images" } },
    { value: "~10s", label: { zh: "出图耗时", en: "Time to first images" } },
    { value: "16", label: { zh: "图片风格模板", en: "Image style templates" } },
    { value: "原子扣费", label: { zh: "并发下不会扣成负数", en: "No negative balance under concurrency" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "服务端已就绪，Web 与小程序前端待建。",
        en: "Backend ready; web and mini-program front ends pending.",
      },
    },
  ],

  frameLabel: "FrameVerse AI · 两步漏斗",

  media: {
    hero: { poster: "/media/placeholder/frameverse.svg" },
    stages: [
      {
        label: "文本 → 4 张概念图",
        detail: "低成本图像模型先出 4 张，让用户把画面定下来。提示词试错在这一步消化。",
        note: "≈¥0.75 · ~10s",
        accent: true,
      },
      {
        label: "选图",
        detail: "用户挑中一张。废片在这里被拦住，而不是在昂贵的视频那一步。",
      },
      {
        label: "图 → 视频",
        detail: "只有选中的那张进入 MiniMax H3 图生视频，异步队列处理。",
        note: "BullMQ 异步",
        accent: true,
      },
    ],
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "AI 视频生成最大的浪费是用户反复试提示词——一次几块钱打水漂。对平台来说这既是成本失控，也是退款来源：用户觉得「我付钱了但没得到想要的」。",
        en: "The biggest waste in AI video generation is users iterating on prompts — each attempt burning real money. For the platform that's both runaway cost and a refund pipeline, because the user paid and didn't get what they wanted.",
      },
      approach: {
        zh: "把昂贵的那一步往后推。先用几毛钱出 4 张图，让用户在便宜的环节把画面确定下来；只有确定之后才调用视频模型。废片率和退款率都会因此下降。",
        en: "Push the expensive step later. A few cents produce four images so the user settles the composition in the cheap stage; only then does the video model get called. Both the discard rate and the refund rate drop.",
      },
      result: {
        zh: "服务端已跑通，含积分、支付、异步队列与多供应商抽象层。Web 与小程序前端尚未开始——所以这个作品在本站没有界面截图，只有它真实存在的架构。",
        en: "The backend runs, with credits, payments, async queues, and a multi-provider abstraction layer. The web and mini-program front ends haven't started — which is why this project shows its architecture here rather than screenshots that don't exist.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "扣积分这件事不能靠「先查再写」", en: "Deducting credits can't be read-then-write" },
      body: [
        {
          zh: "常见写法是先查余额、判断够不够、再扣减。这在并发下是错的：两个请求同时读到余额 1，两个都判断通过，两个都扣，余额变成 -1。",
          en: "The common approach reads the balance, checks it's sufficient, then deducts. Under concurrency that's wrong: two requests both read a balance of 1, both pass the check, both deduct, and the balance lands at -1.",
        },
        {
          zh: "改成带条件的原子更新——`WHERE credits >= n`，由数据库保证。扣减成功与否直接看影响行数，不依赖应用层的判断。这类问题在低流量时永远不出现，上量之后每天都出现。",
          en: "Instead it's a conditional atomic update — `WHERE credits >= n` — with the database as the guarantee. Success is read from the affected row count, not from an application-layer check. This class of bug never appears at low traffic and appears daily once volume arrives.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "服务端", en: "Backend" },
          items: ["NestJS 11", "Prisma 6", "PostgreSQL 17", "Zod"],
        },
        {
          name: { zh: "异步", en: "Async" },
          items: ["BullMQ", "Redis 7", "Docker Compose"],
        },
        {
          name: { zh: "接入", en: "Integrations" },
          items: ["MiniMax H3", "image-01", "供应商抽象层", "微信支付 V3", "腾讯云 COS"],
        },
      ],
    },
  ],
};
