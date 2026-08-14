"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/use-reduced-motion";

/**
 * Lenis 平滑滚动 + GSAP ScrollTrigger 对接。
 *
 * 对接方式说明：Lenis 作用于 window（而非自定义滚动容器）时，
 * 正确做法是把 lenis.raf 挂到 gsap.ticker 上并在 lenis 的 scroll
 * 事件里调用 ScrollTrigger.update()。`ScrollTrigger.scrollerProxy`
 * 只在 Lenis 包裹自定义容器时才需要——这里用不上，用了反而会
 * 让触发点算错。
 *
 * lagSmoothing(0) 是必需的：否则页面卡顿时 GSAP 会跳过时间片，
 * 导致 Lenis 与 ScrollTrigger 的位置读数漂移。
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
