"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * 全站唯一的入场动画 primitive。
 *
 * 纪律：业务组件里禁止零散写 motion 动画——17 个作品 × 多个区块，
 * 一旦各写各的，时长与缓动就会漂移，整站会显得"杂"。要新的入场
 * 效果就在这里加一个 variant，而不是在调用处自定义。
 */

type RevealVariant = "up" | "fade" | "scale" | "blur";

const VARIANTS: Record<
  RevealVariant,
  { hidden: Record<string, number | string>; shown: Record<string, number | string> }
> = {
  up: {
    hidden: { opacity: 0, y: 44 },
    shown: { opacity: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    shown: { opacity: 1 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.965 },
    shown: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, y: 28, filter: "blur(12px)" },
    shown: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
};

// 与 globals.css 的 --ease-out-expo 保持一致
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 0.8,
  once = true,
  className,
  as = "div",
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "article";
}) {
  const reduced = useReducedMotion();
  const spec = VARIANTS[variant];

  const Component = motion[as];

  return (
    <Component
      className={className}
      // 减弱动态效果时压平为纯淡入：不做位移、缩放、模糊
      initial={reduced ? { opacity: 0 } : spec.hidden}
      whileInView={reduced ? { opacity: 1 } : spec.shown}
      viewport={{ once, margin: "-80px" }}
      transition={{
        duration: reduced ? 0.2 : duration,
        delay: reduced ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
    >
      {children}
    </Component>
  );
}
