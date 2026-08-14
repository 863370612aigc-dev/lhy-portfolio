import { FrameShell } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 安卓原生应用外框 —— SonaKey。
 *
 * 与 MiniProgramFrame 的区分点：挖孔摄像头（居中打孔）+ 底部手势条，
 * 没有微信胶囊。SonaKey 的真机截图是 1080×2400，比例 9:20。
 */
export function AndroidFrame({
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
          aspectRatio: "9 / 20",
          borderRadius: "var(--radius-frame-phone-inner)",
        }}
      >
        {/* 状态栏 */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-8 items-center justify-between px-4">
          <span className="font-mono text-[9px] text-bone/70">9:41</span>
          <span className="max-w-[40%] truncate text-[10px] text-bone/60">
            {label}
          </span>
        </div>

        {/* 挖孔摄像头：安卓形态的识别标志 */}
        <span
          className="absolute left-1/2 top-2 z-30 size-[7px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
          aria-hidden
        />

        {children}

        {/* 底部手势条 */}
        <span
          className="absolute bottom-1.5 left-1/2 z-20 h-[3px] w-1/4 -translate-x-1/2 rounded-full bg-bone/30"
          aria-hidden
        />
      </div>
    </FrameShell>
  );
}
