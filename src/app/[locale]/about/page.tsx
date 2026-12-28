import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { pageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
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
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata(locale, "/about", t("title"), t("body.0"));
}

const EMAIL = "863370612aigc@gmail.com";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const body = t.raw("body") as string[];

  return (
    <main className="px-6 pb-32 pt-36 md:px-12 lg:px-20">
      <div className="mx-auto max-w-[90rem]">
        <Reveal variant="fade">
          <p className="font-mono text-eyebrow uppercase text-amber">
            {t("eyebrow")}
          </p>
        </Reveal>

        <SplitHeading className="mt-6 font-display text-title font-medium text-bone">
          {t("title")}
        </SplitHeading>

        <div className="mt-16 grid gap-x-12 gap-y-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2 lg:col-start-2">
            {body.map((p, i) => (
              <Reveal key={i} variant="up" delay={i * 0.06}>
                <p className="max-w-2xl text-pretty text-lead leading-[1.75] text-ash">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <section className="mt-28 border-t border-line pt-10 lg:mt-40">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-3">
            <h2 className="font-mono text-[10px] uppercase tracking-widest text-mute">
              {t("contactTitle")}
            </h2>
            <div className="lg:col-span-2">
              <Reveal variant="up">
                <p className="max-w-2xl text-pretty text-[15px] leading-relaxed text-ash">
                  {t("contact")}
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-6 inline-block font-display text-heading font-medium text-bone underline decoration-line underline-offset-8 transition-colors duration-300 hover:text-amber hover:decoration-amber"
                >
                  {EMAIL}
                </a>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
