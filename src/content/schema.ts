import type { ArchStage } from "@/components/frames/ArchitectureFrame";
import type { GraphEdge, GraphNode } from "@/components/frames/NodeGraphFrame";
import { FORM_FACTORS, type FormFactor } from "@/components/frames/types";

/**
 * 作品内容模型。
 *
 * 刻意不用 MDX：17 个案例 × 2 语言，如果正文是自由 Markdown，
 * 17 个案例页会长成 17 个样子——那恰好是本站最要避免的"杂"。
 * 改用受限的 block 联合类型，在类型层面强制版式一致。
 * 想要新版式，就在 CaseSection 里加一种 kind，而不是在正文里自由发挥。
 */

export interface Localized {
  zh: string;
  en: string;
}

export type ProjectStatus = "shipped" | "in-progress" | "archived";

export type LinkType = "live" | "repo" | "store" | "download" | "none";

export interface ProjectLink {
  type: LinkType;
  url?: string;
  /** 无公开链接时的说明，如"未开源""仅内部部署" */
  note?: Localized;
}

export interface Metric {
  /** 只放能从 README / 仓库里核实到的真实数字 */
  value: string;
  label: Localized;
}

export type CaseSection =
  | { kind: "prose"; heading: Localized; body: Localized[] }
  | { kind: "media"; items: { src: string; caption: Localized }[] }
  | { kind: "metrics"; items: Metric[] }
  | {
      kind: "challenge";
      problem: Localized;
      approach: Localized;
      result: Localized;
    }
  | { kind: "stack"; groups: { name: Localized; items: string[] }[] };

export interface ProjectMediaSpec {
  hero: { mp4?: string; webm?: string; poster: string };
  graph?: { nodes: GraphNode[]; edges: GraphEdge[] };
  stages?: ArchStage[];
  /**
   * explainer 形态用：自包含 HTML 作品的入口。
   * 文件放在 public/live/<slug>/ 下，src 写 /live/<slug>/index.html。
   */
  live?: { src: string; poster: string; title: string; runLabel?: string };
  gallery?: { src: string; caption: Localized }[];
}

export interface Project {
  slug: string;
  formFactor: FormFactor;
  status: ProjectStatus;
  year: number;
  /** 是否进首页 Bento */
  featured: boolean;
  /** 排序权重，小的在前 */
  order: number;

  title: Localized;
  /** 一句话，作品卡上显示 */
  tagline: Localized;
  /** 2-3 句，索引页显示 */
  summary: Localized;
  /** 行业领域，用于筛选 */
  domain: Localized;
  /** 技术标签，用于筛选 */
  stack: string[];

  metrics: Metric[];
  links: ProjectLink[];

  /** 第三方素材 / 上游项目署名。用了别人的东西就必须填。 */
  attribution?: Localized;

  /** 外框顶部装饰栏里显示的文本 */
  frameLabel?: string;

  media: ProjectMediaSpec;
  sections: CaseSection[];
}

/* ==========================================================================
   运行时校验
   构建期跑一次。字段漏填、slug 重复、形态非法都直接让构建失败，
   而不是等到线上才发现某个作品卡是空的。
   ========================================================================== */

function assertLocalized(value: unknown, path: string): asserts value is Localized {
  if (
    !value ||
    typeof value !== "object" ||
    typeof (value as Localized).zh !== "string" ||
    typeof (value as Localized).en !== "string"
  ) {
    throw new Error(`[content] ${path} 必须是 {zh, en} 且两者都为字符串`);
  }
}

export interface ValidationReport {
  slug: string;
  /** 英文文案是否已填（Phase 3 阶段允许为空，Phase 9 补全） */
  englishComplete: boolean;
  metricCount: number;
  sectionCount: number;
  hasVideo: boolean;
  hasRealPoster: boolean;
  /**
   * 形态本身就是自绘图（工作流的节点图、后端服务的架构图）。
   * 这类作品既不需要录屏，也不需要 poster——外框渲染的是图不是画面。
   */
  isDiagram: boolean;
  /** 仍需补录屏：不是自绘图，且尚无视频。 */
  needsVideo: boolean;
  /** 仍需真实主视觉：不是自绘图，且 poster 还是占位图。 */
  needsPoster: boolean;
}

export function validateProjects(projects: Project[]): ValidationReport[] {
  const seen = new Set<string>();
  const reports: ValidationReport[] = [];

  for (const p of projects) {
    const at = `project "${p.slug}"`;

    if (!p.slug || !/^[a-z0-9-]+$/.test(p.slug)) {
      throw new Error(`[content] ${at} 的 slug 必须是小写字母数字和连字符`);
    }
    if (seen.has(p.slug)) {
      throw new Error(`[content] slug 重复：${p.slug}`);
    }
    seen.add(p.slug);

    if (!FORM_FACTORS.includes(p.formFactor)) {
      throw new Error(`[content] ${at} 的形态非法：${p.formFactor}`);
    }

    assertLocalized(p.title, `${at}.title`);
    assertLocalized(p.tagline, `${at}.tagline`);
    assertLocalized(p.summary, `${at}.summary`);
    assertLocalized(p.domain, `${at}.domain`);

    if (p.stack.length === 0) {
      throw new Error(`[content] ${at} 至少要有一个技术标签`);
    }
    if (p.metrics.length === 0) {
      throw new Error(`[content] ${at} 至少要有一条 metric`);
    }
    if (!p.media.hero.poster) {
      throw new Error(`[content] ${at} 必须有 poster——没有主视觉的作品卡是空的`);
    }

    // 形态与素材的一致性：工作流/后端服务必须提供图数据，否则会静默退化成
    // 一个空的浏览器框，看起来像 bug 而不是设计
    if (p.formFactor === "workflow" && !p.media.graph) {
      throw new Error(`[content] ${at} 是 workflow 形态，必须提供 media.graph`);
    }
    if (p.formFactor === "service" && !p.media.stages) {
      throw new Error(`[content] ${at} 是 service 形态，必须提供 media.stages`);
    }
    if (p.formFactor === "explainer" && !p.media.live) {
      throw new Error(
        `[content] ${at} 是 explainer 形态，必须提供 media.live（自包含 HTML 的路径）`,
      );
    }
    if (p.media.live && !p.media.live.src.startsWith("/live/")) {
      throw new Error(
        `[content] ${at} 的 media.live.src 应指向 /live/<slug>/…，当前是 ${p.media.live.src}`,
      );
    }

    for (const link of p.links) {
      if (link.type !== "none" && !link.url) {
        throw new Error(`[content] ${at} 的 ${link.type} 链接缺 url`);
      }
    }

    const isDiagram =
      (p.formFactor === "workflow" && Boolean(p.media.graph)) ||
      (p.formFactor === "service" && Boolean(p.media.stages));
    const hasVideo = Boolean(p.media.hero.mp4 || p.media.hero.webm);
    const hasRealPoster = !p.media.hero.poster.includes("/placeholder/");

    reports.push({
      slug: p.slug,
      englishComplete:
        p.title.en.length > 0 &&
        p.tagline.en.length > 0 &&
        p.summary.en.length > 0,
      metricCount: p.metrics.length,
      sectionCount: p.sections.length,
      hasVideo,
      hasRealPoster,
      isDiagram,
      needsVideo: !isDiagram && !hasVideo,
      needsPoster: !isDiagram && !hasRealPoster,
    });
  }

  return reports;
}
