"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import type { Project } from "@/content/schema";

import type { Facets } from "./WorkFilters";
import { WorkFilters } from "./WorkFilters";
import { WorkGrid } from "./WorkGrid";

/**
 * 作品浏览器：筛选 + 结果网格。
 *
 * 筛选放在客户端而不是读服务端 searchParams，是为了让 /work 保持静态。
 * 整站全静态有三个好处：Vercel 的构建产物里不再需要为这条路由生成
 * lambda（Next 16.3 + Vercel builder 在 [locale] 段下混排静态/动态路由时
 * 会出现路由与 lambda 对不上的打包失败）、首屏更快、以及站点可以搬到
 * 任何静态托管上。
 *
 * 筛选状态仍然存在 URL 里，所以「筛完的结果可以复制链接发给别人」
 * 这个能力没有丢。
 */
export function WorkBrowser({
  projects,
  facets,
  total,
}: {
  projects: Project[];
  facets: Facets;
  total: number;
}) {
  const params = useSearchParams();

  const form = params.get("form");
  const domain = params.get("domain");
  const stack = params.get("stack");

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (!form || p.formFactor === form) &&
          (!domain || p.domain.zh === domain) &&
          (!stack || p.stack.includes(stack)),
      ),
    [projects, form, domain, stack],
  );

  return (
    <>
      <div className="mt-14 border-y border-line-soft py-8">
        <WorkFilters facets={facets} />
      </div>

      <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-mute">
        {filtered.length} / {total}
      </p>

      <div className="mt-12">
        <WorkGrid projects={filtered} />
      </div>
    </>
  );
}
