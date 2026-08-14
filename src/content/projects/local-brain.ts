import type { Project } from "../schema";

export const localBrain: Project = {
  slug: "local-brain",
  formFactor: "desktop-tool",
  status: "shipped",
  year: 2026,
  featured: false,
  order: 65,

  title: { zh: "本地大脑 · 团队知识库", en: "Local Brain · Team Knowledge Base" },
  tagline: {
    zh: "资料留在本机，问答也留在本机",
    en: "The documents stay on the machine, and so do the answers",
  },
  summary: {
    zh: "给一个十来人团队做的本地 Wiki + RAG 知识库。原始文件放在资料文件夹里不动，系统在本机完成抽取、标准化、索引、问答和反馈沉淀。同时以 MCP 服务暴露给 Claude Code、Cursor 这类工具，让智能体也能查这个库。",
    en: "A local wiki plus RAG knowledge base for a team of about ten. Raw files stay put in a documents folder while the system handles extraction, normalisation, indexing, question answering, and feedback capture entirely on-machine. It also exposes itself as an MCP server so agents in Claude Code or Cursor can query the same corpus.",
  },
  domain: { zh: "企业知识管理 · RAG", en: "Knowledge Management · RAG" },
  stack: ["Python", "uv", "Streamlit", "RAG", "本地向量索引", "MCP Server", "PyMuPDF", "OCR"],

  metrics: [
    { value: "~10 人", label: { zh: "服务团队规模", en: "Team served" } },
    { value: "6", label: { zh: "一键启动入口", en: "One-click entry points" } },
    { value: "本地", label: { zh: "抽取 / 索引 / 问答全在本机", en: "Fully on-machine" } },
    { value: "MCP", label: { zh: "对智能体开放查询", en: "Agent-queryable" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "企业内部部署，含客户资料，不公开。",
        en: "Deployed internally with client documents; not public.",
      },
    },
  ],

  frameLabel: "本地大脑",

  media: { hero: { poster: "/media/placeholder/local-brain.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "公司资料散在各人电脑和聊天记录里。上传到云端知识库不现实——里面有产品参数、报价、认证范围和客户名称。但不做检索，新人问一个问题就得打断三个人。",
        en: "Company documents live scattered across individual laptops and chat histories. Uploading them to a cloud knowledge base isn't an option — they contain product specs, pricing, certification scope, and client names. But without retrieval, a new hire's single question interrupts three people.",
      },
      approach: {
        zh: "整套跑在本机：文档抽取、OCR、向量索引、问答全部离线完成，原始文件不动位置。团队共享模式走局域网，且必须设密码——没设密码时应用直接拒绝启动。",
        en: "Run the whole thing locally: extraction, OCR, vector indexing, and Q&A all happen offline, with source files left where they are. Team sharing runs over the LAN and requires a password — without one the app refuses to start at all.",
      },
      result: {
        zh: "同时做成 MCP 服务，Claude Code / Cursor / Codex 里可以直接查这个库。六个编号的一键脚本覆盖安装、更新、启动、共享、智能体服务和机器人接入。",
        en: "It also runs as an MCP server, so Claude Code, Cursor, and Codex can query the corpus directly. Six numbered one-click scripts cover install, update, launch, sharing, the agent service, and bot integration.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "放进去只等于能搜到", en: "Dropping a file in only makes it findable" },
      body: [
        {
          zh: "知识库最容易被误解的一点是：把文件丢进去就以为知识更新了。实际上那只让它「能被搜到」。",
          en: "The easiest misconception about a knowledge base is that dropping a file in updates the knowledge. It only makes the file findable.",
        },
        {
          zh: "如果新资料涉及产品参数、价格交期、认证范围，或者跟已有结论矛盾，就必须同时维护对应的 Wiki 页——否则员工和智能体的回答不会改变，而且没人会发现它们已经过时了。这条规则写进了系统文档，因为它是纯人的问题，工具解决不了。",
          en: "If new material touches specs, pricing, lead times, or certification scope — or contradicts an existing conclusion — the corresponding wiki page has to be maintained too. Otherwise neither staff nor agents change their answers, and nobody notices they've gone stale. That rule is written into the system docs, because it's a human problem no tool can close.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "抽取", en: "Extraction" },
          items: ["PyMuPDF", "rapidocr", "onnxruntime", "python-docx / pptx", "openpyxl"],
        },
        {
          name: { zh: "检索与界面", en: "Retrieval & UI" },
          items: ["本地向量索引", "Streamlit", "增量重建索引"],
        },
        {
          name: { zh: "接入", en: "Integrations" },
          items: ["MCP Server（stdio + HTTP）", "局域网共享（强制密码）", "飞书机器人"],
        },
      ],
    },
  ],
};
