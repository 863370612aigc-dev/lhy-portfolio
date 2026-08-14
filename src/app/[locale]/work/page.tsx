import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { WorkFilters } from "@/components/work/WorkFilters";
import { WorkGrid } from "@/components/work/WorkGrid";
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
  return { title: t("title"), description: t("lead") };
}

export default async function WorkPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  // Next.js 16：searchParams 同样是 Promise
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;

  const form = one(sp.form);
  const domain = one(sp.domain);
  const stack = one(sp.stack);

  const filtered = projects.filter(
    (p) =>
      (!form || p.formFactor === form) &&
      (!domain || p.domain.zh === domain) &&
      (!stack || p.stack.includes(stack)),
  );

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

        <Reveal variant="up" delay={0.3}>
          <div className="mt-14 border-y border-line-soft py-8">
            {/* useSearchParams 需要 Suspense 边界，否则整页会退出静态渲染 */}
            <Suspense fallback={<div className="h-32" />}>
              <WorkFilters facets={facets()} />
            </Suspense>
          </div>
        </Reveal>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-mute">
          {filtered.length} / {projects.length}
        </p>

        <div className="mt-12">
          <WorkGrid projects={filtered} />
        </div>
      </div>
    </main>
  );
}
