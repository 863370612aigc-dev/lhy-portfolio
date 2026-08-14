import type { Project } from "../schema";

export const mojuanPdf: Project = {
  slug: "mojuan-pdf",
  formFactor: "extension",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 20,

  title: { zh: "墨卷 · PDF 导出", en: "Mojuan · PDF Export" },
  tagline: {
    zh: "把 AI 对话导成排版讲究、文字可选可搜的 PDF",
    en: "Turn AI conversations into typeset, selectable, searchable PDFs",
  },
  summary: {
    zh: "浏览器扩展，把豆包的问答导出成排版级 PDF。用浏览器原生打印引擎输出矢量文字，所以能选中、能搜索、能高亮，不是截图拼的。内置 10 套主题，从政务红章到瑞士红，全程本地处理不上传。",
    en: "A browser extension that exports Doubao conversations into typographically polished PDFs. It drives the browser's native print engine, so the text stays vector — selectable, searchable, highlightable, not a stitched screenshot. Ten themes, everything processed locally.",
  },
  domain: { zh: "文档与排版", en: "Documents & Typesetting" },
  stack: [
    "Chrome Extension",
    "Manifest V3",
    "原生 JS（零构建）",
    "打印引擎排版",
    "Node 测试运行器",
  ],

  metrics: [
    { value: "10", label: { zh: "内置主题", en: "Built-in themes" } },
    { value: "13", label: { zh: "测试用例", en: "Test cases" } },
    { value: "0", label: { zh: "构建步骤", en: "Build steps" } },
    { value: "100%", label: { zh: "本地处理", en: "Local processing" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "商店素材已备齐，尚未提交上架。",
        en: "Store assets ready; not yet submitted for listing.",
      },
    },
  ],

  frameLabel: "",

  media: {
    hero: { poster: "/media/mojuan-pdf/poster.avif" },
    gallery: [
      {
        src: "/media/mojuan-pdf/gallery-1.avif",
        caption: { zh: "导出预览", en: "Export preview" },
      },
      {
        src: "/media/mojuan-pdf/gallery-2.avif",
        caption: { zh: "主题模板", en: "Theme templates" },
      },
      {
        src: "/media/mojuan-pdf/gallery-3.avif",
        caption: { zh: "企业主题", en: "Enterprise themes" },
      },
    ],
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "把 AI 的回答交给同事或客户时，直接截图不能搜、不能选、放大就糊；复制到 Word 里格式全乱。而这些内容往往要进正式文档。",
        en: "Handing an AI answer to a colleague or client is awkward: a screenshot can't be searched or selected and blurs when zoomed, while pasting into Word destroys the formatting. Yet this content often needs to go into formal documents.",
      },
      approach: {
        zh: "不做图片渲染，改走浏览器自己的打印引擎——先把对话重排成一份排版规整的可打印文档，再让浏览器输出矢量 PDF。文字因此天然可选可搜。",
        en: "Skip image rendering entirely and drive the browser's own print engine: re-typeset the conversation into a properly laid-out printable document, then let the browser emit a vector PDF. The text stays real text.",
      },
      result: {
        zh: "10 套主题覆盖从政务红章、党建、国企标准到瑞士红、技术石板等不同场合。整个扩展没有打包步骤，运行的就是源码本身。",
        en: "Ten themes span everything from official-seal and state-enterprise formats to Swiss red and technical slate. The whole extension has no build step — what runs is the source itself.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "为什么坚持零构建", en: "Why no build step" },
      body: [
        {
          zh: "扩展运行的代码全是原生 HTML、CSS、JavaScript，没有打包、没有转译。审核方能直接读到跑在用户浏览器里的那份代码，用户也能。对一个声称「全程本地处理、不上传任何内容」的工具来说，可审计性本身就是功能的一部分。",
          en: "Everything the extension runs is plain HTML, CSS, and JavaScript — no bundling, no transpilation. A reviewer reads exactly the code that executes in the user's browser, and so can the user. For a tool that claims to process everything locally and upload nothing, auditability is part of the feature.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "扩展", en: "Extension" },
          items: ["Manifest V3", "Chrome / Edge", "原生 JS"],
        },
        {
          name: { zh: "排版", en: "Typesetting" },
          items: ["浏览器打印引擎", "矢量文字输出", "分块编辑器", "10 套主题"],
        },
        {
          name: { zh: "质量", en: "Quality" },
          items: ["node --test", "13 个用例"],
        },
      ],
    },
  ],
};
