"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

import type { FormFactor } from "@/components/frames/types";
import type { Project } from "@/content/schema";

import { ProjectCard } from "./ProjectCard";

const TALL: FormFactor[] = ["mini-program", "mobile-app"];

/**
 * 筛选结果网格。用 Motion 的 layout 动画做重排。
 *
 * 注意 layout 动画对 reduced-motion 的处理：直接关掉 layout 而不是
 * 缩短时长——布局位移本身就是要避免的那类运动。
 */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations("work");
  const reduced = useReducedMotion();

  if (projects.length === 0) {
    return (
      <p className="py-24 text-center text-lead text-mute">{t("empty")}</p>
    );
  }

  return (
    <motion.div
      layout={!reduced}
      className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-24"
    >
      <AnimatePresence mode="popLayout">
        {projects.map((p) => (
          <motion.div
            key={p.slug}
            layout={!reduced}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: reduced ? 0.15 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard
              project={p}
              size="md"
              className={
                TALL.includes(p.formFactor) ? "mx-auto w-full max-w-[248px]" : ""
              }
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
