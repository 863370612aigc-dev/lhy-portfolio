import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { JetBrains_Mono, Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import { notFound } from "next/navigation";

import { VideoOrchestrator } from "@/components/media/VideoOrchestrator";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

import "../globals.css";

/**
 * 中文字体是本站视觉方案的命脉——"巨大衬线中文标题"退化成系统字体
 * 等于画廊叙事方案失败。
 *
 * preload: false 是 CJK 字体的必需项：Noto Serif/Sans SC 被切成上百个
 * unicode-range 分片，预加载会一次性拉取全部分片。设为 false 后浏览器
 * 只按实际用到的字符下载对应分片。
 */
const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-serif-sc",
  display: "swap",
  preload: false,
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto-sans-sc",
  display: "swap",
  preload: false,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const HTML_LANG: Record<string, string> = {
  zh: "zh-CN",
  en: "en",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * 只有 generateStaticParams 列出的语言存在，其余一律 404。
 *
 * 默认值 true 会让 Next 为「未预生成的 locale」保留一个运行时兜底入口，
 * 于是整段路由在部署产物里仍被登记为需要函数——而页面全是静态的，
 * Vercel 打包时就会出现「找不到某条路由对应的 lambda」而构建失败。
 *
 * proxy.ts 本来就只放行 zh/en，这个兜底既用不上也不该存在。
 */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `/${l}`]),
      ),
    },
    title: {
      default: t("title"),
      template: `%s · ${t("shortTitle")}`,
    },
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Next.js 16：params 是 Promise，必须 await。
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // 启用分语言静态渲染
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "meta" });
  const tA11y = await getTranslations({ locale, namespace: "a11y" });

  return (
    <html
      lang={HTML_LANG[locale] ?? locale}
      className={`${notoSerifSC.variable} ${notoSansSC.variable} ${jetbrains.variable}`}
    >
      <body>
        <NextIntlClientProvider>
          <SmoothScrollProvider>
            {/* VideoOrchestrator 必须包住全站：作品索引页会同时挂十几个
                视频卡，播放仲裁只有在同一个 Provider 下才成立。 */}
            <VideoOrchestrator>
              {/* 跳过导航直达正文。平时藏在视口外，键盘 Tab 到它才现身——
                  用键盘浏览的人不必每页都穿过一遍导航。 */}
              <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink"
              >
                {tA11y("skipToContent")}
              </a>

              <Header name={t("shortTitle")} />
              <div id="main">{children}</div>
              <Footer />
            </VideoOrchestrator>
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
