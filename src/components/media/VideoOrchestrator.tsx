"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";

/**
 * 全站视频播放仲裁器。
 *
 * 问题：作品索引页会同时挂 17 个作品卡。若每个视频各自
 * IntersectionObserver 自播，快速滚动时会同时拉十几条视频流，
 * 带宽和解码都会炸，页面直接掉帧。
 *
 * 规则：任意时刻全站最多只有一个视频在播 —— 视口内"可见面积最大"
 * 的那个。其余一律 pause() 停在 poster 帧。
 *
 * 实现要点：各 LazyVideo 上报自己的可见面积，仲裁在 rAF 里合并结算，
 * 避免多个 observer 回调在同一帧内反复触发 play/pause 抖动。
 */

interface Ctx {
  report: (id: string, el: HTMLVideoElement, area: number) => void;
  drop: (id: string) => void;
}

const VideoCtx = createContext<Ctx | null>(null);

export function VideoOrchestrator({ children }: { children: React.ReactNode }) {
  const entries = useRef(new Map<string, { el: HTMLVideoElement; area: number }>());
  const frame = useRef<number | null>(null);

  const settle = useCallback(() => {
    if (frame.current !== null) return;

    frame.current = requestAnimationFrame(() => {
      frame.current = null;

      let winner: string | null = null;
      let best = 0;

      entries.current.forEach((entry, id) => {
        if (entry.area > best) {
          best = entry.area;
          winner = id;
        }
      });

      entries.current.forEach((entry, id) => {
        const shouldPlay = id === winner && best > 0;

        if (shouldPlay) {
          if (entry.el.paused) {
            // 自动播放被拒绝是正常情况（如省电模式），静默退回 poster
            void entry.el.play().catch(() => undefined);
          }
        } else if (!entry.el.paused) {
          entry.el.pause();
        }
      });
    });
  }, []);

  const report = useCallback(
    (id: string, el: HTMLVideoElement, area: number) => {
      entries.current.set(id, { el, area });
      settle();
    },
    [settle],
  );

  const drop = useCallback(
    (id: string) => {
      entries.current.delete(id);
      settle();
    },
    [settle],
  );

  useEffect(() => {
    const map = entries.current;
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      map.clear();
    };
  }, []);

  const value = useMemo(() => ({ report, drop }), [report, drop]);

  return <VideoCtx.Provider value={value}>{children}</VideoCtx.Provider>;
}

/** 无 Provider 时返回 null，LazyVideo 会退化为"永不自动播放"。 */
export function useVideoOrchestrator(): Ctx | null {
  return useContext(VideoCtx);
}
