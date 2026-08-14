"use client";

import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";

/**
 * 语言切换。
 *
 * 关键点：切换后必须停在当前页面，而不是跳回首页——
 * 一个正在读某个案例的人被扔回首页，是最容易被忽略的体验伤害。
 * next-intl 的 usePathname 返回的是去掉语言前缀的路径，
 * 配合 router.replace 的 locale 参数即可原地换语言。
 */
export function LocaleSwitch() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const next = locale === "zh" ? "en" : "zh";

  return (
    <button
      type="button"
      // usePathname 返回的是已剥掉语言前缀的实际路径（如 /work/mira），
      // 所以直接传字符串即可原地换语言，不会跳回首页。
      onClick={() => router.replace(pathname, { locale: next })}
      className="font-mono text-[11px] uppercase tracking-widest text-mute transition-colors duration-300 hover:text-bone"
      aria-label={`Switch to ${next === "zh" ? "Chinese" : "English"}`}
    >
      {t("toggleLanguage")}
    </button>
  );
}
