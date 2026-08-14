"use client";

import { useEffect, useId, useRef, useState } from "react";

import { useReducedMotion } from "@/lib/use-reduced-motion";

import { useVideoOrchestrator } from "./VideoOrchestrator";

/**
 * 静音循环视频，带三层节流：
 *
 *  1. preload="none" + 只有靠近视口时才写入 <source>，
 *     所以首屏之外的视频连一个字节都不会下载；
 *  2. 是否播放由 VideoOrchestrator 全站仲裁，不自作主张；
 *  3. reduced-motion 下彻底不加载视频，只显示 poster。
 *
 * poster 始终存在，因此任何一层没生效时的退化结果都是"一张静图"，
 * 而不是空白。
 */
export function LazyVideo({
  mp4,
  webm,
  poster,
  alt,
  className = "",
}: {
  mp4?: string;
  webm?: string;
  poster: string;
  alt: string;
  className?: string;
}) {
  const id = useId();
  const ref = useRef<HTMLVideoElement>(null);
  const orchestrator = useVideoOrchestrator();
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);
  // armed 用 ref 而不是直接读 state：它若进依赖数组，翻转时会销毁并重建
  // observer，重建的空档里还会把自己从播放仲裁表里 drop 掉，造成一次
  // 无谓的播放中断。
  const armedRef = useRef(false);

  const hasVideo = Boolean(mp4 || webm);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasVideo || reduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 提前挂载 source：进入 200px 预备区就开始加载
        if (entry.isIntersecting && !armedRef.current) {
          armedRef.current = true;
          setArmed(true);
        }

        const rect = entry.intersectionRect;
        const area = entry.isIntersecting ? rect.width * rect.height : 0;
        orchestrator?.report(id, el, area);
      },
      {
        // 多档阈值让面积上报足够平滑，仲裁才不会在两个视频间抖动
        threshold: [0, 0.15, 0.3, 0.5, 0.7, 0.9, 1],
        rootMargin: "200px 0px",
      },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      orchestrator?.drop(id);
    };
  }, [id, orchestrator, hasVideo, reduced]);

  if (!hasVideo || reduced) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt={alt}
        className={`size-full object-cover ${className}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={ref}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      disablePictureInPicture
      aria-label={alt}
      className={`size-full object-cover ${className}`}
    >
      {armed && webm ? <source src={webm} type="video/webm" /> : null}
      {armed && mp4 ? <source src={mp4} type="video/mp4" /> : null}
    </video>
  );
}
