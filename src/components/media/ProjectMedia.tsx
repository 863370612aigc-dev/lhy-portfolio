import type { ArchStage } from "@/components/frames/ArchitectureFrame";
import { DeviceFrame } from "@/components/frames/DeviceFrame";
import type { GraphEdge, GraphNode } from "@/components/frames/NodeGraphFrame";
import type { FormFactor, FrameSize } from "@/components/frames/types";

import { LazyVideo } from "./LazyVideo";

/**
 * 多态主视觉渲染器 —— 作品卡与案例页 hero 的唯一入口。
 *
 * 调用方只给"形态 + 素材"，外框选择、播放行为、退化路径全在这里决定。
 * 页面代码里不应出现任何 <BrowserFrame> / <video> 的直接使用。
 */

export interface ProjectMediaData {
  hero: { mp4?: string; webm?: string; poster: string };
  /** workflow 形态用 */
  graph?: { nodes: GraphNode[]; edges: GraphEdge[] };
  /** service 形态用 */
  stages?: ArchStage[];
  /** explainer 形态用 */
  live?: { src: string; poster: string; title: string; runLabel?: string };
}

export function ProjectMedia({
  formFactor,
  media,
  label,
  alt,
  size = "md",
  lifted = false,
  className = "",
}: {
  formFactor: FormFactor;
  media: ProjectMediaData;
  label?: string;
  alt: string;
  size?: FrameSize;
  lifted?: boolean;
  className?: string;
}) {
  // 这几类外框自带内容：workflow/service 画的是图本身，
  // explainer 里跑的是作品原件。都不需要往里塞视频。
  const selfContained =
    (formFactor === "workflow" && media.graph) ||
    (formFactor === "service" && media.stages) ||
    (formFactor === "explainer" && media.live);

  return (
    <DeviceFrame
      formFactor={formFactor}
      graph={media.graph}
      stages={media.stages}
      live={media.live}
      label={label}
      size={size}
      lifted={lifted}
      className={className}
    >
      {selfContained ? null : (
        <LazyVideo
          mp4={media.hero.mp4}
          webm={media.hero.webm}
          poster={media.hero.poster}
          alt={alt}
          className="absolute inset-0"
        />
      )}
    </DeviceFrame>
  );
}
