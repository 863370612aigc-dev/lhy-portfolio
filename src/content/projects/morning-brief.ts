import type { Project } from "../schema";

export const morningBrief: Project = {
  slug: "morning-brief",
  formFactor: "workflow",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 50,

  title: { zh: "AI 产业链晨报", en: "AI Supply-Chain Morning Brief" },
  tagline: {
    zh: "每天早上六点，一封读得完的产业情报",
    en: "A supply-chain intelligence brief that lands at 6am and can be finished",
  },
  summary: {
    zh: "全自动情报流水线。每天清晨抓取多源新闻、按相关性打分、并入 12 大板块，叠加 A 股与美股行情、资金流向和政策扫描，渲染成一封中文邮件在开盘前送达。跑在 GitHub Actions 上，无人值守。",
    en: "A fully automated intelligence pipeline. Each morning it crawls multiple news sources, scores them for relevance, folds them into twelve sectors, layers on A-share and US market data, fund flows, and policy scanning, then renders a Chinese-language email that arrives before the open. It runs unattended on GitHub Actions.",
  },
  domain: { zh: "金融情报 · 自动化", en: "Financial Intelligence · Automation" },
  stack: ["Python", "Jinja2", "YAML 配置", "GitHub Actions", "多源抓取", "自动翻译", "HTML 邮件"],

  metrics: [
    { value: "12", label: { zh: "覆盖板块", en: "Sectors covered" } },
    { value: "50", label: { zh: "A 股成分池", en: "A-share constituents" } },
    { value: "21", label: { zh: "美股观察标的", en: "US tickers tracked" } },
    { value: "06:00", label: { zh: "每日无人值守送达", en: "Daily unattended delivery" } },
  ],

  links: [
    {
      type: "repo",
      url: "https://github.com/863370612aigc-dev/YYY_AI_Morning_Brief",
    },
  ],

  frameLabel: "AI 晨报流水线",

  media: {
    hero: { poster: "/media/placeholder/morning-brief.svg" },
    graph: {
      nodes: [
        { id: "news", label: "多源抓取", x: 0.12, y: 0.2 },
        { id: "score", label: "相关性打分", x: 0.38, y: 0.2 },
        { id: "quote", label: "行情 / 资金流", x: 0.12, y: 0.55 },
        { id: "policy", label: "政策扫描", x: 0.12, y: 0.86 },
        { id: "merge", label: "12 板块归并", x: 0.38, y: 0.66 },
        { id: "render", label: "Jinja 渲染", x: 0.64, y: 0.43, accent: true },
        { id: "mail", label: "06:00 发信", x: 0.88, y: 0.43, accent: true },
      ],
      edges: [
        { from: "news", to: "score" },
        { from: "quote", to: "merge" },
        { from: "policy", to: "merge" },
        { from: "score", to: "render" },
        { from: "merge", to: "render" },
        { from: "render", to: "mail" },
      ],
    },
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "盯 AI 产业链要看的东西太散：光模块、MLCC、PCB、先进封装、液冷、算力中心……十几个板块的消息分布在几十个信源里。人工每天扫一遍，要么花两小时，要么漏掉。",
        en: "Tracking the AI supply chain means watching too many things at once: optical modules, MLCC, PCB, advanced packaging, liquid cooling, compute centres — a dozen sectors scattered across dozens of sources. Doing it by hand each morning costs either two hours or accuracy.",
      },
      approach: {
        zh: "把这件事整条自动化：抓取 → 相关性打分 → 按 12 板块归并 → 叠加行情与资金流 → 政策扫描 → 渲染成邮件。外文源自动翻译，最后加一段 60 秒速览的盘前导读，让人在通勤路上就能读完。",
        en: "Automate the whole thing: crawl, score for relevance, fold into twelve sectors, layer on market data and fund flows, scan policy, render to email. Foreign-language sources are auto-translated, and a sixty-second pre-market summary sits on top so it can be read on the commute.",
      },
      result: {
        zh: "跑在 GitHub Actions 的定时任务上，每天清晨自动送达，不需要任何人在场。自维护 50 只 A 股成分池与 21 只美股观察标的。",
        en: "It runs as a scheduled GitHub Actions job and delivers every morning with nobody present. The A-share pool of 50 names and 21 US tickers are self-maintained.",
      },
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "流水线", en: "Pipeline" },
          items: ["Python", "feedparser", "BeautifulSoup", "YAML 信源配置"],
        },
        {
          name: { zh: "输出", en: "Output" },
          items: ["Jinja2 模板", "HTML 邮件", "自动翻译", "催化剂图谱"],
        },
        {
          name: { zh: "调度", en: "Scheduling" },
          items: ["GitHub Actions cron", "无人值守"],
        },
      ],
    },
  ],
};
