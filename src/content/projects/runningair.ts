import type { Project } from "../schema";

export const runningair: Project = {
  slug: "runningair",
  formFactor: "website",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 25,

  title: { zh: "RunningAir 企业官网", en: "RunningAir Corporate Site" },
  tagline: {
    zh: "三语官网，把工业硬件讲成看得懂的东西",
    en: "A trilingual site that makes industrial hardware legible",
  },
  summary: {
    zh: "为一家做控烟房与空气净化设备的公司重做的官网。产品是玻璃隔间和净化器这类摸得到的硬件，所以做了 3D 模型查看与 360° 全景，让人在网页上就能绕着看。中英俄三语，已上线 Vercel。",
    en: "A rebuilt corporate site for a company making smoking cabins and air-purification hardware. The products are physical — glass enclosures, purifiers — so the site carries 3D model viewing and 360° panoramas that let you walk around them in the browser. Trilingual (zh/en/ru), live on Vercel.",
  },
  domain: { zh: "企业官网 · 工业硬件", en: "Corporate Web · Industrial Hardware" },
  stack: [
    "Next.js 15",
    "React",
    "TypeScript",
    "next-intl",
    "Tailwind CSS",
    "Framer Motion",
    "model-viewer",
    "Photo Sphere Viewer",
    "Leaflet",
    "Vercel",
  ],

  metrics: [
    { value: "3", label: { zh: "语言（中 / 英 / 俄）", en: "Locales" } },
    { value: "14", label: { zh: "旧站 URL 重定向保留", en: "Legacy URLs preserved" } },
    { value: "360°", label: { zh: "全景 + 3D 模型查看", en: "Panorama + 3D viewing" } },
    { value: "已上线", label: { zh: "部署状态", en: "Deployment" } },
  ],

  links: [
    { type: "live", url: "https://runningair-web.vercel.app" },
    {
      type: "repo",
      url: "https://github.com/863370612aigc-dev/runningair-web",
    },
  ],

  frameLabel: "runningair-web.vercel.app",

  media: {
    hero: {
      mp4: "/media/runningair/hero.mp4",
      webm: "/media/runningair/hero.webm",
      poster: "/media/runningair/poster.avif",
    },
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "客户卖的是机场、高铁站里那种玻璃控烟房和商用净化设备。这类产品在照片里看起来都差不多——一个方盒子。而采购方真正在意的是内部结构、尺寸感、和放进他们场地后的样子，这些静态图给不了。",
        en: "The client sells the glass smoking cabins you see in airports and rail stations, plus commercial purification units. In photographs they all look alike — a box. What buyers actually care about is the internal structure, the sense of scale, and how it would sit in their own space. Static images can't convey any of that.",
      },
      approach: {
        zh: "把「摸不到」这件事直接解决掉：接入 3D 模型查看器让人自由旋转，用 360° 全景把已落地的现场搬进浏览器，再用地图标出项目分布。产品页不再是图册，而是可以绕着走的东西。",
        en: "Attack the intangibility directly: a 3D model viewer to rotate the product freely, 360° panoramas that bring installed sites into the browser, and a map of where projects have landed. The product pages stopped being a catalogue and became something you can walk around.",
      },
      result: {
        zh: "已部署上线，中英俄三语。旧站的 14 个 .html 地址全部保留重定向——改版最容易被忽略的伤害是把别人存了多年的链接一次性打死。",
        en: "Deployed and live in three languages. All 14 legacy .html URLs still redirect — the damage most easily overlooked in a redesign is killing every link anyone ever bookmarked.",
      },
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "框架", en: "Framework" },
          items: ["Next.js 15", "React", "TypeScript", "Tailwind CSS"],
        },
        {
          name: { zh: "三维与地理", en: "3D & Geo" },
          items: ["@google/model-viewer", "Photo Sphere Viewer", "Leaflet", "glTF 压缩"],
        },
        {
          name: { zh: "国际化与部署", en: "i18n & Deploy" },
          items: ["next-intl", "中 / 英 / 俄", "Vercel", "sharp 图片优化"],
        },
      ],
    },
  ],
};
