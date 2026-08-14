import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 开发用路由即使漏删也不进索引
      disallow: ["/zh/dev/", "/en/dev/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
