import { ChromeLabel, FrameShell, TrafficLights } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 工作流外框 —— 晨报流水线 / ComfyUI AIFS。
 *
 * 这两个作品的价值在"数据怎么流"，不在某一屏界面，所以不套设备壳，
 * 而是把流程本身画出来。节点与连线由作品数据提供，动画是沿连线流动
 * 的虚线（stroke-dashoffset），reduced-motion 下由 globals.css 的全局
 * 规则自动压平。
 */

export interface GraphNode {
  id: string;
  label: string;
  /** 0-1 归一化坐标 */
  x: number;
  y: number;
  /** 是否为强调节点（用琥珀色） */
  accent?: boolean;
}

export interface GraphEdge {
  from: string;
  to: string;
}

const W = 800;
const H = 500;
const NODE_W = 116;
const NODE_H = 40;

export function NodeGraphFrame({
  label,
  size = "md",
  lifted = false,
  className = "",
  nodes,
  edges,
}: FrameProps & { nodes: GraphNode[]; edges: GraphEdge[] }) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const px = (n: GraphNode) => ({ x: n.x * W, y: n.y * H });

  return (
    <FrameShell
      size={size}
      lifted={lifted}
      className={className}
      chrome={
        <>
          <TrafficLights size={size} />
          <ChromeLabel size={size} variant="plain">
            <span className="mx-auto block w-full text-center">{label}</span>
          </ChromeLabel>
        </>
      }
    >
      <div className="relative aspect-[16/10] w-full bg-ink">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="size-full"
          role="img"
          aria-label={label ? `${label} 流程图` : "流程图"}
        >
          <defs>
            <pattern
              id="ng-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="var(--color-line-soft)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width={W} height={H} fill="url(#ng-grid)" />

          {/* 连线 */}
          {edges.map((e, i) => {
            const a = byId.get(e.from);
            const b = byId.get(e.to);
            if (!a || !b) return null;
            const p1 = px(a);
            const p2 = px(b);
            const midX = (p1.x + p2.x) / 2;
            const d = `M ${p1.x + NODE_W / 2} ${p1.y} C ${midX} ${p1.y}, ${midX} ${p2.y}, ${p2.x - NODE_W / 2} ${p2.y}`;

            return (
              <g key={`${e.from}-${e.to}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--color-line)"
                  strokeWidth="1.5"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="var(--color-amber)"
                  strokeWidth="1.5"
                  strokeDasharray="6 14"
                  opacity="0.9"
                  style={{
                    animation: `ng-flow 2.4s linear infinite`,
                    animationDelay: `${i * 0.22}s`,
                  }}
                />
              </g>
            );
          })}

          {/* 节点 */}
          {nodes.map((n) => {
            const p = px(n);
            return (
              <g key={n.id} transform={`translate(${p.x} ${p.y})`}>
                <rect
                  x={-NODE_W / 2}
                  y={-NODE_H / 2}
                  width={NODE_W}
                  height={NODE_H}
                  rx="8"
                  fill="var(--color-elevated)"
                  stroke={n.accent ? "var(--color-amber)" : "var(--color-line)"}
                  strokeWidth="1"
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="13"
                  fill={n.accent ? "var(--color-amber)" : "var(--color-ash)"}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>

        <style>{`@keyframes ng-flow { to { stroke-dashoffset: -40; } }`}</style>
      </div>
    </FrameShell>
  );
}
