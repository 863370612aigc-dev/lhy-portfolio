/**
 * 站点级常量。
 *
 * 域名走环境变量，是为了让"换域名"变成改一个变量而不是全局搜替换：
 * metadataBase、sitemap、robots、OG 图全部从这里取。
 * 本地和预览环境不设该变量时回落到 localhost，不影响开发。
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const EMAIL = "863370612aigc@gmail.com";

/**
 * 开发用路由（外框校准页、内容体检页）在生产构建里不应出现。
 * proxy 会拦掉，同时页面自身也带 noindex 作为第二道防线。
 */
export const IS_PROD = process.env.NODE_ENV === "production";
