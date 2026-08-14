import { FrameShell } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 微信小程序外框 —— lumina。
 *
 * 与 AndroidFrame 同为手机形态，但必须一眼能区分：小程序的识别特征
 * 是右上角那颗「胶囊按钮」（··· 与 ⊙），以及顶部居中的小程序标题。
 * 少了胶囊，它就只是一台手机，形态信息就丢了。
 */
export function MiniProgramFrame({
  children,
  label,
  size = "md",
  lifted = false,
  className = "",
}: FrameProps) {
  return (
    <FrameShell
      size={size}
      lifted={lifted}
      className={className}
      bezel
      radius="var(--radius-frame-phone)"
    >
      <div
        className="relative w-full overflow-hidden bg-ink"
        style={{
          aspectRatio: "9 / 19.5",
          borderRadius: "var(--radius-frame-phone-inner)",
        }}
      >
        {/* 状态栏 + 小程序标题 + 胶囊按钮 */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-11 items-end justify-between px-3 pb-1">
          <span className="font-mono text-[9px] text-bone/70">9:41</span>

          <span className="max-w-[45%] truncate text-[11px] text-bone/90">
            {label}
          </span>

          {/* 微信胶囊：小程序形态的唯一识别标志 */}
          <span
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2 py-[3px] backdrop-blur-sm"
            aria-hidden
          >
            <span className="flex gap-[2px]">
              <span className="size-[2.5px] rounded-full bg-bone/80" />
              <span className="size-[2.5px] rounded-full bg-bone/80" />
              <span className="size-[2.5px] rounded-full bg-bone/80" />
            </span>
            <span className="h-2.5 w-px bg-white/20" />
            <span className="size-[7px] rounded-full border border-bone/80" />
          </span>
        </div>

        {children}
      </div>
    </FrameShell>
  );
}
