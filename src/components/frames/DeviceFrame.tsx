import { AndroidFrame } from "./AndroidFrame";
import type { ArchStage } from "./ArchitectureFrame";
import { ArchitectureFrame } from "./ArchitectureFrame";
import { BrowserFrame } from "./BrowserFrame";
import { LiveFrame } from "./LiveFrame";
import { MiniProgramFrame } from "./MiniProgramFrame";
import type { GraphEdge, GraphNode } from "./NodeGraphFrame";
import { NodeGraphFrame } from "./NodeGraphFrame";
import { TerminalFrame } from "./TerminalFrame";
import type { FormFactor, FrameProps } from "./types";

/**
 * 形态 → 外框 的唯一分发点。
 *
 * 下面的 switch 是穷尽的：给 FormFactor 增加成员而忘了在此补一条时，
 * default 分支的 `never` 断言会让 tsc 直接报错。这是把"新增形态必须
 * 同时更新分发器"这条约定升级成编译期强制的手段。
 */

export interface DeviceFrameProps extends FrameProps {
  formFactor: FormFactor;
  /** workflow 形态必需 */
  graph?: { nodes: GraphNode[]; edges: GraphEdge[] };
  /** service 形态必需 */
  stages?: ArchStage[];
  /** explainer 形态必需：自包含 HTML 的路径与封面 */
  live?: { src: string; poster: string; title: string; runLabel?: string };
}

export function DeviceFrame({
  formFactor,
  graph,
  stages,
  live,
  ...rest
}: DeviceFrameProps) {
  switch (formFactor) {
    case "website":
      return <BrowserFrame variant="website" {...rest} />;

    case "web-app":
      return <BrowserFrame variant="web-app" {...rest} />;

    case "extension":
      return <BrowserFrame variant="extension" {...rest} />;

    case "desktop-tool":
      return <BrowserFrame variant="desktop-tool" {...rest} />;

    case "mini-program":
      return <MiniProgramFrame {...rest} />;

    case "mobile-app":
      return <AndroidFrame {...rest} />;

    case "cli":
      return <TerminalFrame {...rest} />;

    case "workflow":
      // 无图数据时退化为工作台外框，而不是渲染一个空图
      return graph ? (
        <NodeGraphFrame nodes={graph.nodes} edges={graph.edges} {...rest} />
      ) : (
        <BrowserFrame variant="web-app" {...rest} />
      );

    case "service":
      return stages ? (
        <ArchitectureFrame stages={stages} {...rest} />
      ) : (
        <BrowserFrame variant="web-app" {...rest} />
      );

    case "explainer":
      // 没有 live 数据就退化成普通网页外框，而不是渲染一个跑不起来的运行按钮
      return live ? (
        <LiveFrame
          src={live.src}
          poster={live.poster}
          title={live.title}
          runLabel={live.runLabel}
          {...rest}
        />
      ) : (
        <BrowserFrame variant="website" {...rest} />
      );

    default: {
      const exhaustive: never = formFactor;
      throw new Error(`未处理的形态：${String(exhaustive)}`);
    }
  }
}
