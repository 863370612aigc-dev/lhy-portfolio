import type { FormFactor } from "@/components/frames/types";

import { type Project, validateProjects } from "../schema";
import { aether } from "./aether";
import { baQuote } from "./ba-quote";
import { comfyuiAifs } from "./comfyui-aifs";
import { directorStudio } from "./director-studio";
import { doubaoCopy } from "./doubao-copy";
import { doubaoWord } from "./doubao-word";
import { frameverse } from "./frameverse";
import { img2threejs } from "./img2threejs";
import { localBrain } from "./local-brain";
import { lumina } from "./lumina";
import { mira } from "./mira";
import { mojuanPdf } from "./mojuan-pdf";
import { morningBrief } from "./morning-brief";
import { rsaPlatform } from "./rsa-platform";
import { runningair } from "./runningair";
import { sonakey } from "./sonakey";
import { tenderbot } from "./tenderbot";

/** 全部作品，按 order 升序。 */
export const projects: Project[] = [
  aether,
  lumina,
  mira,
  sonakey,
  mojuanPdf,
  runningair,
  rsaPlatform,
  doubaoWord,
  directorStudio,
  tenderbot,
  doubaoCopy,
  img2threejs,
  morningBrief,
  comfyuiAifs,
  frameverse,
  localBrain,
  baQuote,
].sort((a, b) => a.order - b.order);

/**
 * 模块加载即校验。任何页面 import 作品数据都会触发，
 * 所以字段漏填、slug 重复、形态与素材不匹配都会直接让构建失败——
 * 而不是等到线上才发现某张作品卡是空的。
 */
export const contentReport = validateProjects(projects);

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

/** 索引页筛选用的分面。只列出实际有作品的取值。 */
export function facets() {
  const forms = new Map<FormFactor, number>();
  const domains = new Map<string, number>();
  const stacks = new Map<string, number>();

  for (const p of projects) {
    forms.set(p.formFactor, (forms.get(p.formFactor) ?? 0) + 1);
    domains.set(p.domain.zh, (domains.get(p.domain.zh) ?? 0) + 1);
    for (const s of p.stack) stacks.set(s, (stacks.get(s) ?? 0) + 1);
  }

  return {
    forms: [...forms.entries()].sort((a, b) => b[1] - a[1]),
    domains: [...domains.entries()].sort((a, b) => b[1] - a[1]),
    // 技术标签太多，只保留出现两次以上的，否则筛选器会变成一面墙
    stacks: [...stacks.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]),
  };
}
