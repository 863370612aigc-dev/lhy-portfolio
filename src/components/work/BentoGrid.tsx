import type { FormFactor } from "@/components/frames/types";
import type { Project } from "@/content/schema";

import { ProjectCard } from "./ProjectCard";

/**
 * 不等格网格。
 *
 * 真实难题：手机形态是 9:19.5（竖长），宽屏形态是 16:10（横宽），
 * 高度差近三倍。直接丢进等宽网格，手机卡会把整行撑得极高，
 * 旁边的宽屏卡上下留出大片空白——这正是"看起来杂乱"的来源。
 *
 * 解法：按形态给列宽，竖长形态占窄列并在列内限宽居中，
 * 让两类卡片的**视觉高度**接近，而不是让它们的宽度相等。
 */

const TALL: FormFactor[] = ["mini-program", "mobile-app"];

/** 宽屏卡的列宽循环。8-4 / 6-6 交替，避免整页节奏单调。 */
const WIDE_CYCLE = [8, 4, 6, 6, 8, 4];

function spans(projects: Project[]): number[] {
  const out: number[] = [];
  let wideIndex = 0;

  for (const p of projects) {
    if (TALL.includes(p.formFactor)) {
      out.push(4);
    } else {
      out.push(WIDE_CYCLE[wideIndex % WIDE_CYCLE.length]);
      wideIndex += 1;
    }
  }
  return out;
}

const SPAN_CLASS: Record<number, string> = {
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
};

export function BentoGrid({ projects }: { projects: Project[] }) {
  const cols = spans(projects);

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
      {projects.map((p, i) => {
        const tall = TALL.includes(p.formFactor);
        return (
          <div
            key={p.slug}
            className={`${SPAN_CLASS[cols[i]]} ${tall ? "sm:col-span-1" : "sm:col-span-2"}`}
          >
            <ProjectCard
              project={p}
              size={cols[i] >= 8 ? "lg" : "md"}
              // 竖长卡在自己的列里限宽居中，否则会顶到天上去
              className={tall ? "mx-auto w-full max-w-[248px]" : ""}
            />
          </div>
        );
      })}
    </div>
  );
}
