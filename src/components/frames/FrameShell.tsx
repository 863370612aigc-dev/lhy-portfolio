import type { ReactNode } from "react";

import type { FrameSize } from "./types";

/**
 * 所有设备外框的共同外壳。
 *
 * 这是"七种外框看起来是同一套设计语言"的物质保证：边框、圆角、投影、
 * 内层裁切全部由此单点提供。各形态组件只负责自己的顶部装饰（地址栏 /
 * 刘海 / 微信胶囊 / 提示符）和轮廓比例，绝不自己写 border/shadow/radius。
 *
 * 若某个外框绕过 FrameShell 自己画边框，家族相似性就破了——这是本
 * 系统唯一不能妥协的约束。
 */

const SIZE_CHROME: Record<FrameSize, string> = {
  sm: "h-7",
  md: "h-8",
  lg: "h-9",
};

const SIZE_DOT: Record<FrameSize, string> = {
  sm: "size-[6px]",
  md: "size-2",
  lg: "size-2.5",
};

const SIZE_LABEL: Record<FrameSize, string> = {
  sm: "text-[10px]",
  md: "text-[11px]",
  lg: "text-xs",
};

export function FrameShell({
  children,
  chrome,
  size = "md",
  lifted = false,
  radius = "var(--radius-frame)",
  className = "",
  bezel = false,
}: {
  children: ReactNode;
  /** 顶部装饰栏内容。传 null 表示无装饰栏（如手机外框）。 */
  chrome?: ReactNode;
  size?: FrameSize;
  lifted?: boolean;
  radius?: string;
  className?: string;
  /** 手机类外框：用更厚的机身边框而非 1px 描边 */
  bezel?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-surface transition-shadow duration-500 ease-[var(--ease-out-expo)] ${className}`}
      style={{
        borderRadius: radius,
        border: bezel
          ? `8px solid var(--frame-bezel)`
          : `var(--frame-border-width) solid var(--frame-border-color)`,
        boxShadow: lifted
          ? "var(--frame-shadow-lifted)"
          : "var(--frame-shadow)",
      }}
    >
      {chrome ? (
        <div
          className={`flex shrink-0 items-center gap-2 border-b border-line-soft px-3 ${SIZE_CHROME[size]}`}
          style={{ background: "var(--frame-chrome-bg)" }}
        >
          {chrome}
        </div>
      ) : null}

      <div className="relative isolate">{children}</div>
    </div>
  );
}

/** 三个交通灯圆点。浏览器/终端/应用窗口共用，是家族相似性最直观的信号。 */
export function TrafficLights({ size = "md" }: { size?: FrameSize }) {
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <span className={`${SIZE_DOT[size]} rounded-full bg-[#3a3a42]`} />
      <span className={`${SIZE_DOT[size]} rounded-full bg-[#33333b]`} />
      <span className={`${SIZE_DOT[size]} rounded-full bg-[#2d2d34]`} />
    </div>
  );
}

/** 装饰栏里的单行文本（网址 / 应用名 / 提示符）。 */
export function ChromeLabel({
  children,
  size = "md",
  variant = "pill",
}: {
  children: ReactNode;
  size?: FrameSize;
  variant?: "pill" | "plain";
}) {
  if (variant === "plain") {
    return (
      <span
        className={`truncate font-mono text-mute ${SIZE_LABEL[size]}`}
        title={typeof children === "string" ? children : undefined}
      >
        {children}
      </span>
    );
  }

  return (
    <span
      className={`min-w-0 flex-1 truncate rounded-full bg-ink/60 px-2.5 py-0.5 text-center font-mono text-mute ${SIZE_LABEL[size]}`}
      title={typeof children === "string" ? children : undefined}
    >
      {children}
    </span>
  );
}
