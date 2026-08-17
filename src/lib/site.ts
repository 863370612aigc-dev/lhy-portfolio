const FALLBACK = "http://localhost:3000";

/**
 * 站点根地址。metadataBase、sitemap、robots、OG 图全部从这里取，
 * 所以换域名只需改 NEXT_PUBLIC_SITE_URL 这一个环境变量。
 *
 * 为什么要做容错：这个值一旦不是合法 URL，`new URL()` 会在
 * generateMetadata 里抛 ERR_INVALID_URL，导致**每一个页面**的静态导出
 * 失败、整站构建中断，而错误信息只说 "Invalid URL"，指不到根因。
 *
 * 实际踩过：在 Vercel 上把 NEXT_PUBLIC_SITE_URL 存成了 Sensitive 类型，
 * 构建时读到的字面值是 "[SENSITIVE]"——NEXT_PUBLIC_* 按定义要内联进
 * 客户端包，本来就不该标 sensitive。查了很久才定位。
 *
 * 现在的行为：值非法就退回 localhost 并在构建日志里大声报警。
 * 站能构建出来、能上线，只是 OG 图和 sitemap 里的绝对地址不对——
 * 比整站构建失败好得多，而且日志里一眼能看到原因。
 */
function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) return FALLBACK;

  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error(`协议必须是 http/https，收到 ${url.protocol}`);
    }
    return raw.replace(/\/$/, "");
  } catch {
    console.warn(
      `\n⚠ NEXT_PUBLIC_SITE_URL 不是合法 URL：${JSON.stringify(raw)}\n` +
        `  已回落到 ${FALLBACK}。OG 图与 sitemap 里的绝对地址会是错的。\n` +
        `  若值显示为 "[SENSITIVE]"，说明它在 Vercel 上被存成了 Sensitive 类型——\n` +
        `  NEXT_PUBLIC_* 变量要内联进客户端包，必须用 --no-sensitive 重新添加。\n`,
    );
    return FALLBACK;
  }
}

export const SITE_URL = resolveSiteUrl();

export const EMAIL = "863370612aigc@gmail.com";

/**
 * 开发用路由（外框校准页、内容体检页）在生产构建里不应出现。
 * proxy 会拦掉，同时页面自身也带 noindex 作为第二道防线。
 */
export const IS_PROD = process.env.NODE_ENV === "production";
