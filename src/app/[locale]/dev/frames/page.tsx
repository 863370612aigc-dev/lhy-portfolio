import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { DeviceFrame } from "@/components/frames/DeviceFrame";
import type { FormFactor } from "@/components/frames/types";

/**
 * 外框校准页（仅开发用）。
 *
 * 存在的唯一目的：把七种外框并排放在一起，用肉眼确认它们看起来
 * 是"同一套设计语言的不同变体"。这是 Phase 2 唯一真正的验收标准，
 * 没法用测试断言，只能看。
 *
 * 上线前应删除本目录，或在 proxy 里挡掉。此处先加 noindex 兜底。
 */
export const metadata: Metadata = {
  title: "外框校准",
  robots: { index: false, follow: false },
};

const FILL =
  "absolute inset-0 bg-[linear-gradient(135deg,#1a1a20_0%,#101014_45%,#191921_100%)]";

function Swatch({ text }: { text: string }) {
  return (
    <div className={FILL}>
      <div className="flex size-full items-center justify-center">
        <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
          {text}
        </span>
      </div>
    </div>
  );
}

const SPECS: {
  formFactor: FormFactor;
  title: string;
  label: string;
  project: string;
  narrow?: boolean;
}[] = [
  {
    formFactor: "extension",
    title: "浏览器扩展",
    label: "",
    project: "Mira · 墨卷 PDF · 豆包 ×2",
  },
  {
    formFactor: "website",
    title: "官网",
    label: "runningair.com.cn",
    project: "RunningAir 企业官网",
  },
  {
    formFactor: "web-app",
    title: "工作台",
    label: "灵枢 AETHER",
    project: "灵枢 · 导演台 · img2threejs · rsa-platform",
  },
  {
    formFactor: "desktop-tool",
    title: "本地工具",
    label: "瑞什安本地大脑",
    project: "本地大脑 · 霍尼韦尔报价",
  },
  {
    formFactor: "cli",
    title: "命令行",
    label: "pytest",
    project: "江苏烟草投标守卫",
  },
  {
    formFactor: "mini-program",
    title: "微信小程序",
    label: "Lumina 星河",
    project: "lumina",
    narrow: true,
  },
  {
    formFactor: "mobile-app",
    title: "安卓应用",
    label: "SonaKey",
    project: "SonaKey 语音输入法",
    narrow: true,
  },
];

const GRAPH = {
  nodes: [
    { id: "src", label: "多源抓取", x: 0.13, y: 0.24 },
    { id: "score", label: "相关性打分", x: 0.4, y: 0.24 },
    { id: "quote", label: "行情数据", x: 0.13, y: 0.72 },
    { id: "merge", label: "板块归并", x: 0.4, y: 0.72 },
    { id: "render", label: "Jinja 渲染", x: 0.67, y: 0.48, accent: true },
    { id: "mail", label: "06:00 发信", x: 0.89, y: 0.48, accent: true },
  ],
  edges: [
    { from: "src", to: "score" },
    { from: "quote", to: "merge" },
    { from: "score", to: "render" },
    { from: "merge", to: "render" },
    { from: "render", to: "mail" },
  ],
};

const STAGES = [
  {
    label: "文本 → 4 张图",
    detail: "先用低成本图像模型出 4 张概念图，让用户先把画面定下来。",
    note: "≈0.75 元 / ~10s",
    accent: true,
  },
  {
    label: "选图",
    detail: "用户挑中一张。废片在这一步被拦住，而不是在视频那一步。",
  },
  {
    label: "图 → 视频",
    detail: "只有选中的那张进入 MiniMax H3 图生视频，成本可控。",
    note: "异步队列",
    accent: true,
  },
];

export default async function FramesPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">
      <header className="mx-auto mb-16 max-w-[90rem]">
        <p className="font-mono text-eyebrow uppercase text-amber">
          Phase 2 · 外框校准
        </p>
        <h1 className="mt-4 font-display text-title font-medium text-bone">
          九种形态，一套设计语言
        </h1>
        <p className="mt-4 max-w-3xl text-lead text-ash">
          验收标准：下面每一个外框都必须看起来像同一个家族的成员——
          同样的圆角比例、同样的 1px 描边、同样的投影层次。
          差异只应出现在轮廓与顶部装饰上。
        </p>
      </header>

      <div className="mx-auto grid max-w-[90rem] grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
        {SPECS.map((spec) => (
          <section key={spec.formFactor} className={spec.narrow ? "mx-auto w-full max-w-[260px]" : ""}>
            <DeviceFrame
              formFactor={spec.formFactor}
              label={spec.label}
              size="md"
            >
              <Swatch text={spec.formFactor} />
            </DeviceFrame>
            <h2 className="mt-4 text-sm font-medium text-bone">{spec.title}</h2>
            <p className="mt-1 text-xs text-mute">{spec.project}</p>
          </section>
        ))}

        <section>
          <DeviceFrame
            formFactor="explainer"
            label="测试科普页"
            live={{
              src: "/live/test-explainer/index.html",
              poster: "/media/placeholder/test-explainer.svg",
              title: "测试科普页",
            }}
            size="md"
          />
          <h2 className="mt-4 text-sm font-medium text-bone">可交互科普页</h2>
          <p className="mt-1 text-xs text-mute">
            自包含 HTML —— 全站唯一真的在跑的形态，不是录屏
          </p>
        </section>

        <section className="md:col-span-2 xl:col-span-2">
          <DeviceFrame
            formFactor="workflow"
            label="AI 晨报流水线"
            graph={GRAPH}
            size="md"
          />
          <h2 className="mt-4 text-sm font-medium text-bone">工作流</h2>
          <p className="mt-1 text-xs text-mute">
            AI 晨报 · ComfyUI AIFS —— 无界面可拍，画流程本身
          </p>
        </section>

        <section className="md:col-span-2 xl:col-span-3">
          <DeviceFrame
            formFactor="service"
            label="FrameVerse AI · 两步漏斗"
            stages={STAGES}
            size="md"
          />
          <h2 className="mt-4 text-sm font-medium text-bone">后端服务</h2>
          <p className="mt-1 text-xs text-mute">
            Ruishian FrameVerse AI —— 前端待建，套设备壳等于撒谎，改画真实存在的架构
          </p>
        </section>
      </div>
    </main>
  );
}
