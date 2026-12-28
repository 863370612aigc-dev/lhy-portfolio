"use client";

import { useEffect, useRef } from "react";

import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * 巨型标题逐字入场。全站三处 GSAP set piece 之一。
 *
 * 两个容易翻车的点：
 *
 * 1. 必须等字体加载完再拆分。SplitText 是按当前字形测量位置的，
 *    中文字体分片还没到就拆，测出来的是兜底字体的位置，字体一换
 *    整行会跳。所以先 await document.fonts.ready。
 *
 * 2. 拆分前先把元素设为不可见，拆完再显形。否则首帧会闪一下
 *    未拆分的完整标题。
 */
export function SplitHeading({
  children,
  className = "",
  delay = 0,
  stagger = 0.028,
  as: Tag = "h1",
  trigger = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2";
  /** true 时改为滚动进入视口才播放 */
  trigger?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el, { autoAlpha: 1 });
      return;
    }

    let split: SplitText | null = null;
    let tween: gsap.core.Tween | null = null;
    let cancelled = false;

    void document.fonts.ready.then(() => {
      if (cancelled || !ref.current) return;

      split = new SplitText(el, { type: "chars,words,lines", linesClass: "overflow-hidden" });
      gsap.set(el, { autoAlpha: 1 });

      tween = gsap.from(split.chars, {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        ease: "expo.out",
        stagger,
        delay,
        ...(trigger
          ? {
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                once: true,
              },
            }
          : {}),
      });

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split?.revert();
    };
  }, [delay, stagger, trigger]);

  return (
    <Tag ref={ref} className={className} style={{ visibility: "hidden" }}>
      {children}
    </Tag>
  );
}
