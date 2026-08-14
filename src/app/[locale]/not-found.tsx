import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main className="flex min-h-[80svh] items-center px-6 pt-36 md:px-12 lg:px-20">
      <div className="mx-auto w-full max-w-[90rem]">
        <p className="font-mono text-eyebrow uppercase text-amber">404</p>
        <h1 className="mt-6 font-display text-title font-medium text-bone">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-xl text-lead text-pretty text-ash">
          {t("lead")}
        </p>
        <Link
          href="/work"
          className="mt-10 inline-block rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.03]"
        >
          {t("cta")}
        </Link>
      </div>
    </main>
  );
}
