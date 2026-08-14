import type { Project } from "../schema";

export const doubaoCopy: Project = {
  slug: "doubao-copy",
  formFactor: "extension",
  status: "shipped",
  year: 2026,
  featured: false,
  order: 40,

  title: { zh: "排版复制助手", en: "Formatting Copy Assistant" },
  tagline: {
    zh: "接管 Ctrl+C，正常复制就自动带排版",
    en: "Takes over Ctrl+C so ordinary copying just keeps the formatting",
  },
  summary: {
    zh: "轻量扩展：在 AI 回答里选中文字按 Ctrl+C，粘到 Word / WPS 自动保留标题、列表、加粗、表格、代码块和公式。不需要点任何按钮——用户的习惯不用改。",
    en: "A lightweight extension: select text in an AI answer, press Ctrl+C, and paste into Word or WPS with headings, lists, bold, tables, code blocks, and formulas preserved. No button to click — the user's habit doesn't have to change.",
  },
  domain: { zh: "文档与排版", en: "Documents & Typesetting" },
  stack: ["Chrome Extension", "Manifest V3", "剪贴板 API", "LaTeX 符号映射", "可配置选择器"],

  metrics: [
    { value: "Ctrl+C", label: { zh: "零学习成本入口", en: "Zero-learning entry point" } },
    { value: "2", label: { zh: "剪贴板格式（富文本 + 纯文本）", en: "Clipboard flavours" } },
    { value: "UTF-8", label: { zh: "统一编码，杜绝乱码", en: "Unified encoding" } },
  ],

  links: [
    {
      type: "none",
      note: { zh: "未开源，未上架。", en: "Not open-sourced, not listed." },
    },
  ],

  frameLabel: "",

  media: { hero: { poster: "/media/placeholder/doubao-copy.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "上一个扩展要求用户去点一个「复制到 Word」按钮。但用户的肌肉记忆是 Ctrl+C——多一个按钮，就多一道没人愿意跨的坎。",
        en: "The previous extension asked users to click a \"copy to Word\" button. But muscle memory is Ctrl+C — every extra button is a step people quietly refuse to take.",
      },
      approach: {
        zh: "直接接管复制事件本身。用户照常选中、照常 Ctrl+C，扩展在写入剪贴板时同时塞进富文本和纯文本两份，并统一为 UTF-8。数学符号（x²、α、√、∑）转成可读字符，也可以配置成保留 LaTeX 源码。",
        en: "Intercept the copy event itself. Users select and press Ctrl+C exactly as before; the extension writes both a rich-text and a plain-text flavour to the clipboard, normalised to UTF-8. Math symbols (x², α, √, ∑) become readable characters, or optionally stay as LaTeX source.",
      },
      result: {
        zh: "功能比上一个扩展少，但没有任何需要学习的东西。这是同一个问题的第二种答案——有时候更少的界面就是更好的界面。",
        en: "It does less than its predecessor, but there is nothing to learn. It's a second answer to the same problem — sometimes less interface is the better interface.",
      },
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "扩展", en: "Extension" },
          items: ["Manifest V3", "Chrome / Edge", "复制事件接管"],
        },
        {
          name: { zh: "转换", en: "Conversion" },
          items: ["富文本 + 纯文本双写", "UTF-8 归一", "数学符号映射", "selectors.json 可配置"],
        },
      ],
    },
  ],
};
