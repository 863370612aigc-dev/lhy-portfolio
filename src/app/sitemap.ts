import type { MetadataRoute } from "next";

import { projects } from "@/content/projects";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

/**
 * 站点地图。每条 URL 都带 alternates.languages，让搜索引擎知道
 * 中英两版是同一内容的不同语言，而不是重复内容。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/work", "/system", "/about"];
  const projectPaths = projects.map((p) => `/work/${p.slug}`);
  const allPaths = [...staticPaths, ...projectPaths];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of allPaths) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : path.startsWith("/work/") ? 0.8 : 0.6,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`]),
          ),
        },
      });
    }
  }

  return entries;
}
