import type { Project } from "../schema";

export const lumina: Project = {
  slug: "lumina",
  formFactor: "mini-program",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 5,

  title: { zh: "Lumina · 星河背单词", en: "Lumina · Vocabulary Constellations" },
  tagline: {
    zh: "把单词收成星星，把词族连成星座",
    en: "Collect words as stars, link word families into constellations",
  },
  summary: {
    zh: "微信小程序。背单词的枯燥在于「一个一个记」，而语言其实是成片的。Lumina 把每个单词做成夜空里的一颗星，词根词缀相关的连成星座，配合间隔重复安排复习。已上线 3000 词、116 个星座，星河是真的 3D WebGL。",
    en: "A WeChat mini program. Rote vocabulary is tedious because words are learned one at a time, when language actually comes in clusters. Lumina turns each word into a star in a night sky, links related words into constellations, and schedules review by spaced repetition. 3,000 words and 116 constellations shipped, with a real 3D WebGL starfield.",
  },
  domain: { zh: "教育 · 语言学习", en: "Education · Language Learning" },
  stack: [
    "Taro 4.2",
    "React 18",
    "TypeScript strict",
    "微信小程序",
    "微信云开发",
    "three-platformize (WebGL)",
    "间隔重复",
  ],

  metrics: [
    { value: "3000", label: { zh: "已上线词条", en: "Words shipped" } },
    { value: "116", label: { zh: "星座（词族）", en: "Constellations" } },
    { value: "3000/3000", label: { zh: "语音文件实测通过", en: "Audio files verified" } },
    { value: "0", label: { zh: "缺失 / 无效音频", en: "Missing or invalid audio" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "微信小程序，需在微信内打开，暂未开放搜索。",
        en: "A WeChat mini program; not yet publicly searchable.",
      },
    },
  ],

  frameLabel: "Lumina 星河",

  media: { hero: { poster: "/media/placeholder/lumina.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "背单词 App 大多是「一张卡一个词」的流水线。但真实的词汇量不是线性堆出来的——记住 spect 这个词根，spectator、inspect、perspective 会一起松动。孤立的卡片把这层结构抹掉了。",
        en: "Most vocabulary apps are a conveyor belt of one card per word. Real vocabulary doesn't accumulate linearly — learn the root spect and spectator, inspect, and perspective all loosen at once. Isolated flashcards erase that structure.",
      },
      approach: {
        zh: "把词族显式画出来。每个词是一颗星，同族的词用连线织成星座，用户「点亮」的是一整片天区而不是一张张卡。复习安排走间隔重复，但呈现层是收集与探索。",
        en: "Make word families visible. Each word is a star; related words are wired into a constellation, so what a learner lights up is a region of sky rather than a stack of cards. Review scheduling is spaced repetition underneath, but the surface is collection and exploration.",
      },
      result: {
        zh: "3000 词、116 个星座全部上线。最后一批（Batch 12）一次补进 857 词、35 个星座。",
        en: "All 3,000 words and 116 constellations are live. The final batch alone added 857 words and 35 constellations.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "3000 条语音，逐个下载校验", en: "3,000 audio files, byte-verified one by one" },
      body: [
        {
          zh: "词库里每个词都要配发音。云存储里「有这个文件」和「这个文件能播」是两回事——链接可能存在但字节损坏，也可能上传时被截断。",
          en: "Every word needs audio. In cloud storage, \"the file exists\" and \"the file plays\" are different claims — a link can resolve while the bytes are corrupt, or the upload was silently truncated.",
        },
        {
          zh: "所以没有靠遍历文件列表来确认，而是写了一个校验器把 3000 个音频真实下载下来验字节。结果是 3000/3000 通过、0 缺失、0 无效。这类事情不验，用户会在第 2731 个词那里踩到，而你永远不会知道。",
          en: "So instead of trusting a file listing, I wrote a checker that actually downloads all 3,000 files and validates their bytes. Result: 3,000 of 3,000 passing, zero missing, zero invalid. Skip this and a user hits the broken one at word 2,731 — and you never find out.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "客户端", en: "Client" },
          items: ["Taro 4.2", "React 18", "TypeScript strict", "Sass", "webpack5"],
        },
        {
          name: { zh: "星河渲染", en: "Starfield" },
          items: ["three-platformize", "小程序 WebGL"],
        },
        {
          name: { zh: "后端", en: "Backend" },
          items: ["微信云开发", "云函数", "云数据库", "云存储"],
        },
      ],
    },
  ],
};
