import type { Project } from "../schema";

export const rsaPlatform: Project = {
  slug: "rsa-platform",
  formFactor: "web-app",
  status: "in-progress",
  year: 2026,
  featured: true,
  order: 30,

  title: { zh: "智慧吸烟室安全与运维平台", en: "Smart Smoking-Room Safety & Ops Platform" },
  tagline: {
    zh: "告警不靠人点「已解决」，靠工单验收反向闭环",
    en: "Alarms don't get closed by hand — they're closed by work-order acceptance",
  },
  summary: {
    zh: "机场、高铁站里那种玻璃控烟房，分散在 16 个项目、107 间房、963 台设备上。这个平台要回答的是：谁在抽、空气脏没脏、烟蒂箱会不会阴燃、滤芯该不该换、坏的设备派给谁了。核心是告警到工单的闭环。",
    en: "The glass smoking cabins in airports and rail stations — 963 devices across 107 rooms and 16 projects. The platform answers: who's smoking, how bad the air is, whether a butt bin is smouldering, when a filter is due, and who the broken device was assigned to. Its core is the alarm-to-work-order loop.",
  },
  domain: { zh: "工业物联网 · 运维", en: "Industrial IoT · Operations" },
  stack: [
    "Vite 8",
    "TypeScript",
    "Playwright",
    "pixelmatch 视觉回归",
    "零依赖 SVG 图表",
    "离线矢量地图",
  ],

  metrics: [
    { value: "963", label: { zh: "在管设备", en: "Managed devices" } },
    { value: "107", label: { zh: "吸烟室", en: "Rooms" } },
    { value: "17", label: { zh: "接口契约", en: "API contracts" } },
    { value: "4 级", label: { zh: "RBAC 权限（16 项）", en: "RBAC roles (16 permissions)" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "前端已完成，后端待建。客户内部系统，不公开部署。",
        en: "Front end complete, backend pending. An internal client system, not publicly deployed.",
      },
    },
  ],

  frameLabel: "RSA 运维平台",

  media: {
    hero: { poster: "/media/rsa-platform/poster.avif" },
    gallery: [
      {
        src: "/media/rsa-platform/gallery-1.avif",
        caption: { zh: "告警中心", en: "Alarm centre" },
      },
      {
        src: "/media/rsa-platform/gallery-2.avif",
        caption: { zh: "维保工单", en: "Maintenance work orders" },
      },
    ],
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "运维平台最常见的失败模式是：告警堆成一面墙，值班的人挨个点「已处理」，但现场其实没人去。数据好看了，火险还在。",
        en: "The standard failure mode of an ops platform: alarms pile into a wall, whoever is on duty clicks through marking them handled, and nobody actually goes to the site. The dashboard looks clean while the fire risk remains.",
      },
      approach: {
        zh: "把告警的关闭权从人手里拿走。传感器超阈值触发告警，告警自动转成维保工单并按级别定优先级，驻场接单、现场处置、提交完成、运营验收——只有工单验收通过时，来源告警才自动关闭。",
        en: "Take the power to close an alarm away from people. A threshold breach raises an alarm; the alarm becomes a maintenance work order with priority set by severity; on-site staff accept it, do the work, submit, and operations sign off — and only when that acceptance passes does the source alarm close itself.",
      },
      result: {
        zh: "整套系统先以一个 3,925 行、438 KB 的单文件 HTML 原型落地——包含完整数据模型、17 个接口契约、10 个功能模块和 4 级权限体系。它比任何 PRD 都精确，因为它能跑。",
        en: "The whole system landed first as a single 3,925-line, 438 KB HTML file — complete with the data model, 17 API contracts, 10 functional modules, and a four-tier permission system. It's more precise than any PRD could be, because it runs.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "为什么原型是一个 HTML 文件", en: "Why the prototype was one HTML file" },
      body: [
        {
          zh: "当初这个原型是在手机上做出来的。约束很具体：随时要能预览、随时要能发给老板看。单文件、零依赖、双击即开、可离线运行——在那个约束下，这是唯一成立的形态。",
          en: "The prototype was built on a phone. The constraints were concrete: it had to be previewable anywhere, and sendable to the boss at any moment. A single file, zero dependencies, double-click to open, works offline — under those constraints it was the only viable shape.",
        },
        {
          zh: "拆分成工程化项目时没有让人逐行抄，而是在原型里预埋了段落标记，写脚本机械切割。同时用 Playwright + pixelmatch 做像素级视觉回归，断言拆完的站点和原始原型长得一样——这样「唯一事实来源」这句话才是可验证的，不是口号。",
          en: "Splitting it into a real project wasn't done by transcribing line by line: the prototype carried deliberate section markers, and a script cut it up mechanically. Playwright and pixelmatch then assert pixel parity between the split site and the original prototype — which is what makes \"single source of truth\" a checkable claim rather than a slogan.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "工程", en: "Engineering" },
          items: ["Vite 8", "TypeScript 5.9", "脚本化原型切割"],
        },
        {
          name: { zh: "自绘组件", en: "Hand-built components" },
          items: ["零依赖 SVG 图表（折线 / 柱状 / 环形 / 散点 / 实时流）", "离线矢量地图（中国省级 + 全球 169 国）"],
        },
        {
          name: { zh: "质量", en: "Quality" },
          items: ["Playwright", "pixelmatch 像素比对", "node:test"],
        },
      ],
    },
  ],
};
