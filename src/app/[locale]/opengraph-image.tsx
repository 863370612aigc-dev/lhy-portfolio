import { ImageResponse } from "next/og";

import { FORM_FACTORS } from "@/components/frames/types";
import { projects } from "@/content/projects";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Bruce Li — Independent Developer, Any Form Factor";

// 没有这个，OG 图会变成按需渲染的动态路由，整站就不是纯静态了
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * 分享卡片。
 *
 * 两条 satori 的硬性约束，违反任意一条整张图就是 500：
 *
 *  1. 每个 <div> 都必须显式声明 display。satori 不像浏览器有默认 block
 *     布局，多子节点又没声明 display 时直接抛错。所以这里**每一个** div
 *     都写了 display——不要"看起来只有一个子节点就省掉"，JSX 里的表达式
 *     插值、相邻文本都会算成多个子节点，很难靠肉眼数准。
 *
 *  2. 不能出现汉字。satori 只有默认拉丁字体，中文会渲染成空白方块。
 *     从 Google Fonts 现取 CJK 子集又会让这个路由依赖外网——而实测
 *     那个请求是会间歇性超时的。所以卡片设计成数字驱动："17 / 10"
 *     本身就是这个站最有力的一句话，且中英通用。
 */
export default function Image() {
  // 只列真正有作品的形态。若直接铺 FORM_FACTORS，会出现"文字说 9 种、
  // 下面却有 10 个标签"的对不上——多出来的是还没有作品的那个形态。
  const usedForms = FORM_FACTORS.filter((f) =>
    projects.some((p) => p.formFactor === f),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0c",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* 顶栏 */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: 6,
              color: "#e0a458",
            }}
          >
            BRUCE LI
          </div>
          <div style={{ display: "flex", fontSize: 18, color: "#6d6a64" }}>
            Independent Developer
          </div>
        </div>

        {/* 主数字 */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontSize: 220,
              lineHeight: 0.82,
              color: "#f4f1ea",
              letterSpacing: -8,
            }}
          >
            {String(projects.length)}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              paddingBottom: 22,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 44,
                color: "#f4f1ea",
                letterSpacing: -1,
              }}
            >
              shipped products
            </div>
            <div style={{ display: "flex", fontSize: 30, color: "#a5a19a" }}>
              {`across ${usedForms.length} form factors`}
            </div>
          </div>
        </div>

        {/* 形态标签 */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {usedForms.map((f) => (
            <div
              key={f}
              style={{
                display: "flex",
                fontSize: 17,
                color: "#a5a19a",
                border: "1px solid #2a2a31",
                borderRadius: 999,
                padding: "7px 16px",
              }}
            >
              {f}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
