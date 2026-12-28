import type { Metadata } from "next";

import { routing } from "@/i18n/routing";

export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
): Metadata {
  const canonical = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `/${l}${path}`]),
      ),
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
