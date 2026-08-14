import { getTranslations, setRequestLocale } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { BentoGrid } from "@/components/work/BentoGrid";
import { FormFactorMatrix } from "@/components/work/FormFactorMatrix";
import { featuredProjects, projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <main>
      {/* ---------------- 首屏 ---------------- */}
      <section className="bg-grid relative flex min-h-[100svh] flex-col justify-center px-6 pt-16 md:px-12 lg:px-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/85 to-ink" />

        <div className="relative mx-auto w-full max-w-[90rem]">
          <Reveal variant="fade" duration={1.2}>
            <p className="font-mono text-eyebrow uppercase text-amber">
              {t("eyebrow")}
            </p>
          </Reveal>

          <SplitHeading className="mt-8 font-display text-hero font-medium text-bone">
            {t("headlineA")}
            <br />
            <span className="text-amber">{t("headlineB")}</span>
          </SplitHeading>

          <Reveal variant="up" delay={0.5}>
            <p className="mt-10 max-w-2xl text-lead text-pretty text-ash">
              {t("lead")}
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.65}>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                href="/work"
                className="rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.03]"
              >
                {t("viewWork")}
              </Link>
              <Link
                href="/system"
                className="rounded-full border border-line px-6 py-3 text-sm text-ash transition-colors duration-300 hover:border-ash hover:text-bone"
              >
                {t("viewSystem")}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- 形态矩阵 ---------------- */}
      <section className="px-6 py-28 md:px-12 lg:px-20 lg:py-40">
        <div className="mx-auto max-w-[90rem]">
          <Reveal variant="fade">
            <p className="font-mono text-eyebrow uppercase text-amber">
              {t("matrixEyebrow")}
            </p>
          </Reveal>
          <SplitHeading
            as="h2"
            trigger
            className="mt-6 max-w-4xl font-display text-title font-medium text-balance text-bone"
          >
            {t("matrixTitle")}
          </SplitHeading>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-6 max-w-2xl text-lead text-pretty text-ash">
              {t("matrixLead")}
            </p>
          </Reveal>

          <div className="mt-16">
            <FormFactorMatrix />
          </div>
        </div>
      </section>

      {/* ---------------- 精选作品 ---------------- */}
      <section className="px-6 py-16 md:px-12 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-[90rem]">
          <Reveal variant="fade">
            <p className="font-mono text-eyebrow uppercase text-amber">
              {t("featuredEyebrow")}
            </p>
          </Reveal>
          <SplitHeading
            as="h2"
            trigger
            className="mt-6 font-display text-title font-medium text-bone"
          >
            {t("featuredTitle")}
          </SplitHeading>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-6 max-w-2xl text-lead text-pretty text-ash">
              {t("featuredLead")}
            </p>
          </Reveal>

          <div className="mt-20">
            <BentoGrid projects={featuredProjects} />
          </div>

          <Reveal variant="up">
            <div className="mt-24 border-t border-line pt-10">
              <Link
                href="/work"
                className="group inline-flex items-baseline gap-3 font-display text-heading font-medium text-bone transition-colors hover:text-amber"
              >
                {t("allWork", { n: projects.length })}
                <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
