import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { pageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { WorkBrowser } from "@/components/work/WorkBrowser";
import { facets, projects } from "@/content/projects";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "work" });
  return pageMetadata(locale, "/work", t("title"), t("lead"));
}

/**
 * 作品索引。
 *
 * 刻意不读服务端 searchParams——那会让整条路由变成动态渲染。
 * 筛选完全在客户端做（见 WorkBrowser），页面因此保持静态预渲染。
 */
export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("work");

  return (
    <main className="px-6 pb-32 pt-36 md:px-12 lg:px-20">
      <div className="mx-auto max-w-[90rem]">
        <SplitHeading
          as="h1"
          className="font-display text-title font-medium text-bone"
        >
          {t("title")}
        </SplitHeading>

        <Reveal variant="up" delay={0.2}>
          <p className="mt-6 max-w-2xl text-lead text-pretty text-ash">
            {t("lead")}
          </p>
        </Reveal>

        {/* useSearchParams 需要 Suspense 边界 */}
        <Suspense fallback={<div className="h-96" />}>
          <WorkBrowser
            projects={projects}
            facets={facets()}
            total={projects.length}
          />
        </Suspense>
      </div>
    </main>
  );
}
