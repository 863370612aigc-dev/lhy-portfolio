import type { Project } from "../schema";

export const baQuote: Project = {
  slug: "ba-quote",
  formFactor: "desktop-tool",
  status: "shipped",
  year: 2026,
  featured: false,
  order: 70,

  title: { zh: "楼宇自控报价自动化", en: "Building Automation Quoting Tool" },
  tagline: {
    zh: "上传点位表，直接下载清单和报价单",
    en: "Upload the point list, download the BOM and the quote",
  },
  summary: {
    zh: "给楼宇自控（BA）系统做的报价工具。上传原始点位表 Excel，设定 K 值系数和传感器品牌，一键生成设备清单和报价文档两个 Excel。价格表以文件形式外挂，换一版价格只需换文件，不动代码。",
    en: "A quoting tool for building-automation (BA) systems. Upload the raw point-list spreadsheet, set the K-value coefficient and sensor brand, and it generates both the bill of materials and the priced quotation as Excel files. The price table is an external file, so a new pricing round means swapping a file, not touching code.",
  },
  domain: { zh: "楼宇自控 · 工程报价", en: "Building Automation · Quoting" },
  stack: ["Python", "Streamlit", "openpyxl", "Excel 自动化", "Secrets 管理"],

  metrics: [
    { value: "5 步", label: { zh: "从原始表到报价单", en: "Steps from raw table to quote" } },
    { value: "2", label: { zh: "自动生成的交付文档", en: "Generated deliverables" } },
    { value: "外挂", label: { zh: "价格表可整表替换", en: "Price table hot-swappable" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "含商务价格数据，不公开部署。",
        en: "Contains commercial pricing data; not publicly deployed.",
      },
    },
  ],

  frameLabel: "BA 报价工具",

  media: { hero: { poster: "/media/placeholder/ba-quote.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "楼宇自控项目报价要从一份几百上千行的点位表出发，人工逐类归并、套型号、查单价、算系数、再排成清单和报价两份文档。一个项目做两小时，改一次需求全部重来，而且抄错一行没人看得出来。",
        en: "Quoting a building-automation project starts from a point list of several hundred to a thousand rows. Someone groups them by type by hand, matches models, looks up unit prices, applies coefficients, and lays the result into two documents. Two hours per project, redone from scratch on every change — and a single mistyped row is invisible.",
      },
      approach: {
        zh: "把这条固定流程写死：上传点位表 → 设 K 值与传感器品牌 → 生成 → 下载。价格表单独放一个 Excel 文件，表头固定（产品名称 / 品牌 / 型号 / 技术规格 / 含税单价 / TAG），换价格就换文件。",
        en: "Encode the fixed procedure: upload the point list, set the K-value and sensor brand, generate, download. The price table lives in its own Excel file with a fixed header (name, brand, model, spec, tax-inclusive unit price, TAG), so a pricing update is a file swap.",
      },
      result: {
        zh: "两小时变成几分钟，且结果可复现——同样的输入永远得到同样的输出，这在报价场景里比速度更重要。",
        en: "Two hours became a few minutes, and the result is reproducible — the same input always yields the same output, which in quoting matters more than speed.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "价格不该进代码库", en: "Pricing does not belong in the repo" },
      body: [
        {
          zh: "最初的写法是把价格表跟代码放在一起。这有两个问题：价格一变就得改代码，而且价格表一旦提交就永远留在了 git 历史里。",
          en: "The first version kept the price table alongside the code. Two problems: every price change meant a code change, and once committed, the price table lives in git history forever.",
        },
        {
          zh: "改成外挂文件，并提供一个脚本把价格表转成部署平台的 Secrets 配置。这样公开仓库里可以没有任何商务数据，而工具照样跑。",
          en: "It became an external file, with a script that converts the price table into the deployment platform's secrets configuration. The public repository can then contain no commercial data at all while the tool still runs.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "应用", en: "App" },
          items: ["Python", "Streamlit", "一键 .bat 启动"],
        },
        {
          name: { zh: "表格处理", en: "Spreadsheets" },
          items: ["openpyxl", "点位归并", "K 值系数", "清单 + 报价双输出"],
        },
      ],
    },
  ],
};
