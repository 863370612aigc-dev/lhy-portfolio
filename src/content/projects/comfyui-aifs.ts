import type { Project } from "../schema";

export const comfyuiAifs: Project = {
  slug: "comfyui-aifs",
  formFactor: "workflow",
  status: "shipped",
  year: 2026,
  featured: false,
  order: 55,

  title: { zh: "AIFS · ComfyUI 影视工作台", en: "AIFS · ComfyUI Film Studio" },
  tagline: {
    zh: "把影视制作流程搬进 ComfyUI 画布",
    en: "Bringing a film production pipeline onto the ComfyUI canvas",
  },
  summary: {
    zh: "ComfyUI 自定义节点扩展。把文生图、图生视频这类 API 调用做成画布上的节点，再加一个项目面板管理分镜、素材和异步视频任务。工作流不是一条超长横链，而是一块近方形的制作台，按功能分区排布。",
    en: "A ComfyUI custom-node extension. Text-to-image and image-to-video API calls become nodes on the canvas, joined by a project panel for storyboards, assets, and async video jobs. The workflow isn't one long horizontal chain but a near-square production board laid out by functional zone.",
  },
  domain: { zh: "AI 视频创作 · 工具扩展", en: "AI Video · Tooling Extension" },
  stack: ["Python", "ComfyUI 自定义节点", "异步任务轮询", "MiniMax H3", "Mock / 真实双模式"],

  metrics: [
    { value: "31", label: { zh: "画布节点", en: "Canvas nodes" } },
    { value: "41", label: { zh: "节点连接", en: "Connections" } },
    { value: "8", label: { zh: "功能分区", en: "Functional zones" } },
    { value: "Mock", label: { zh: "默认模式，不烧 API", en: "Default mode, no API spend" } },
  ],

  links: [
    {
      type: "none",
      note: { zh: "未开源，本地 ComfyUI 扩展。", en: "Not open-sourced; a local ComfyUI extension." },
    },
  ],

  frameLabel: "AIFS 制作台",

  media: {
    hero: { poster: "/media/placeholder/comfyui-aifs.svg" },
    graph: {
      nodes: [
        { id: "script", label: "剧本输入", x: 0.12, y: 0.2 },
        { id: "shot", label: "分镜拆解", x: 0.36, y: 0.2 },
        { id: "asset", label: "素材库", x: 0.12, y: 0.72 },
        { id: "t2i", label: "文生图节点", x: 0.36, y: 0.72, accent: true },
        { id: "i2v", label: "图生视频节点", x: 0.62, y: 0.46, accent: true },
        { id: "panel", label: "项目面板", x: 0.87, y: 0.46 },
      ],
      edges: [
        { from: "script", to: "shot" },
        { from: "asset", to: "t2i" },
        { from: "shot", to: "i2v" },
        { from: "t2i", to: "i2v" },
        { from: "i2v", to: "panel" },
      ],
    },
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "ComfyUI 的默认工作流习惯是从左到右接一条长链。做影视这种多分支、多素材、还要管异步任务的流程，长链会横向拉出去几千像素，找一个节点得滚半天。",
        en: "ComfyUI workflows conventionally run left to right as one long chain. For film work — many branches, many assets, plus async jobs to track — that chain stretches thousands of pixels sideways, and finding a node means scrolling forever.",
      },
      approach: {
        zh: "改成近方形的分区布局：31 个节点、41 条连接排进 8 个功能分区，按「剧本 / 分镜 / 素材 / 生成 / 合成」这样的语义分块，而不是按数据流方向铺开。找节点变成找区域。",
        en: "Lay it out as a near-square board instead: 31 nodes and 41 connections arranged into 8 functional zones, grouped semantically — script, storyboard, assets, generation, assembly — rather than strung along the data-flow axis. Finding a node becomes finding a zone.",
      },
      result: {
        zh: "默认工作流跑 Mock 模式：不需要 API Key、不调用付费接口、不下载本地模型。装上就能看到整条流程怎么走，想真跑再配 Key。",
        en: "The default workflow ships in mock mode: no API key, no paid calls, no local checkpoint download. Install it and the whole pipeline is legible immediately; add a key only when you want it to run for real.",
      },
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "扩展", en: "Extension" },
          items: ["Python", "ComfyUI 自定义节点", "pytest"],
        },
        {
          name: { zh: "生成", en: "Generation" },
          items: ["文生图 / 图生视频 API 节点", "异步任务轮询", "MiniMax H3"],
        },
      ],
    },
  ],
};
