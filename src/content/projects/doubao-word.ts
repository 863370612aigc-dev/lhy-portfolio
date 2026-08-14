import type { Project } from "../schema";

export const doubaoWord: Project = {
  slug: "doubao-word",
  formFactor: "extension",
  status: "shipped",
  year: 2026,
  featured: false,
  order: 30,

  title: { zh: "格式净化器 · 一键到 Word", en: "Format Purifier · One-click to Word" },
  tagline: {
    zh: "整段对话导进 Word，标题列表表格全都不散",
    en: "Export a whole conversation to Word with every heading, list, and table intact",
  },
  summary: {
    zh: "浏览器扩展，一键把 AI 回答复制或批量导出到 Word / WPS，保留标题层级、有序无序列表、表格和代码块。做到 v6.5.0，支持整段对话导出为 .doc，不只是单条回答。",
    en: "A browser extension that copies or batch-exports AI answers into Word/WPS with heading levels, ordered and unordered lists, tables, and code blocks preserved. Now at v6.5.0, with whole-conversation export to .doc rather than single answers only.",
  },
  domain: { zh: "文档与排版", en: "Documents & Typesetting" },
  stack: ["Chrome Extension", "Manifest V3", "剪贴板 API", "DOM → Word HTML", "原生 JS"],

  metrics: [
    { value: "v6.5.0", label: { zh: "迭代版本", en: "Current version" } },
    { value: "2", label: { zh: "快捷命令", en: "Registered commands" } },
    { value: "整段", label: { zh: "批量导出粒度", en: "Batch export scope" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "已备齐商店提交材料与隐私政策页，未上架。",
        en: "Store submission materials and privacy page prepared; not listed.",
      },
    },
  ],

  frameLabel: "",

  media: { hero: { poster: "/media/placeholder/doubao-word.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "从 AI 对话框里复制内容粘到 Word，标题会变成普通段落，列表变成一行行纯文本，表格直接塌成用制表符分隔的乱码。要交一份正式文档，就得手工重排一遍。",
        en: "Copying from an AI chat into Word turns headings into plain paragraphs, lists into loose lines of text, and tables into tab-separated mush. Producing a formal document means re-formatting everything by hand.",
      },
      approach: {
        zh: "把回答的 DOM 结构翻译成 Word 认得的 HTML，写入剪贴板时同时提供富文本和纯文本两份，让 Word / WPS 各取所需。再加一条批量通道，把整段对话一次导成 .doc。",
        en: "Translate the answer's DOM into the HTML flavour Word understands, and write both a rich-text and a plain-text flavour to the clipboard so Word and WPS can each take what they need. Then add a batch path that exports the entire conversation to .doc in one go.",
      },
      result: {
        zh: "迭代到 v6.5.0。真正难的不是转换，是不同 AI 平台各自的 DOM 结构差异，以及 WPS 与 Word 对同一段 HTML 的不同解释。",
        en: "Now at v6.5.0. The conversion itself was never the hard part — the DOM differences between AI platforms were, along with how differently WPS and Word interpret the same HTML.",
      },
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "扩展", en: "Extension" },
          items: ["Manifest V3", "Chrome / Edge", "快捷键命令"],
        },
        {
          name: { zh: "转换", en: "Conversion" },
          items: ["DOM → Word HTML", "剪贴板双格式写入", "批量 .doc 导出"],
        },
      ],
    },
  ],
};
