import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";

import { routing } from "./i18n/routing";

// Next.js 16 起，此文件必须命名为 proxy.ts（原 middleware.ts）。
const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  // 开发用路由（/dev/frames 外框校准、/dev/content 内容体检）在生产环境
  // 一律 404。页面自身也带 noindex，robots.txt 也 disallow——三道防线，
  // 因为"上线前记得删 dev 目录"这种靠记性的约定迟早会失守。
  if (
    process.env.NODE_ENV === "production" &&
    /^\/(zh|en)\/dev(\/|$)/.test(request.nextUrl.pathname)
  ) {
    return NextResponse.rewrite(new URL("/zh/not-found-404", request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
