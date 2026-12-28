import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { pageMetadata } from "@/lib/metadata";
import { ProjectMedia } from "@/components/media/ProjectMedia";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { CaseSections } from "@/components/work/CaseSections";
import { getProject, projects } from "@/content/projects";
import type { LinkType } from "@/content/schema";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const l = locale as "zh" | "en";
  return pageMetadata(locale, `/work/${slug}`, project.title[l], project.summary[l]);
}

const LINK_LABEL: Record<Exclude<LinkType, "none">, string> = {
  live: "linkLive",
  repo: "linkRepo",
  store: "linkStore",
  download: "linkDownload",
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProject(slug);
  if (!project) notFound();

  const l = locale as "zh" | "en";
  const t = await getTranslations("project");
  const tf = await getTranslations("formFactor");
  const ts = await getTranslations("status");

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  const realLinks = project.links.filter((x) => x.type !== "none");
  const noteLinks = project.links.filter((x) => x.type === "none" && x.note);

  return (
    <main className="pb-32 pt-36">
      <article>
        {/* ---------------- 头部 ---------------- */}
        <header className="px-6 md:px-12 lg:px-20">
          <div className="mx-auto max-w-[90rem]">
            <Reveal variant="fade">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-widest text-mute">
                <span className="text-amber">{tf(project.formFactor)}</span>
                <span aria-hidden>·</span>
                <span>{ts(project.status)}</span>
                <span aria-hidden>·</span>
                <span>{project.year}</span>
                <span aria-hidden>·</span>
                <span>{project.domain[l]}</span>
              </div>
            </Reveal>

            <SplitHeading className="mt-6 max-w-5xl font-display text-title font-medium text-balance text-bone">
              {project.title[l]}
            </SplitHeading>

            <Reveal variant="up" delay={0.25}>
              <p className="mt-6 max-w-3xl text-lead text-pretty text-ash">
                {project.summary[l]}
              </p>
            </Reveal>

            {/* 真实链接与「为什么没有链接」的说明分开处理。
                17 个作品里只有 2 个有仓库、1 个有线上地址——
                大多数作品没有链接是常态，所以不渲染灰掉的死按钮，
                而是直接说明原因。 */}
            {realLinks.length > 0 || noteLinks.length > 0 ? (
              <Reveal variant="up" delay={0.35}>
                <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
                  {realLinks.map((link) => (
                    <a
                      key={link.type}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-bone transition-colors duration-300 hover:border-amber hover:text-amber"
                    >
                      {t(LINK_LABEL[link.type as Exclude<LinkType, "none">])}
                      <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  ))}
                  {noteLinks.map((link, i) => (
                    <p key={i} className="text-[13px] text-mute">
                      {link.note![l]}
                    </p>
                  ))}
                </div>
              </Reveal>
            ) : null}
          </div>
        </header>

        {/* ---------------- 主视觉 ---------------- */}
        <section className="mt-16 px-6 md:px-12 lg:mt-24 lg:px-20">
          <div
            className={`mx-auto ${
              project.formFactor === "mini-program" ||
              project.formFactor === "mobile-app"
                ? "max-w-[320px]"
                : "max-w-[80rem]"
            }`}
          >
            <Reveal variant="scale" duration={1}>
              <ProjectMedia
                formFactor={project.formFactor}
                media={project.media}
                label={project.frameLabel}
                alt={project.title[l]}
                size="lg"
              />
            </Reveal>
          </div>
        </section>

        {/* ---------------- 正文 ---------------- */}
        <div className="mt-28 px-6 md:px-12 lg:mt-40 lg:px-20">
          <div className="mx-auto max-w-[76rem]">
            <CaseSections sections={project.sections} locale={l} />

            {/* media.gallery 在这里渲染。画廊图按原始比例显示、不裁切——
                有些图（如 img2threejs 的分区分析网格）是纵向的，
                塞进主视觉外框会被裁掉一半，只有在画廊里才成立。 */}
            {project.media.gallery?.length ? (
              <Reveal variant="up" as="section">
                <div className="mt-24 lg:mt-32">
                  <h2 className="font-mono text-[10px] uppercase tracking-widest text-mute">
                    {t("gallery")}
                  </h2>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    {project.media.gallery.map((item) => (
                      <figure key={item.src}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.src}
                          alt={item.caption[l]}
                          className="w-full rounded-xl border border-line bg-surface"
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption className="mt-3 text-[13px] text-mute">
                          {item.caption[l]}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </Reveal>
            ) : null}

            {project.attribution ? (
              <Reveal variant="up">
                <section className="mt-24 rounded-xl border border-line-soft bg-surface/50 p-6 lg:mt-32">
                  <h2 className="font-mono text-[10px] uppercase tracking-widest text-mute">
                    {t("attribution")}
                  </h2>
                  <p className="mt-3 max-w-3xl text-pretty text-[13px] leading-relaxed text-ash">
                    {project.attribution[l]}
                  </p>
                </section>
              </Reveal>
            ) : null}
          </div>
        </div>

        {/* ---------------- 上下篇 ---------------- */}
        <nav className="mt-32 border-t border-line px-6 pt-10 md:px-12 lg:px-20">
          <div className="mx-auto flex max-w-[90rem] items-start justify-between gap-8">
            <div className="min-w-0">
              {prev ? (
                <Link href={`/work/${prev.slug}`} className="group block">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
                    ← {t("previous")}
                  </span>
                  <span className="mt-2 block truncate font-display text-lg text-bone transition-colors group-hover:text-amber">
                    {prev.title[l]}
                  </span>
                </Link>
              ) : null}
            </div>

            <div className="min-w-0 text-right">
              {next ? (
                <Link href={`/work/${next.slug}`} className="group block">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
                    {t("next")} →
                  </span>
                  <span className="mt-2 block truncate font-display text-lg text-bone transition-colors group-hover:text-amber">
                    {next.title[l]}
                  </span>
                </Link>
              ) : null}
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-[90rem]">
            <Link
              href="/work"
              className="font-mono text-[11px] uppercase tracking-widest text-mute transition-colors hover:text-bone"
            >
              {t("backToWork")}
            </Link>
          </div>
        </nav>
      </article>
    </main>
  );
}
