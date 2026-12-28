import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { pageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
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
  const t = await getTranslations({ locale, namespace: "system" });
  return pageMetadata(locale, "/system", t("title"), t("lead"));
}

/**
 * 《交付系统》——本站的差异化核心。
 *
 * 证据区不硬编码数字，而是从作品数据里挑出来。这样以后新增作品时，
 * 这一页会自动更新；也保证这里出现的每个数字都和作品页对得上，
 * 不会出现两处口径不一致的情况。
 */
const EVIDENCE = [
  { slug: "tenderbot", metric: 0 },
  { slug: "lumina", metric: 2 },
  { slug: "mira", metric: 1 },
  { slug: "sonakey", metric: 2 },
  { slug: "rsa-platform", metric: 2 },
  { slug: "morning-brief", metric: 3 },
] as const;
// 注意：这里只列本人作品的数字。img2threejs 的 263 项测试属于上游
// 开源项目，放在"证据"里会把别人的成果算作自己的——整页的立论是
// "每个数字都能查到"，混一个进来就全塌了。

export default async function SystemPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const l = locale as "zh" | "en";
  const t = await getTranslations("system");

  const steps = t.raw("steps") as { n: string; title: string; body: string }[];
  const closing = t.raw("closing") as { title: string; body: string[] };

  const evidence = EVIDENCE.map((e) => {
    const p = projects.find((x) => x.slug === e.slug)!;
    return { project: p, metric: p.metrics[e.metric] };
  }).filter((e) => e.metric);

  return (
    <main className="px-6 pb-32 pt-36 md:px-12 lg:px-20">
      <div className="mx-auto max-w-[90rem]">
        <Reveal variant="fade">
          <p className="font-mono text-eyebrow uppercase text-amber">
            {t("eyebrow")}
          </p>
        </Reveal>

        <SplitHeading className="mt-6 max-w-5xl font-display text-title font-medium text-balance text-bone">
          {t("title")}
        </SplitHeading>

        <Reveal variant="up" delay={0.25}>
          <p className="mt-8 max-w-3xl text-lead text-pretty text-ash">
            {t("lead")}
          </p>
        </Reveal>

        {/* ---------------- 三步 ---------------- */}
        <div className="mt-28 space-y-20 lg:mt-40 lg:space-y-28">
          {steps.map((step, i) => (
            <Reveal key={step.n} variant="up" delay={i * 0.05} as="section">
              <div className="grid gap-x-12 gap-y-5 border-t border-line pt-8 lg:grid-cols-12">
                <span className="font-mono text-sm text-amber lg:col-span-1">
                  {step.n}
                </span>
                <h2 className="font-display text-heading font-medium text-balance text-bone lg:col-span-4">
                  {step.title}
                </h2>
                <p className="max-w-2xl text-pretty text-[15px] leading-[1.75] text-ash lg:col-span-7">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ---------------- 证据 ---------------- */}
        <section className="mt-32 lg:mt-44">
          <Reveal variant="fade">
            <h2 className="font-mono text-eyebrow uppercase text-amber">
              {t("evidenceTitle")}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-5 max-w-2xl text-lead text-pretty text-ash">
              {t("evidenceLead")}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-3">
            {evidence.map((e, i) => (
              <Reveal key={e.project.slug} variant="up" delay={i * 0.05}>
                <Link
                  href={`/work/${e.project.slug}`}
                  className="group block border-t border-line pt-5"
                >
                  <div className="font-display text-4xl font-medium text-bone transition-colors group-hover:text-amber lg:text-5xl">
                    {e.metric.value}
                  </div>
                  <div className="mt-2 text-[13px] text-ash">
                    {e.metric.label[l]}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-mute">
                    {e.project.title[l]}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- AI 在哪一步 ---------------- */}
        <section className="mt-32 lg:mt-44">
          <div className="grid gap-x-12 gap-y-8 border-t border-line pt-10 lg:grid-cols-3">
            <SplitHeading
              as="h2"
              trigger
              className="font-display text-heading font-medium text-balance text-bone"
            >
              {closing.title}
            </SplitHeading>
            <div className="space-y-5 lg:col-span-2">
              {closing.body.map((p, i) => (
                <Reveal key={i} variant="up" delay={i * 0.06}>
                  <p className="max-w-2xl text-pretty text-[15px] leading-[1.75] text-ash">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
