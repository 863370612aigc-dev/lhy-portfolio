import type { Project } from "../schema";

export const sonakey: Project = {
  slug: "sonakey",
  formFactor: "mobile-app",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 15,

  title: { zh: "SonaKey · 语音输入法", en: "SonaKey · Voice Keyboard" },
  tagline: {
    zh: "说完就是能直接发出去的文字",
    en: "Speak, and what lands is text you can actually send",
  },
  summary: {
    zh: "安卓原生输入法。实时语音转写走 WebSocket 流式 ASR，转完的文字再交给大模型做一次口语清理——去掉「嗯」「那个」、补标点、理顺语序。离线拼音候选带上下文学习，没网也能打字。",
    en: "A native Android input method. Speech is transcribed live over streaming WebSocket ASR, then passed through an LLM that cleans up the spoken register — dropping fillers, adding punctuation, straightening word order. An offline pinyin engine with context learning keeps it usable with no network.",
  },
  domain: { zh: "移动端输入 · 语音", en: "Mobile Input · Speech" },
  stack: [
    "Android",
    "Kotlin",
    "Gradle KTS",
    "InputMethodService",
    "WebSocket 流式 ASR",
    "Qwen3-ASR / Fun-ASR",
    "DeepSeek",
  ],

  metrics: [
    { value: "78,122", label: { zh: "离线拼音键", en: "Offline pinyin keys" } },
    { value: "10 万", label: { zh: "离线中文词条", en: "Offline Chinese entries" } },
    { value: "21", label: { zh: "已发布 APK", en: "Shipped APKs" } },
    { value: "P50 / P95", label: { zh: "延迟纳入评测口径", en: "Latency in the eval" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "21 个版本的 APK 在本地归档，未上架应用商店。",
        en: "21 versioned APKs archived locally; not published to an app store.",
      },
    },
  ],

  frameLabel: "SonaKey",

  media: {
    hero: { poster: "/media/sonakey/poster.avif" },
    gallery: [
      {
        src: "/media/sonakey/gallery-1.avif",
        caption: { zh: "语音输入实时转写", en: "Live voice transcription" },
      },
      {
        src: "/media/sonakey/gallery-2.avif",
        caption: { zh: "输入模式选择器", en: "Input mode picker" },
      },
      {
        src: "/media/sonakey/gallery-3.avif",
        caption: { zh: "引擎与模型设置", en: "Engine and model settings" },
      },
      {
        src: "/media/sonakey/gallery-4.avif",
        caption: { zh: "T9 拼音输入", en: "T9 pinyin input" },
      },
    ],
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "语音输入的通病是「转对了，但不能用」。口语里全是「嗯」「就是说」「那个」，没有标点，语序也松散。转写准确率再高，出来的文字还是得手动改一遍，那不如直接打字。",
        en: "The standard failure of voice input is being accurate but unusable. Spoken language is full of fillers, has no punctuation, and runs in loose word order. However good the transcription, you still edit it by hand — at which point typing would have been faster.",
      },
      approach: {
        zh: "把转写和成文拆成两步。ASR 只负责听清楚，出来的原文再过一遍大模型做口语清理。用户看到的是第二步的结果，而不是第一步的。",
        en: "Split transcription from composition. ASR is only responsible for hearing correctly; its raw output then passes through an LLM that rewrites spoken register into written text. What the user sees is the second step, not the first.",
      },
      result: {
        zh: "迭代 21 个版本。多引擎可切换（Qwen3-ASR Flash、Fun-ASR Flash、Fun-ASR Realtime），因为不同场景下没有哪个引擎恒定最优。",
        en: "21 versions shipped, with switchable engines (Qwen3-ASR Flash, Fun-ASR Flash, Fun-ASR Realtime) because no single engine wins across every situation.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "凭感觉选引擎是靠不住的", en: "You cannot pick an engine by feel" },
      body: [
        {
          zh: "三个 ASR 引擎，各自在不同场景里表现不同。「哪个更好」这个问题如果靠试用几次形成印象，结论会随最近一次体验漂移。",
          en: "Three ASR engines, each better in different conditions. If \"which one is better\" is answered by trying them a few times, the conclusion drifts with whatever you last experienced.",
        },
        {
          zh: "所以写了一个离线 A/B 计分器，固定 20 条语料，同时比较字错率、实体保留率、空结果率、以及 P50 与 P95 延迟。加入延迟分位数是关键——平均延迟好看但 P95 爆掉的引擎，用起来就是「时好时坏」，而这正是用户唯一会记住的部分。",
          en: "So I built an offline A/B scorer: 20 fixed utterances, compared on character error rate, entity retention, empty-result rate, and P50/P95 latency. The percentiles matter most — an engine with a fine average but a blown P95 feels erratic, and erratic is the only thing users remember.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "应用", en: "App" },
          items: ["Kotlin", "Gradle KTS", "InputMethodService"],
        },
        {
          name: { zh: "语音", en: "Speech" },
          items: ["WebSocket 流式", "Qwen3-ASR Flash", "Fun-ASR Flash", "Fun-ASR Realtime"],
        },
        {
          name: { zh: "文本", en: "Text" },
          items: ["DeepSeek 口语清理", "离线拼音引擎", "上下文学习"],
        },
        {
          name: { zh: "评测", en: "Evaluation" },
          items: ["离线 A/B 计分器", "CER", "实体保留率", "P50 / P95 延迟"],
        },
      ],
    },
  ],
};
