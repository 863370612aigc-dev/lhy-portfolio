"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { ProjectMedia } from "@/components/media/ProjectMedia";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/schema";

/**
 * 作品卡。全站作品的唯一表现形式——首页 Bento 和索引页共用同一个组件，
 * 差异只通过 size 传入，避免两处各写一套后慢慢长歪。
 */
export function ProjectCard({
  project,
  size = "md",
  className = "",
}: {
  project: Project;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const locale = useLocale() as "zh" | "en";
  const tf = useTranslations("formFactor");
  const ts = useTranslations("status");
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group block ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <ProjectMedia
        formFactor={project.formFactor}
        media={project.media}
        label={project.frameLabel}
        alt={project.title[locale]}
        size={size}
        lifted={hovered}
        className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1"
      />

      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-widest text-mute">
          <span className="text-amber">{tf(project.formFactor)}</span>
          <span aria-hidden>·</span>
          <span>{ts(project.status)}</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-medium text-bone transition-colors duration-300 group-hover:text-amber md:text-2xl">
          {project.title[locale]}
        </h3>

        <p className="mt-1.5 max-w-xl text-pretty text-sm leading-relaxed text-ash">
          {project.tagline[locale]}
        </p>

        {project.metrics.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {project.metrics.slice(0, 3).map((m) => (
              <div key={m.label[locale]}>
                <div className="font-display text-lg font-medium text-bone">
                  {m.value}
                </div>
                <div className="text-[11px] text-mute">{m.label[locale]}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
