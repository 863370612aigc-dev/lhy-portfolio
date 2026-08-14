import { ChromeLabel, FrameShell, TrafficLights } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 桌面类外框，四个变体共用一套外壳，只换顶部装饰：
 *
 *   website      带地址栏 —— runningair-web
 *   web-app      无地址栏，只有交通灯 —— 灵枢 / 导演台 / img2threejs / rsa-platform
 *   extension    交通灯 + 右上角扩展弹窗浮层 —— Mira / 墨卷 / 豆包 ×2
 *   desktop-tool 应用窗口，居中标题 —— 本地大脑 / 霍尼韦尔
 */
export type BrowserVariant =
  | "website"
  | "web-app"
  | "extension"
  | "desktop-tool";

export function BrowserFrame({
  children,
  label,
  size = "md",
  lifted = false,
  className = "",
  variant = "web-app",
}: FrameProps & { variant?: BrowserVariant }) {
  return (
    <FrameShell size={size} lifted={lifted} className={className} chrome={
      <>
        <TrafficLights size={size} />

        {variant === "website" ? (
          <ChromeLabel size={size}>{label ?? "example.com"}</ChromeLabel>
        ) : null}

        {variant === "desktop-tool" ? (
          <ChromeLabel size={size} variant="plain">
            <span className="mx-auto block w-full text-center">{label}</span>
          </ChromeLabel>
        ) : null}

        {variant === "web-app" && label ? (
          <ChromeLabel size={size} variant="plain">
            {label}
          </ChromeLabel>
        ) : null}

        {variant === "extension" ? (
          <>
            <span className="flex-1" />
            {/* 扩展图标条：把"这是个浏览器扩展"这件事画出来 */}
            <span className="flex items-center gap-1.5">
              <span className="size-[11px] rounded-[3px] bg-[#2d2d34]" />
              <span className="size-[11px] rounded-[3px] bg-[#2d2d34]" />
              <span className="size-[11px] rounded-[3px] bg-amber/70 ring-1 ring-amber/40" />
            </span>
          </>
        ) : null}
      </>
    }>
      <div className="relative aspect-[16/10] w-full bg-ink">
        {children}

        {/* 扩展变体：右上角挂一个弹窗浮层轮廓，暗示 popup 位置 */}
        {variant === "extension" ? (
          <div
            className="pointer-events-none absolute right-2 top-2 h-[62%] w-[34%] rounded-[6px] border border-line bg-elevated/80 backdrop-blur-[2px]"
            style={{ boxShadow: "0 12px 32px -10px rgb(0 0 0 / 0.8)" }}
            aria-hidden
          />
        ) : null}
      </div>
    </FrameShell>
  );
}
