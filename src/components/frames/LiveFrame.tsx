"use client";

import { useState } from "react";

import { ChromeLabel, FrameShell, TrafficLights } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 可交互科普页外框 —— 自包含 HTML 作品。
 *
 * 这是全站唯一"作品真的在跑"的形态。其他形态只能录屏，因为扩展、
 * 小程序、原生 App 没法嵌进网页；而自包含 HTML 本来就是网页，
 * 放进 iframe 就是原件本身，不是它的录像。
 *
 * 关键约束：iframe 很重，17 个作品同页时绝不能全部预加载。
 * 所以默认只显示 poster + 一个"运行"按钮，点击后才挂载 iframe。
 * 这既省带宽，也让"这个能玩"变成一个明确的邀请动作。
 */
export function LiveFrame({
  label,
  size = "md",
  lifted = false,
  className = "",
  src,
  poster,
  title,
  runLabel = "运行",
}: FrameProps & {
  /** 自包含 HTML 的路径，如 /live/<slug>/index.html */
  src: string;
  poster: string;
  title: string;
  runLabel?: string;
}) {
  const [running, setRunning] = useState(false);

  return (
    <FrameShell
      size={size}
      lifted={lifted}
      className={className}
      chrome={
        <>
          <TrafficLights size={size} />
          <ChromeLabel size={size}>{label ?? title}</ChromeLabel>
          {running ? (
            <button
              type="button"
              onClick={() => setRunning(false)}
              className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] text-mute transition-colors hover:text-bone"
            >
              ✕
            </button>
          ) : null}
        </>
      }
    >
      <div className="relative aspect-[16/10] w-full bg-ink">
        {running ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            // 内容是本人作品、同源托管，因此允许脚本与同源访问，
            // 否则 localStorage / Canvas 之类会直接抛错。
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={poster}
              alt={title}
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <button
              type="button"
              onClick={() => setRunning(true)}
              className="group absolute inset-0 flex items-center justify-center bg-ink/45 backdrop-blur-[1px] transition-colors duration-300 hover:bg-ink/25"
            >
              <span className="flex items-center gap-2.5 rounded-full border border-amber/40 bg-ink/80 px-5 py-2.5 text-sm text-amber transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105">
                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" aria-hidden>
                  <path d="M1 1.5v10l9-5-9-5Z" fill="currentColor" />
                </svg>
                {runLabel}
              </span>
            </button>
          </>
        )}
      </div>
    </FrameShell>
  );
}
